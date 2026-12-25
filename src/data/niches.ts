/**
 * Landing pages per industry (/za/[slug]). Each one speaks to one kind of
 * business: its problems in its words, the three things that fix them, and
 * the proof closest to it. Prices come from src/data/pricing.ts.
 */

export type Niche = {
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  accent: string;
  subtitle: string;
  pains: { title: string; body: string }[];
  solutions: { title: string; body: string; price: string; href: string }[];
  proof: { label: string; title: string; body: string; href: string; cta: string };
  trialService: "sajt" | "asistent" | "sistem";
  /** Phone-assistant page: live demo, its prices and matching buttons. */
  phone?: boolean;
  /** Under the demo, when the demo's business differs from this one. */
  demoNote?: string;
  faq?: { question: string; answer: string }[];
};

export const niches: Niche[] = [
  {
    slug: "restorani",
    name: "Restorani i picerije",
    metaTitle: "AI telefonski asistent za restorane i picerije",
    metaDescription:
      "Prima telefonske porudžbine na srpskom kad je gužva: po vašem meniju, sa tačnim zbirom. Poručite probnu picu uživo na sajtu. Izrada od 490€.",
    eyebrow: "Za restorane i picerije",
    title: "Kad je gužva i niko ne stiže do telefona,",
    accent: "asistent prima porudžbine.",
    subtitle:
      "Javlja se na srpskom, upisuje porudžbinu po vašem meniju i šalje je lokalu. Porudžbina stiže direktno vama, ne preko aplikacije za dostavu.",
    pains: [
      { title: "Petak uveče, telefon zvoni", body: "Kuhinja gori, konobari trče, a neko drži telefon između ramena i uveta. Ko ne dobije odgovor, poruči na drugom mestu." },
      { title: "Pogrešno zapisana porudžbina", body: "Bez pečuraka ili sa pečurkama? U buci se lako pogreši, a pogrešnu picu plaćate vi." },
      { title: "Čovek samo za telefon", body: "U špicu vam treba neko ko se samo javlja, a ostatak dana nema šta da radi." },
    ],
    solutions: [
      { title: "Asistent na telefonu", body: "Upiše stavke, napomene, adresu i broj, ponovi sve kupcu i zaključi tek kad on potvrdi. Reklamacije zabeleži da ih pozove vaš kolega.", price: "od 490€", href: "/usluge/voice" },
      { title: "Sajt sa menijem", body: "Meni koji se lako čita sa telefona, radno vreme, lokacija i poručivanje.", price: "od 850€", href: "/usluge/websites" },
      { title: "Povezivanje sa kasom", body: "Porudžbina ide pravo u program koji već koristite. Pre ponude proverim da li program to dozvoljava.", price: "po dogovoru", href: "/kontakt?service=voice" },
    ],
    proof: {
      label: "Probajte sami",
      title: "Poručite picu od asistenta",
      body: "Forno je izmišljena picerija. Pozovite je iz pregledača i gledajte kako se porudžbina upisuje dok pričate.",
      href: "#demo",
      cta: "Poručite probnu picu",
    },
    trialService: "asistent",
    phone: true,
  },
  {
    slug: "ordinacije",
    name: "Ordinacije",
    metaTitle: "AI recepcioner za ordinacije na srpskom",
    metaDescription:
      "Javlja se pacijentima na srpskom dok vi radite, zakazuje i pomera preglede i odgovara o cenama. Za stomatološke i privatne ordinacije. Izrada od 490€.",
    eyebrow: "Za stomatološke i privatne ordinacije",
    title: "Vi ste sa pacijentom.",
    accent: "Asistent zakazuje sledećeg.",
    subtitle:
      "AI recepcioner se javlja na telefon na srpskom, zakazuje i pomera preglede i odgovara na pitanja o cenama i radnom vremenu.",
    pains: [
      { title: "Telefon zvoni usred intervencije", body: "Sestra asistira, vi radite, a neko zove da zakaže. Ko ne dobije odgovor, zove sledeću ordinaciju." },
      { title: "Ista pitanja po ceo dan", body: "Koliko košta pregled, da li radite subotom, gde da parkiram. Svaki takav poziv prekida posao." },
      { title: "Pozivi posle radnog vremena", body: "Pacijenti se sete da zakažu uveče i vikendom, baš kad se niko ne javlja." },
    ],
    solutions: [
      { title: "AI recepcioner na telefonu", body: "Ponudi slobodan termin, upiše ime, broj i razlog dolaska. Pitanja o zdravlju ne rešava sam, nego zabeleži da pacijenta pozovete.", price: "od 490€", href: "/usluge/voice" },
      { title: "Sajt sa online zakazivanjem", body: "Usluge, cene i slobodni termini, pa pacijent zakaže i bez poziva.", price: "od 850€", href: "/usluge/websites" },
      { title: "Evidencija po vašoj meri", body: "Raspored, pacijenti i dolasci na jednom mestu, sa pravima pristupa za svakog zaposlenog.", price: "od 1.500€", href: "/usluge/enterprise" },
    ],
    proof: {
      label: "Probajte sami",
      title: "Pozovite asistenta iz pregledača",
      body: "Čujte kako razume srpski i kako potvrđuje ono što je upisao.",
      href: "#demo",
      cta: "Čujte asistenta uživo",
    },
    demoNote: "Demo je izmišljena picerija. U vašoj ordinaciji bi isti asistent, umesto porudžbina, zakazivao preglede.",
    faq: [
      { question: "Da li asistent daje medicinske savete?", answer: "Ne. Odgovara na pitanja o terminima, uslugama, cenama i radnom vremenu. Kad pacijent opisuje tegobe ili traži savet, uzme ime i broj i zabeleži da ga vi pozovete. Za hitne slučajeve kaže ono što mu vi odredite, na primer koji broj da pozove." },
      { question: "Šta je sa podacima pacijenata?", answer: "Pre početka zajedno odredimo šta asistent sme da pita i beleži, gde se podaci čuvaju i koliko dugo. Preporuka je da beleži samo ono što treba za zakazivanje: ime, broj i vrstu pregleda." },
      { question: "Da li može da upisuje u kalendar koji već koristimo?", answer: "Zavisi od programa. Pre ponude proverim da li vaš program dozvoljava povezivanje. Ako ne dozvoljava, zakazani termini vam stižu kao uredan spisak." },
      { question: "Koliko košta?", answer: "Izrada za jednu ordinaciju je 490 evra, sa uključenim probnim mesecom. Mesečno birate: Mali paket je 129 evra sa 300 minuta razgovora, a Veliki 249 evra sa 1.000 minuta. Ako potrošnju plaćate direktno, moj deo je 119 evra. Povezivanje sa vašim programom ima posebnu cenu." },
    ],
    trialService: "asistent",
    phone: true,
  },
  {
    slug: "servisi",
    name: "Servisi i majstori",
    metaTitle: "AI javljanje na telefon za servise i majstore",
    metaDescription:
      "Dok ste na terenu, asistent se javi na srpskom, zapiše kvar, adresu i broj i dogovori termin. Za auto-servise, klime, vodoinstalatere i električare.",
    eyebrow: "Za servise i majstore",
    title: "Ruke su vam u poslu, telefon zvoni.",
    accent: "Asistent zapiše sledeći.",
    subtitle:
      "Javi se na srpskom u ime vaše firme, pita šta je u kvaru, zapiše adresu i broj i dogovori termin. Vi dobijete uredan spisak umesto propuštenih poziva.",
    pains: [
      { title: "Na terenu ste i ne možete da se javite", body: "Ispod auta, na merdevinama ili kod klijenta. Ko ima kvar, ne čeka: zove sledećeg majstora sa spiska." },
      { title: "Zovete nazad naslepo", body: "Pet propuštenih poziva i nijedna poruka. Ne znate ko je hitan, ko samo pita za cenu, a ko je već našao drugog." },
      { title: "Beleške na papiriću", body: "Adresa na računu, broj na kutiji od dela. Jedan izgubljen papirić je jedan izgubljen posao." },
    ],
    solutions: [
      { title: "Asistent na telefonu", body: "Pita šta je u pitanju, gde i kada, ponovi podatke klijentu i pošalje vam. Cenu kaže samo ako ste mu je dali.", price: "od 490€", href: "/usluge/voice" },
      { title: "Sajt koji dovodi pozive", body: "Usluge, područje na kom radite, slike radova i dugme za poziv. Spreman za Google pretragu.", price: "od 350€", href: "/usluge/websites" },
      { title: "Evidencija naloga", body: "Radni nalozi, klijenti i delovi na jednom mestu, umesto u svesci i Excelu.", price: "od 1.500€", href: "/usluge/enterprise" },
    ],
    proof: {
      label: "Probajte sami",
      title: "Pozovite asistenta iz pregledača",
      body: "Čujte kako razume srpski i kako potvrđuje ono što je upisao.",
      href: "#demo",
      cta: "Čujte asistenta uživo",
    },
    demoNote: "Demo je izmišljena picerija. Kod vas bi isti asistent, umesto porudžbine, zapisao kvar, adresu i termin.",
    faq: [
      { question: "Da li moram da menjam broj telefona?", answer: "Ne. Možete da preusmerite pozive sa svog broja, na primer samo kad se ne javite ili kad ste zauzeti. Možete i da uzmete nov broj samo za asistenta." },
      { question: "Šta ako je hitno?", answer: "Vi odredite šta je hitno, na primer pukla cev ili auto koji stoji na putu. Asistent to označi u poruci koju vam pošalje, da znate koga prvo da pozovete. Poziv ne prebacuje uživo." },
      { question: "Imam malo poziva. Da li mi se isplati?", answer: "Možda ne. Ako propustite dva-tri poziva nedeljno, gotov servis sa manjom pretplatom je jeftiniji. Ako propuštate pozive svaki dan ili vam trebaju nalozi u vašem programu, vredi da razgovaramo." },
      { question: "Koliko košta?", answer: "Izrada je 490 evra, sa uključenim probnim mesecom. Mesečno birate: Mali paket je 129 evra sa 300 minuta razgovora, a Veliki 249 evra sa 1.000 minuta. Ako potrošnju plaćate direktno, moj deo je 119 evra." },
    ],
    trialService: "asistent",
    phone: true,
  },
  {
    slug: "skole-jezika",
    name: "Škole jezika",
    metaTitle: "Sajt i onlajn platforma za škole jezika",
    metaDescription:
      "Sajt koji dovodi upise, platforma za kurseve i zakazivanje časova, AI asistent za pitanja roditelja i polaznika. Primer: Spiko Edu — platforma za 3 nedelje.",
    eyebrow: "Za škole jezika",
    title: "Upisi, raspored i plaćanja —",
    accent: "na jednom mestu.",
    subtitle:
      "Sajt koji dovodi upise, platforma na kojoj polaznici uče i sami zakazuju časove, i asistent koji odgovara na pitanja i kad je škola zatvorena.",
    pains: [
      { title: "Upisi preko poruka", body: "Pitanja o terminima, nivoima i cenama stižu na Instagram, Viber i telefon — i na ista pitanja odgovarate po ceo dan." },
      { title: "Raspored u Excelu i u glavi", body: "Ko je kod kog nastavnika, kad je slobodan termin, ko je platio — sve se vodi ručno i sve zavisi od vas." },
      { title: "Pitanja posle radnog vremena", body: "Roditelji i polaznici pišu uveče. Ko ne dobije odgovor do sutra, često se upiše na drugo mesto." },
    ],
    solutions: [
      { title: "Sajt škole", body: "Kursevi, nivoi, cene i utisci polaznika, uz prijavu za besplatnu konsultaciju.", price: "od 850€", href: "/usluge/websites" },
      { title: "Onlajn platforma", body: "Kursevi i vežbe koje škola sama pravi, nalozi polaznika, zakazivanje časova sa Zoom-om, plaćanje karticom.", price: "od 1.500€", href: "/usluge/enterprise" },
      { title: "AI asistent za upite", body: "Odgovara o terminima, nivoima i cenama iz vaših podataka i šalje vam kontakt zainteresovanih.", price: "od 450€", href: "/usluge/chatbot" },
    ],
    proof: {
      label: "Primer iz prakse",
      title: "Spiko Edu: sajt za 5 dana, platforma za 3 nedelje",
      body: "Škola nemačkog i engleskog iz Bačke Palanke danas upisuje polaznike preko sajta, a nastavu, vežbe i zakazivanje časova vodi na sopstvenoj platformi.",
      href: "/radovi/spiko-edu",
      cta: "Pogledajte studiju slučaja",
    },
    trialService: "sajt",
  },
  {
    slug: "saloni",
    name: "Saloni i frizeri",
    metaTitle: "Sajt, online zakazivanje i AI asistent za salone",
    metaDescription:
      "Online zakazivanje, sajt sa cenovnikom i asistent koji se javlja na telefon dok radite sa mušterijom. Za frizerske, kozmetičke i salone lepote.",
    eyebrow: "Za salone i frizere",
    title: "Dok radite sa mušterijom,",
    accent: "termini se zakazuju sami.",
    subtitle:
      "Sajt sa cenovnikom i online zakazivanjem, i asistent koji se javlja na telefon kad vi ne možete — na srpskom, u ime vašeg salona.",
    pains: [
      { title: "Telefon zvoni dok radite", body: "Ruke su vam zauzete, mušterija je u stolici. Ko ne dobije odgovor, zove sledeći salon." },
      { title: "Dopisivanje za jedan termin", body: "Pet poruka na Instagramu da bi se dogovorio jedan termin — posle radnog vremena, u pauzi, uveče." },
      { title: "Zaboravljeni termini", body: "Mušterija zaboravi da dođe, a vi ste taj termin već odbili nekom drugom." },
    ],
    solutions: [
      { title: "Sajt sa online zakazivanjem", body: "Usluge, cene i slobodni termini — mušterija sama izabere i zakaže, i danju i noću.", price: "od 850€", href: "/usluge/websites" },
      { title: "Asistent na telefonu", body: "Javlja se u ime salona, kaže cenu i zakaže termin. Kad ne može da reši, zabeleži ko je zvao da mu se javite.", price: "od 490€", href: "/usluge/voice" },
      { title: "Asistent na sajtu", body: "Odgovara na pitanja o uslugama i cenama i uzima kontakt kad vi ne stižete.", price: "od 450€", href: "/usluge/chatbot" },
    ],
    proof: {
      label: "Probajte sami",
      title: "Pričajte sa asistentom — sada, iz browsera",
      body: "Na stranici o asistentu na telefonu možete da razgovarate sa pravim asistentom i čujete kako bi zvučao u vašem salonu.",
      href: "/usluge/voice#demo",
      cta: "Probajte asistenta uživo",
    },
    trialService: "asistent",
  },
];

export const getNiche = (slug: string) => niches.find((n) => n.slug === slug);
