import { MENU, findItem } from "./menu";
import { digitsInWords, numberInWords } from "./words";

/**
 * Every rule of the ordering demo. The model only picks which tool to call;
 * prices, totals and the conditions for confirming come from this code, so a
 * misheard sentence can't turn into a wrong bill.
 */
export type Line = { id: string; name: string; qty: number; price: number; note: string };
export type Order = {
  lines: Line[];
  address: string;
  addressDetails: string;
  name: string;
  phone: string;
  readBack: boolean;
  status: "open" | "confirmed" | "callback";
  number: string;
  reason: string;
};

export const emptyOrder = (): Order => ({
  lines: [], address: "", addressDetails: "", name: "", phone: "", readBack: false, status: "open", number: "", reason: "",
});
export const total = (o: Order) => o.lines.reduce((sum, l) => sum + l.price * l.qty, 0);

const describe = (o: Order) =>
  o.lines.length
    ? `${o.lines.map((l) => `${l.qty} x ${findItem(l.id)!.say}${l.note ? ` (${l.note})` : ""}, ${numberInWords(l.price * l.qty)} dinara`).join("; ")}. Ukupno: ${numberInWords(total(o))} dinara.`
    : "Porudžbina je prazna.";

type Args = Record<string, unknown>;
const text = (v: unknown) => (typeof v === "string" ? v.trim() : "");

export function runTool(order: Order, tool: string, a: Args): { order: Order; reply: string } {
  const no = (reply: string) => ({ order, reply });
  if (order.status !== "open" && tool !== "zavrsi_poziv") return no("Razgovor je već završen, ništa više ne može da se menja.");
  const change = (d: Partial<Order>): Order => ({ ...order, ...d, readBack: false });

  switch (tool) {
    case "postavi_stavke": {
      if (!Array.isArray(a.stavke)) return no("Pošalji celu listu stavki.");
      const items = a.stavke as Args[];
      // A note covers the whole line, so the kitchen must never see "2x, one without mushrooms".
      const mixed = items.find((x) => Number(x.kolicina) > 1 && /(^|[\s,(])(jedn[aeiou]|drug[aeiou]|prv[aeiou]|dve|dva|tri|ostal[aeiou]|pola|\d+)\s/i.test(`${text(x.napomena)} `));
      if (mixed) return no(`Ništa nije upisano. Napomena „${text(mixed.napomena)}" ne važi za svih ${mixed.kolicina}. Odmah ponovo pozovi postavi_stavke sa razdvojenim redovima: jedan bez napomene, drugi sa napomenom. Kupcu ne govori ništa o ovome.`);
      const lines: Line[] = [], problems: string[] = [];
      for (const x of items) {
        const m = findItem(text(x.stavka));
        const qty = x.kolicina;
        if (!m) { problems.push(`Stavke „${text(x.stavka)}" nema na meniju.`); continue; }
        if (typeof qty !== "number" || !Number.isInteger(qty) || qty < 1 || qty > 20) { problems.push(`${m.say}: telefonom primaš od jednog do dvadeset komada.`); continue; }
        const note = text(x.napomena);
        const same = lines.find((l) => l.id === m.id && l.note === note);
        if (same) same.qty += qty;
        else lines.push({ id: m.id, name: m.name, qty, price: m.price, note });
      }
      const next = change({ lines });
      return { order: next, reply: `${problems.length ? `TREBA REŠITI: ${problems.join(" ")} ` : ""}Na nalogu je sada: ${describe(next)}` };
    }
    case "upisi_adresu": {
      const street = text(a.ulica_i_broj);
      if (!/\p{L}/u.test(street) || !/\d|\bbb\b/i.test(street)) return no("Fali ulica ili kućni broj. Pitaj kupca.");
      return { order: change({ address: street, addressDetails: text(a.detalji) }), reply: `Upisano: ${street}.` };
    }
    case "upisi_kupca": {
      const phone = text(a.telefon).replace(/[^\d+]/g, "");
      if (phone && !/^(\+381|0)\d{8,9}$/.test(phone)) return no("Broj telefona nije ispravan. Zamoli kupca da ga ponovi.");
      const first = text(a.ime).split(/\s+/)[0]; // surnames are misheard too often to slip in
      const next = change({ name: first ? first[0].toUpperCase() + first.slice(1).toLowerCase() : order.name, phone: phone || order.phone });
      return { order: next, reply: `Upisano: ${next.name || "ime fali"}, ${next.phone ? digitsInWords(next.phone) : "telefon fali"}.` };
    }
    case "procitaj_porudzbinu": {
      const missing = [!order.lines.length && "stavke", !order.address && "adresa", !order.name && "ime", !order.phone && "telefon"].filter(Boolean);
      if (missing.length) return no(`Još fali: ${missing.join(", ")}.`);
      return {
        order: { ...order, readBack: true },
        reply: `Pročitaj kupcu SVE i pitaj da li je tačno. Ime: ${order.name}. ${describe(order)} Adresa: ${order.address}${order.addressDetails ? `, ${order.addressDetails}` : ""}. Telefon: ${digitsInWords(order.phone)}.`,
      };
    }
    case "potvrdi_porudzbinu": {
      if (!order.readBack) return no("Nije dozvoljeno: prvo pozovi procitaj_porudzbinu, pročitaj je kupcu i sačekaj njegovo da.");
      return { order: { ...order, status: "confirmed", number: String(100 + Math.floor(Math.random() * 900)) }, reply: "Potvrđeno." };
    }
    case "zabelezi_povratni_poziv": {
      const reason = text(a.razlog);
      if (!reason) return no("Pitaj kupca o čemu se radi.");
      const missing = [!order.name && "ime", !order.phone && "telefon"].filter(Boolean);
      if (missing.length) return no(`Još fali: ${missing.join(" i ")}. Pitaj kupca, pozovi upisi_kupca, pa ponovo zabelezi_povratni_poziv.`);
      return { order: { ...order, status: "callback", reason }, reply: "Zabeleženo." };
    }
    case "sacekaj":
      return no("");
    case "zavrsi_poziv":
      return no("Poziv se završava.");
    default:
      return no("Nepoznat alat.");
  }
}

export const mayHangUp = (tools: (string | undefined)[]) => tools.length === 1 && tools[0] === "zavrsi_poziv";
export const NOT_YET = "Veza još traje. Prvo odgovori kupcu.";

/**
 * The closing sentence is fixed here, with tools off: left to itself, the model
 * sometimes hangs up before the customer hears the order number.
 */
export function farewell(o: Order) {
  const line = o.status === "confirmed"
    ? `Porudžbina je primljena, broj ${digitsInWords(o.number)}. Hvala Vam i prijatno!`
    : `Zabeleženo je. Neko od kolega će Vas pozvati na broj ${digitsInWords(o.phone)}. Hvala Vam i prijatno!`;
  return { type: "response.create", response: { tool_choice: "none", instructions: `Govoriš srpski, ekavicom. Izgovori tačno sledeću rečenicu, bez navodnika i bez ičega drugog: ${line}` } };
}

const tool = (name: string, description: string, properties: object = {}, required: string[] = []) =>
  ({ type: "function", name, description, parameters: { type: "object", properties, required, additionalProperties: false } });
const str = (description: string) => ({ type: "string", description });

export const TOOLS = [
  tool("postavi_stavke", "Upisuje CELU porudžbinu i zamenjuje prethodnu. Pozovi kad kupac naruči, izmeni ili otkaže nešto. Uvek pošalji sve stavke koje kupac trenutno želi, i ranije i nove. „Dve kapričoze, jedna bez pečuraka“ su ukupno dve: jedna obična i jedna bez pečuraka.", {
    stavke: { type: "array", items: { type: "object", properties: {
      stavka: { type: "string", enum: MENU.map((m) => m.id) },
      kolicina: { type: "integer" },
      napomena: str("Npr. bez pečuraka. Prazno ako nema."),
    }, required: ["stavka", "kolicina", "napomena"], additionalProperties: false } },
  }, ["stavke"]),
  tool("upisi_adresu", "Upisuje adresu dostave u Novom Sadu.", { ulica_i_broj: str("Ulica u nominativu i broj, npr. Bulevar oslobođenja 45."), detalji: str("Sprat, stan, interfon. Prazno ako nema.") }, ["ulica_i_broj"]),
  tool("upisi_kupca", "Upisuje ime i telefon.", { ime: str("Samo lično ime, bez prezimena"), telefon: str("Telefon, samo cifre") }),
  tool("procitaj_porudzbinu", "Vraća celu porudžbinu za čitanje kupcu. Obavezno pre potvrde i posle svake izmene."),
  tool("potvrdi_porudzbinu", "Šalje porudžbinu. Tek kad kupac izričito kaže da je sve tačno."),
  tool("zabelezi_povratni_poziv", "Beleži da kolega treba da pozove kupca: reklamacija, kašnjenje ili kad kupac traži čoveka. Prvo upiši ime i telefon. Završava razgovor.", { razlog: str("Šta je kupac rekao, kratko i tačno") }, ["razlog"]),
  tool("sacekaj", "Kad se čuje samo tišina, šum, TV ili tuđi razgovor. Ne govori ništa."),
  tool("zavrsi_poziv", "Prekida vezu kad kupac odustane bez porudžbine. Pozovi samostalno, tek pošto si se pozdravila."),
];
