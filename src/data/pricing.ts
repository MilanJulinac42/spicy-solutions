/**
 * Every price on the site comes from here. The chat assistant, the voice
 * agent, the Instagram bot and the knowledge base quote the same figures —
 * when a number changes here, update those prompts too (grep for "EUR").
 */

export type Package = {
  id: string;
  name: string;
  price: string;
  /** "od" when the figure is a starting point, not a fixed price. */
  from?: boolean;
  delivery: string;
  forWho: string;
  includes: string[];
  featured?: boolean;
};

export const websitePackages: Package[] = [
  {
    id: "start",
    name: "Start",
    price: "350€",
    delivery: "7 dana",
    forWho: "Frizer, kafić, servis, advokat — firma kojoj treba ozbiljno lice na internetu.",
    includes: [
      "Do 5 stranica, odlično na telefonu",
      "Kontakt forma, poziv i WhatsApp jednim klikom",
      "Podešen Google profil firme i osnovni SEO",
      "Hosting i domen prve godine uključeni",
    ],
  },
  {
    id: "biznis",
    name: "Biznis",
    price: "850€",
    delivery: "14 dana",
    forWho: "Restoran, salon, ordinacija, škola — firma kojoj sajt treba da dovodi klijente.",
    includes: [
      "Sve iz paketa Start",
      "Do 10 stranica, dizajn napravljen za vas",
      "Online zakazivanje ili porudžbina",
      "Galerija, cenovnik, blog ili vesti",
      "Praćenje posete — znate odakle dolaze upiti",
    ],
    featured: true,
  },
  {
    id: "prodavnica",
    name: "Prodavnica ili aplikacija",
    price: "1.500€",
    from: true,
    delivery: "3–5 nedelja",
    forWho: "Online prodaja, korisnički nalozi, plaćanje karticom.",
    includes: [
      "Sve iz paketa Biznis",
      "Katalog proizvoda, korpa i plaćanje karticom",
      "Korisnički nalozi i administracija",
      "Povezivanje sa programima koje već koristite",
    ],
  },
];

export const systemPackage: Package = {
  id: "sistem",
  name: "Poslovni sistem",
  price: "1.500€",
  from: true,
  delivery: "3–8 nedelja",
  forWho: "Firma koja radi iz Excel tabela, papira i poruka razbacanih po telefonu.",
  includes: [
    "Evidencije, zakazivanja i interni alati",
    "Pregledne table sa podacima u realnom vremenu",
    "Nalozi i prava pristupa za zaposlene i klijente",
    "Obuka za vaš tim",
  ],
};

export const aiPackages: Package[] = [
  {
    id: "chatbot",
    name: "AI asistent na sajtu",
    price: "450€",
    from: true,
    delivery: "1–2 nedelje",
    forWho: "Odgovara posetiocima 24/7 iz vaših cena i usluga i uzima kontakt.",
    includes: [
      "Na srpskom, u ugao vašeg sajta",
      "Odgovara samo iz vaših podataka — ne izmišlja",
      "Šalje vam kontakt zainteresovanog klijenta",
    ],
  },
  {
    id: "automatizacija",
    name: "AI automatizacija",
    price: "1.200€",
    from: true,
    delivery: "1–4 nedelje",
    forWho: "Mejlovi, fakture i dokumenti se sami razvrstavaju i prepisuju.",
    includes: [
      "Obrada faktura, ugovora i formulara",
      "Razvrstavanje upita po hitnosti",
      "Sažeci sastanaka i prepiski",
    ],
  },
];

/**
 * Monthly care, sold as a partner who keeps the thing improving — not as an
 * upkeep fee. First 30 days after launch: every fix is free regardless.
 */
export type PartnerPlan = { id: string; name: string; price: string; from?: boolean; note?: string };

export const partnerPlans: PartnerPlan[] = [
  { id: "voice", name: "Za AI asistenta na telefonu", price: "119€", from: true, note: "Mali 129€ sa 300 minuta, Veliki 249€ sa 1.000 minuta, ili 119€ preko vaših naloga" },
  { id: "sajt", name: "Za sajt", price: "49€" },
  { id: "chatbot", name: "Za AI asistenta na sajtu", price: "39€" },
  { id: "automatizacija", name: "Za AI automatizaciju", price: "49€" },
  { id: "sistem", name: "Za poslovni sistem", price: "149€", from: true },
];

export const partnerIncludes = [
  { title: "Uvek radi", body: "Pratim da je sve dostupno i brzo. Ako nešto zastane, znam pre vas." },
  { title: "Bezbedno", body: "Bezbednosna ažuriranja i rezervne kopije, bez vaše brige." },
  { title: "Izmene bez čekanja", body: "Nova cena, slika, tekst ili termin — pošaljete poruku, ja sredim." },
  { title: "Mesečni izveštaj", body: "Koliko je ljudi došlo, šta su pitali i odakle stižu upiti." },
  { title: "Sve bolje iz meseca u mesec", body: "Na osnovu izveštaja predlažem šta da doradimo da donosi više upita." },
  { title: "Direktna linija", body: "Mejl ili WhatsApp, odgovor u roku od 24h — uvek ja, bez tiketa." },
];

/** Phone assistant: the one product priced as setup + a choice of three monthly plans. */
export const voiceSetup = {
  total: "490€",
  note: "Za jedan lokal, sa uključenim probnim mesecom.",
  parts: [
    { title: "Jedan lokal: 490€ pre početka rada.", what: "Podešavanje asistenta, povezivanje telefona, interna proba i probni mesec. Ako nastavite, za izradu ne doplaćujete." },
    { title: "Više lokala: 990€.", what: "490€ pre početka, za probu u jednom lokalu. Još 500€ samo ako nastavljate, kad uključujem i ostale." },
  ],
};
export const voicePlans = [
  {
    id: "mali",
    name: "Mali",
    price: "129€",
    allIn: true,
    pitch: "300 minuta, sve uključeno",
    changes: "do 30 minuta izmena",
    summary: "Jedan račun mesečno, od prvog meseca, unapred.",
    includes: ["300 minuta razgovora uključeno", "Preko toga 0,30€ po minutu", "Server i novi broj uključeni", "Naloge vodim ja"],
  },
  {
    id: "veliki",
    name: "Veliki",
    price: "249€",
    allIn: true,
    pitch: "1.000 minuta, sve uključeno",
    changes: "do 2 sata izmena",
    summary: "Jedan račun mesečno, od prvog meseca, unapred.",
    includes: ["1.000 minuta razgovora uključeno", "Preko toga 0,20€ po minutu", "Server i novi broj uključeni", "Naloge vodim ja"],
  },
  {
    id: "vasi-nalozi",
    name: "Preko vaših naloga",
    price: "119€",
    allIn: false,
    pitch: "potrošnju plaćate direktno",
    changes: "do 2 sata izmena",
    summary: "Od drugog meseca. Potrošnju plaćate direktno, bez moje marže.",
    includes: ["Govor oko 70–105 $ na 1.000 minuta", "Server i novi broj oko 17€ mesečno", "Nalozi su na vašoj firmi", "Potrebna je poslovna kartica"],
  },
];

/** Short strings used in cards and prompts. */
export const priceFrom = {
  websites: "350€",
  enterprise: "1.500€",
  chatbot: "450€",
  voice: "490€",
  aiIntegrations: "1.200€",
} as const;
