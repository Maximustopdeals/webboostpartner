export type ProjectCategory = "kraamzorg" | "overig";

export interface Project {
  slug: string;
  name: string;
  url: string;
  category: ProjectCategory;
  categoryLabel: string;
  headline: string;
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
    slug: "marleys-kraamzorg",
    name: "Marley's Kraamzorg",
    url: "https://www.marleyskraamzorg.nl/",
    category: "kraamzorg",
    categoryLabel: "Kraamzorg",
    headline: "Een aanmeldroute die aanstaande ouders stap voor stap meeneemt",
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
    slug: "kraamzorg-t-gouden-wiegje",
    name: "Kraamzorg 't Gouden Wiegje",
    url: "https://kraamzorgtgoudenwiegje.nl/",
    category: "kraamzorg",
    categoryLabel: "Kraamzorg",
    headline: "Een bestaande website vernieuwd en technisch geoptimaliseerd",
    tagline:
      "Een websitevernieuwing die de persoonlijke uitstraling van de praktijk combineert met een sterk verbeterde technische basis.",
    resultMetric: "Websitevernieuwing en technische optimalisatie",
    image: "/images/portfolio/Schermafbeelding -kraamzorgtgoudenwiegje.webp",
    testimonial: {
      quote:
        "Mijn oude WordPress-website was traag en voelde niet meer als mijn praktijk. Sinds de overstap naar een nieuwe website in Next.js is het verschil dag en nacht: alles laadt razendsnel en de site straalt precies de warmte en rust uit die ik ook in mijn kraamzorg bied. Het mooiste resultaat? Ik word veel beter gevonden in Google en krijg merkbaar meer kraamzorgaanvragen binnen via de website. Echt een gouden samenwerking!",
      author: "Vania",
      role: "Eigenaresse, Kraamzorg 't Gouden Wiegje",
    },
    pageSpeed: {
      measuredAt: "16 december 2026",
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
  {
    slug: "dtg-cleaning",
    name: "D.T.G. Cleaning",
    url: "https://dtgcleaning.nl/",
    category: "overig",
    categoryLabel: "Schoonmaak",
    headline: "Een duidelijke route van schoonmaakdienst naar offerteaanvraag",
    tagline:
      "Een moderne website met overzichtelijke informatie over de verschillende diensten, het werkgebied en de mogelijkheden om een offerte aan te vragen.",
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
    category: "overig",
    categoryLabel: "Rijlessen",
    headline: "Duidelijke informatie en een lage drempel om contact op te nemen",
    tagline:
      "Een overzichtelijke website waarop toekomstige leerlingen snel informatie over rijlessen vinden en eenvoudig contact kunnen opnemen.",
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
    slug: "kraamzorg-t-gouden-hartje",
    name: "Kraamzorg 'T Gouden Hartje",
    url: "https://www.kraamzorg-tgoudenhartje.nl/",
    category: "kraamzorg",
    categoryLabel: "Kraamzorg",
    headline: "Een persoonlijk verhaal voor gezinnen in Almere",
    tagline:
      "Een persoonlijk platform waarin de praktijk haar eigen verhaal vertelt en aanstaande ouders informatie vinden over de aangeboden kraamzorg.",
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
    slug: "de-islamitische-kraamzorg",
    name: "De Islamitische Kraamzorg",
    url: "https://www.deislamitischekraamzorg.nl/",
    category: "kraamzorg",
    categoryLabel: "Kraamzorg",
    headline: "Een website die aansluit bij geloof en persoonlijke benadering",
    tagline:
      "Een toegankelijke website voor islamitische kraamzorg in Utrecht en omgeving, waarin vormgeving en inhoud passen bij de persoonlijke aanpak van de praktijk.",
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
    slug: "inas-kraamzorg",
    name: "Inas Kraamzorg",
    url: "https://inaskraamzorg.nl/",
    category: "kraamzorg",
    categoryLabel: "Kraamzorg",
    headline: "Meertalige informatie die prettig werkt op mobiele apparaten",
    tagline:
      "Een website voor kraamzorg met informatie in meerdere talen en een overzichtelijke structuur die ook op mobiele apparaten prettig werkt.",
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
    category: "kraamzorg",
    categoryLabel: "Kraamzorg",
    headline: "Een bestaande website gemoderniseerd met nieuwe fotografie",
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
    slug: "luxe-webshop",
    name: "Luxe Webshop",
    url: "https://luxe-webshop.vercel.app/",
    category: "overig",
    categoryLabel: "Webshopconcept",
    headline: "Een conceptontwerp voor een exclusieve webshop",
    tagline:
      "Een concept voor een hoogwaardige webshop, met een verzorgd ontwerp en een overzichtelijk bestelproces. Dit is een conceptontwerp en geen gerealiseerd klantproject.",
    resultMetric: "Conceptontwerp voor een maatwerkwebshop",
    image: "/images/portfolio/luxe-webshop.jpg",
    isDemo: true,
  },
];
