import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import CTASection from "@/components/CTASection";
import FAQ from "@/components/FAQ";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "WordPress naar Next.js migreren: zo gaat het | WebBoost Partner",
  description:
    "Wat gebeurt er met uw teksten, pagina's en Google-vindbaarheid bij een overstap van WordPress naar Next.js? Lees hoe ik de migratie aanpak. Gratis analyse.",
  alternates: {
    canonical: "/wordpress-naar-nextjs",
  },
  openGraph: {
    title: "WordPress naar Next.js migreren: zo gaat het | WebBoost Partner",
    description:
      "Ontdek hoe een overstap van WordPress naar Next.js verloopt. Met aandacht voor uw bestaande content, Google-vindbaarheid, planning en kosten.",
    url: "https://www.webboostpartner.nl/wordpress-naar-nextjs",
    siteName: "WebBoost Partner",
    locale: "nl_NL",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "WordPress naar Next.js migreren: zo gaat het | WebBoost Partner",
    description:
      "Lees hoe ik uw WordPress-website zorgvuldig migreer naar Next.js, met aandacht voor uw content en vindbaarheid in Google.",
  },
};

interface FAQItem {
  q: string;
  a: string;
}

const faqs: FAQItem[] = [
  {
    q: "Wat gebeurt er met mijn bestaande teksten, blogs en afbeeldingen?",
    a: "Bestaande teksten, blogartikelen en afbeeldingen neem ik binnen de afgesproken migratieomvang mee naar uw nieuwe website. Vooraf bespreken we welke inhoud behouden blijft en wat eventueel kan vervallen. Nieuwe teksten schrijven of bestaande teksten uitgebreid herschrijven valt niet standaard binnen de migratie. Dat kunnen we afzonderlijk afspreken.",
  },
  {
    q: "Blijft mijn huidige website online terwijl u de nieuwe bouwt?",
    a: "In de regel blijft uw bestaande website online terwijl ik aan de nieuwe website werk. Zo blijft uw onderneming tijdens het traject bereikbaar. We spreken vooraf af wanneer de nieuwe website live gaat en hoe de overgang wordt uitgevoerd.",
  },
  {
    q: "Verlies ik mijn posities in Google?",
    a: "Een migratie brengt altijd een zeker risico voor uw vindbaarheid met zich mee. Ik beperk dat risico door bestaande pagina-adressen, belangrijke teksten, paginatitels en interne links vooraf in kaart te brengen. Wanneer adressen veranderen, stel ik passende 301-redirects in. Na de livegang controleer ik de belangrijkste pagina's en de beschikbare meldingen in Google Search Console. Een gelijkblijvende positie of stijging kan ik niet garanderen.",
  },
  {
    q: "Kan WordPress blijven bestaan voor mijn inhoud?",
    a: "Ja, dat kan. WordPress kan achter de nieuwe website blijven functioneren als contentbeheersysteem. U beheert uw teksten, afbeeldingen en blogs dan in de vertrouwde WordPress-omgeving, terwijl Next.js de website aan uw bezoekers toont. We bespreken vooraf of deze oplossing bij uw wensen past.",
  },
  {
    q: "Hoe lang duurt een migratie?",
    a: "Een gemiddeld migratietraject duurt ongeveer 2 tot 4 weken. De werkelijke duur hangt af van het aantal pagina's, de hoeveelheid inhoud, bestaande functies en eventuele koppelingen. Ook is de planning afhankelijk van het tijdig aanleveren van benodigde informatie en materialen. Vooraf spreken we een realistische planning af.",
  },
  {
    q: "Wat kost een WordPress naar Next.js migratie?",
    a: "Een migratie start vanaf € 1.495 exclusief btw. De uiteindelijke prijs hangt af van de omvang van uw website, de hoeveelheid inhoud, bestaande functies en de complexiteit van de omgeving. Na beoordeling ontvangt u een offerte met een vaste prijs en een duidelijke omschrijving van de werkzaamheden.",
  },
  {
    q: "Wat gebeurt er met mijn formulieren en andere functies?",
    a: "Dat bekijken we tijdens de analyse. Sommige functies bouw ik opnieuw, andere kunnen op een andere manier worden ingericht. Onderdelen die niet meer nodig zijn, hoeven niet automatisch mee naar de nieuwe website. Vooraf bespreken we welke functies behouden blijven en wat eventuele extra werkzaamheden kosten.",
  },
  {
    q: "Kan ik na de migratie zelf mijn website aanpassen?",
    a: "Dat hangt af van de manier waarop we uw nieuwe website inrichten. U kunt zelf inhoud beheren via een gekoppeld contentbeheersysteem. WordPress kan daarvoor behouden blijven. Een andere mogelijkheid is dat ik wijzigingen voor u uitvoer. We bespreken vooraf welke oplossing het beste bij uw wensen past.",
  },
  {
    q: "Heb ik technische kennis nodig?",
    a: "Nee. U hoeft geen technische kennis van Next.js te hebben. Ik verzorg de technische werkzaamheden en leg in begrijpelijke taal uit welke keuzes we maken. Zo weet u wat er gebeurt, zonder dat u zich in de techniek hoeft te verdiepen.",
  },
  {
    q: "Zijn hosting en onderhoud bij de migratie inbegrepen?",
    a: "Hosting en onderhoud na oplevering zijn aparte afspraken. Tijdens het traject bespreek ik welke mogelijkheden er zijn en wat eventueel nodig is. De afspraken en bijbehorende kosten worden vooraf duidelijk vastgelegd.",
  },
];

export default function WordPressNaarNextjsPage() {
  return (
    <>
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
                name: "WordPress naar Next.js migreren: zo gaat het | WebBoost Partner",
                description:
                  "Praktische informatie over een overstap van WordPress naar Next.js, met aandacht voor bestaande content, Google-vindbaarheid, planning, kosten en nazorg.",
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
                  "Persoonlijke begeleiding bij de migratie van een bestaande WordPress-website naar Next.js, met aandacht voor bestaande pagina's, content, URL-structuur, Google-vindbaarheid en een zorgvuldige livegang.",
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
                    "WordPress naar Next.js migratie vanaf € 1.495 exclusief btw. De uiteindelijke prijs is afhankelijk van de omvang en complexiteit van het project.",
                },
              },
            ],
          }),
        }}
      />

      {/* HERO */}
      <section className="bg-background pt-32 pb-20 lg:pt-40 lg:pb-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="lg:col-span-7">
            <p className="mb-6 font-sans text-xs font-bold uppercase tracking-[0.25em] text-brand">
              WordPress naar Next.js
            </p>

            <h1 className="mb-8 font-serif text-5xl leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
              WordPress naar{" "}
              <span className="text-brand italic">Next.js</span> migreren
            </h1>

            <p className="mb-8 max-w-2xl font-sans text-lg leading-relaxed text-foreground-muted sm:text-xl">
              Overweegt u uw WordPress-website te vervangen? Dan wilt u
              waarschijnlijk eerst weten wat er met uw bestaande pagina&apos;s,
              teksten en vindbaarheid gebeurt. Ik begeleid de overstap
              persoonlijk en bespreek vooraf wat er nodig is, wat u kunt
              verwachten en welke werkzaamheden binnen de migratie vallen.
            </p>

            <div className="flex flex-col flex-wrap gap-4 sm:flex-row">
              <Link
                href="/contact?intent=migratie_analyse"
                className="inline-flex items-center justify-center gap-2 rounded-sm bg-brand px-8 py-4 font-sans font-medium text-white transition-colors duration-300 hover:bg-brand-hover"
              >
                Vraag gratis migratie-analyse aan
                <ArrowRight size={18} />
              </Link>

              <Link
                href="/pakketten"
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-border-subtle bg-background-secondary px-8 py-4 font-sans font-medium text-foreground transition-colors duration-300 hover:bg-border-subtle"
              >
                Bekijk pakketten
              </Link>
            </div>

            <p className="mt-5 font-sans text-sm leading-relaxed text-foreground-muted">
              Rechtstreeks contact met de webbouwer. Vrijblijvend en zonder
              verplichtingen.
            </p>
          </div>

          <div className="relative lg:col-span-5">
            <div className="relative isolate overflow-hidden border border-border-subtle bg-background-secondary p-7 sm:p-9 lg:p-10">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[43%] z-0 -translate-x-1/2 -translate-y-1/2 select-none font-serif text-[clamp(18rem,28vw,25rem)] leading-none tracking-[-0.12em] text-brand/[0.07]"
              >
                W
              </span>

              <div className="relative z-10">
                <p className="mb-8 font-sans text-xs font-bold uppercase tracking-[0.2em] text-brand">
                  De overstap in het kort
                </p>

                <div className="space-y-7">
                  <div>
                    <p className="mb-1 font-sans text-sm text-foreground-muted">
                      Vanaf
                    </p>
                    <p className="font-serif text-4xl text-foreground sm:text-5xl">
                      € 1.495
                    </p>
                    <p className="mt-1 font-sans text-sm text-foreground-muted">
                      Exclusief btw
                    </p>
                  </div>

                  <div className="border-t border-border-subtle pt-6">
                    <p className="mb-1 font-sans text-sm text-foreground-muted">
                      Gemiddelde doorlooptijd
                    </p>
                    <p className="font-serif text-3xl text-foreground">
                      2 tot 4 weken
                    </p>
                  </div>

                  <div className="border-t border-border-subtle pt-6">
                    <p className="mb-4 font-sans text-sm text-foreground-muted">
                      Vooraf duidelijkheid over
                    </p>

                    <ul className="space-y-3">
                      {[
                        "De inhoud die meegaat",
                        "Werkzaamheden en planning",
                        "Prijs en aanvullende afspraken",
                        "De overdracht van de broncode",
                      ].map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 font-sans text-sm leading-relaxed text-foreground"
                        >
                          <Check
                            size={17}
                            className="mt-0.5 shrink-0 text-brand"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <p className="relative z-10 mt-4 text-right font-sans text-xs text-foreground-muted">
              Persoonlijke begeleiding van begin tot livegang
            </p>
          </div>
        </div>
      </section>

      {/* WAT GAAT ER MEE */}
      <section className="bg-background-secondary py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <div className="lg:col-span-5">
            <p className="mb-5 font-sans text-xs font-bold uppercase tracking-[0.2em] text-brand">
              Uw bestaande website
            </p>

            <h2 className="font-serif text-3xl leading-tight text-foreground sm:text-4xl lg:text-5xl">
              Wat gaat er mee naar uw nieuwe website?
            </h2>
          </div>

          <div className="lg:col-span-7">
            <p className="mb-8 font-sans text-lg leading-relaxed text-foreground-muted">
              Een migratie is meer dan een nieuw ontwerp. Uw bestaande website
              bevat vaak pagina&apos;s, teksten en informatie die u zorgvuldig
              heeft opgebouwd. Samen bepalen we wat behouden blijft en wat
              eventueel kan vervallen.
            </p>

            <ul className="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
              {[
                "Uw bestaande pagina's en teksten",
                "Afbeeldingen en blogartikelen",
                "Paginatitels en beschrijvingen",
                "Interne links tussen uw pagina's",
                "Bestaande URL's waar dat mogelijk is",
                "Functies zoals uw contactformulier, in overleg",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 border-b border-border-subtle pb-4 font-sans text-base leading-relaxed text-foreground"
                >
                  <Check
                    size={18}
                    className="mt-1 shrink-0 text-brand"
                  />
                  {item}
                </li>
              ))}
            </ul>

            <p className="mt-8 font-sans text-sm leading-relaxed text-foreground-muted">
              Onderdelen die niet meer nodig zijn, hoeven niet automatisch mee
              naar de nieuwe website. Nieuwe teksten schrijven of bestaande
              teksten uitgebreid herschrijven valt buiten de standaard
              migratie. Dat kunnen we afzonderlijk afspreken.
            </p>
          </div>
        </div>
      </section>

      {/* GOOGLE EN VINDbaarheid */}
      <section className="bg-background py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="mb-5 font-sans text-xs font-bold uppercase tracking-[0.2em] text-brand">
                Aandacht voor uw vindbaarheid
              </p>

              <h2 className="mb-6 font-serif text-3xl leading-tight text-foreground sm:text-4xl lg:text-5xl">
                Raakt u uw plek in Google kwijt?
              </h2>

              <p className="font-sans text-lg leading-relaxed text-foreground-muted">
                Dit is een van de belangrijkste vragen bij een migratie. Een
                overstap brengt altijd een zeker risico voor uw vindbaarheid
                met zich mee. Niemand kan beloven dat uw posities gelijk
                blijven. Wel kunt u met een zorgvuldige voorbereiding onnodige
                problemen voorkomen.
              </p>
            </div>

            <div className="space-y-8 lg:col-span-7">
              <div className="border-l-2 border-brand pl-6">
                <h3 className="mb-3 font-serif text-2xl text-foreground">
                  1. Uw bestaande pagina-adressen in kaart brengen
                </h3>
                <p className="font-sans text-base leading-relaxed text-foreground-muted">
                  Vooraf maak ik een overzicht van de bestaande pagina-adressen.
                  Per pagina bekijken we of het huidige adres behouden kan
                  blijven of dat een nieuwe bestemming nodig is. Zo weten we
                  welke pagina&apos;s aandacht nodig hebben voordat de nieuwe
                  website online gaat.
                </p>
              </div>

              <div className="border-l-2 border-brand pl-6">
                <h3 className="mb-3 font-serif text-2xl text-foreground">
                  2. Permanente doorverwijzingen instellen
                </h3>
                <p className="font-sans text-base leading-relaxed text-foreground-muted">
                  Verandert een pagina van adres? Dan stel ik een permanente
                  doorverwijzing in. Dit heet een 301-redirect. Bezoekers en
                  zoekmachines worden daarmee naar de bijbehorende nieuwe
                  pagina geleid. Zo voorkomen we dat belangrijke oude adressen
                  onnodig op een niet-bestaande pagina uitkomen.
                </p>
              </div>

              <div className="border-l-2 border-brand pl-6">
                <h3 className="mb-3 font-serif text-2xl text-foreground">
                  3. Bestaande teksten en instellingen meenemen
                </h3>
                <p className="font-sans text-base leading-relaxed text-foreground-muted">
                  Relevante paginatitels, beschrijvingen, koppen en bestaande
                  content worden binnen de afgesproken omvang meegenomen.
                  Ook controleer ik interne links en belangrijke instellingen
                  die bepalen of zoekmachines uw pagina&apos;s mogen opnemen in
                  de zoekresultaten.
                </p>
              </div>

              <div className="border-l-2 border-brand pl-6">
                <h3 className="mb-3 font-serif text-2xl text-foreground">
                  4. De website na de livegang controleren
                </h3>
                <p className="font-sans text-base leading-relaxed text-foreground-muted">
                  Na de livegang controleer ik de belangrijkste pagina&apos;s,
                  de sitemap en de instellingen voor zoekmachines. Ik dien de
                  nieuwe sitemap in bij Google Search Console en bekijk de
                  beschikbare meldingen over indexering en eventuele fouten.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-14 border-t border-border-subtle pt-8 lg:ml-[41.666667%]">
            <p className="font-sans text-base leading-relaxed text-foreground-muted">
              Google moet uw nieuwe pagina&apos;s opnieuw ontdekken en verwerken.
              Daardoor kunnen posities tijdelijk veranderen. Hoe groot die
              veranderingen zijn, verschilt per website en migratie. Daarom
              hoort controle na de livegang bij een zorgvuldige overstap.
            </p>
          </div>
        </div>
      </section>

      {/* MIGRATIETRAJECT */}
      <section className="bg-background-secondary py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-14 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="mb-5 font-sans text-xs font-bold uppercase tracking-[0.2em] text-brand">
                Een overzichtelijk traject
              </p>

              <h2 className="font-serif text-3xl leading-tight text-foreground sm:text-4xl lg:text-5xl">
                Zo verloopt de overstap, stap voor stap
              </h2>
            </div>

            <p className="font-sans text-base leading-relaxed text-foreground-muted lg:col-span-5">
              U weet vooraf wat er gaat gebeuren. Ik begeleid de migratie
              persoonlijk en houd u op de hoogte van de voortgang.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                number: "01",
                title: "Analyse van uw huidige website",
                description:
                  "Ik bekijk uw pagina's, teksten, functies en technische aandachtspunten. Daarna ontvangt u een voorstel met de werkzaamheden, planning en een vaste prijs.",
              },
              {
                number: "02",
                title: "Bepalen wat er meegaat",
                description:
                  "We bespreken welke pagina's, teksten, afbeeldingen en functies behouden blijven. Ook bepalen we hoe u uw inhoud straks wilt beheren.",
              },
              {
                number: "03",
                title: "Opnieuw bouwen met Next.js",
                description:
                  "Ik bouw uw nieuwe website met een ontwerp dat aansluit op uw onderneming en bezoekers. Daarbij houd ik rekening met mobiel gebruik en de afgesproken functionaliteiten.",
              },
              {
                number: "04",
                title: "Testen en voorbereiden",
                description:
                  "Ik controleer de belangrijkste pagina's, formulieren, paginatitels, interne links en doorverwijzingen. Ook bereid ik de livegang zorgvuldig voor.",
              },
              {
                number: "05",
                title: "De nieuwe website live",
                description:
                  "Na de laatste controles zet ik de nieuwe website online. We spreken vooraf af wanneer dit gebeurt, zodat de overgang goed aansluit op uw planning.",
              },
              {
                number: "06",
                title: "Controle na de livegang",
                description:
                  "Ik controleer de belangrijkste pagina's, de indexering en eventuele technische fouten. De precieze omvang van deze nazorg leggen we vooraf vast in de offerte.",
              },
            ].map((step) => (
              <div
                key={step.number}
                className="border-t border-border-subtle pt-6"
              >
                <p className="mb-5 font-serif text-3xl text-brand">
                  {step.number}
                </p>
                <h3 className="mb-3 font-serif text-2xl text-foreground">
                  {step.title}
                </h3>
                <p className="font-sans text-base leading-relaxed text-foreground-muted">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WAT BETEKENT DIT VOOR U */}
      <section className="bg-background py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <div className="lg:col-span-5">
            <p className="mb-5 font-sans text-xs font-bold uppercase tracking-[0.2em] text-brand">
              Uw rol tijdens de migratie
            </p>

            <h2 className="mb-6 font-serif text-3xl leading-tight text-foreground sm:text-4xl lg:text-5xl">
              Wat betekent dit voor u?
            </h2>

            <p className="font-sans text-lg leading-relaxed text-foreground-muted">
              U hoeft de techniek niet te begrijpen of zelf de migratie uit te
              voeren. Ik verzorg de werkzaamheden en vraag u alleen om een
              aantal zaken die nodig zijn om goed te kunnen samenwerken.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="space-y-0">
              {[
                {
                  title: "Toegang tot uw huidige website",
                  description:
                    "Ik heb toegang nodig tot uw bestaande website om de pagina's, inhoud en functies goed te kunnen beoordelen.",
                },
                {
                  title: "Uw keuzes over de inhoud",
                  description:
                    "Samen bepalen we welke pagina's, teksten en afbeeldingen behouden blijven en welke onderdelen kunnen vervallen.",
                },
                {
                  title: "Feedback op het ontwerp",
                  description:
                    "U krijgt gelegenheid om het ontwerp te bekijken en uw feedback te geven voordat de website verder wordt afgerond.",
                },
                {
                  title: "Controle voor de livegang",
                  description:
                    "Voor de nieuwe website online gaat, krijgt u de gelegenheid om de belangrijkste onderdelen te controleren.",
                },
              ].map((item, index) => (
                <div
                  key={item.title}
                  className={`grid grid-cols-1 gap-3 py-6 sm:grid-cols-[2.5rem_1fr] sm:gap-5 ${
                    index !== 0 ? "border-t border-border-subtle" : ""
                  }`}
                >
                  <span className="font-serif text-xl text-brand">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="mb-2 font-serif text-xl text-foreground">
                      {item.title}
                    </h3>
                    <p className="font-sans text-base leading-relaxed text-foreground-muted">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-6 border-l-2 border-brand pl-5 font-sans text-sm leading-relaxed text-foreground-muted">
              Het precieze moment van de livegang spreken we samen af. Zo
              kunnen we rekening houden met uw werkzaamheden en eventuele
              drukke periodes.
            </p>
          </div>
        </div>
      </section>

      {/* KOSTEN */}
      <section className="bg-background-secondary py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <div className="lg:col-span-5">
            <p className="mb-5 font-sans text-xs font-bold uppercase tracking-[0.2em] text-brand">
              Duidelijkheid vooraf
            </p>

            <h2 className="mb-6 font-serif text-3xl leading-tight text-foreground sm:text-4xl lg:text-5xl">
              Wat kost een migratie?
            </h2>

            <p className="font-serif text-4xl text-brand sm:text-5xl">
              Vanaf € 1.495
            </p>
            <p className="mt-2 font-sans text-sm text-foreground-muted">
              Exclusief btw
            </p>
          </div>

          <div className="lg:col-span-7">
            <p className="mb-6 font-sans text-lg leading-relaxed text-foreground-muted">
              De uiteindelijke prijs hangt af van het aantal pagina&apos;s, de
              hoeveelheid inhoud, de bestaande functies en de complexiteit van
              uw website. Een eenvoudige website vraagt immers om andere
              werkzaamheden dan een uitgebreide omgeving met meerdere
              koppelingen.
            </p>

            <p className="mb-8 font-sans text-base leading-relaxed text-foreground-muted">
              Ook eventuele koppelingen met een contentbeheersysteem en
              bijzondere functies bespreek ik vooraf met u. Nieuwe teksten
              schrijven of bestaande teksten uitgebreid herschrijven valt
              niet standaard binnen de migratie. Dat kunnen we afzonderlijk
              afspreken.
            </p>

            <div className="border-t border-border-subtle pt-6">
              <h3 className="mb-3 font-serif text-2xl text-foreground">
                U weet vooraf waar u aan toe bent
              </h3>
              <p className="font-sans text-base leading-relaxed text-foreground-muted">
                Na beoordeling ontvangt u een offerte met een vaste prijs,
                een duidelijke omschrijving van de werkzaamheden en een
                realistische planning. Hosting en onderhoud na oplevering zijn
                aparte afspraken. Ook die bespreken we vooraf.
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/contact?intent=migratie_analyse"
                className="inline-flex items-center justify-center gap-2 rounded-sm bg-brand px-7 py-4 font-sans font-medium text-white transition-colors duration-300 hover:bg-brand-hover"
              >
                Vraag gratis migratie-analyse aan
                <ArrowRight size={18} />
              </Link>

              <Link
                href="/pakketten"
                className="inline-flex items-center justify-center rounded-sm border border-border-subtle px-7 py-4 font-sans font-medium text-foreground transition-colors duration-300 hover:bg-background"
              >
                Bekijk de pakketten
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-background py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <p className="mb-5 font-sans text-xs font-bold uppercase tracking-[0.2em] text-brand">
                Veelgestelde vragen
              </p>

              <h2 className="mb-6 font-serif text-3xl leading-tight text-foreground sm:text-4xl">
                Nog vragen over de overstap?
              </h2>

              <p className="font-sans text-base leading-relaxed text-foreground-muted">
                Hieronder vindt u antwoorden op vragen die vaak spelen bij
                een migratie. Staat uw vraag er niet tussen? Dan bespreek ik
                die graag persoonlijk met u.
              </p>

              <Link
                href="/contact"
                className="mt-6 inline-flex items-center gap-2 font-sans text-sm font-semibold text-brand underline decoration-brand/30 underline-offset-4 transition-colors hover:decoration-brand"
              >
                Stel uw vraag
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="lg:col-span-8">
              <FAQ items={faqs} schemaId="wordpress-naar-nextjs" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        title="Benieuwd wat een overstap voor u betekent?"
        subtitle="Stuur mij het adres van uw huidige WordPress-website. Ik bekijk persoonlijk de belangrijkste pagina's, de bestaande structuur en mogelijke aandachtspunten voor de migratie. U krijgt een eerlijk beeld van wat de overstap inhoudt. Vrijblijvend en zonder verplichtingen."
        button="Vraag gratis migratie-analyse aan"
        href="/contact?intent=migratie_analyse"
      />
    </>
  );
}
