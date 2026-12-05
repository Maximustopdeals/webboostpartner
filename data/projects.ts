export interface Project {
  slug: string;
  name: string;
  url: string;
  tagline: string;
  resultMetric: string;
  image: string;
  testimonial?: {
    quote: string;
    author: string;
    role: string;
  };
  pageSpeed?: {
    measuredAt: string;
    mobile: {
      performance: number;
      accessibility: number;
      bestPractices: number;
      seo: number;
    };
    desktop: {
      performance: number;
      accessibility: number;
      bestPractices: number;
      seo: number;
    };
  };
  isDemo?: boolean;
}

export const projects: Project[] = [
  {
    slug: "de-islamitische-kraamzorg",
    name: "De Islamitische Kraamzorg",
    url: "https://www.deislamitischekraamzorg.nl/",
    tagline:
      "Een warme, toegankelijke website voor persoonlijke islamitische kraamzorg in Utrecht en omgeving. De vormgeving en inhoud sluiten aan bij de persoonlijke benadering van de praktijk.",
    resultMetric: "Websiteontwerp en presentatie van de praktijk",
    image: "/images/portfolio/Schermafbeelding-deislamitische-kraamzorg.webp",
    testimonial: {
      quote:
        "De nieuwe website straalt precies de warmte, rust en professionaliteit uit die wij als Islamitische kraamzorg willen bieden. Aanstaande ouders weten ons nu veel gemakkelijker te vinden.",
      author: "Nadia",
      role: "Eigenaresse, De Islamitische Kraamzorg",
    },
  },
  {
    slug: "kraamzorg-t-gouden-hartje",
    name: "Kraamzorg 'T Gouden Hartje",
    url: "https://www.kraamzorg-tgoudenhartje.nl/",
    tagline:
      "Een warm en persoonlijk platform voor kraamzorg. De website brengt rust, vertrouwen en de persoonlijke benadering van de praktijk samen.",
    resultMetric: "Websiteontwerp en gebruiksvriendelijke structuur",
    image: "/images/portfolio/Kraamzorg-tgoudenhartje-hero.jpg",
    testimonial: {
      quote:
        "Als kraamverzorgende wil ik dat ouders zich direct op hun gemak voelen. De nieuwe website straalt precies die warmte en rust uit die ik in mijn praktijk breng. Ik word nu veel beter gevonden door gezinnen in Almere en kan mijn verhaal op een prachtige manier vertellen.",
      author: "Hanan",
      role: "Eigenaresse, Kraamzorg 'T Gouden Hartje",
    },
  },
  {
    slug: "marleys-kraamzorg",
    name: "Marley's Kraamzorg",
    url: "https://www.marleyskraamzorg.nl/",
    tagline:
      "Een maatwerkwebsite met een warme, betrouwbare uitstraling en een overzichtelijke aanmeldroute voor aanstaande ouders.",
    resultMetric: "Maatwerkwebsite met gebruiksvriendelijke aanmeldroute",
    image: "/images/portfolio/marleyskraamzorg-hero.jpg",
    testimonial: {
      quote:
        "Ik ben ontzettend blij met mijn nieuwe website. Het geeft precies de warme, persoonlijke uitstraling die ik wilde. Klanten vinden mij nu veel makkelijker online en de site voelt echt als een verlengstuk van mijn praktijk.",
      author: "Lisa",
      role: "Oprichter, Marley's Kraamzorg",
    },
    pageSpeed: {
      measuredAt: "5 december 2026",
      mobile: {
        performance: 99,
        accessibility: 96,
        bestPractices: 100,
        seo: 100,
      },
      desktop: {
        performance: 100,
        accessibility: 96,
        bestPractices: 100,
        seo: 100,
      },
    },
  },
  {
    slug: "dtg-cleaning",
    name: "D.T.G. Cleaning",
    url: "https://dtgcleaning.nl/",
    tagline:
      "Een moderne website voor een schoonmaakbedrijf, met aandacht voor de verschillende diensten, het werkgebied en een duidelijke route naar een offerteaanvraag.",
    resultMetric: "Website voor schoonmaakdiensten en offerteaanvragen",
    image: "/images/portfolio/dtg-cleaning.jpg",
    testimonial: {
      quote:
        "De nieuwe website is een enorme sprong vooruit. Hij laadt razendsnel en ziet er professioneel uit. Ik krijg nu veel meer aanvragen via de site.",
      author: "Dominique",
      role: "Eigenaar, D.T.G. Cleaning",
    },
  },
  {
    slug: "autorijschool-valberg",
    name: "Autorijschool Valberg",
    url: "https://autorijschoolvalberg.nl/",
    tagline:
      "Een overzichtelijke website met duidelijke informatie over rijlessen en laagdrempelige mogelijkheden om contact op te nemen.",
    resultMetric: "Websiteontwerp en informatie over rijlessen",
    image: "/images/portfolio/valberg.jpg",
    testimonial: {
      quote:
        "De website is modern, overzichtelijk en trekt precies de juiste doelgroep aan. Het aantal aanmeldingen via de site is flink gestegen.",
      author: "Roy",
      role: "Eigenaar, Autorijschool Valberg",
    },
  },
  {
    slug: "luxe-webshop",
    name: "Luxe Webshop",
    url: "https://luxe-webshop.vercel.app/",
    tagline:
      "Een concept voor een hoogwaardige webshop, met een verzorgd ontwerp en een overzichtelijk bestelproces.",
    resultMetric: "Conceptontwerp voor een maatwerkwebshop",
    image: "/images/portfolio/luxe-webshop.jpg",
    isDemo: true,
  },
  {
    slug: "inas-kraamzorg",
    name: "Inas Kraamzorg",
    url: "https://inaskraamzorg.nl/",
    tagline:
      "Een website voor kraamzorg met meertalige informatie en een overzichtelijke structuur die prettig werkt op mobiele apparaten.",
    resultMetric: "Meertalige website en mobiele presentatie",
    image: "/images/portfolio/inas.jpg",
    testimonial: {
      quote:
        "De website straalt precies de warmte en professionaliteit uit die bij mijn praktijk past. Ik merk dat aanstaande ouders mij nu makkelijker weten te vinden.",
      author: "Fatima",
      role: "Oprichter, Inas Kraamzorg",
    },
  },
  {
    slug: "cindys-kraamzorg",
    name: "Cindy's Kraamzorg",
    url: "https://cindyskraamzorg.nl/",
    tagline:
      "Een bestaande website is gemoderniseerd met een vernieuwde uitstraling, nieuwe fotografie en een bijgewerkte technische basis.",
    resultMetric: "Modernisering en technische vernieuwing",
    image: "/images/portfolio/cindys-kraamzorg.jpg",
    testimonial: {
      quote:
        "Volgens mij werkt de nieuwe website en de foto's goed. Ik krijg zoveel aanmeldingen, dus ontzettend bedankt daarvoor!",
      author: "Cindy",
      role: "Eigenaresse, Cindy's Kraamzorg",
    },
  },
  {
    slug: "kraamzorg-t-gouden-wiegje",
    name: "Kraamzorg 't Gouden Wiegje",
    url: "https://kraamzorgtgoudenwiegje.nl/",
    tagline:
      "Een warme, rustgevende website die de persoonlijke kraamzorg van Vania weerspiegelt en aanstaande ouders een vertrouwd gevoel geeft.",
    resultMetric: "Websitevernieuwing en technische optimalisatie",
    image: "/images/portfolio/Schermafbeelding -kraamzorgtgoudenwiegje.webp",
    testimonial: {
      quote:
        "Ik ben ontzettend dankbaar voor het resultaat! De website voelt precies zoals mijn kraamzorg: warm, rustig en professioneel. Het verschil in snelheid is enorm; waar de site eerst traag was, scoren we nu fantastische PageSpeed-cijfers (95 mobiel en zelfs een perfecte 100 op desktop) met een perfecte 100 voor SEO. Aanstaande ouders vinden mij nu veel sneller en makkelijker online. Echt een gouden samenwerking!",
      author: "Vania",
      role: "Eigenaresse, Kraamzorg 't Gouden Wiegje",
    },
    pageSpeed: {
      measuredAt: "5 december 2026",
      mobile: {
        performance: 100,
        accessibility: 100,
        bestPractices: 100,
        seo: 100,
      },
      desktop: {
        performance: 100,
        accessibility: 100,
        bestPractices: 100,
        seo: 100,
      },
    },
  },
];