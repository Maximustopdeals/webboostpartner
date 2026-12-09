import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import CTASection from "@/components/CTASection";
import FAQ from "@/components/FAQ";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "WordPress naar Next.js migreren | WebBoost Partner",
  description:
    "Overweegt u uw WordPress-website te laten migreren naar Next.js? Ik begeleid de overstap met aandacht voor uw content, vindbaarheid en websiteprestaties.",
  alternates: {
    canonical: "/wordpress-naar-nextjs",
  },
  openGraph: {
    title: "WordPress naar Next.js migreren | WebBoost Partner",
    description:
      "Een zorgvuldige overstap van WordPress naar Next.js, met persoonlijke begeleiding en aandacht voor uw content, vindbaarheid en websiteprestaties.",
    url: "https://www.webboostpartner.nl/wordpress-naar-nextjs",
    siteName: "WebBoost Partner",
    locale: "nl_NL",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "WordPress naar Next.js migreren | WebBoost Partner",
    description:
      "Een zorgvuldige overstap van WordPress naar Next.js, met aandacht voor uw content, vindbaarheid en websiteprestaties.",
  },
};

interface FAQItem {
  q: string;
  a: string;
}

const faqs: FAQItem[] = [
  {
    q: "Verlies ik mijn posities in Google tijdens de migratie?",
    a: "Een website-migratie brengt altijd een zeker risico voor uw vindbaarheid met zich mee. Ik beperk dat risico door bestaande pagina-adressen, belangrijke teksten, paginatitels en interne links vooraf in kaart te brengen. Wanneer pagina-adressen veranderen, stel ik passende 301-redirects in. Na de livegang controleer ik onder andere de indexering en beschikbare meldingen in Google Search Console. Een gelijkblijvende positie of stijging kan ik niet garanderen. Een zorgvuldige migratie helpt wel om onnodig verlies van vindbaarheid te voorkomen.",
  },
  {
    q: "Wat gebeurt er met mijn bestaande teksten, blogs en afbeeldingen?",
    a: "Bestaande teksten, blogs en afbeeldingen kunnen binnen de afgesproken migratieomvang worden overgezet naar de nieuwe website. Vooraf bespreken we welke content behouden moet blijven. Het schrijven van nieuwe teksten of het uitgebreid herschrijven en redigeren van bestaande content is niet standaard inbegrepen. Dat kan afzonderlijk worden afgesproken en vooraf worden geoffreerd.",
  },
  {
    q: "Kan WordPress na de migratie behouden blijven voor contentbeheer?",
    a: "Ja. WordPress kan eventueel achter de nieuwe website blijven functioneren als contentbeheersysteem. U gebruikt dan de vertrouwde WordPress-omgeving om teksten, afbeeldingen en blogs te beheren, terwijl Next.js de website aan bezoekers toont. Een ander contentbeheersysteem is eveneens mogelijk. De mogelijkheden en eventuele extra kosten bespreek ik vooraf met u.",
  },
  {
    q: "Hoe lang duurt een migratie van WordPress naar Next.js?",
    a: "Een gemiddeld migratietraject duurt ongeveer 2 tot 4 weken. De werkelijke planning hangt af van het aantal pagina&apos;s, de hoeveelheid content, bestaande functionaliteiten en eventuele koppelingen. Ook is de planning afhankelijk van het tijdig aanleveren van benodigde informatie en materialen. Na de eerste beoordeling ontvangt u een duidelijke planning.",
  },
  {
    q: "Wat kost een WordPress naar Next.js migratie?",
    a: "Een migratie start vanaf € 1.495 excl. btw. De uiteindelijke prijs hangt af van de omvang van uw website, de gewenste functionaliteiten en de complexiteit van de bestaande omgeving. Na beoordeling ontvangt u vooraf een duidelijke offerte met een vaste prijs.",
  },
  {
    q: "Kan ik na de migratie zelf mijn website aanpassen?",
    a: "Dat is mogelijk. Afhankelijk van uw wensen kan ik een gebruiksvriendelijk contentbeheersysteem koppelen waarmee u zelf teksten, afbeeldingen en blogs beheert. WordPress kan hiervoor ook behouden blijven. De mogelijkheden en eventuele kosten van het gekozen systeem bespreek ik vooraf met u.",
  },
  {
    q: "Heb ik technische kennis van Next.js nodig?",
    a: "Nee. U hoeft zelf geen technische kennis van Next.js te hebben. Ik verzorg de technische opbouw en bespreek vooraf hoe u uw content eventueel kunt beheren. Zo kunt u zich richten op uw onderneming, terwijl de techniek achter uw website professioneel wordt ingericht.",
  },
];

export default function WordPressNaarNextjsPage() {
  return (
    <>
      {/* STRUCTURED DATA */}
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
                  "Persoonlijke begeleiding bij de overstap van WordPress naar Next.js, met aandacht voor bestaande content, vindbaarheid, URL-structuur en websiteprestaties.",
                isPartOf: {
                  "@id": "https://www.webboostpartner.nl/#website",
                },
                about: {
                  "@id": "https://www.webboostpartner.nl/#organization",
                },
                author: {
                  "@id": "https://www.webboostpartner.nl/over-mij#person",
                },
                mainEntity: {
                  "@id": "https://www.webboostpartner.nl/wordpress-naar-nextjs#service",
                },
                inLanguage: "nl-NL",
              },
              {
                "@type": "Service",
                "@id": "https://www.webboostpartner.nl/wordpress-naar-nextjs#service",
                name: "WordPress naar Next.js migratie",
                serviceType: "Website-migratie van WordPress naar Next.js",
                description:
                  "Zorgvuldige migratie van een WordPress-website naar Next.js, met aandacht voor bestaande content, URL-structuur, vindbaarheid in Google en websiteprestaties.",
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
                    name: "Zuid-Holland",
                  },
                  {
                    "@type": "Country",
                    name: "Nederland",
                  },
                ],
                offers: {
                  "@type": "Offer",
                  priceCurrency: "EUR",
                  price: "1495",
                  description:
                    "WordPress naar Next.js migratie vanaf € 1.495 excl. btw. De uiteindelijke prijs is afhankelijk van de omvang en complexiteit van het project.",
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
            Past uw huidige WordPress-website niet meer bij de plannen voor uw
            onderneming? Misschien is de website lastig te onderhouden, werkt
            deze niet prettig op mobiele apparaten of wilt u meer ruimte voor
            verdere ontwikkeling. Een overstap naar Next.js kan dan het
            overwegen waard zijn. Ik begeleid de overstap en bouw uw website
            opnieuw op, met aandacht voor uw bestaande content, de vindbaarheid
            in Google en een prettige ervaring voor uw bezoekers.
          </p>

          {/* KERNINFORMATIE */}
          <div className="bg-background-secondary p-6 sm:p-8 rounded-sm border border-border-subtle max-w-3xl mb-10">
            <p className="font-sans text-xs uppercase tracking-widest text-brand font-bold mb-3">
              De overstap in het kort
            </p>
            <p className="text-base leading-relaxed text-foreground-muted font-sans">
              Een migratie van WordPress naar Next.js start vanaf{" "}
              <strong className="text-foreground font-semibold">
                € 1.495 excl. btw
              </strong>{" "}
              en duurt gemiddeld{" "}
              <strong className="text-foreground font-semibold">
                2 tot 4 weken
              </strong>
              . Ik verzorg de herbouw van uw website en besteed aandacht aan
              bestaande pagina&apos;s, content, vindbaarheid en eventuele
              doorverwijzingen. Afspraken over toegang tot en overdracht van de
              broncode worden vooraf duidelijk vastgelegd.
            </p>
          </div>

          <ul className="flex flex-wrap items-center gap-x-8 gap-y-4 text-sm font-medium text-foreground mb-12">
            <li className="flex items-center gap-2">
              <Check size={18} className="text-brand" />
              Aandacht voor SEO
            </li>
            <li className="flex items-center gap-2">
              <Check size={18} className="text-brand" />
              Zorgvuldige contentmigratie
            </li>
            <li className="flex items-center gap-2">
              <Check size={18} className="text-brand" />
              Vanaf € 1.495
            </li>
            <li className="flex items-center gap-2">
              <Check size={18} className="text-brand" />
              Persoonlijk contact
            </li>
          </ul>

          <div className="flex flex-col sm:flex-row gap-4 flex-wrap">
            <Link
              href="/contact?intent=migratie_analyse"
              className="inline-flex items-center justify-center gap-2 bg-brand text-white font-sans font-medium px-8 py-4 rounded-sm hover:bg-brand-hover transition-all duration-300"
            >
              Vraag gratis migratie-analyse aan
              <ArrowRight size={18} />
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

      {/* ARTIKEL */}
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
            Wanneer is het verstandig om WordPress te vervangen?
          </h2>

          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            WordPress is een veelzijdig en veelgebruikt websiteplatform. Voor
            veel ondernemingen is het een prima oplossing. Toch kan een website
            na verloop van tijd steeds meer onderhoud vragen of niet meer goed
            aansluiten op uw wensen. Dat kan bijvoorbeeld gebeuren wanneer:
          </p>

          <ul className="space-y-4 mb-8 text-foreground-muted text-lg">
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  Uw website traag aanvoelt
                </strong>{" "}
                Een zwaar thema, veel uitbreidingen of matige hosting kunnen de
                laadtijd en mobiele gebruikerservaring beïnvloeden.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  Updates steeds meer aandacht vragen
                </strong>{" "}
                WordPress, thema&apos;s en uitbreidingen moeten worden bijgewerkt.
                Soms ontstaan daarbij conflicten of onverwachte problemen.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  De techniek onnodig ingewikkeld is geworden
                </strong>{" "}
                Verschillende uitbreidingen en maatwerkoplossingen kunnen het
                beheer en de verdere ontwikkeling lastiger maken.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  Uw website niet meer aansluit op uw plannen
                </strong>{" "}
                Misschien wilt u een ander ontwerp, nieuwe mogelijkheden of
                meer controle over de technische opbouw.
              </span>
            </li>
          </ul>

          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Een overstap naar Next.js kan in zulke situaties een passende
            oplossing zijn. Niet omdat WordPress per definitie tekortschiet,
            maar omdat een andere technische basis soms beter aansluit op uw
            wensen en de ontwikkeling van uw onderneming.
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-12 mb-6">
            Wat zijn de voordelen van Next.js?
          </h2>

          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Next.js biedt veel vrijheid bij het bouwen van websites. De
            technische opbouw kan worden afgestemd op de functies die uw
            onderneming nodig heeft. Dat kan verschillende voordelen opleveren:
          </p>

          <ul className="space-y-4 mb-8 text-foreground-muted text-lg">
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  Controle over prestaties
                </strong>{" "}
                Pagina&apos;s, afbeeldingen en scripts kunnen gericht worden
                geoptimaliseerd. Zo ontstaat ruimte voor een snelle en prettige
                gebruikerservaring.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  Een goede technische basis voor Google
                </strong>{" "}
                Paginatitels, beschrijvingen, interne links en gestructureerde
                gegevens voor zoekmachines kunnen rechtstreeks in de website
                worden ingericht.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  Minder afhankelijkheid van uitbreidingen
                </strong>{" "}
                Functionaliteiten kunnen gericht worden ontwikkeld, waardoor
                voor veel onderdelen geen afzonderlijke WordPress-uitbreiding
                nodig is.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  Een overzichtelijke technische basis
                </strong>{" "}
                De code wordt afgestemd op de functies die uw website
                daadwerkelijk nodig heeft.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  Een ontwerp op maat
                </strong>{" "}
                Geen verplicht standaardthema, maar een ontwerp dat aansluit op
                uw onderneming, doelgroep en doelen.
              </span>
            </li>
          </ul>

          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Next.js is niet automatisch sneller of onderhoudsvrij. De
            uiteindelijke prestaties zijn afhankelijk van de code, hosting,
            content en gebruikte koppelingen. Ook een Next.js-website vraagt om
            technisch onderhoud. Het verschil zit vooral in de controle over de
            manier waarop de website wordt opgebouwd.
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-12 mb-6">
            Uw vindbaarheid in Google tijdens de migratie
          </h2>

          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Een belangrijk aandachtspunt bij een WordPress-migratie is het
            zorgvuldig omgaan met uw bestaande vindbaarheid. Uw website heeft
            mogelijk al waarde opgebouwd in Google. Bestaande pagina&apos;s, links
            en teksten kunnen daaraan bijdragen. Daarom neem ik uw vindbaarheid
            vanaf het begin mee in het migratieplan.
          </p>

          <h3 className="font-serif text-2xl text-foreground mt-8 mb-4">
            Bestaande pagina-adressen in kaart brengen
          </h3>
          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Ik inventariseer de bestaande pagina-adressen en bepaal welke
            adressen behouden blijven en welke een nieuwe bestemming krijgen.
            Wanneer een pagina een ander adres krijgt, leg ik de juiste
            doorverwijzing vooraf vast.
          </p>

          <h3 className="font-serif text-2xl text-foreground mt-8 mb-4">
            301-redirects zorgvuldig instellen
          </h3>
          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Veranderde pagina-adressen worden waar nodig met permanente
            301-redirects doorgestuurd naar de meest relevante nieuwe pagina.
            Zo komen bezoekers en zoekmachines niet onnodig op een niet meer
            bestaande pagina terecht. Daarbij let ik op onnodige
            doorverwijzingen en verkeerde bestemmingen.
          </p>

          <h3 className="font-serif text-2xl text-foreground mt-8 mb-4">
            Bestaande teksten en instellingen meenemen
          </h3>
          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Relevante paginatitels, beschrijvingen, koppen en bestaande content
            worden binnen de afgesproken omvang meegenomen naar de nieuwe
            website. Ook controleer ik interne links en de instellingen die
            bepalen welke pagina&apos;s Google mag opnemen in de zoekresultaten.
            Nieuwe teksten schrijven of bestaande teksten uitgebreid
            herschrijven valt buiten de standaard migratie en kan afzonderlijk
            worden afgesproken.
          </p>

          <h3 className="font-serif text-2xl text-foreground mt-8 mb-4">
            De website na de livegang controleren
          </h3>
          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Na de livegang controleer ik de nieuwe sitemap, de belangrijkste
            pagina&apos;s en de instellingen voor zoekmachines. Ook dien ik de
            sitemap in bij Google Search Console en bekijk ik de beschikbare
            meldingen over indexering en eventuele fouten.
          </p>

          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Deze aanpak helpt om onnodig verlies van vindbaarheid te voorkomen.
            Toch kan niemand garanderen dat alle posities gelijk blijven.
            Google moet de nieuwe website opnieuw verwerken en beoordelen.
            Daarom is controle na de migratie belangrijk.
          </p>

          {/* VERGELIJKING */}
          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-12 mb-6">
            WordPress en Next.js vergeleken
          </h2>

          <p className="text-foreground-muted leading-relaxed mb-8 text-lg">
            Beide systemen kunnen een goede website opleveren. Het verschil
            zit vooral in de manier waarop de website wordt opgebouwd, beheerd
            en uitgebreid.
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
                    Prestaties
                  </td>
                  <td className="p-4 sm:p-5">
                    Afhankelijk van thema, uitbreidingen en hosting
                  </td>
                  <td className="p-4 sm:p-5 text-brand font-semibold">
                    Veel controle over technische optimalisatie
                  </td>
                </tr>
                <tr className="border-b border-border-subtle hover:bg-background-secondary/30 transition-colors">
                  <td className="p-4 sm:p-5 font-medium text-foreground bg-background-secondary/50">
                    Vindbaarheid in Google
                  </td>
                  <td className="p-4 sm:p-5">
                    Via instellingen, uitbreidingen en maatwerk
                  </td>
                  <td className="p-4 sm:p-5 text-brand font-semibold">
                    Rechtstreeks in de website in te richten
                  </td>
                </tr>
                <tr className="border-b border-border-subtle hover:bg-background-secondary/30 transition-colors">
                  <td className="p-4 sm:p-5 font-medium text-foreground bg-background-secondary/50">
                    Content beheren
                  </td>
                  <td className="p-4 sm:p-5">
                    Standaard ingebouwd
                  </td>
                  <td className="p-4 sm:p-5">
                    Via een optioneel contentbeheersysteem of maatwerk
                  </td>
                </tr>
                <tr className="border-b border-border-subtle hover:bg-background-secondary/30 transition-colors">
                  <td className="p-4 sm:p-5 font-medium text-foreground bg-background-secondary/50">
                    Onderhoud
                  </td>
                  <td className="p-4 sm:p-5">
                    Updates van WordPress, thema&apos;s en uitbreidingen
                  </td>
                  <td className="p-4 sm:p-5">
                    Onderhoud van code, gebruikte software en hosting
                  </td>
                </tr>
                <tr className="hover:bg-background-secondary/30 transition-colors">
                  <td className="p-4 sm:p-5 font-medium text-foreground bg-background-secondary/50">
                    Uitbreiden
                  </td>
                  <td className="p-4 sm:p-5">
                    Via thema&apos;s, uitbreidingen en maatwerk
                  </td>
                  <td className="p-4 sm:p-5 text-brand font-semibold">
                    Flexibel maatwerk in de code
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-sm text-foreground-muted leading-relaxed mb-10">
            Meer weten over de technische meetwaarden voor websiteprestaties?
            Lees hoe Google{" "}
            <a
              href="https://developers.google.com/search/docs/appearance/core-web-vitals"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand transition-colors"
            >
              Core Web Vitals uitlegt
            </a>{" "}
            en welke rol deze spelen bij de gebruikerservaring.
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-12 mb-6">
            Wanneer is een migratie geen goede keuze?
          </h2>

          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Een overstap naar Next.js is niet voor iedere onderneming
            noodzakelijk. Soms is het verstandiger om de bestaande
            WordPress-website te verbeteren.
          </p>

          <ul className="space-y-4 mb-8 text-foreground-muted text-lg">
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  Uw website presteert al goed
                </strong>{" "}
                De techniek, snelheid en gebruikerservaring sluiten aan op uw
                wensen.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  U heeft een eenvoudige website
                </strong>{" "}
                Er zijn geen duidelijke problemen met onderhoud, snelheid of
                uitbreidbaarheid.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  Uw budget is beperkt
                </strong>{" "}
                Een migratie past op dit moment niet binnen uw financiële
                mogelijkheden.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  Uw website sterk afhankelijk is van WordPress-functionaliteit
                </strong>{" "}
                Bestaande koppelingen of specifieke functies zijn niet eenvoudig
                te vervangen.
              </span>
            </li>
          </ul>

          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            In zulke situaties adviseer ik liever eerst om de bestaande website
            te verbeteren. Een migratie moet een duidelijke meerwaarde hebben
            voor uw onderneming en niet alleen een technische verandering zijn.
          </p>

          {/* MIGRATIETRAJECT */}
          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-12 mb-6">
            Hoe verloopt een migratie naar Next.js?
          </h2>

          <p className="text-foreground-muted leading-relaxed mb-8 text-lg">
            Een goede migratie begint met inzicht in uw huidige website. Daarna
            werk ik in overzichtelijke stappen toe naar de nieuwe omgeving.
            Vooraf bespreek ik met u wat binnen de opdracht valt, welke
            werkzaamheden nodig zijn en wanneer de website naar verwachting
            klaar is.
          </p>

          <h3 className="font-serif text-2xl text-foreground mt-8 mb-4">
            1. Analyse van uw huidige website
          </h3>
          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Ik bekijk uw bestaande website, belangrijke pagina&apos;s, URL-structuur,
            content, functionaliteiten en technische aandachtspunten. Op basis
            daarvan bepaal ik wat behouden moet blijven en welke onderdelen
            verbetering nodig hebben. U ontvangt vervolgens een duidelijk
            voorstel met de werkzaamheden, planning en een vaste prijs.
          </p>

          <h3 className="font-serif text-2xl text-foreground mt-8 mb-4">
            2. Structuur en content bepalen
          </h3>
          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            We bespreken welke pagina&apos;s, teksten, afbeeldingen en
            functionaliteiten meegaan naar de nieuwe website. Ook bekijken we
            hoe u uw content wilt beheren. Dat kan bijvoorbeeld zonder
            contentbeheersysteem, met een afzonderlijk systeem of met WordPress
            als beheeromgeving achter de nieuwe website.
          </p>

          <h3 className="font-serif text-2xl text-foreground mt-8 mb-4">
            3. Uw website opnieuw bouwen met Next.js
          </h3>
          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Ik bouw de nieuwe website met Next.js en stem het ontwerp af op uw
            onderneming en doelgroep. Daarbij besteed ik aandacht aan de
            mobiele weergave, gebruiksvriendelijkheid, prestaties en de
            technische basis voor Google.
          </p>

          <h3 className="font-serif text-2xl text-foreground mt-8 mb-4">
            4. Testen, doorverwijzingen en livegang
          </h3>
          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Voor de livegang controleer ik de belangrijkste pagina&apos;s,
            functionaliteiten, paginatitels en verwijzingen. Waar nodig stel ik
            301-redirects in. Na de laatste controles verzorg ik de livegang en
            dien ik de nieuwe sitemap in bij Google Search Console.
          </p>

          <h3 className="font-serif text-2xl text-foreground mt-8 mb-4">
            5. Controle na de livegang
          </h3>
          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Na de livegang controleer ik de belangrijkste pagina&apos;s, de
            indexering en eventuele technische fouten. Zo kunnen problemen die
            bij de overstap naar voren komen tijdig worden gesignaleerd. De
            precieze omvang van deze nazorg wordt vooraf in de offerte
            vastgelegd.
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
            bestaande functionaliteiten, de hoeveelheid content en de
            complexiteit van uw website.
          </p>

          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Ook eventuele koppelingen met een contentbeheersysteem, bijzondere
            functies en aanvullende werkzaamheden worden vooraf besproken.
            Schrijfwerk of het uitgebreid herschrijven van bestaande teksten
            valt niet standaard binnen de migratie. U ontvangt een duidelijke
            offerte met een vaste prijs, zodat u vooraf weet waar u aan toe bent.
          </p>

          <p className="text-foreground-muted leading-relaxed mb-12 text-lg">
            Overweegt u in plaats van een migratie een compleet nieuwe website?
            Bekijk dan ook mijn pagina over{" "}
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
            . Twijfelt u nog tussen beide platforms? Lees dan ook mijn
            vergelijking{" "}
            <Link
              href="/nextjs-vs-wordpress"
              className="text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand transition-colors"
            >
              Next.js vs WordPress
            </Link>
            .
          </p>

          {/* FAQ */}
          <div className="pt-12 border-t border-border-subtle mt-16">
            <h2 className="font-serif text-3xl sm:text-4xl text-foreground mb-8">
              Veelgestelde vragen over WordPress naar Next.js
            </h2>
            <FAQ items={faqs} schemaId="wordpress-naar-nextjs" />
          </div>
        </div>
      </article>

      {/* CTA */}
      <CTASection
        title="Ontdek wat een migratie voor uw website kan betekenen"
        subtitle="Stuur mij de URL van uw huidige WordPress-website. Ik bekijk persoonlijk de belangrijkste aandachtspunten en bespreek vrijblijvend of een overstap naar Next.js voor uw onderneming interessant is."
        button="Vraag gratis migratie-analyse aan"
        href="/contact?intent=migratie_analyse"
      />
    </>
  );
}
