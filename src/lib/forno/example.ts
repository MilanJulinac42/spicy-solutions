import { emptyOrder, type Order } from "./order";
import { findItem } from "./menu";

/**
 * The recorded example call: what is said when, and what the receipt shows
 * from that moment on. Times are seconds into /audio/primer-poziva.mp3.
 */
export const EXAMPLE_AUDIO = "/audio/primer-poziva.mp3";
export const EXAMPLE_SECONDS = 50;

const capricciosa = findItem("capricciosa")!;
const line = (note: string) => ({ id: capricciosa.id, name: capricciosa.name, price: capricciosa.price, qty: 1, note });
const items: Order = { ...emptyOrder(), lines: [line(""), line("bez pečuraka")] };
const address: Order = { ...items, address: "Bulevar oslobođenja 45", addressDetails: "treći sprat" };
const customer: Order = { ...address, name: "Marko", phone: "0641234567" };
export const EXAMPLE_ORDER: Order = { ...customer, status: "confirmed", number: "311" };

export const EXAMPLE: { at: number; who: "ai" | "customer"; text: string; order: Order }[] = [
  { at: 1.5, who: "ai", text: "Dobar dan, picerija Forno, ovde virtuelna asistentkinja. Izvolite?", order: emptyOrder() },
  { at: 6.8, who: "customer", text: "Dobar dan, dve kapričoze, jedna bez pečuraka.", order: emptyOrder() },
  { at: 11.8, who: "ai", text: "Dve kapričoze, od toga jedna bez pečuraka. Na koju adresu?", order: items },
  { at: 16.9, who: "customer", text: "Bulevar oslobođenja četrdeset pet, treći sprat.", order: items },
  { at: 22.4, who: "ai", text: "Na koje ime, i koji je broj telefona?", order: address },
  { at: 25.6, who: "customer", text: "Marko, nula šest četiri, jedan dva tri, četiri pet, šest sedam.", order: address },
  { at: 32.5, who: "ai", text: "Dve kapričoze, jedna bez pečuraka, ukupno dve hiljade devetsto osamdeset dinara. Bulevar oslobođenja četrdeset pet, treći sprat. Da li je tačno?", order: customer },
  { at: 43.5, who: "customer", text: "Jeste, tako je.", order: customer },
  { at: 45.4, who: "ai", text: "Porudžbina je primljena, broj tri jedan jedan. Hvala Vam i prijatno!", order: EXAMPLE_ORDER },
];
