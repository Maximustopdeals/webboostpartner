import Link from "next/link";
import {
  ArrowRight,
  Check,
  Clock3,
  Code2,
  Gauge,
  MessageCircle,
  Monitor,
  Search,
  ShieldCheck,
  Smartphone,
  Target,
} from "lucide-react";
import type { Metadata } from "next";

import FAQ from "@/components/FAQ";
import CTASection from "@/components/CTASection";

const pageUrl =
  "https://www.webboostpartner.nl/website-laten-maken-rotterdam";

export const metadata: Metadata = {
  title: "Website laten maken Rotterdam | WebBoost Partner",
  description:
    "Een website laten maken in Rotterdam die bij uw onderneming past? Ik ontwerp en bouw professionele websites op maat. Persoonlijk contact en een duidelijke prijs vooraf.",
  keywords: [
    "website laten maken Rotterdam",
    "websitebouwer Rotterdam",
    "webdesign Rotterdam",
    "professionele website Rotterdam",
    "website vernieuwen Rotterdam",
    "website bouwen Rotterdam",
    "website laten maken zzp",
    "website laten maken mkb",
  ],
  alternates: {
    canonical: "/website-laten-maken-rotterdam",
  },
  openGraph: {
    title: "Website laten maken Rotterdam | WebBoost Partner",
    description:
      "Een professionele website die past bij uw onderneming. Persoonlijk contact, maatwerk met Next.js en duidelijke afspraken.",
    url: pageUrl,
    siteName: "WebBoost Partner",
    locale: "nl_NL",
    type: "website",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Een professionele website laten maken in Rotterdam bij WebBoost Partner",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Website laten maken Rotterdam | WebBoost Partner",
    description:
      "Een professionele website voor uw onderneming. Maatwerk, persoonlijk contact en duidelijke afspraken.",
    images: ["/og.jpg"],
  },
};

const faqs = [
  {
    q: "Wat kost een website laten maken in Rotterdam?",
    a: "Een professionele website laten maken bij WebBoost Partner kan vanaf € 1.950 excl. btw. De uiteindelijke prijs hangt af van het aantal pagina's, het ontwerp en de gewenste functionaliteiten. U ontvangt vooraf een duidelijke offerte met een vaste prijs. Zo weet u precies welke werkzaamheden u kunt verwachten en waar u aan toe bent.",
  },
  {
    q: "Hoe lang duurt het bouwen van een website?",
    a: "Voor veel reguliere websiteprojecten reken ik op ongeveer 2 tot 4 weken. De exacte doorlooptijd hangt af van de omvang van de website, de gewenste functionaliteiten en het moment waarop de teksten en afbeeldingen beschikbaar zijn. Vooraf bespreken we een realistische planning.",
  },
  {
    q: "Moet ik zelf teksten en foto's aanleveren?",
    a: "Ja. U levert de teksten en foto's voor uw website aan. Ik help met de structuur, het ontwerp, de plaatsing van de inhoud en de technische optimalisatie. Heeft u hulp nodig bij het schrijven of uitgebreid aanpassen van teksten? Dan bespreken we vooraf wat daarvoor nodig is.",
  },
  {
    q: "Krijg ik de broncode van mijn website?",
    a: "Ja. Ik lever de website op met de bijbehorende broncode in een eigen Git-repository. U bent daardoor niet afhankelijk van een gesloten websiteplatform. U kunt de code zelf beheren, door een andere ontwikkelaar laten aanpassen of op een andere geschikte omgeving laten hosten.",
  },
  {
    q: "Is SEO inbegrepen bij een nieuwe website?",
    a: "Technische SEO is een standaard onderdeel van de websites die ik bouw. Denk aan een logische paginastructuur, metadata, semantische HTML, een sitemap en aandacht voor Core Web Vitals. Uitgebreide SEO-content, lokale SEO en doorlopende optimalisatie zijn aanvullende werkzaamheden waarvoor we aparte afspraken maken.",
  },
  {
    q: "Kan ik ook mijn bestaande WordPress-website laten verbeteren?",
    a: "Ja. Soms is het voldoende om een bestaande website te verbeteren. In andere situaties kan een overstap naar Next.js interessant zijn. Ik kijk eerst naar uw huidige website, wensen en budget. Daarna bespreek ik eerlijk welke aanpak het meest geschikt is. Lees ook mijn uitleg over WordPress naar Next.js.",
  },
  {
    q: "Waarom bouwt u websites met Next.js?",
    a: "Met Next.js kan ik veel controle houden over de techniek, prestaties en opbouw van een website. Dat biedt mogelijkheden voor een snelle, goed gestructureerde en uitbreidbare website. WordPress kan voor bepaalde projecten nog steeds een goede keuze zijn. De beste oplossing hangt af van uw wensen en de manier waarop u uw website wilt gebruiken.",
  },
  {
    q: "Kan mijn website gegarandeerd hoog in Google komen?",
    a: "Nee. Niemand kan een bepaalde positie in Google eerlijk garanderen. Ik zorg wel voor een goede technische SEO-basis, een logische structuur en een website die klaar is voor verdere inhoudelijke optimalisatie. Uw uiteindelijke vindbaarheid hangt ook af van de concurrentie, de inhoud, de markt en de ontwikkeling van Google.",
  },
  {
    q: "Werkt WebBoost Partner ook buiten Rotterdam?",
    a: "Ja. Ik werk voor ondernemers in heel Nederland, met een sterke focus op Rotterdam en omgeving. Denk aan Capelle aan den IJssel, Krimpen aan den IJssel, Ridderkerk, Barendrecht en Schiedam. Een kennismaking kan online plaatsvinden of, indien gewenst, op locatie.",
  },
];

const benefits = [
  {
    icon: Target,
    title: "Een website met een duidelijk doel",
    description:
      "Uw bezoekers moeten snel begrijpen wat u aanbiedt en waarom uw onderneming bij hen past. Daarom beginnen we bij uw bedrijf, doelgroep en ambities.",
  },
  {
    icon: Smartphone,
    title: "Een prettige ervaring op ieder scherm",
    description:
      "Uw website wordt zorgvuldig opgebouwd voor mobiel, tablet en desktop. Bezoekers kunnen de informatie vinden en contact opnemen, ongeacht hun apparaat.",
  },
  {
    icon: Gauge,
    title: "Aandacht voor snelheid en techniek",
    description:
      "Een overzichtelijke codebasis en gerichte optimalisatie helpen om uw website vlot en betrouwbaar te laten werken.",
  },
  {
    icon: Search,
    title: "Een goede basis voor vindbaarheid",
    description:
      "Ik besteed aandacht aan paginastructuur, metadata, semantische HTML en technische SEO. Zo krijgt uw website een goede basis voor verdere groei in Google.",
  },
  {
    icon: MessageCircle,
    title: "Rechtstreeks contact",
    description:
      "U bespreekt uw wensen direct met de persoon die uw website ontwerpt en bouwt. Dat houdt de communicatie persoonlijk en overzichtelijk.",
  },
  {
    icon: ShieldCheck,
    title: "Duidelijkheid over kosten en eigendom",
    description:
      "U ontvangt vooraf een offerte met een vaste prijs. Na oplevering krijgt u de broncode in een eigen Git-repository.",
  },
];

const steps = [
  {
    number: "01",
    title: "Kennismaken en plannen",
    description:
      "We bespreken uw onderneming, doelgroep, wensen en doelen. Welke informatie moet uw website overbrengen en wat moeten bezoekers kunnen doen? Op basis daarvan ontvangt u een voorstel met werkzaamheden, prijs en planning.",
  },
  {
    number: "02",
    title: "Ontwerp en inhoud",
    description:
      "Ik vertaal de afspraken naar een passende structuur en een ontwerp dat aansluit bij uw onderneming. U levert de teksten en afbeeldingen aan; ik zorg voor een heldere indeling en verzorgde presentatie.",
  },
  {
    number: "03",
    title: "Bouwen en controleren",
    description:
      "Ik bouw de website met Next.js en controleer de werking op verschillende schermformaten. Daarbij besteed ik aandacht aan gebruiksvriendelijkheid, snelheid, technische SEO en de contactmogelijkheden.",
  },
  {
    number: "04",
    title: "Opleveren en verder",
    description:
      "Na de laatste controles bespreken we de oplevering. U ontvangt de broncode en krijgt uitleg over de gemaakte website. Eventuele vervolgstappen, zoals onderhoud of aanvullende optimalisatie, bespreken we afzonderlijk.",
  },
];

const nextBenefits = [
  {
    icon: Gauge,
    title: "Gericht gebouwd voor prestaties",
    description:
      "De opbouw en code kunnen nauwkeurig worden afgestemd op de inhoud en functies die uw website nodig heeft.",
  },
  {
    icon: Code2,
    title: "Minder afhankelijk van plugins",
    description:
      "Functionaliteiten kunnen gericht worden ontwikkeld. Daardoor is niet voor iedere uitbreiding een extra plugin nodig.",
  },
  {
    icon: Monitor,
    title: "Ruimte om mee te groeien",
    description:
      "Nieuwe diensten, pagina's en functies kunnen worden toegevoegd wanneer uw onderneming zich verder ontwikkelt.",
  },
];

export default function WebsiteRotterdamPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: "Website laten maken Rotterdam | WebBoost Partner",
        description:
          "Een professionele website laten maken in Rotterdam? WebBoost Partner ontwerpt en bouwt maatwerk websites voor ondernemers, met aandacht voor prestaties, gebruiksvriendelijkheid en technische SEO.",
        isPartOf: {
          "@id": "https://www.webboostpartner.nl/#website",
        },
        about: {
          "@id": "https://www.webboostpartner.nl/#organization",
        },
        mainEntity: {
          "@id": `${pageUrl}#service`,
        },
        inLanguage: "nl-NL",
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: "Website laten maken in Rotterdam",
        serviceType: "Webdesign en websiteontwikkeling",
        description:
          "Professionele maatwerk websites voor zzp en mkb in Rotterdam en omgeving. Met aandacht voor ontwerp, prestaties, gebruiksvriendelijkheid en technische SEO. Vanaf € 1.950 excl. btw.",
        provider: {
          "@id": "https://www.webboostpartner.nl/#organization",
        },
        areaServed: [
          {
            "@type": "City",
            name: "Rotterdam",
          },
          {
            "@type": "AdministrativeArea",
            name: "Rijnmond",
          },
          {
            "@type": "Country",
            name: "Nederland",
          },
        ],
        offers: {
          "@type": "Offer",
          priceCurrency: "EUR",
          price: "1950",
          description: "Website laten maken vanaf € 1.950 excl. btw",
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.a,
          },
        })),
      },
    ],
  };

  const safeJsonLd = JSON.stringify(jsonLd).replace(/</g, "\\u003c");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd }}
      />

      <main>
        {/* HERO */}
        <section className="relative overflow-hidden bg-background pb-20 pt-32 sm:pb-24 lg:flex lg:min-h-[calc(100svh-5rem)] lg:items-center lg:py-28">
          <div className="mx-auto grid w-full max-w-[1600px] grid-cols-1 items-center gap-14 px-6 lg:grid-cols-12 lg:gap-12 lg:px-10 2xl:px-12">
            <div className="lg:col-span-7">
              <p className="mb-6 font-sans text-xs font-bold uppercase tracking-[0.24em] text-brand">
                Website laten maken · Rotterdam en omgeving
              </p>

              <h1 className="max-w-4xl font-serif text-5xl leading-[1.04] tracking-tight text-foreground sm:text-6xl lg:text-7xl 2xl:text-8xl">
                Een website laten maken in{" "}
                <span className="italic text-brand">Rotterdam?</span>
              </h1>

              <p className="mt-8 max-w-2xl font-sans text-lg leading-relaxed text-foreground-muted sm:text-xl">
                Uw website moet laten zien waar uw onderneming voor staat.
                Ik ontwerp en bouw een professionele website die uw bedrijf
                herkenbaar presenteert, vertrouwen wekt en bezoekers uitnodigt
                om contact op te nemen.
              </p>

              <p className="mt-5 max-w-2xl font-sans text-base leading-relaxed text-foreground-muted">
                Geen standaardaanpak, maar een persoonlijk traject waarin we
                eerst kijken wat uw onderneming nodig heeft. Met maatwerk,
                duidelijke afspraken en rechtstreeks contact.
              </p>

              <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
                <Link
                  href="/contact?intent=advies"
                  className="inline-flex min-h-14 items-center justify-center gap-3 rounded-sm bg-brand px-7 py-4 font-sans text-sm font-semibold text-white shadow-soft transition-all duration-200 hover:bg-brand-hover hover:shadow-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
                >
                  Bespreek uw website
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>

                <Link
                  href="/pakketten"
                  className="inline-flex min-h-14 items-center justify-center gap-3 rounded-sm border border-border-subtle bg-background px-7 py-4 font-sans text-sm font-semibold text-foreground transition-colors duration-200 hover:border-brand/40 hover:bg-background-secondary"
                >
                  Bekijk pakketten en prijzen
                </Link>
              </div>

              <ul className="mt-10 flex flex-wrap gap-x-7 gap-y-3 font-sans text-sm text-foreground-muted">
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-brand" aria-hidden="true" />
                  Maatwerk met Next.js
                </li>
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-brand" aria-hidden="true" />
                  Technische SEO inbegrepen
                </li>
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-brand" aria-hidden="true" />
                  Vaste prijs vooraf
                </li>
              </ul>
            </div>

            <div className="relative lg:col-span-5">
              {/* Decoratieve cirkels achter het paneel */}
              <div className="pointer-events-none absolute right-0 top-0 h-40 w-40 translate-x-1/3 -translate-y-1/3 rounded-full border border-brand/10" />
              <div className="pointer-events-none absolute right-8 top-8 h-24 w-24 rounded-full border border-brand/10" />

              {/* Paneel met subtiel beeldmerk op de achtergrond */}
              <div className="relative isolate overflow-hidden border border-border-subtle bg-background-secondary p-7 sm:p-9 lg:p-10">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-[43%] z-0 -translate-x-1/2 -translate-y-1/2 select-none font-serif text-[clamp(18rem,28vw,25rem)] leading-none tracking-[-0.12em] text-brand/[0.07]"
                >
                  W
                </span>

                <div className="relative z-10">
                  <p className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-brand">
                    Een goede website begint met inzicht
                  </p>

                  <h2 className="mt-6 max-w-md font-serif text-3xl leading-tight tracking-tight text-foreground sm:text-4xl">
                    Eerst begrijpen. Dan gericht bouwen.
                  </h2>

                  <p className="mt-5 max-w-md font-sans text-base leading-relaxed text-foreground-muted">
                    Uw bedrijf, klanten en ambities vormen het vertrekpunt.
                    Vanuit dat inzicht bouwen we aan een website die bij uw
                    onderneming past.
                  </p>

                  <div className="mt-9 space-y-0">
                    {[
                      {
                        number: "01",
                        title: "Uw onderneming",
                        description: "Wat maakt uw bedrijf bijzonder?",
                      },
                      {
                        number: "02",
                        title: "Uw bezoekers",
                        description: "Wat moeten zij weten en kunnen doen?",
                      },
                      {
                        number: "03",
                        title: "Uw website",
                        description: "Een passende digitale presentatie.",
                      },
                    ].map((item, index) => (
                      <div
                        key={item.number}
                        className={`flex gap-5 py-5 ${
                          index !== 2 ? "border-b border-border-subtle" : ""
                        }`}
                      >
                        <span className="font-serif text-2xl italic text-brand/70">
                          {item.number}
                        </span>
                        <div>
                          <h3 className="font-sans text-sm font-semibold text-foreground">
                            {item.title}
                          </h3>
                          <p className="mt-1 font-sans text-sm leading-relaxed text-foreground-muted">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-brand/15 pt-6">
                    <span className="font-sans text-xs uppercase tracking-[0.16em] text-foreground-muted">
                      Vanaf € 1.950 excl. btw
                    </span>
                    <ArrowRight
                      size={20}
                      className="text-brand"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </div>

              <p className="relative z-10 mt-4 font-sans text-xs leading-relaxed text-foreground-muted">
                Voor ondernemers in Rotterdam, Rijnmond en de rest van
                Nederland.
              </p>
            </div>
          </div>
        </section>

        {/* HERKENBARE PROBLEMEN */}
        <section className="bg-background-secondary py-24 sm:py-28 lg:py-32">
          <div className="mx-auto w-full max-w-[1600px] px-6 lg:px-10 2xl:px-12">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <p className="mb-5 font-sans text-xs font-bold uppercase tracking-[0.22em] text-brand">
                  Herkenbaar?
                </p>
                <h2 className="max-w-xl font-serif text-4xl leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                  Uw onderneming groeit. Past uw website nog wel?
                </h2>
                <p className="mt-7 max-w-lg font-sans text-lg leading-relaxed text-foreground-muted">
                  Misschien is uw website ooit goed begonnen, maar sluit deze
                  niet meer aan bij uw bedrijf. Of u bent klaar om online een
                  professionelere indruk te maken.
                </p>
                <p className="mt-5 max-w-lg font-sans text-base leading-relaxed text-foreground-muted">
                  Wat de aanleiding ook is: uw website verdient dezelfde
                  aandacht als de rest van uw onderneming.
                </p>
              </div>

              <div className="lg:col-span-7">
                <div className="grid grid-cols-1 gap-x-10 sm:grid-cols-2">
                  {[
                    {
                      number: "01",
                      title: "Uw website voelt verouderd",
                      description:
                        "De uitstraling past niet meer bij de kwaliteit en professionaliteit van uw huidige onderneming.",
                    },
                    {
                      number: "02",
                      title: "Bezoekers nemen weinig contact op",
                      description:
                        "Uw aanbod is niet direct duidelijk of bezoekers weten niet goed welke stap ze kunnen zetten.",
                    },
                    {
                      number: "03",
                      title: "Uw website werkt niet prettig",
                      description:
                        "Pagina's laden traag, de mobiele weergave valt tegen of bezoekers raken de weg kwijt.",
                    },
                    {
                      number: "04",
                      title: "U bent online beperkt zichtbaar",
                      description:
                        "Uw website heeft onvoldoende structuur of inhoud om uw diensten goed te presenteren in zoekmachines.",
                    },
                  ].map((item) => (
                    <div
                      key={item.number}
                      className="border-t border-brand/20 py-7"
                    >
                      <span className="font-serif text-2xl italic text-brand/65">
                        {item.number}
                      </span>
                      <h3 className="mt-4 font-serif text-2xl leading-tight text-foreground">
                        {item.title}
                      </h3>
                      <p className="mt-3 font-sans text-sm leading-relaxed text-foreground-muted">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 border-l-2 border-brand pl-6">
                  <p className="font-serif text-xl leading-relaxed text-foreground sm:text-2xl">
                    Een goede website begint niet bij een mooi plaatje, maar
                    bij een helder verhaal en een duidelijke functie.
                  </p>
                  <Link
                    href="/contact?intent=advies"
                    className="mt-5 inline-flex items-center gap-2 font-sans text-sm font-semibold text-brand transition-colors hover:text-brand-hover"
                  >
                    Bespreek wat uw website nodig heeft
                    <ArrowRight size={17} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* WAT DE WEBSITE MOET OPLEVEREN */}
        <section className="bg-background py-24 sm:py-28 lg:py-32">
          <div className="mx-auto w-full max-w-[1600px] px-6 lg:px-10 2xl:px-12">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-4">
                <p className="mb-5 font-sans text-xs font-bold uppercase tracking-[0.22em] text-brand">
                  De juiste basis
                </p>
                <h2 className="font-serif text-4xl leading-[1.1] tracking-tight text-foreground sm:text-5xl">
                  Meer dan alleen een mooi ontwerp.
                </h2>
              </div>

              <div className="lg:col-span-8">
                <p className="max-w-3xl font-sans text-lg leading-relaxed text-foreground-muted">
                  Een professionele website moet uw onderneming goed
                  vertegenwoordigen én prettig werken voor uw bezoekers.
                  Daarom kijk ik verder dan alleen de vormgeving. Inhoud,
                  techniek, gebruiksgemak en contactmogelijkheden moeten
                  samen één geheel vormen.
                </p>

                <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
                  {benefits.map((benefit) => {
                    const Icon = benefit.icon;

                    return (
                      <div
                        key={benefit.title}
                        className="border-t border-border-subtle pt-6"
                      >
                        <Icon
                          size={23}
                          strokeWidth={1.6}
                          className="text-brand"
                          aria-hidden="true"
                        />
                        <h3 className="mt-5 font-serif text-2xl leading-tight text-foreground">
                          {benefit.title}
                        </h3>
                        <p className="mt-3 font-sans text-sm leading-relaxed text-foreground-muted">
                          {benefit.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* WERKWIJZE */}
        <section className="bg-background-secondary py-24 sm:py-28 lg:py-32">
          <div className="mx-auto w-full max-w-[1600px] px-6 lg:px-10 2xl:px-12">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <p className="mb-5 font-sans text-xs font-bold uppercase tracking-[0.22em] text-brand">
                  Persoonlijke samenwerking
                </p>
                <h2 className="max-w-xl font-serif text-4xl leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                  Van eerste gesprek tot een website die staat.
                </h2>
                <p className="mt-7 max-w-lg font-sans text-lg leading-relaxed text-foreground-muted">
                  U weet vooraf wat we gaan doen, wat het kost en welke
                  stappen we doorlopen. Ik houd het traject overzichtelijk
                  en u heeft rechtstreeks contact met mij.
                </p>

                <div className="mt-9 border border-border-subtle bg-background/70 p-6 sm:p-7">
                  <div className="flex items-center gap-3">
                    <Clock3
                      size={20}
                      className="text-brand"
                      aria-hidden="true"
                    />
                    <p className="font-sans text-sm font-semibold text-foreground">
                      Indicatie: 2 tot 4 weken
                    </p>
                  </div>
                  <p className="mt-3 font-sans text-sm leading-relaxed text-foreground-muted">
                    Voor veel reguliere websiteprojecten. De exacte planning
                    hangt af van de omvang, functionaliteiten en het tijdig
                    aanleveren van teksten en afbeeldingen.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="divide-y divide-brand/15 border-y border-brand/20">
                  {steps.map((step) => (
                    <div
                      key={step.number}
                      className="grid grid-cols-[3.5rem_1fr] gap-5 py-7 sm:grid-cols-[4.5rem_1fr] sm:gap-7 sm:py-9"
                    >
                      <span className="font-serif text-3xl italic text-brand/70 sm:text-4xl">
                        {step.number}
                      </span>
                      <div>
                        <h3 className="font-serif text-2xl leading-tight text-foreground sm:text-3xl">
                          {step.title}
                        </h3>
                        <p className="mt-3 max-w-2xl font-sans text-sm leading-relaxed text-foreground-muted sm:text-base">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* NEXT.JS */}
        <section className="bg-background py-24 sm:py-28 lg:py-32">
          <div className="mx-auto w-full max-w-[1600px] px-6 lg:px-10 2xl:px-12">
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <p className="mb-5 font-sans text-xs font-bold uppercase tracking-[0.22em] text-brand">
                  De techniek achter uw website
                </p>
                <h2 className="font-serif text-4xl leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                  Waarom ik graag met Next.js werk.
                </h2>
                <p className="mt-7 max-w-lg font-sans text-lg leading-relaxed text-foreground-muted">
                  De techniek moet uw onderneming ondersteunen, niet
                  ingewikkelder maken. Met Next.js kan ik websites gericht
                  opbouwen en veel controle houden over de prestaties,
                  structuur en uitbreidingsmogelijkheden.
                </p>
                <p className="mt-5 max-w-lg font-sans text-base leading-relaxed text-foreground-muted">
                  Dat betekent niet dat WordPress altijd de verkeerde keuze
                  is. Ik kijk naar uw wensen, budget en manier van werken
                  voordat ik een advies geef.
                </p>

                <Link
                  href="/nextjs-vs-wordpress"
                  className="mt-7 inline-flex items-center gap-2 font-sans text-sm font-semibold text-brand transition-colors hover:text-brand-hover"
                >
                  Lees de vergelijking tussen Next.js en WordPress
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </div>

              <div className="lg:col-span-7">
                <div className="grid grid-cols-1 gap-0 sm:grid-cols-2">
                  {nextBenefits.map((benefit, index) => {
                    const Icon = benefit.icon;

                    return (
                      <div
                        key={benefit.title}
                        className={`border-t border-border-subtle py-7 sm:px-7 ${
                          index === 0 ? "sm:pl-0" : ""
                        } ${
                          index === 1
                            ? "sm:border-l sm:border-border-subtle"
                            : ""
                        } ${
                          index === 2
                            ? "sm:col-span-2 sm:border-l-0 sm:pl-0"
                            : ""
                        }`}
                      >
                        <Icon
                          size={23}
                          strokeWidth={1.6}
                          className="text-brand"
                          aria-hidden="true"
                        />
                        <h3 className="mt-5 font-serif text-2xl text-foreground">
                          {benefit.title}
                        </h3>
                        <p className="mt-3 max-w-lg font-sans text-sm leading-relaxed text-foreground-muted">
                          {benefit.description}
                        </p>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-5 border-t border-border-subtle pt-7">
                  <p className="font-sans text-sm leading-relaxed text-foreground-muted">
                    Heeft u al een WordPress-website en overweegt u een
                    overstap? Bekijk dan ook de mogelijkheden van{" "}
                    <Link
                      href="/wordpress-naar-nextjs"
                      className="font-semibold text-brand underline decoration-brand/30 underline-offset-4 transition-colors hover:decoration-brand"
                    >
                      WordPress naar Next.js migreren
                    </Link>
                    .
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-background-secondary py-24 sm:py-28 lg:py-32">
          <div className="mx-auto grid w-full max-w-[1600px] grid-cols-1 gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-10 2xl:px-12">
            <div className="lg:col-span-4">
              <p className="mb-5 font-sans text-xs font-bold uppercase tracking-[0.22em] text-brand">
                Veelgestelde vragen
              </p>
              <h2 className="font-serif text-4xl leading-[1.1] tracking-tight text-foreground sm:text-5xl">
                Eerst duidelijkheid. Dan een beslissing.
              </h2>
              <p className="mt-6 max-w-md font-sans text-base leading-relaxed text-foreground-muted">
                Een nieuwe website is een investering in uw onderneming.
                Daarom vindt u hier antwoord op vragen over kosten,
                doorlooptijd, techniek en samenwerking.
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="border-t border-border-subtle pt-2">
                <FAQ
                  items={faqs}
                  schemaId="website-laten-maken-rotterdam"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <CTASection
        wide
        title="Zullen we uw nieuwe website bespreken?"
        subtitle="Vertel mij wat u met uw website wilt bereiken. Ik denk met u mee, kijk wat uw onderneming nodig heeft en geef eerlijk advies. Vrijblijvend en zonder verplichtingen."
        button="Plan een vrijblijvend adviesgesprek"
        href="/contact?intent=advies"
      />
    </>
  );
}
