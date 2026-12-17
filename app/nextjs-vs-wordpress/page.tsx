import Link from "next/link";
import {
  ArrowRight,
  Check,
  Clock3,
  Code2,
  Gauge,
  LockKeyhole,
  SearchCheck,
  Smartphone,
} from "lucide-react";
import type { Metadata } from "next";
import CTASection from "@/components/CTASection";
import FAQ from "@/components/FAQ";

export const metadata: Metadata = {
  title: "Next.js of WordPress? Wat past bij uw bedrijf | WebBoost Partner",
  description:
    "Twijfelt u tussen WordPress en Next.js? Ontdek wat het verschil is voor snelheid, vindbaarheid, beheer en kosten. Persoonlijk en eerlijk advies uit Rotterdam.",
  alternates: {
    canonical: "/nextjs-vs-wordpress",
  },
  keywords: [
    "Next.js vs WordPress",
    "Next.js of WordPress",
    "WordPress of Next.js",
    "WordPress alternatief",
    "verschil Next.js en WordPress",
    "Next.js website",
    "WordPress website",
    "WordPress naar Next.js",
  ],
  openGraph: {
    title: "Next.js of WordPress? Wat past bij uw bedrijf?",
    description:
      "Een eerlijke vergelijking van Next.js en WordPress. Ontdek welk systeem aansluit bij uw wensen, budget en plannen.",
    url: "https://www.webboostpartner.nl/nextjs-vs-wordpress",
    siteName: "WebBoost Partner",
    locale: "nl_NL",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Next.js of WordPress? Wat past bij uw bedrijf?",
    description:
      "Vergelijk WordPress en Next.js op snelheid, vindbaarheid, beheer en kosten. Ontdek wat bij uw onderneming past.",
  },
};

interface FAQItem {
  q: string;
  a: string;
}

const faqs: FAQItem[] = [
  {
    q: "Wat is het verschil tussen Next.js en WordPress?",
    a: "WordPress is een bekend websitesysteem met een eigen beheeromgeving, thema's en plugins. Next.js is een techniek waarmee ik websites op maat bouw. Dat geeft veel vrijheid in ontwerp en technische opbouw, maar werkt anders qua beheer en onderhoud. Welke keuze beter is, hangt af van uw wensen, budget en plannen.",
  },
  {
    q: "Is Next.js beter voor SEO dan WordPress?",
    a: "Niet automatisch. Met beide systemen kunt u goed gevonden worden in Google. Next.js geeft veel controle over de technische basis, terwijl WordPress goede mogelijkheden biedt via SEO-plugins. Uiteindelijk zijn ook de kwaliteit van uw teksten, de pagina-opbouw, interne links en gebruikerservaring bepalend.",
  },
  {
    q: "Is Next.js sneller dan WordPress?",
    a: "Dat kan, maar het is niet vanzelfsprekend. Een goed geoptimaliseerde WordPress-website kan snel zijn en een slecht gebouwde Next.js-website kan traag zijn. Bij Next.js bouw ik gericht en kan ik de prestaties goed sturen. Het resultaat blijft afhankelijk van de uitvoering, hosting en inhoud.",
  },
  {
    q: "Kan ik zelf teksten en afbeeldingen aanpassen op een Next.js-website?",
    a: "Ja, als we daar vooraf een passende oplossing voor kiezen. Een Next.js-website kan bijvoorbeeld worden gekoppeld aan een contentmanagementsysteem (CMS). Daarmee kunt u zelf teksten, afbeeldingen en artikelen aanpassen. Wilt u wijzigingen liever uitbesteden, dan hoeft een afzonderlijk CMS niet nodig te zijn.",
  },
  {
    q: "Heb ik bij Next.js een CMS nodig?",
    a: "Niet altijd. Als uw website voornamelijk uit vaste pagina's bestaat en u wijzigingen liever laat uitvoeren, kan een afzonderlijk CMS overbodig zijn. Past u regelmatig zelf teksten, afbeeldingen of artikelen aan, dan kan een gekoppeld CMS juist praktisch zijn. We stemmen de inrichting vooraf af op uw manier van werken.",
  },
  {
    q: "Wat kost een website met Next.js?",
    a: "Een professionele Next.js-website laten maken bij WebBoost Partner kan vanaf € 1.950 exclusief btw. De uiteindelijke prijs hangt af van het aantal pagina's, het ontwerp en de gewenste functies. Vooraf ontvangt u een offerte met een vaste prijs.",
  },
  {
    q: "Wat kost een overstap van WordPress naar Next.js?",
    a: "Een migratie begint bij WebBoost Partner vanaf € 1.495 exclusief btw. De uiteindelijke investering hangt af van de omvang van uw website, de bestaande functionaliteiten en de gewenste vormgeving. Vooraf bespreken we wat nodig is en ontvangt u een duidelijke offerte.",
  },
  {
    q: "Verlies ik mijn Google-posities bij een overstap?",
    a: "Dat kan ik niet uitsluiten. Een zorgvuldige migratie beperkt het risico. Ik breng bestaande pagina-adressen, titels, beschrijvingen en interne links in kaart. Wanneer URL's veranderen, stel ik passende 301-redirects in. Ook controleer ik de nieuwe website technisch. Posities kunnen na een migratie tijdelijk schommelen.",
  },
  {
    q: "Wanneer kan ik beter bij WordPress blijven?",
    a: "Als uw website goed werkt, bij uw doelen past en u tevreden bent over het beheer en de prestaties, is overstappen niet noodzakelijk. Dat geldt ook wanneer u afhankelijk bent van specifieke WordPress-plugins of de bestaande beheeromgeving prettig vindt. Een migratie moet een duidelijk voordeel opleveren.",
  },
];

const comparisonRows = [
  {
    criterion: "Een website die snel laadt",
    wordpress:
      "Kan snel zijn met goede hosting, een licht thema en gerichte optimalisatie.",
    nextjs:
      "Veel controle over de opbouw en optimalisatie van de website.",
  },
  {
    criterion: "Goed gevonden worden",
    wordpress:
      "Goede mogelijkheden via instellingen en SEO-plugins zoals Yoast en Rank Math.",
    nextjs:
      "Veel controle over de technische SEO-basis en pagina-opbouw.",
  },
  {
    criterion: "Zelf teksten aanpassen",
    wordpress:
      "Een uitgebreide beheeromgeving is standaard beschikbaar.",
    nextjs:
      "Mogelijk via een gekoppeld CMS, afgestemd op uw wensen.",
  },
  {
    criterion: "Een eigen ontwerp",
    wordpress:
      "Veel thema's en mogelijkheden voor maatwerk.",
    nextjs:
      "Een ontwerp dat volledig op uw onderneming kan worden afgestemd.",
  },
  {
    criterion: "Voordelig starten",
    wordpress:
      "Vaak een lagere startinvestering met een bestaand thema.",
    nextjs:
      "Maatwerk vraagt doorgaans een hogere initiële investering.",
  },
];

export default function NextjsVsWordpressPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://www.webboostpartner.nl/nextjs-vs-wordpress#webpage",
        url: "https://www.webboostpartner.nl/nextjs-vs-wordpress",
        name: "Next.js of WordPress? Wat past bij uw bedrijf?",
        description:
          "Een eerlijke vergelijking tussen WordPress en Next.js voor ondernemers die willen weten welk systeem bij hun bedrijf past.",
        isPartOf: {
          "@id": "https://www.webboostpartner.nl/#website",
        },
        about: {
          "@id": "https://www.webboostpartner.nl/#organization",
        },
        author: {
          "@id": "https://www.webboostpartner.nl/over-mij#person",
        },
        inLanguage: "nl-NL",
      },
      {
        "@type": "Article",
        "@id": "https://www.webboostpartner.nl/nextjs-vs-wordpress#article",
        headline: "Next.js of WordPress: welke website past bij uw bedrijf?",
        description:
          "Een praktische en eerlijke vergelijking van WordPress en Next.js op basis van de wensen, het budget en de plannen van ondernemers.",
        author: {
          "@id": "https://www.webboostpartner.nl/over-mij#person",
        },
        publisher: {
          "@id": "https://www.webboostpartner.nl/#organization",
        },
        mainEntityOfPage: {
          "@id": "https://www.webboostpartner.nl/nextjs-vs-wordpress#webpage",
        },
        inLanguage: "nl-NL",
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.webboostpartner.nl/nextjs-vs-wordpress#faq",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.a,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.webboostpartner.nl/nextjs-vs-wordpress#breadcrumbs",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://www.webboostpartner.nl",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Next.js vs WordPress",
            item: "https://www.webboostpartner.nl/nextjs-vs-wordpress",
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* HERO */}
      <section className="relative overflow-hidden bg-background pt-32 pb-20 lg:pt-40 lg:pb-28">
        <div className="mx-auto grid max-w-[1600px] gap-14 px-6 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-12 xl:px-16">
          <div className="lg:col-span-7">
            <p className="mb-6 font-sans text-xs font-bold uppercase tracking-[0.25em] text-brand">
              Een eerlijke vergelijking
            </p>

            <h1 className="mb-8 max-w-3xl font-serif text-5xl leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
              Next.js of WordPress:{" "}
              <span className="italic text-brand">
                wat past bij uw bedrijf?
              </span>
            </h1>

            <p className="mb-10 max-w-2xl font-sans text-lg leading-relaxed text-foreground-muted sm:text-xl">
              Een nieuwe website laten maken of uw huidige website verbeteren?
              Dan komt vroeg of laat de vraag: WordPress of Next.js? Als
              ondernemer hoeft u de techniek niet te kennen. U wilt weten
              welke keuze past bij uw doelen, uw budget en de manier waarop u
              wilt werken.
            </p>

            <p className="mb-10 max-w-2xl font-sans leading-relaxed text-foreground-muted">
              Ik bouw zelf websites met Next.js, maar werkte jarenlang met
              WordPress. Daarom vertel ik u eerlijk wanneer welke keuze
              verstandig is. Soms is dat WordPress.
            </p>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link
                href="/contact?intent=quickscan"
                className="inline-flex items-center justify-center gap-3 rounded-sm bg-brand px-8 py-4 font-sans text-sm font-semibold text-white transition-colors duration-300 hover:bg-brand-hover"
              >
                Vraag een gratis websitecheck aan
                <ArrowRight size={18} />
              </Link>

              <Link
                href="/website-laten-maken-rotterdam"
                className="inline-flex items-center gap-2 font-sans text-sm font-medium text-foreground transition-colors hover:text-brand"
              >
                Website laten maken
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <div className="relative lg:col-span-5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full border border-brand/10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-10 -left-10 h-40 w-40 rounded-full border border-brand/10"
            />

            <div className="relative isolate overflow-hidden border border-border-subtle bg-background-secondary p-7 sm:p-9 lg:p-10">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[43%] z-0 -translate-x-1/2 -translate-y-1/2 select-none font-serif text-[clamp(18rem,28vw,25rem)] leading-none tracking-[-0.12em] text-brand/[0.07]"
              >
                W
              </span>

              <div className="relative z-10">
                <p className="mb-7 font-sans text-xs font-bold uppercase tracking-[0.2em] text-brand">
                  Kort antwoord
                </p>

                <div className="space-y-7">
                  <div>
                    <h2 className="mb-2 font-serif text-2xl text-foreground">
                      WordPress
                    </h2>
                    <p className="font-sans leading-relaxed text-foreground-muted">
                      Een goede keuze als u snel en voordelig online wilt,
                      regelmatig zelf content aanpast of vertrouwd bent met
                      de bestaande beheeromgeving.
                    </p>
                  </div>

                  <div className="h-px bg-border-subtle" />

                  <div>
                    <h2 className="mb-2 font-serif text-2xl text-foreground">
                      Next.js
                    </h2>
                    <p className="font-sans leading-relaxed text-foreground-muted">
                      Interessant als u een ontwerp op maat wilt, veel waarde
                      hecht aan technische controle en ruimte zoekt om uw
                      website verder te ontwikkelen.
                    </p>
                  </div>

                  <div className="border-t border-border-subtle pt-6">
                    <p className="font-sans text-sm leading-relaxed text-foreground">
                      Beide systemen kunnen goede resultaten opleveren. Een
                      goed werkende WordPress-website hoeft niet zonder
                      duidelijke reden vervangen te worden.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <p className="relative z-10 mt-5 text-center font-sans text-xs text-foreground-muted">
              Een keuze die past bij uw onderneming, niet bij een technische
              voorkeur.
            </p>
          </div>
        </div>
      </section>

      {/* VERGELIJKING */}
      <section className="border-y border-border-subtle bg-background-secondary py-24 sm:py-28 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12 xl:px-16">
          <div className="mb-14 max-w-3xl">
            <p className="mb-4 font-sans text-xs font-bold uppercase tracking-[0.2em] text-brand">
              Wat vindt u belangrijk?
            </p>

            <h2 className="mb-6 font-serif text-3xl leading-tight text-foreground sm:text-4xl lg:text-5xl">
              Een website moet vooral goed werken voor uw bedrijf.
            </h2>

            <p className="max-w-2xl font-sans text-lg leading-relaxed text-foreground-muted">
              Ondernemers zoeken meestal geen ingewikkelde techniek. Ze
              willen een website die snel werkt, vertrouwen uitstraalt en
              bezoekers helpt om contact op te nemen. Dit zijn de belangrijkste
              verschillen tussen beide systemen.
            </p>
          </div>

          <div className="overflow-x-auto border-y border-border-subtle">
            <table className="w-full min-w-[700px] border-collapse text-left font-sans text-sm">
              <thead>
                <tr className="border-b border-border-subtle text-foreground">
                  <th scope="col" className="w-[23%] py-5 pr-6 font-semibold">
                    Wat u wilt
                  </th>
                  <th scope="col" className="w-[38.5%] px-6 py-5 font-semibold">
                    WordPress
                  </th>
                  <th
                    scope="col"
                    className="w-[38.5%] px-6 py-5 font-semibold text-brand"
                  >
                    Next.js
                  </th>
                </tr>
              </thead>

              <tbody className="text-foreground-muted">
                {comparisonRows.map((row) => (
                  <tr
                    key={row.criterion}
                    className="border-b border-border-subtle last:border-b-0"
                  >
                    <th
                      scope="row"
                      className="py-6 pr-6 align-top font-semibold text-foreground"
                    >
                      {row.criterion}
                    </th>
                    <td className="px-6 py-6 align-top leading-relaxed">
                      {row.wordpress}
                    </td>
                    <td className="px-6 py-6 align-top leading-relaxed">
                      {row.nextjs}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-5 font-sans text-xs leading-relaxed text-foreground-muted">
            Geen van beide systemen is automatisch beter. De uiteindelijke
            kwaliteit hangt af van de technische uitvoering, de inhoud en de
            manier waarop de website wordt beheerd.
          </p>
        </div>
      </section>

      {/* DE TWEE SYSTEMEN */}
      <section className="bg-background py-24 sm:py-28 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12 xl:px-16">
          <div className="mb-16 max-w-3xl">
            <p className="mb-4 font-sans text-xs font-bold uppercase tracking-[0.2em] text-brand">
              De mogelijkheden
            </p>

            <h2 className="mb-6 font-serif text-3xl leading-tight text-foreground sm:text-4xl lg:text-5xl">
              Twee systemen, ieder met eigen voordelen.
            </h2>

            <p className="font-sans text-lg leading-relaxed text-foreground-muted">
              WordPress en Next.js kunnen allebei een professionele website
              opleveren. Het verschil zit vooral in de manier waarop de website
              wordt opgebouwd, beheerd en later uitgebreid.
            </p>
          </div>

          <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
            <div className="border-t border-border-subtle pt-8">
              <p className="mb-4 font-sans text-xs font-bold uppercase tracking-[0.2em] text-foreground-muted">
                WordPress
              </p>

              <h3 className="mb-6 font-serif text-3xl text-foreground sm:text-4xl">
                Vertrouwd en flexibel
              </h3>

              <p className="mb-8 font-sans text-lg leading-relaxed text-foreground-muted">
                WordPress is een bekend systeem waarmee u zelf de inhoud van
                uw website beheert. U kunt teksten en foto&apos;s aanpassen,
                artikelen publiceren en uw website uitbreiden met thema&apos;s en
                plugins. Voor veel ondernemers werkt dat prima.
              </p>

              <ul className="space-y-4 font-sans text-sm text-foreground-muted">
                {[
                  "Een uitgebreide beheeromgeving is standaard beschikbaar.",
                  "Veel keuze uit thema's en aanvullende plugins.",
                  "Geschikt voor uiteenlopende soorten websites.",
                  "Vaak voordeliger om mee te beginnen.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check
                      size={17}
                      className="mt-0.5 shrink-0 text-brand"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-8 border-l-2 border-border-subtle pl-5 font-sans text-sm leading-relaxed text-foreground-muted">
                Een goed gebouwde WordPress-website kan snel, veilig en
                professioneel zijn. Het resultaat hangt af van de gekozen
                hosting, het thema, de plugins en het onderhoud.
              </p>
            </div>

            <div className="border-t border-brand pt-8">
              <p className="mb-4 font-sans text-xs font-bold uppercase tracking-[0.2em] text-brand">
                Next.js
              </p>

              <h3 className="mb-6 font-serif text-3xl text-foreground sm:text-4xl">
                Maatwerk met veel controle
              </h3>

              <p className="mb-8 font-sans text-lg leading-relaxed text-foreground-muted">
                Met Next.js bouw ik uw website op maat. Ik bepaal hoe de
                pagina&apos;s worden opgebouwd en welke onderdelen nodig zijn. Dat
                geeft veel vrijheid in het ontwerp en in de techniek, met
                ruimte om later verder uit te breiden.
              </p>

              <ul className="space-y-4 font-sans text-sm text-foreground-muted">
                {[
                  "Een ontwerp dat aansluit bij uw onderneming.",
                  "Veel controle over de technische prestaties.",
                  "Geen afhankelijkheid van een groot aantal plugins.",
                  "Een flexibele basis voor toekomstige uitbreidingen.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check
                      size={17}
                      className="mt-0.5 shrink-0 text-brand"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-8 border-l-2 border-brand/40 pl-5 font-sans text-sm leading-relaxed text-foreground-muted">
                U ontvangt de broncode in een eigen Git-repository. Daardoor
                kan de website volgens de gemaakte afspraken ook door een
                andere ontwikkelaar worden overgenomen.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SNELHEID EN GEBRUIKSGEMAK */}
      <section className="bg-background-secondary py-24 sm:py-28 lg:py-32">
        <div className="mx-auto grid max-w-[1400px] gap-14 px-6 sm:px-8 lg:grid-cols-12 lg:items-start lg:gap-16 lg:px-12 xl:px-16">
          <div className="lg:col-span-7">
            <p className="mb-4 font-sans text-xs font-bold uppercase tracking-[0.2em] text-brand">
              Snelheid en gebruikservaring
            </p>

            <h2 className="mb-7 font-serif text-3xl leading-tight text-foreground sm:text-4xl lg:text-5xl">
              Een website moet prettig werken voor uw bezoekers.
            </h2>

            <p className="mb-6 font-sans text-lg leading-relaxed text-foreground-muted">
              Niemand wacht graag op een website. Bezoekers willen snel zien
              wat u doet, gemakkelijk vinden wat ze zoeken en zonder onnodige
              vertraging contact kunnen opnemen.
            </p>

            <p className="mb-6 font-sans leading-relaxed text-foreground-muted">
              Een WordPress-website kan snel zijn. Dat vraagt om goede
              hosting, een lichtgewicht thema, weinig onnodige plugins en
              geoptimaliseerde afbeeldingen. Een zwaar thema of veel scripts
              kunnen de website juist vertragen.
            </p>

            <p className="mb-6 font-sans leading-relaxed text-foreground-muted">
              Met Next.js kan ik de website gericht opbouwen. Ik bepaal welke
              onderdelen nodig zijn en kan de code, afbeeldingen en scripts
              afzonderlijk optimaliseren. Dat biedt veel controle, maar een
              snelle website blijft altijd afhankelijk van de uitvoering.
            </p>

            <p className="font-sans leading-relaxed text-foreground-muted">
              Google meet de gebruikservaring onder andere met de{" "}
              <a
                href="https://developers.google.com/search/docs/appearance/core-web-vitals"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-brand underline decoration-brand/30 underline-offset-4 transition-colors hover:decoration-brand"
              >
                Core Web Vitals
              </a>
              . Deze kijken onder meer naar hoe snel de belangrijkste inhoud
              verschijnt, hoe vlot de website reageert en of onderdelen
              tijdens het laden onverwacht verspringen.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="border-y border-border-subtle py-8">
              <div className="mb-6 flex items-center gap-3">
                <Gauge
                  size={21}
                  strokeWidth={1.6}
                  className="text-brand"
                />
                <p className="font-sans text-xs font-bold uppercase tracking-[0.18em] text-brand">
                  Praktijkvoorbeeld
                </p>
              </div>

              <h3 className="mb-3 font-serif text-2xl text-foreground">
                Marley&apos;s Kraamzorg
              </h3>

              <p className="mb-8 font-sans text-sm leading-relaxed text-foreground-muted">
                PageSpeed Insights-meting van 5 december 2026. Een concreet
                praktijkresultaat van een website die ik heb gebouwd.
              </p>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="mb-2 font-sans text-xs font-medium uppercase tracking-wider text-foreground-muted">
                    Mobiel
                  </p>
                  <p className="font-serif text-6xl leading-none text-brand">
                    99
                  </p>
                  <p className="mt-2 font-sans text-xs text-foreground-muted">
                    PageSpeed-score
                  </p>
                </div>

                <div>
                  <p className="mb-2 font-sans text-xs font-medium uppercase tracking-wider text-foreground-muted">
                    Desktop
                  </p>
                  <p className="font-serif text-6xl leading-none text-brand">
                    100
                  </p>
                  <p className="mt-2 font-sans text-xs text-foreground-muted">
                    PageSpeed-score
                  </p>
                </div>
              </div>

              <p className="mt-8 border-t border-border-subtle pt-5 font-sans text-xs leading-relaxed text-foreground-muted">
                Dit zijn gemeten scores op één moment, geen garantie voor
                toekomstige prestaties of resultaten bij andere websites.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SEO EN ONDERHOUD */}
      <section className="bg-background py-24 sm:py-28 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12 xl:px-16">
          <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
            <div>
              <div className="mb-6 flex items-center gap-3 text-brand">
                <SearchCheck size={22} strokeWidth={1.6} />
                <p className="font-sans text-xs font-bold uppercase tracking-[0.2em]">
                  Vindbaarheid
                </p>
              </div>

              <h2 className="mb-6 font-serif text-3xl text-foreground sm:text-4xl">
                Next.js of WordPress voor SEO?
              </h2>

              <p className="mb-6 font-sans leading-relaxed text-foreground-muted">
                Zowel WordPress als Next.js kan een sterke basis leggen voor
                vindbaarheid in Google. Geen van beide systemen garandeert
                hogere posities. De kwaliteit van uw teksten, de structuur van
                uw pagina&apos;s en de technische uitvoering wegen minstens zo
                zwaar.
              </p>

              <p className="mb-6 font-sans leading-relaxed text-foreground-muted">
                Bij WordPress beheert u veel SEO-instellingen via plugins
                zoals Yoast SEO en Rank Math. Bij Next.js verwerk ik onder
                andere paginatitels, beschrijvingen, canonical URL&apos;s,
                gestructureerde gegevens en interne links rechtstreeks in de
                website.
              </p>

              <p className="font-sans leading-relaxed text-foreground-muted">
                Uiteindelijk moet uw website vooral relevante informatie
                bieden aan uw bezoekers. Lees ook meer over{" "}
                <Link
                  href="/seo-rotterdam"
                  className="font-medium text-brand underline decoration-brand/30 underline-offset-4 transition-colors hover:decoration-brand"
                >
                  SEO in Rotterdam
                </Link>
                .
              </p>
            </div>

            <div>
              <div className="mb-6 flex items-center gap-3 text-brand">
                <LockKeyhole size={22} strokeWidth={1.6} />
                <p className="font-sans text-xs font-bold uppercase tracking-[0.2em]">
                  Veiligheid en onderhoud
                </p>
              </div>

              <h2 className="mb-6 font-serif text-3xl text-foreground sm:text-4xl">
                Iedere website vraagt om goed beheer.
              </h2>

              <p className="mb-6 font-sans leading-relaxed text-foreground-muted">
                Bij WordPress houdt u het systeem, het thema en de plugins
                actueel. Ook hosting, gebruikersaccounts en back-ups vragen
                aandacht.
              </p>

              <p className="mb-6 font-sans leading-relaxed text-foreground-muted">
                Een Next.js-website heeft doorgaans minder externe plugins,
                waardoor bepaalde risico&apos;s kleiner kunnen zijn. Ook daar
                moeten software, formulieren, koppelingen en hosting
                regelmatig worden gecontroleerd.
              </p>

              <p className="font-sans leading-relaxed text-foreground-muted">
                Of u het onderhoud zelf doet of aan mij uitbesteedt, bespreken
                we vooraf. Zo weet u wie waarvoor verantwoordelijk is en wat
                u na oplevering kunt verwachten.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* KOSTEN EN MIGRATIE */}
      <section className="border-y border-border-subtle bg-background-secondary py-24 sm:py-28 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12 xl:px-16">
          <div className="mb-16 max-w-3xl">
            <p className="mb-4 font-sans text-xs font-bold uppercase tracking-[0.2em] text-brand">
              Investering en mogelijkheden
            </p>

            <h2 className="mb-6 font-serif text-3xl leading-tight text-foreground sm:text-4xl lg:text-5xl">
              Wat kost het en wat krijgt u ervoor terug?
            </h2>

            <p className="font-sans text-lg leading-relaxed text-foreground-muted">
              De kosten hangen af van het ontwerp, het aantal pagina&apos;s, de
              functies en de hoeveelheid maatwerk. Kijk daarom niet alleen
              naar de eerste investering, maar ook naar het beheer, de
              uitbreidingen en wat u over een paar jaar met uw website wilt.
            </p>
          </div>

          <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
            <div className="border-t border-brand pt-8">
              <p className="mb-5 font-sans text-xs font-bold uppercase tracking-[0.18em] text-brand">
                Nieuwe website
              </p>

              <h3 className="mb-4 font-serif text-3xl text-foreground sm:text-4xl">
                Vanaf € 1.950
              </h3>

              <p className="mb-6 font-sans text-sm text-foreground-muted">
                Exclusief btw
              </p>

              <p className="mb-8 font-sans leading-relaxed text-foreground-muted">
                Bij WebBoost Partner bouw ik professionele Next.js-websites
                op maat. Vooraf ontvangt u een offerte met een vaste prijs,
                zodat u weet waar u aan toe bent.
              </p>

              <div className="mb-8 space-y-4 border-y border-border-subtle py-6">
                <div className="flex items-start gap-3">
                  <Clock3
                    size={19}
                    className="mt-0.5 shrink-0 text-brand"
                  />
                  <p className="font-sans text-sm leading-relaxed text-foreground-muted">
                    Een standaard websiteproject duurt doorgaans 2 tot 4
                    weken. De planning hangt af van de omvang en de
                    beschikbaarheid van de benodigde informatie.
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <Code2
                    size={19}
                    className="mt-0.5 shrink-0 text-brand"
                  />
                  <p className="font-sans text-sm leading-relaxed text-foreground-muted">
                    De broncode wordt bewaard in een eigen Git-repository,
                    volgens de afspraken van uw project.
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <Smartphone
                    size={19}
                    className="mt-0.5 shrink-0 text-brand"
                  />
                  <p className="font-sans text-sm leading-relaxed text-foreground-muted">
                    Aandacht voor mobiele weergave, prestaties en de
                    technische SEO-basis.
                  </p>
                </div>
              </div>

              <Link
                href="/pakketten"
                className="inline-flex items-center gap-2 font-sans text-sm font-semibold text-brand transition-colors hover:text-brand-hover"
              >
                Bekijk de websitepakketten
                <ArrowRight size={17} />
              </Link>
            </div>

            <div className="border-t border-border-subtle pt-8">
              <p className="mb-5 font-sans text-xs font-bold uppercase tracking-[0.18em] text-brand">
                Bestaande website
              </p>

              <h3 className="mb-4 font-serif text-3xl text-foreground sm:text-4xl">
                Migratie vanaf € 1.495
              </h3>

              <p className="mb-6 font-sans text-sm text-foreground-muted">
                Exclusief btw
              </p>

              <p className="mb-8 font-sans leading-relaxed text-foreground-muted">
                Is uw WordPress-website toe aan een nieuwe uitstraling of
                betere technische basis? Dan kan een overstap naar Next.js
                interessant zijn. Daarbij kijk ik verder dan alleen het
                overzetten van teksten en afbeeldingen.
              </p>

              <div className="mb-8 space-y-4 border-y border-border-subtle py-6">
                {[
                  "Bestaande pagina-adressen en belangrijke inhoud in kaart brengen.",
                  "Paginatitels, beschrijvingen en interne links meenemen.",
                  "301-redirects instellen wanneer URL's veranderen.",
                  "De nieuwe website technisch controleren.",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <Check
                      size={17}
                      className="mt-0.5 shrink-0 text-brand"
                    />
                    <p className="font-sans text-sm leading-relaxed text-foreground-muted">
                      {item}
                    </p>
                  </div>
                ))}
              </div>

              <Link
                href="/wordpress-naar-nextjs"
                className="inline-flex items-center gap-2 font-sans text-sm font-semibold text-brand transition-colors hover:text-brand-hover"
              >
                Lees over WordPress naar Next.js migratie
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* PERSOONLIJK ADVIES */}
      <section className="bg-background py-24 sm:py-28 lg:py-32">
        <div className="mx-auto grid max-w-[1400px] gap-14 px-6 sm:px-8 lg:grid-cols-12 lg:items-start lg:gap-16 lg:px-12 xl:px-16">
          <div className="lg:col-span-7">
            <p className="mb-4 font-sans text-xs font-bold uppercase tracking-[0.2em] text-brand">
              Persoonlijk en eerlijk advies
            </p>

            <h2 className="mb-7 font-serif text-3xl leading-tight text-foreground sm:text-4xl lg:text-5xl">
              Welke keuze past bij uw onderneming?
            </h2>

            <p className="mb-6 font-sans text-lg leading-relaxed text-foreground-muted">
              Heeft u vooral een overzichtelijke website nodig die u zelf
              beheert en wilt u voordelig starten? Dan kan WordPress prima
              voldoen. Wilt u een eigen ontwerp, veel controle over de
              techniek en ruimte om verder te groeien? Dan kan Next.js beter
              aansluiten.
            </p>

            <p className="mb-6 font-sans leading-relaxed text-foreground-muted">
              Ik bouw websites met Next.js omdat ik veel waarde hecht aan
              maatwerk, technische controle en een doordachte opbouw. Maar ik
              vind het belangrijker dat u de juiste keuze maakt dan dat u
              automatisch voor mijn voorkeursysteem kiest.
            </p>

            <p className="font-sans leading-relaxed text-foreground-muted">
              Daarom bespreek ik eerst uw onderneming, uw klanten en uw
              plannen. U krijgt rechtstreeks contact met mij, een duidelijk
              voorstel en vooraf inzicht in de kosten. Zo weet u waar u aan
              toe bent voordat we beginnen.
            </p>
          </div>

          <div className="border-t border-border-subtle pt-8 lg:col-span-5 lg:mt-16">
            <p className="mb-7 font-serif text-2xl leading-snug text-foreground">
              Soms is een nieuwe website de beste stap. Soms is verbeteren
              voldoende. En soms kunt u beter bij WordPress blijven.
            </p>

            <p className="mb-8 font-sans text-sm leading-relaxed text-foreground-muted">
              Twijfelt u over uw huidige website? Ik kijk er persoonlijk naar
              en geef u een helder advies. Zonder verplichtingen en ook
              wanneer overstappen niet nodig is.
            </p>

            <Link
              href="/contact?intent=quickscan"
              className="inline-flex items-center justify-center gap-3 rounded-sm bg-brand px-7 py-4 font-sans text-sm font-semibold text-white transition-colors duration-300 hover:bg-brand-hover"
            >
              Vraag een gratis websitecheck aan
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-border-subtle bg-background-secondary py-24 sm:py-28 lg:py-32">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-6 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12 xl:px-16">
          <div className="lg:col-span-4">
            <p className="mb-4 font-sans text-xs font-bold uppercase tracking-[0.2em] text-brand">
              Veelgestelde vragen
            </p>

            <h2 className="mb-6 font-serif text-3xl leading-tight text-foreground sm:text-4xl">
              Nog vragen over WordPress of Next.js?
            </h2>

            <p className="font-sans leading-relaxed text-foreground-muted">
              Hieronder vindt u antwoorden op vragen die ondernemers vaak
              hebben bij het kiezen van een websiteplatform.
            </p>
          </div>

          <div className="lg:col-span-8">
            <FAQ items={faqs} schemaId="nextjs-vs-wordpress" />
          </div>
        </div>
      </section>

      <CTASection
        title="Welk websiteplatform past bij uw onderneming?"
        subtitle="Twijfelt u tussen WordPress behouden of overstappen naar Next.js? Ik bekijk uw website persoonlijk en geef u een eerlijk advies."
        button="Vraag gratis websitecheck aan"
        href="/contact?intent=quickscan"
      />
    </>
  );
}
