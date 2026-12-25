import { cutSentences } from "./words";

type Options = {
  fetchSpeech: (text: string, signal: AbortSignal) => Promise<Response>;
  onSpeaking: (speaking: boolean) => void;
  onError: (e: Error) => void;
};

/** Plays sentences one after another while text is still arriving, and stops the moment the customer interrupts. */
export class Speaker {
  // Straight to the output at the sound card's own rate: through an <audio> element or a 24 kHz context the joins crackle.
  #ctx = new AudioContext();
  #o: Options;
  #buffer = "";
  #queue: string[] = [];
  #working = false;
  #textComing = false;
  #end = 0;
  #sources = new Set<AudioBufferSourceNode>();
  #spoken: { text: string; until: number }[] = [];
  #abort = new AbortController();
  #timer: ReturnType<typeof setTimeout> | undefined;
  #speaking = false;

  constructor(o: Options) {
    this.#o = o;
    void this.#ctx.resume();
  }
  get busy() {
    return this.#textComing || this.#working || this.#queue.length > 0 || this.#speaking;
  }

  add(delta: string) {
    this.#textComing = true;
    const { ready, rest } = cutSentences(this.#buffer + delta);
    this.#buffer = rest;
    this.#queue.push(...ready);
    void this.#work();
  }
  endOfText() {
    this.#queue.push(...cutSentences(this.#buffer, true).ready);
    this.#buffer = "";
    this.#textComing = false;
    void this.#work();
  }
  /** Returns what the customer managed to hear, or null if nothing was playing. */
  interrupt(): string | null {
    if (!this.busy) return null;
    const heard = this.#spoken.filter((x) => x.until <= this.#ctx.currentTime).map((x) => x.text).join(" ");
    this.#abort.abort();
    this.#abort = new AbortController();
    this.#sources.forEach((s) => s.stop());
    this.#sources.clear();
    this.#buffer = ""; this.#queue = []; this.#textComing = false; this.#working = false; this.#end = 0; this.#spoken = [];
    clearTimeout(this.#timer);
    this.#set(false);
    return heard;
  }
  close() {
    this.interrupt();
    void this.#ctx.close();
  }

  #set(speaking: boolean) {
    if (speaking === this.#speaking) return;
    this.#speaking = speaking;
    this.#o.onSpeaking(speaking);
  }
  async #work() {
    if (this.#working) return;
    this.#working = true;
    const { signal } = this.#abort;
    while (this.#queue.length) {
      const text = this.#queue.shift()!;
      try {
        const r = await this.#o.fetchSpeech(text, signal);
        if (!r.ok || !r.body) throw new Error((await r.json().catch(() => ({}))).error || "Glas trenutno ne radi.");
        const reader = r.body.getReader();
        let odd = new Uint8Array(0);
        for (;;) {
          const { done, value } = await reader.read();
          if (signal.aborted) return;
          if (done) break;
          const all = new Uint8Array(odd.length + value.length);
          all.set(odd);
          all.set(value, odd.length);
          const even = all.length & ~1;
          odd = all.slice(even);
          if (even) this.#play(new Int16Array(all.buffer.slice(0, even)));
        }
        this.#spoken.push({ text, until: this.#end });
      } catch (e) {
        if (signal.aborted) return;
        this.#queue = [];
        this.#o.onError(e as Error);
      }
    }
    this.#working = false;
    clearTimeout(this.#timer);
    this.#timer = setTimeout(() => {
      if (this.#working || this.#queue.length || this.#textComing) return;
      this.#spoken = [];
      if (this.#speaking) this.#set(false);
      else this.#o.onSpeaking(false);
    }, Math.max(0, this.#end - this.#ctx.currentTime) * 1000 + 150);
  }
  #play(pcm: Int16Array) {
    const b = this.#ctx.createBuffer(1, pcm.length, 24_000);
    b.getChannelData(0).set(Float32Array.from(pcm, (x) => x / 32_768));
    const s = this.#ctx.createBufferSource();
    s.buffer = b;
    s.connect(this.#ctx.destination);
    // A small reserve at the start so playback doesn't stutter while the rest arrives.
    const at = this.#end > this.#ctx.currentTime ? this.#end : this.#ctx.currentTime + 0.2;
    s.start(at);
    this.#end = at + b.duration;
    this.#sources.add(s);
    s.onended = () => this.#sources.delete(s);
    this.#set(true);
  }
}
