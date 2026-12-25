import { NextRequest, NextResponse } from "next/server";
import { checkVoiceLimits, recordVoiceSession } from "@/lib/voiceLimits";
import { fornoSession } from "@/lib/forno/session";
import { hasSerbianVoice, speechPass } from "@/lib/forno/speech";

/** Mints a short-lived token for the ordering demo. Shares the spend limits with the other voice demo. */
export async function POST(req: NextRequest) {
  const key = process.env.OPENAI_API_KEY?.trim();
  if (!key) return NextResponse.json({ error: "Demo trenutno nije dostupan." }, { status: 500 });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const limit = await checkVoiceLimits(ip);
  if (!limit.allowed) return NextResponse.json({ error: limit.reason }, { status: 429 });

  const serbian = hasSerbianVoice();
  try {
    const r = await fetch("https://api.openai.com/v1/realtime/client_secrets", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ session: fornoSession(serbian) }),
      signal: AbortSignal.timeout(15_000),
    });
    if (!r.ok) {
      console.error("Forno token error:", r.status, (await r.text()).slice(0, 500));
      return NextResponse.json({ error: "Glasovni servis se ne javlja. Pokušajte ponovo." }, { status: 502 });
    }
    void recordVoiceSession(ip);
    return NextResponse.json({ value: (await r.json()).value, pass: serbian ? speechPass() : null });
  } catch (e) {
    console.error("Forno session error:", e);
    return NextResponse.json({ error: "Glasovni servis se ne javlja. Pokušajte ponovo." }, { status: 502 });
  }
}
