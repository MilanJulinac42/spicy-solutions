import { NextRequest, NextResponse } from "next/server";
import { isValidPass, speak } from "@/lib/forno/speech";

const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

/** Speaks one sentence of an ongoing demo call. */
export async function POST(req: NextRequest) {
  const { text, pass } = (await req.json().catch(() => null)) ?? {};
  if (!isValidPass(pass)) return fail("Poziv je istekao.", 401);
  if (typeof text !== "string" || !text.trim() || text.length > 600) return fail("Neispravan zahtev.", 400);
  try {
    const r = await speak(text, AbortSignal.any([req.signal, AbortSignal.timeout(20_000)]));
    if (!r.ok || !r.body) {
      console.error("ElevenLabs:", r.status, (await r.text()).slice(0, 300));
      return fail("Glas trenutno ne radi.", 502);
    }
    return new Response(r.body, { headers: { "Content-Type": "application/octet-stream", "Cache-Control": "no-store" } });
  } catch (e) {
    if (!req.signal.aborted) console.error("ElevenLabs:", e);
    return fail("Glas trenutno ne radi.", 502);
  }
}
