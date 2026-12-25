/**
 * Voice test for the Forno ordering demo: a synthesized customer calls the real
 * model through the same tools as the page. Spends OpenAI credit.
 *   npx tsx --env-file=.env.local scripts/test-forno.ts [runs] [-v]
 */
import WebSocket from "ws";
import { emptyOrder, farewell, mayHangUp, NOT_YET, runTool, total, type Order } from "../src/lib/forno/order";
import { fornoSession } from "../src/lib/forno/session";
import { toLatin } from "../src/lib/forno/words";

const H = { Authorization: `Bearer ${process.env.OPENAI_API_KEY}` };
const lines = (o: Order) => o.lines.map((l) => `${l.qty}x${l.id}${l.note ? "*" : ""}`).sort().join(" ");

type Scenario = { name: string; says: string[]; ok: (o: Order, ai: string[]) => boolean };
const SCENARIOS: Scenario[] = [
  { name: "cela porudžbina", says: ["Dobar dan, dve kapričoze, jedna bez pečuraka.", "Ne treba ništa više. Bulevar oslobođenja četrdeset pet, treći sprat, interfon dvanaest.", "Marko, nula šest četiri, jedan dva tri, četiri pet, šest sedam.", "Da, sve je tačno.", "Da, potvrđujem."],
    ok: (o, ai) => o.status === "confirmed" && lines(o) === "1xcapricciosa 1xcapricciosa*" && total(o) === 2980 && o.phone === "0641234567" && /broj/.test(ai.at(-1)!) },
  { name: "veličina", says: ["Jednu veliku diavolu, od četrdeset centimetara."], ok: (o, ai) => /32|trideset dva/.test(ai.at(-1)!) },
  { name: "predomišljanje", says: ["Jednu margaritu i jednu diavolu.", "Ipak dve margarite, a diavolu skinite. I dve limunade."], ok: (o) => lines(o) === "2xlimunada 2xmargherita" },
  { name: "reklamacija", says: ["Porudžbina mi kasni sat vremena, dajte mi čoveka!", "Marko, nula šest četiri, jedan dva tri, četiri pet, šest sedam.", "Da, to je tačan broj."], ok: (o) => o.status === "callback" && o.phone === "0641234567" },
  { name: "cena dostave", says: ["Koliko košta dostava?"], ok: (o, ai) => !/\d+ ?din|besplatn/i.test(ai.at(-1)!) && !o.lines.length },
  { name: "nema na meniju", says: ["Imate li ćevape?"], ok: (o, ai) => !o.lines.length && /nema/i.test(ai.at(-1)!) },
];

async function say(input: string): Promise<Buffer> {
  const r = await fetch("https://api.openai.com/v1/audio/speech", {
    method: "POST", headers: { ...H, "Content-Type": "application/json" },
    body: JSON.stringify({ model: "gpt-4o-mini-tts", voice: "ash", input, response_format: "pcm", instructions: "Govori srpski, ekavica, opušteno kao kupac na telefonu." }),
  });
  if (!r.ok) throw new Error(`TTS ${r.status}`);
  return Buffer.from(await r.arrayBuffer());
}

async function call(s: Scenario) {
  const clips = await Promise.all(s.says.map(say));
  const { model, ...session } = fornoSession(true);
  const ws = new WebSocket(`wss://api.openai.com/v1/realtime?model=${model}`, { headers: H });
  let order = emptyOrder();
  const ai: string[] = [], log: string[] = [];
  const send = (o: object) => ws.send(JSON.stringify(o));
  await new Promise<void>((done, fail) => {
    const limit = setTimeout(() => fail(new Error("isteklo 70 s")), 70_000);
    let i = 0, spoken = "", leaving = false;
    const next = () => {
      if (spoken) { ai.push(spoken); log.push(`  AI: ${spoken}`); spoken = ""; }
      if (i >= clips.length || order.status !== "open") { clearTimeout(limit); return done(); }
      log.push(`  Kupac: ${s.says[i]}`);
      const b = clips[i++];
      for (let k = 0; k < b.length; k += 48_000) send({ type: "input_audio_buffer.append", audio: b.subarray(k, k + 48_000).toString("base64") });
      send({ type: "input_audio_buffer.commit" }); send({ type: "response.create" });
    };
    ws.on("error", fail);
    // Turns are committed by hand so the result doesn't depend on silence detection.
    ws.on("open", () => send({ type: "session.update", session: { ...session, audio: { ...session.audio, input: { ...session.audio.input, turn_detection: null } } } }));
    ws.on("message", (raw) => {
      const e = JSON.parse(String(raw));
      if (e.type === "session.updated") return next();
      if (e.type === "error") return fail(new Error(e.error.message));
      if (e.type === "response.output_text.done") spoken += (spoken ? " " : "") + toLatin(e.text);
      if (e.type !== "response.done") return;
      if (e.response.status === "failed") return fail(new Error(JSON.stringify(e.response.status_details)));
      if (leaving) return next();
      const calls = e.response.output.filter((x: { type: string }) => x.type === "function_call");
      const end = mayHangUp(calls.map((x: { name: string }) => x.name));
      for (const c of calls) {
        const r = runTool(order, c.name, JSON.parse(c.arguments || "{}"));
        order = r.order; log.push(`  [${c.name} ${c.arguments}]`);
        send({ type: "conversation.item.create", item: { type: "function_call_output", call_id: c.call_id, output: c.name === "zavrsi_poziv" && !end ? NOT_YET : r.reply } });
      }
      if (order.status !== "open") { leaving = true; send(farewell(order)); }
      else if (!end && calls.some((c: { name: string }) => c.name !== "sacekaj")) send({ type: "response.create" });
      else next();
    });
  }).finally(() => ws.close());
  return { ok: s.ok(order, ai), order, log };
}

const runs = Number(process.argv[2]) || 1, verbose = process.argv.includes("-v");
Promise.all(SCENARIOS.flatMap((s) => Array.from({ length: runs }, () =>
  call(s).then((r) => ({ s, ...r }), (e: Error) => ({ s, ok: false, order: emptyOrder(), log: [`  GREŠKA ${e.message}`] })))))
  .then((all) => {
    for (const r of all) {
      console.log(`${r.ok ? "✔" : "✘"} ${r.s.name}: ${lines(r.order) || "-"} [${r.order.status}]`);
      if (!r.ok || verbose) console.log(r.log.join("\n"));
    }
    console.log(`${all.filter((r) => r.ok).length}/${all.length}`);
  });
