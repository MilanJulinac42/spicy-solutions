/** Text helpers for spoken Serbian. */

const CIFRE = ["nula", "jedan", "dva", "tri", "četiri", "pet", "šest", "sedam", "osam", "devet"];
/** "0641234567" → "nula šest četiri, jedan dva tri, četiri pet, šest sedam" */
export function digitsInWords(broj: string): string {
  const c = broj.replace(/^\+381/, "0").replace(/\D/g, "");
  const grupe = c.length > 3 ? [c.slice(0, 3), c.slice(3, 6), ...(c.slice(6).match(/..?/g) ?? [])] : [c];
  return grupe.filter(Boolean).map((g) => [...g].map((x) => CIFRE[+x]).join(" ")).join(", ");
}

const DO20 = ["", "jedan", "dva", "tri", "četiri", "pet", "šest", "sedam", "osam", "devet", "deset", "jedanaest", "dvanaest", "trinaest", "četrnaest", "petnaest", "šesnaest", "sedamnaest", "osamnaest", "devetnaest"];
const DES = ["", "", "dvadeset", "trideset", "četrdeset", "pedeset", "šezdeset", "sedamdeset", "osamdeset", "devedeset"];
const STO = ["", "sto", "dvesta", "trista", "četiristo", "petsto", "šeststo", "sedamsto", "osamsto", "devetsto"];
function ispod1000(n: number, zenski = false): string {
  const o = n % 100, j = o < 20 ? DO20[o] : [DES[Math.floor(o / 10)], DO20[o % 10]].filter(Boolean).join(" ");
  const kraj = zenski ? j.replace(/(^| )jedan$/, "$1jedna").replace(/(^| )dva$/, "$1dve") : j;
  return [STO[Math.floor(n / 100)], kraj].filter(Boolean).join(" ");
}
/** Amounts in words: the model tends to read digits with a foreign accent. */
export function numberInWords(n: number): string {
  if (n === 0) return "nula";
  const h = Math.floor(n / 1000), z = h % 10, d = h % 100;
  const hiljade = !h ? "" : h === 1 ? "hiljadu" : `${ispod1000(h, true)} ${z >= 2 && z <= 4 && (d < 12 || d > 14) ? "hiljade" : "hiljada"}`;
  return [hiljade, ispod1000(n % 1000)].filter(Boolean).join(" ");
}

const LATIN: Record<string, string> = { а:"a",б:"b",в:"v",г:"g",д:"d",ђ:"đ",е:"e",ж:"ž",з:"z",и:"i",ј:"j",к:"k",л:"l",љ:"lj",м:"m",н:"n",њ:"nj",о:"o",п:"p",р:"r",с:"s",т:"t",ћ:"ć",у:"u",ф:"f",х:"h",ц:"c",ч:"č",џ:"dž",ш:"š",
  // Transcripts sometimes stray into the Russian alphabet.
  й:"j",ы:"i",э:"e",ё:"jo",ю:"ju",я:"ja",щ:"šč",ъ:"",ь:"" };
/** Speech transcripts often arrive in Cyrillic; the page is in Latin script. */
export const toLatin = (s: string) => s.replace(/[а-џ]/gi, (c) => {
  const l = LATIN[c.toLowerCase()];
  return l === undefined ? c : !l ? "" : c === c.toLowerCase() ? l : l[0].toUpperCase() + l.slice(1);
});

/** Cuts streaming text into whole sentences; the remainder waits for more. */
export function cutSentences(text: string, final = false): { ready: string[]; rest: string } {
  const ready: string[] = [];
  let rest = text, m: RegExpMatchArray | null;
  // Very short ones ("Važi.") travel with the next sentence; alone they sound clipped.
  while ((m = rest.match(/^([\s\S]{12,}?[.!?…]["”“]?)\s+/))) { ready.push(m[1].trim()); rest = rest.slice(m[0].length); }
  if (final && rest.trim()) { ready.push(rest.trim()); rest = ""; }
  return { ready, rest };
}
