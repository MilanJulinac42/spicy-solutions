import messages from "../../messages/sr.json";

type Faq = Record<string, { question?: string; answer?: string }>;
type Messages = {
  Services?: Record<string, { detail?: { faq?: Faq } } | undefined>;
};

// Structured data builders (JSON-LD / schema.org).
// Renders as <script type="application/ld+json"> in layouts so Google can
// surface rich results (knowledge panel, sitelinks, FAQ accordion).

const SITE_URL = "https://www.solveradev.rs";
const LOGO_URL = `${SITE_URL}/logo.png`;

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}#organization`,
  name: "Solvera",
  alternateName: "Solvera Dev",
  url: SITE_URL,
  logo: {
    "@type": "ImageObject",
    url: LOGO_URL,
    width: 512,
    height: 512,
  },
  image: LOGO_URL,
  description:
    "Solvera pravi AI telefonske asistente na srpskom koji primaju porudžbine i zakazuju termine, kao i sajtove, poslovne sisteme i AI automatizaciju. Direktan rad sa inženjerom.",
  email: "info@solveradev.rs",
  telephone: "+381638384196",
  // Registered entity, not the marketing address. The seat is Bačka Palanka
  // and the work is sold in Novi Sad — areaServed below carries the second.
  legalName: "Milan Julinac PR Računarsko programiranje JM-IT Bačka Palanka",
  taxID: "115285099",
  vatID: "115285099",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Kralja Petra I 77",
    addressLocality: "Bačka Palanka",
    addressCountry: "RS",
  },
  areaServed: ["RS", "ME", "BA", "HR", "SI", "MK"],
  sameAs: [
    "https://github.com/MilanJulinac42",
    "https://www.linkedin.com/in/milanjulinac/",
    "https://www.instagram.com/solveradev.rs/",
  ],
  founder: {
    "@type": "Person",
    name: "Milan Julinac",
  },
  knowsAbout: [
    "AI chatbot development",
    "RAG",
    "OpenAI",
    "Anthropic Claude",
    "Voice AI agents",
    "Twilio",
    "LiveKit",
    "ElevenLabs",
    "OpenAI Realtime",
    "AI integrations",
    "LangChain",
    "Next.js",
    "React",
    "TypeScript",
    "Node.js",
    "Python",
    "Custom business software",
  ],
};

export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}#localbusiness`,
  name: "Solvera",
  image: LOGO_URL,
  url: SITE_URL,
  email: "info@solveradev.rs",
  telephone: "+381638384196",
  priceRange: "€€",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Novi Sad",
    addressRegion: "Vojvodina",
    postalCode: "21000",
    addressCountry: "RS",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 45.2671,
    longitude: 19.8335,
  },
  areaServed: [
    { "@type": "Country", name: "Srbija" },
    { "@type": "Country", name: "Crna Gora" },
    { "@type": "Country", name: "Bosna i Hercegovina" },
    { "@type": "Country", name: "Hrvatska" },
    { "@type": "Country", name: "Slovenija" },
    { "@type": "Country", name: "Severna Makedonija" },
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
  ],
  founder: { "@id": `${SITE_URL}#organization` },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "AI usluge za srpske firme",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "AI Chatbot za sajt" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "AI telefonski asistent na srpskom" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "AI automatizacija" },
      },
    ],
  },
  sameAs: [
    "https://github.com/MilanJulinac42",
    "https://www.linkedin.com/in/milanjulinac/",
    "https://www.instagram.com/solveradev.rs/",
  ],
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}#website`,
  url: SITE_URL,
  name: "Solvera",
  description: "Vi vodite biznis, ja brinem o tehnologiji",
  inLanguage: "sr-RS",
  publisher: { "@id": `${SITE_URL}#organization` },
};

// --- Service schemas (one per /usluge/[slug] page) ---------------------------

type ServiceSlug =
  | "chatbot"
  | "voice"
  | "aiIntegrations"
  | "websites"
  | "enterprise";

const SERVICE_DATA: Record<
  ServiceSlug,
  { name: string; description: string; serviceType: string }
> = {
  chatbot: {
    name: "AI Chatbot za sajt",
    description:
      "RAG chatbot integrisan sa vašom bazom znanja — odgovara 24/7 na osnovu vaših dokumenata, kvalifikuje upite i hvata leadove. Srpski i engleski.",
    serviceType: "AI chatbot development",
  },
  voice: {
    name: "AI telefonski asistent",
    description:
      "Asistent koji se javlja na telefon na srpskom: prima porudžbine, zakazuje termine, odgovara na pitanja i beleži ko treba da bude pozvan.",
    serviceType: "Voice AI agent development",
  },
  aiIntegrations: {
    name: "AI automatizacija",
    description:
      "Konkretne AI automatizacije za vaš proces — obrada dokumenata, klasifikacija mejlova, sumarizacija, agentski tokovi sa tool use.",
    serviceType: "Custom AI integration",
  },
  websites: {
    name: "Sajtovi i web aplikacije",
    description:
      "Brzi, moderni sajtovi u Next.js i React-u. Fiksna cena, lansiranje za 1-3 nedelje, održavanje posle isporuke.",
    serviceType: "Web development",
  },
  enterprise: {
    name: "Poslovni sistemi",
    description:
      "Custom poslovni softver — interni sistemi, dashboard-i, integracije. Često se gradi oko AI sloja kao temelja procesa.",
    serviceType: "Custom business software development",
  },
};

export function serviceSchema(slug: string) {
  const data = SERVICE_DATA[slug as ServiceSlug];
  if (!data) return null;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: data.name,
    serviceType: data.serviceType,
    description: data.description,
    url: `${SITE_URL}/usluge/${slug}`,
    provider: { "@id": `${SITE_URL}#organization` },
    areaServed: ["RS", "ME", "BA", "HR", "SI", "MK"],
    offers: {
      "@type": "Offer",
      priceCurrency: "EUR",
      availability: "https://schema.org/InStock",
      url: `${SITE_URL}/zapocni-projekat`,
    },
  };
}

// --- FAQPage (mirrors Process.faq in messages/sr.json) -----------------------

export const faqPageSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Kako počinje saradnja?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Pošaljete zahtev preko dugmeta „Započnite projekat“ ili kontakt forme. U roku od 24 sata javljam se sa terminom za besplatan uvodni razgovor (oko 30 minuta). Posle razgovora dobijate pisanu ponudu sa fiksnom cenom i rokom.",
      },
    },
    {
      "@type": "Question",
      name: "Kako se plaća?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Pola cene na početku, pola pre puštanja u rad. Za poslove preko 2.000 evra plaćanje se deli na tri dela. Može preko računa (firma na firmu) ili karticom. Telefonski asistent se plaća drugačije: izrada pre početka, a mesečni paket unapred. Tačni iznosi su na stranici Cene.",
      },
    },
    {
      "@type": "Question",
      name: "Šta ako poželim izmene tokom rada?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Manje izmene (tekst, boje, raspored elemenata) su uključene u cenu. Za veće izmene (nove funkcionalnosti) dajem procenu dodatnog vremena i cene — vi odlučujete da li se radi ili ne.",
      },
    },
    {
      "@type": "Question",
      name: "Šta ako dođe do kašnjenja?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Ako kasnim ja — rokovi su fiksni i dodatni trošak ide na moj račun. Ako kasnimo zbog čekanja na vaš sadržaj ili odobrenje, dogovaramo novi termin. U svakom trenutku tačno znate gde smo i zašto.",
      },
    },
    {
      "@type": "Question",
      name: "Šta se dešava nakon puštanja u rad?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Prvih 30 dana — besplatno ispravljanje grešaka. Posle toga birate: mesečni paket održavanja (fiksna cena) ili rad po potrebi (po satu ili po zadatku). Kod i serveri su vaši — možete da nastavite sami ili sa drugim timom kad god poželite.",
      },
    },
  ],
};

// --- FAQPage per service ------------------------------------------------------

/**
 * Built from the same copy the page renders, so the markup can't drift from
 * what a visitor sees — which is what Google requires of FAQ rich results.
 */
export function serviceFaqSchema(slug: string) {
  const service = (messages as Messages).Services?.[slug];
  const faq = service?.detail?.faq;
  if (!faq) return null;

  const mainEntity = Object.values(faq)
    .filter((q) => q?.question && q?.answer)
    .map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: { "@type": "Answer", text: q.answer },
    }));

  if (mainEntity.length === 0) return null;

  return { "@context": "https://schema.org", "@type": "FAQPage", mainEntity };
}

// --- BlogPosting (one per /blog/[slug]) --------------------------------------

export function articleSchema(post: {
  slug: string;
  title: string;
  description: string;
  date: string;
  author: string;
  cover?: string;
}) {
  const url = `${SITE_URL}/blog/${post.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: "sr-RS",
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    image: post.cover ? `${SITE_URL}${post.cover}` : LOGO_URL,
    author: {
      "@type": "Person",
      name: post.author,
      url: `${SITE_URL}/o-solveri`,
    },
    publisher: { "@id": `${SITE_URL}#organization` },
  };
}

// --- BreadcrumbList ----------------------------------------------------------

/**
 * Breadcrumb trail for a page. Pass items in order, root first, each with a
 * path relative to the site root (e.g. "/blog").
 */
export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

// --- FAQPage (generic builder for any page with Q&A content) -----------------

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

/**
 * Helper to render a JSON-LD object as a string suitable for
 * `dangerouslySetInnerHTML`. Strips </script> safely (defense in depth).
 */
export function jsonLdString(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
