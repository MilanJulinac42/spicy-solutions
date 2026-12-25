"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Loader2, Phone, PhoneOff, Play, Square } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { emptyOrder, farewell, mayHangUp, NOT_YET, runTool, type Order } from "@/lib/forno/order";
import { EXAMPLE, EXAMPLE_AUDIO, EXAMPLE_ORDER, EXAMPLE_SECONDS } from "@/lib/forno/example";
import { Speaker } from "@/lib/forno/speaker";
import { OrderReceipt } from "./OrderReceipt";
import { toLatin } from "@/lib/forno/words";

/**
 * Ordering demo: the visitor calls a made-up pizzeria and watches the receipt
 * print while they talk — or first plays a recorded example of the same call. The browser talks to OpenAI over WebRTC; the
 * order itself is kept by lib/forno/order, never by the model.
 */

const MAX_SECONDS = 240;
/** An open mic bills even when nobody talks. */
const SILENCE_MS = 25_000;
const TRY = ["Dve kapričoze, jedna bez pečuraka", "Imate li nešto ljuto?", "Porudžbina mi kasni već sat vremena"];

/** Lets a button elsewhere on the page start the call within the same click. */
export const START_EVENT = "solvera:start-voice-demo";

/** Same, for the recorded example. */
export const EXAMPLE_EVENT = "solvera:play-voice-example";

type State = "idle" | "example" | "connecting" | "live" | "ended";
type Turn = { id: string; who: "customer" | "ai"; text: string };
type RealtimeEvent = {
  type?: string; response_id?: string; delta?: string; transcript?: string; item_id?: string; error?: { message?: string };
  response?: { id?: string; status?: string; output?: { type?: string; name?: string; call_id?: string; arguments?: string }[] };
};

const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

export function FornoDemo() {
  const [state, setState] = useState<State>("idle");
  const [error, setError] = useState("");
  const [seconds, setSeconds] = useState(0);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [order, setOrder] = useState<Order>(EXAMPLE_ORDER);
  const [stampTime, setStampTime] = useState("petak, 20:40");

  // Kept in refs because events arrive faster than React renders.
  const orderRef = useRef<Order>(order);
  const call = useRef(0); // grows with every call; late steps of an old one are dropped
  const pc = useRef<RTCPeerConnection | null>(null);
  const dc = useRef<RTCDataChannel | null>(null);
  const mic = useRef<MediaStream | null>(null);
  const audio = useRef<HTMLAudioElement | null>(null);
  const example = useRef<HTMLAudioElement | null>(null);
  const speaker = useRef<Speaker | null>(null);
  const speaking = useRef(false);
  const listening = useRef(false); // the customer is mid-sentence
  const ending = useRef(false);
  const saidGoodbye = useRef(false);
  const activity = useRef(0);
  const currentResponse = useRef("");
  const interrupted = useRef(""); // response the customer cut off; its late text must not be spoken
  const list = useRef<HTMLDivElement | null>(null);

  const cleanUp = useCallback(() => {
    call.current++;
    mic.current?.getTracks().forEach((t) => t.stop());
    pc.current?.close();
    speaker.current?.close();
    if (audio.current) audio.current.srcObject = null;
    mic.current = null; pc.current = null; dc.current = null; speaker.current = null;
    speaking.current = false; listening.current = false; ending.current = false; saidGoodbye.current = false;
  }, []);
  const hangUp = useCallback((reason: string) => {
    cleanUp();
    setState("ended");
    trackEvent("voice_demo_end", { channel: "ai_voice", demo: "forno", reason, order_status: orderRef.current.status });
  }, [cleanUp]);

  useEffect(() => cleanUp, [cleanUp]);
  useEffect(() => {
    if (list.current) list.current.scrollTop = list.current.scrollHeight;
  }, [turns]);
  useEffect(() => {
    if (state !== "live") return;
    const start = Date.now();
    activity.current = start;
    const t = setInterval(() => {
      const s = Math.floor((Date.now() - start) / 1000);
      setSeconds(s);
      if (speaking.current || listening.current || speaker.current?.busy) activity.current = Date.now();
      if (s >= MAX_SECONDS) hangUp("timeout");
      else if (Date.now() - activity.current > SILENCE_MS) hangUp("silence");
    }, 500);
    return () => clearInterval(t);
  }, [state, hangUp]);

  /** A turn gets its place as soon as it starts, so a late transcript doesn't land below the answer. */
  function write(id: string, who: Turn["who"], text: string, append = false) {
    setTurns((l) => l.some((x) => x.id === id)
      ? l.map((x) => (x.id === id ? { ...x, text: append ? x.text + text : text } : x))
      : [...l, { id, who, text }]);
  }
  const send = (o: object) => {
    if (dc.current?.readyState === "open") dc.current.send(JSON.stringify(o));
  };
  /** Hangs up only once the sound has played to the end. */
  function endWhenQuiet(mine: number) {
    ending.current = true;
    const quiet = () => !speaking.current && !speaker.current?.busy;
    if (quiet()) setTimeout(() => { if (mine === call.current && quiet()) hangUp("completed"); }, 1500);
  }

  function onEvent(e: RealtimeEvent, mine: number) {
    if (mine !== call.current) return;
    const t = e.type ?? "";
    if (t.startsWith("response.") || t.includes("speech_")) activity.current = Date.now();
    if (t === "response.created") currentResponse.current = e.response?.id ?? "";
    if (t === "input_audio_buffer.speech_stopped") listening.current = false;
    if (t === "input_audio_buffer.speech_started") {
      listening.current = true;
      const heard = speaker.current?.interrupt();
      if (heard != null) {
        interrupted.current = currentResponse.current;
        // The model believes it said everything, so it has to know where the customer stopped listening.
        send({ type: "conversation.item.create", item: { type: "message", role: "system", content: [{ type: "input_text",
          text: `Kupac te je prekinuo. ${heard ? `Čuo je samo: „${heard}"` : "Nije čuo tvoj poslednji odgovor."} Ako je ostalo nešto važno, ponovi.` }] } });
      }
    }
    if (t === "response.output_text.delta" && e.item_id && e.response_id !== interrupted.current) {
      write(e.item_id, "ai", toLatin(e.delta ?? ""), true);
      speaker.current?.add(toLatin(e.delta ?? ""));
    }
    if (t === "response.output_text.done" && e.response_id !== interrupted.current) speaker.current?.endOfText();
    if (t === "output_audio_buffer.started") speaking.current = true;
    if (t === "output_audio_buffer.stopped" || t === "output_audio_buffer.cleared") {
      speaking.current = false;
      if (ending.current) return hangUp("completed");
    }
    if (t === "input_audio_buffer.committed" && e.item_id) write(e.item_id, "customer", "");
    if (t.endsWith("input_audio_transcription.completed") && e.item_id) write(e.item_id, "customer", toLatin(e.transcript?.trim() ?? "") || "(nerazumljivo)");
    if (t.endsWith("output_audio_transcript.delta") && e.item_id) write(e.item_id, "ai", toLatin(e.delta ?? ""), true);
    if (t === "error") console.error("Realtime:", e.error?.message);
    if (t !== "response.done") return;

    if (saidGoodbye.current) {
      if (e.response?.status === "completed") endWhenQuiet(mine);
      return;
    }
    const calls = (e.response?.output ?? []).filter((x) => x.type === "function_call" && x.call_id);
    if (!calls.length) return;
    const last = mayHangUp(calls.map((x) => x.name));
    for (const c of calls) {
      let args: Record<string, unknown> = {};
      try { args = JSON.parse(c.arguments || "{}"); } catch { /* empty arguments: the tool asks for what's missing */ }
      const r = runTool(orderRef.current, c.name ?? "", args);
      orderRef.current = r.order;
      setOrder(r.order);
      send({ type: "conversation.item.create", item: { type: "function_call_output", call_id: c.call_id, output: c.name === "zavrsi_poziv" && !last ? NOT_YET : r.reply } });
    }
    if (orderRef.current.status !== "open") {
      saidGoodbye.current = true;
      trackEvent("voice_demo_order", { demo: "forno", order_status: orderRef.current.status });
      send(farewell(orderRef.current));
    } else if (last) endWhenQuiet(mine);
    else if (calls.some((c) => c.name !== "sacekaj")) send({ type: "response.create" });
  }

  function playExample() {
    const a = example.current;
    if (!a) return;
    setError(""); setTurns([]); setOrder(emptyOrder()); setSeconds(0);
    setStampTime("petak, 20:40");
    setState("example");
    a.currentTime = 0;
    a.play().catch(() => { setState("idle"); setOrder(EXAMPLE_ORDER); setError("Zvuk nije mogao da se pusti. Probajte ponovo."); });
    trackEvent("voice_example_play", { demo: "forno" });
  }
  function stopExample() {
    example.current?.pause();
    setState("idle");
    setTurns([]);
    setOrder(EXAMPLE_ORDER);
  }
  /** Prints the receipt and the captions in step with the recording. */
  function onExampleTime(now: number) {
    if (state !== "example") return;
    const said = EXAMPLE.filter((x) => x.at <= now);
    setSeconds(Math.floor(now));
    if (said.length === turns.length) return;
    setTurns(said.map((x) => ({ id: String(x.at), who: x.who, text: x.text })));
    setOrder(said.at(-1)?.order ?? emptyOrder());
  }

  const start = useCallback(async () => {
    cleanUp();
    example.current?.pause();
    const mine = call.current;
    orderRef.current = emptyOrder();
    setOrder(orderRef.current); setTurns([]); setError(""); setSeconds(0);
    setStampTime(new Date().toLocaleString("sr-Latn-RS", { weekday: "long", hour: "2-digit", minute: "2-digit" }));
    setState("connecting");
    trackEvent("voice_demo_start", { channel: "ai_voice", demo: "forno" });
    try {
      // Microphone first: a refusal then costs neither a session nor one of the visitor's tries.
      const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
      if (mine !== call.current) return stream.getTracks().forEach((t) => t.stop());
      mic.current = stream;

      const r = await fetch("/api/forno/session", { method: "POST" });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d.error || "Veza nije uspela. Pokušajte ponovo.");
      if (mine !== call.current) return;

      const peer = (pc.current = new RTCPeerConnection());
      if (d.pass) {
        speaker.current = new Speaker({
          fetchSpeech: (text, signal) => fetch("/api/forno/speech", { method: "POST", signal, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text, pass: d.pass }) }),
          onSpeaking: (yes) => {
            speaking.current = yes;
            if (!yes && ending.current && mine === call.current) hangUp("completed");
          },
          onError: (e) => setError(e.message),
        });
      } else {
        peer.ontrack = (e) => { if (audio.current) audio.current.srcObject = e.streams[0]; };
      }
      peer.onconnectionstatechange = () => {
        if (mine === call.current && peer.connectionState === "failed") { setError("Veza je pukla. Pozovite ponovo."); hangUp("error"); }
      };
      peer.addTrack(stream.getAudioTracks()[0], stream);
      const channel = (dc.current = peer.createDataChannel("oai-events"));
      channel.onopen = () => channel.send(JSON.stringify({ type: "response.create" })); // the assistant answers the phone
      channel.onmessage = (e) => onEvent(JSON.parse(e.data), mine);
      const offer = await peer.createOffer();
      await peer.setLocalDescription(offer);
      const sdp = await fetch("https://api.openai.com/v1/realtime/calls", {
        method: "POST", body: offer.sdp, headers: { Authorization: `Bearer ${d.value}`, "Content-Type": "application/sdp" },
      });
      if (!sdp.ok) throw new Error("Glasovni servis je odbio vezu. Pokušajte ponovo.");
      const answer = await sdp.text();
      if (mine !== call.current) return;
      await peer.setRemoteDescription({ type: "answer", sdp: answer });
      setState("live");
    } catch (e) {
      if (mine !== call.current) return;
      cleanUp();
      const name = (e as Error).name;
      setError(
        name === "NotAllowedError" ? "Mikrofon je blokiran. Dozvolite ga u pregledaču pa pozovite ponovo."
        : name === "NotFoundError" ? "Nije pronađen mikrofon. Probajte sa telefona."
        : (e as Error).message
      );
      setState("idle");
      trackEvent("form_error", { form_id: "voice_demo_forno" });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cleanUp, hangUp]);

  const busy = state === "connecting" || state === "live";
  useEffect(() => {
    const onStart = () => { if (!busy) void start(); };
    window.addEventListener(START_EVENT, onStart);
    return () => window.removeEventListener(START_EVENT, onStart);
  }, [busy, start]);
  useEffect(() => {
    const onPlay = () => { if (!busy) playExample(); };
    window.addEventListener(EXAMPLE_EVENT, onPlay);
    return () => window.removeEventListener(EXAMPLE_EVENT, onPlay);
  }, [busy]);

  const title =
    state === "live" ? `Picerija Forno · ${clock(seconds)}`
    : state === "connecting" ? "Povezujem…"
    : state === "ended" ? "Poziv je završen"
    : state === "example" ? `Primer poziva · ${clock(seconds)}`
    : "Pozovite piceriju Forno";

  return (
    <div className="grid gap-x-5 gap-y-4 p-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,15.5rem)] sm:grid-rows-[auto_1fr] md:p-6">
      <div className="min-w-0">
        <h3 className="text-lg font-semibold text-foreground" aria-live="polite">{title}</h3>
        <p className="mt-1 text-sm text-foreground-muted">
          {state === "live" ? "Pričajte normalno, kao telefonom." : state === "example" ? "Pratite račun dok kupac priča." : "Pričajte, a račun se štampa."}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {busy ? (
            <button
              onClick={() => hangUp("user")}
              className="inline-flex items-center gap-2 rounded-full border border-red-500/40 bg-red-500/10 px-5 py-3 text-sm font-semibold text-red-400 transition-colors hover:bg-red-500/20"
            >
              {state === "connecting" ? <Loader2 className="h-4 w-4 animate-spin" /> : <PhoneOff className="h-4 w-4" />}
              Prekini
            </button>
          ) : (
            <>
              <button onClick={start} className="btn-tomato inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold">
                <Phone className="h-4 w-4" />
                {state === "ended" ? "Pozovite ponovo" : "Pozovite"}
              </button>
              <button onClick={state === "example" ? stopExample : playExample} className="btn-matte inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold">
                {state === "example" ? <Square className="h-3.5 w-3.5" /> : <Play className="h-4 w-4" />}
                {state === "example" ? "Zaustavi" : "Primer"}
              </button>
            </>
          )}
        </div>

        {error && <p role="alert" className="mt-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">{error}</p>}

      </div>

      {/* Right under the buttons on a phone, so the printing is on screen during the call. */}
      <div className="sm:col-start-2 sm:row-span-2 sm:row-start-1">
        <OrderReceipt order={order} stampTime={stampTime} waiting="Čekam porudžbinu…" />
      </div>

      <div className="min-w-0">
        <div ref={list} className="h-44 sm:h-52 overflow-y-auto rounded-2xl bg-black/25 p-4 text-sm leading-relaxed">
          {turns.length === 0 ? (
            <div className="text-foreground-muted">
              <p>Možete da kažete:</p>
              <ul className="mt-2 space-y-1.5 text-foreground-secondary">
                {TRY.map((x) => <li key={x}>„{x}“</li>)}
              </ul>
            </div>
          ) : (
            <div className="space-y-2.5">
              {turns.map((x) => (
                <p key={x.id} className={x.who === "ai" ? "text-foreground" : "text-spicy-200"}>
                  <span className="mr-1.5 text-foreground-muted">{x.who === "ai" ? "Asistent:" : state === "example" ? "Kupac:" : "Vi:"}</span>
                  {x.text || "…"}
                </p>
              ))}
            </div>
          )}
        </div>

        <p className="mt-4 text-xs leading-relaxed text-foreground-muted">
          Forno je izmišljen i porudžbina se nigde ne šalje, pa slobodno recite izmišljeno ime, adresu i broj. Poziv traje najviše {MAX_SECONDS / 60} minuta. Primer traje {EXAMPLE_SECONDS} sekundi, oba glasa su veštačka.
        </p>
      </div>

      <audio ref={audio} autoPlay />
      <audio
        ref={example}
        src={EXAMPLE_AUDIO}
        preload="none"
        onTimeUpdate={(e) => onExampleTime(e.currentTarget.currentTime)}
        onEnded={() => setState((s) => (s === "example" ? "ended" : s))}
      />
    </div>
  );
}
