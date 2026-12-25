import { FORMSPREE_FORMS } from "@/lib/constants";
import { visitSummary } from "@/lib/visit";

/**
 * Leads that don't come from a contact form go out twice: by email, which is
 * what actually gets read, and to the database. Either one is enough — a
 * paused database must not swallow a customer.
 */

/** Sends the lead to Milan's inbox. Never throws. */
export async function mailLead(subject: string, fields: Record<string, string | undefined>): Promise<boolean> {
  try {
    const r = await fetch(`https://formspree.io/f/${FORMSPREE_FORMS.contact}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ _subject: subject, ...fields, "Put kroz sajt": visitSummary() }),
    });
    return r.ok;
  } catch {
    return false;
  }
}

/** Stores the lead in the database. Never throws. */
export async function storeLead(payload: { email: string; [key: string]: unknown }): Promise<boolean> {
  try {
    const r = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...payload, visit: visitSummary() }),
    });
    return r.ok;
  } catch {
    return false;
  }
}

/** An email address or Serbian mobile number the visitor typed into the chat. */
export function findContact(text: string): { email?: string; phone?: string } | null {
  const email = text.match(/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/)?.[0];
  const phone = text.match(/(?<!\d)(?:\+?381|00381|0)[\s/.-]*6\d(?:[\s/.-]*\d){6,7}(?!\d)/)?.[0];
  return email || phone ? { email, phone } : null;
}
