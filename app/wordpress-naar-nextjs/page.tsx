import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import CTASection from "@/components/CTASection";
import FAQ from "@/components/FAQ";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "WordPress naar Next.js migreren | WebBoost Partner",
  description:
    "Overstappen van WordPress naar Next.js? Ontdek hoe ik uw website zorgvuldig migreer met aandacht voor SEO, snelheid, redirects en behoud van content.",
  alternates: { canonical: "/wordpress-naar-nextjs" },
  keywords: [
    "WordPress naar Next.js",
    "WordPress migratie",
    "website migratie",
    "WordPress alternatief",
    "trage WordPress website",
    "Next.js migratie",
    "WordPress naar moderne website",
  ],
  openGraph: {
    title: "WordPress naar Next.js migreren | WebBoost Partner",
    description:
      "Ontdek de voordelen van een overstap van WordPress naar Next.js. Persoonlijke begeleiding, aandacht voor SEO en een zorgvuldig migratietraject.",
    url: "https://www.webboostpartner.nl/wordpress-naar-nextjs",
    siteName: "WebBoost Partner",
    locale: "nl_NL",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "WordPress naar Next.js migreren | WebBoost Partner",
    description:
      "Een zorgvuldige overstap van WordPress naar Next.js, met aandacht voor snelheid, SEO en behoud van content.",
  },
};

interface FAQItem {
  q: string;
  a: string;
}

const faqs: FAQItem[] = [
  {
    q: "Verlies ik mijn posities in Google tijdens de migratie?",
    a: "Een migratie brengt altijd een zeker SEO-risico met zich mee. Ik beperk dat risico door bestaande URL's, metadata, content en interne links vooraf in kaart te brengen. Waar nodig stel ik 301-redirects in en controleer ik de nieuwe website na de livegang. Een gelijkblijvende positie of stijging kan ik niet garanderen, maar een zorgvuldige aanpak helpt onnodig verlies van vindbaarheid te voorkomen.",
  },
  {
    q: "Wat gebeurt er met mijn teksten, blogs en afbeeldingen?",
    a: "Bestaande teksten, blogs en afbeeldingen neem ik mee in het migratieplan. Afhankelijk van uw wensen kan WordPress als headless CMS behouden blijven. U blijft dan uw vertrouwde omgeving gebruiken voor contentbeheer, terwijl Next.js de website aan de voorkant verzorgt. Een ander CMS is eveneens mogelijk.",
  },
  {
    q: "Hoe lang duurt een migratie?",
    a: "Een gemiddeld migratietraject duurt ongeveer 2 tot 4 weken. De planning hangt af van het aantal pagina's, de hoeveelheid content, bestaande functionaliteiten en eventuele koppelingen. Vooraf ontvangt u een duidelijke planning.",
  },
  {
    q: "Wat kost een WordPress naar Next.js migratie?",
    a: "Een migratie start vanaf € 1.495 excl. btw. De uiteindelijke prijs hangt af van de omvang van uw website, de gewenste functionaliteiten en de complexiteit van de bestaande omgeving. Na beoordeling ontvangt u vooraf een duidelijke offerte met een vaste prijs.",
  },
  {
    q: "Kan ik na de migratie zelf content aanpassen?",
    a: "Ja. Ik kan een gebruiksvriendelijk CMS koppelen waarmee u zelf teksten, afbeeldingen en blogs aanpast. WordPress kan hiervoor ook behouden blijven als headless CMS. De keuze hangt af van uw wensen en de manier waarop u uw website wilt beheren.",
  },
  {
    q: "Ik ken Next.js niet. Is dat een probleem?",
    a: "Nee. U hoeft geen technische kennis van Next.js te hebben. Ik verzorg de technische opbouw en bespreek vooraf hoe u uw content kunt beheren. U kunt zich richten op uw onderneming, terwijl de techniek achter uw website goed wordt ingericht.",
  },
];

export default function WordPressNaarNextjsPage() {
  return (
    <>
      {/* SCHEMA */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebPage",
                "@id": "https://www.webboostpartner.nl/wordpress-naar-nextjs#webpage",
                url: "https://www.webboostpartner.nl/wordpress-naar-nextjs",
                name: "WordPress naar Next.js migreren | WebBoost Partner",
                description:
                  "Persoonlijke begeleiding bij de overstap van WordPress naar Next.js, met aandacht voor SEO, snelheid, redirects en behoud van content.",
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
                "@type": "Service",
                "@id": "https://www.webboostpartner.nl/wordpress-naar-nextjs#service",
                name: "WordPress naar Next.js migratie",
                serviceType: "Website-migratie",
                description:
                  "Website-migratie van WordPress naar Next.js met aandacht voor SEO, URL-structuur, 301-redirects, content en prestaties.",
                provider: {
                  "@id": "https://www.webboostpartner.nl/#organization",
                },
                areaServed: [
                  { "@type": "City", name: "Rotterdam" },
                  { "@type": "Country", name: "Nederland" },
                ],
                offers: {
                  "@type": "Offer",
                  priceCurrency: "EUR",
                  price: "1495",
                  description:
                    "WordPress naar Next.js migratie vanaf € 1.495 excl. btw",
                },
              },
            ],
          }),
        }}
      />

      {/* HERO */}
      <section className="bg-background pt-32 pb-24 lg:pt-40 lg:pb-32">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <p className="font-sans text-xs uppercase tracking-[0.25em] text-brand font-bold mb-6">
            WordPress naar Next.js
          </p>

          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl text-foreground leading-[1.05] tracking-tight mb-8">
            WordPress naar{" "}
            <span className="text-brand italic">Next.js</span> migreren
          </h1>

          <p className="text-lg sm:text-xl max-w-3xl leading-relaxed text-foreground-muted font-sans mb-10">
            Is uw WordPress-website traag, lastig te onderhouden of blijft de
            online groei achter? Dan kan een overstap naar Next.js interessant
            zijn. Ik bouw uw website opnieuw op met aandacht voor{" "}
            <strong className="text-foreground font-semibold">
              snelheid, technische SEO en gebruiksgemak
            </strong>
            . Daarbij besteed ik extra aandacht aan uw bestaande content,
            URL-structuur en vindbaarheid in Google.
          </p>

          {/* TL;DR */}
          <div className="bg-background-secondary p-6 sm:p-8 rounded-sm border border-border-subtle max-w-3xl mb-10">
            <p className="font-sans text-xs uppercase tracking-widest text-brand font-bold mb-3">
              Kort antwoord
            </p>
            <p className="text-base leading-relaxed text-foreground-muted font-sans">
              Een migratie van WordPress naar Next.js start bij WebBoost Partner
              vanaf{" "}
              <strong className="text-foreground font-semibold">
                € 1.495 excl. btw
              </strong>{" "}
              en duurt gemiddeld{" "}
              <strong className="text-foreground font-semibold">
                2 tot 4 weken
              </strong>
              . Ik verzorg de technische overstap, met aandacht voor bestaande
              Google-posities, content en 301-redirects. U behoudt bovendien{" "}
              <strong className="text-foreground font-semibold">
                100% eigenaarschap van de opgeleverde code
              </strong>
              .
            </p>
          </div>

          <ul className="flex flex-wrap items-center gap-x-8 gap-y-4 text-sm font-medium text-foreground mb-12">
            <li className="flex items-center gap-2">
              <Check size={18} className="text-brand" /> Aandacht voor SEO
            </li>
            <li className="flex items-center gap-2">
              <Check size={18} className="text-brand" /> Focus op snelheid
            </li>
            <li className="flex items-center gap-2">
              <Check size={18} className="text-brand" /> Vanaf € 1.495
            </li>
            <li className="flex items-center gap-2">
              <Check size={18} className="text-brand" /> Persoonlijke analyse
            </li>
          </ul>

          <div className="flex flex-col sm:flex-row gap-4 flex-wrap">
            <Link
              href="/contact?intent=migratie_analyse"
              className="inline-flex items-center justify-center gap-2 bg-brand text-white font-sans font-medium px-8 py-4 rounded-sm hover:bg-brand-hover transition-all duration-300"
            >
              Vraag gratis migratie-analyse aan <ArrowRight size={18} />
            </Link>
            <Link
              href="/pakketten"
              className="inline-flex items-center justify-center gap-2 bg-background-secondary text-foreground font-sans font-medium px-8 py-4 rounded-sm hover:bg-border-subtle transition-all duration-300"
            >
              Bekijk pakketten
            </Link>
          </div>
        </div>
      </section>

      {/* CONTENT / ARTIKEL */}
      <article className="bg-background py-24 sm:py-32">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <p className="text-sm font-sans text-foreground-muted mb-10">
            Geschreven door{" "}
            <Link
              href="/over-mij"
              className="text-brand font-medium underline decoration-brand/30 underline-offset-4 hover:decoration-brand transition-colors"
            >
              Ron, WebBoost Partner
            </Link>
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-12 mb-6">
            Herkent u deze problemen bij uw WordPress-website?
          </h2>

          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            WordPress is een veelzijdig en veelgebruikt websiteplatform. Toch
            kunnen bepaalde websites na verloop van tijd steeds meer onderhoud
            vragen of tegen technische beperkingen aanlopen. Bijvoorbeeld:
          </p>

          <ul className="space-y-4 mb-8 text-foreground-muted text-lg">
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  De website wordt trager
                </strong>{" "}
                Vooral op mobiele apparaten kan een zware website voor een
                minder prettige bezoekerservaring zorgen.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  Updates en plugins vragen aandacht
                </strong>{" "}
                Updates moeten regelmatig worden uitgevoerd en kunnen soms
                problemen met andere onderdelen veroorzaken.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  Onderhoud en beveiliging kosten tijd
                </strong>{" "}
                Een WordPress-website vraagt om regelmatige controle van
                software, plugins en beveiligingsinstellingen.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  De online vindbaarheid blijft achter
                </strong>{" "}
                Technische beperkingen, trage pagina&apos;s of een minder goede
                mobiele ervaring kunnen de prestaties van uw website
                beïnvloeden.
              </span>
            </li>
          </ul>

          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Een overstap naar Next.js kan dan een verstandige investering zijn.
            Niet omdat WordPress per definitie slecht is, maar omdat een andere
            technische basis beter kan aansluiten op de eisen en plannen van uw
            onderneming.
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-12 mb-6">
            Wat levert de overstap naar Next.js op?
          </h2>

          <ul className="space-y-4 mb-8 text-foreground-muted text-lg">
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  Snelle laadtijden
                </strong>{" "}
                Next.js biedt veel mogelijkheden om pagina&apos;s, afbeeldingen
                en andere onderdelen efficiënt te laden.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  Een sterke technische SEO-basis
                </strong>{" "}
                Ik richt onder andere metadata, interne links, structured data
                en technische indexeerbaarheid zorgvuldig in.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  Minder afhankelijkheid van plugins
                </strong>{" "}
                Functionaliteiten worden gericht opgebouwd, waardoor minder
                losse WordPress-plugins nodig zijn.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  Meer controle over de techniek
                </strong>{" "}
                De website wordt opgebouwd met moderne technologie en een
                overzichtelijke codebasis.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  Een ontwerp op maat
                </strong>{" "}
                Geen afhankelijkheid van een standaard WordPress-thema, maar
                een website die aansluit op uw onderneming en doelgroep.
              </span>
            </li>
          </ul>

          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            De uiteindelijke prestaties zijn afhankelijk van de technische
            uitwerking, hosting, content en optimalisatie. Daarom besteed ik
            tijdens de bouw aandacht aan zowel de techniek als de
            gebruikerservaring.
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-12 mb-6">
            Uw Google-posities tijdens de migratie
          </h2>

          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Een belangrijke vraag bij een website-migratie is:{" "}
            <em className="italic">
              &quot;Wat gebeurt er met mijn vindbaarheid in Google?&quot;
            </em>{" "}
            Een overstap naar een ander platform kan invloed hebben op uw
            posities. Daarom behandel ik SEO als een vast onderdeel van het
            migratietraject.
          </p>

          <ul className="space-y-4 mb-8 text-foreground-muted text-lg">
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  URL-mapping en 301-redirects
                </strong>{" "}
                Ik breng bestaande URL&apos;s in kaart en stel redirects in
                wanneer pagina-adressen veranderen.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  Metadata en content behouden
                </strong>{" "}
                Bestaande paginatitels, metabeschrijvingen, koppen en relevante
                content neem ik mee in de nieuwe website.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  Structured data controleren
                </strong>{" "}
                Ik controleer bestaande gestructureerde gegevens en richt deze
                waar nodig opnieuw in.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  Controle na livegang
                </strong>{" "}
                Ik dien de nieuwe sitemap in bij Google Search Console en
                controleer de indexering en eventuele fouten.
              </span>
            </li>
          </ul>

          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Een zorgvuldige migratie verkleint het risico op onnodig verlies van
            vindbaarheid. Toch kan niemand vooraf garanderen dat alle
            Google-posities gelijk blijven. Daarom is controle na de livegang
            belangrijk.
          </p>

          {/* SNELHEIDSTABEL */}
          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-12 mb-6">
            WordPress en Next.js: verschil in prestaties
          </h2>

          <p className="text-foreground-muted leading-relaxed mb-8 text-lg">
            De prestaties van een website hangen af van de technische
            uitvoering. Onderstaande vergelijking laat zien waar de verschillen
            in mogelijkheden liggen.
          </p>

          <div className="overflow-x-auto border border-border-subtle rounded-sm shadow-soft mb-8">
            <table className="w-full text-sm font-sans">
              <thead>
                <tr className="bg-background-secondary text-foreground border-b border-border-subtle">
                  <th className="text-left p-4 sm:p-5 font-semibold uppercase tracking-wider text-xs">
                    Onderdeel
                  </th>
                  <th className="text-left p-4 sm:p-5 font-semibold uppercase tracking-wider text-xs">
                    WordPress
                  </th>
                  <th className="text-left p-4 sm:p-5 font-semibold uppercase tracking-wider text-xs text-brand">
                    Next.js
                  </th>
                </tr>
              </thead>
              <tbody className="text-foreground-muted">
                <tr className="border-b border-border-subtle hover:bg-background-secondary/30 transition-colors">
                  <td className="p-4 sm:p-5 font-medium text-foreground bg-background-secondary/50">
                    Laadtijd
                  </td>
                  <td className="p-4 sm:p-5">
                    Afhankelijk van thema, plugins en hosting
                  </td>
                  <td className="p-4 sm:p-5 text-brand font-semibold">
                    Veel controle over optimalisatie
                  </td>
                </tr>
                <tr className="border-b border-border-subtle hover:bg-background-secondary/30 transition-colors">
                  <td className="p-4 sm:p-5 font-medium text-foreground bg-background-secondary/50">
                    Technische SEO
                  </td>
                  <td className="p-4 sm:p-5">
                    Afhankelijk van instellingen en plugins
                  </td>
                  <td className="p-4 sm:p-5 text-brand font-semibold">
                    Direct in de code in te richten
                  </td>
                </tr>
                <tr className="border-b border-border-subtle hover:bg-background-secondary/30 transition-colors">
                  <td className="p-4 sm:p-5 font-medium text-foreground bg-background-secondary/50">
                    Onderhoud
                  </td>
                  <td className="p-4 sm:p-5">
                    Regelmatige updates van software en plugins
                  </td>
                  <td className="p-4 sm:p-5 text-brand font-semibold">
                    Minder afhankelijkheid van plugins
                  </td>
                </tr>
                <tr className="hover:bg-background-secondary/30 transition-colors">
                  <td className="p-4 sm:p-5 font-medium text-foreground bg-background-secondary/50">
                    Uitbreidbaarheid
                  </td>
                  <td className="p-4 sm:p-5">
                    Via thema&apos;s, plugins en maatwerk
                  </td>
                  <td className="p-4 sm:p-5 text-brand font-semibold">
                    Flexibel maatwerk in de code
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-sm text-foreground-muted leading-relaxed mb-10">
            Lees ook hoe Google{" "}
            <a
              href="https://developers.google.com/search/docs/appearance/core-web-vitals"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand transition-colors"
            >
              Core Web Vitals meet
            </a>{" "}
            en welke rol deze meetwaarden spelen bij de gebruikerservaring.
          </p>

          {/* WANNEER GEEN GOED IDEE */}
          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-12 mb-6">
            Wanneer is een migratie geen goede keuze?
          </h2>

          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Een overstap naar Next.js is niet voor iedere website noodzakelijk.
            Soms is het verstandiger om de bestaande WordPress-website te
            verbeteren.
          </p>

          <ul className="space-y-4 mb-8 text-foreground-muted text-lg">
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  Uw website is relatief nieuw
                </strong>{" "}
                en presteert technisch en inhoudelijk al naar behoren.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  U heeft een eenvoudige website
                </strong>{" "}
                zonder problemen met snelheid, onderhoud of uitbreidbaarheid.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  Uw budget is beperkt
                </strong>{" "}
                en een migratie past op dit moment niet binnen uw financiële
                mogelijkheden.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  U bent afhankelijk van specifieke WordPress-functionaliteiten
                </strong>{" "}
                die niet eenvoudig te vervangen zijn.
              </span>
            </li>
          </ul>

          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            In zulke situaties adviseer ik liever eerst optimalisatie van uw
            bestaande website. Zo voorkomt u een investering die op dit moment
            weinig meerwaarde oplevert.
          </p>

          {/* TRAJECT */}
          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-12 mb-6">
            Het migratietraject in vijf stappen
          </h2>

          <h3 className="font-serif text-2xl text-foreground mt-8 mb-4">
            1. Analyse van uw huidige website
          </h3>
          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Ik breng de structuur, belangrijke pagina&apos;s, content,
            functionaliteiten en technische knelpunten in kaart. Op basis
            daarvan ontvangt u een helder migratieplan en een vaste prijs.
          </p>

          <h3 className="font-serif text-2xl text-foreground mt-8 mb-4">
            2. Architectuur en content
          </h3>
          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Ik bepaal samen met u welke onderdelen behouden blijven en waar
            verbetering mogelijk is. Ook bespreek ik hoe u uw content wilt
            beheren, bijvoorbeeld met WordPress als headless CMS of een ander
            beheersysteem.
          </p>

          <h3 className="font-serif text-2xl text-foreground mt-8 mb-4">
            3. Herbouw met Next.js
          </h3>
          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Ik bouw uw website opnieuw op met Next.js. Daarbij besteed ik
            aandacht aan het ontwerp, de mobiele ervaring, laadtijden,
            toegankelijkheid en technische SEO.
          </p>

          <h3 className="font-serif text-2xl text-foreground mt-8 mb-4">
            4. Redirects en livegang
          </h3>
          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Ik controleer de belangrijke URL&apos;s, stel waar nodig
            301-redirects in en test de nieuwe website. Na de laatste controle
            verzorg ik de livegang en dien ik de nieuwe sitemap in bij Google
            Search Console.
          </p>

          <h3 className="font-serif text-2xl text-foreground mt-8 mb-4">
            5. Controle en nazorg
          </h3>
          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Na de livegang controleer ik de indexering, eventuele foutmeldingen
            en de belangrijkste pagina&apos;s. Zo kan ik problemen tijdig
            signaleren en waar nodig bijsturen.
          </p>

          {/* KOSTEN */}
          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-12 mb-6">
            Wat kost een WordPress naar Next.js migratie?
          </h2>

          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Een migratie start vanaf{" "}
            <strong className="text-foreground font-semibold">
              € 1.495 excl. btw
            </strong>
            . De uiteindelijke prijs hangt af van het aantal pagina&apos;s, de
            bestaande functionaliteiten en de complexiteit van uw website. U
            ontvangt vooraf een duidelijke offerte met een vaste prijs.
          </p>

          <p className="text-foreground-muted leading-relaxed mb-12 text-lg">
            Overweegt u een compleet nieuwe website? Bekijk dan ook mijn pagina
            over{" "}
            <Link
              href="/website-laten-maken-rotterdam"
              className="text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand transition-colors"
            >
              een website laten maken in Rotterdam
            </Link>{" "}
            of bekijk de{" "}
            <Link
              href="/pakketten"
              className="text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand transition-colors"
            >
              websitepakketten en prijzen
            </Link>
            . Twijfelt u nog tussen WordPress en Next.js? Lees dan mijn
            vergelijking:{" "}
            <Link
              href="/nextjs-vs-wordpress"
              className="text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand transition-colors"
            >
              Next.js vs WordPress
            </Link>
            .
          </p>

          <div className="pt-12 border-t border-border-subtle mt-16">
            <h2 className="font-serif text-3xl sm:text-4xl text-foreground mb-8">
              Veelgestelde vragen over WordPress naar Next.js
            </h2>
            <FAQ items={faqs} schemaId="wordpress-naar-nextjs" />
          </div>
        </div>
      </article>

      {/* CTA SECTIE */}
      <CTASection
        title="Ontdek wat een migratie voor uw website oplevert"
        subtitle="Stuur mij de URL van uw huidige WordPress-website. Ik bekijk de technische aandachtspunten en bespreek vrijblijvend de mogelijkheden voor een overstap naar Next.js."
        button="Vraag gratis migratie-analyse aan"
        href="/contact?intent=migratie_analyse"
      />
    </>
  );
}
