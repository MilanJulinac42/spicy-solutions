import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * Serbian voice for the ordering demo. OpenAI listens and decides what to say;
 * ElevenLabs says it. Without an ElevenLabs key the demo falls back to the
 * OpenAI voice instead of breaking.
 */
const VOICE_ID = "x4lhBlIH7mD1srlRoolT"; // Mina
const MODEL = "eleven_v4_turbo";

const apiKey = () => process.env.ELEVENLABS_API_KEY?.trim() ?? "";
export const hasSerbianVoice = () => Boolean(apiKey());

/** Issued with a call and checked on every sentence, so nobody else can spend the credits. */
const sign = (expires: string) => createHmac("sha256", `forno-speech:${process.env.OPENAI_API_KEY}`).update(expires).digest("hex");
export function speechPass(ttlMs = 6 * 60_000): string {
  const expires = String(Date.now() + ttlMs);
  return `${expires}.${sign(expires)}`;
}
export function isValidPass(pass: unknown): boolean {
  const [expires, mac] = typeof pass === "string" ? pass.split(".") : [];
  if (!expires || !mac || !(Number(expires) > Date.now())) return false;
  const a = Buffer.from(mac), b = Buffer.from(sign(expires));
  return a.length === b.length && timingSafeEqual(a, b);
}

/** Text → streamed PCM, 24 kHz. */
export const speak = (text: string, signal?: AbortSignal) =>
  fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}/stream?output_format=pcm_24000`, {
    method: "POST",
    signal,
    headers: { "xi-api-key": apiKey(), "Content-Type": "application/json" },
    // "diavola" gets read as "đavola", so the voice receives "dijavola".
    body: JSON.stringify({ text: text.replace(/(d)iavol/gi, "$1ijavol"), model_id: MODEL, language_code: "sr" }),
  });
