import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import CTASection from "@/components/CTASection";
import FAQ from "@/components/FAQ";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SEO Rotterdam: beter gevonden worden in Google | WebBoost Partner",
  description:
    "Vinden klanten u niet in Google? Ik help ondernemers in Rotterdam met technische SEO en lokale vindbaarheid. Vraag een gratis websitecheck aan.",
  alternates: {
    canonical: "/seo-rotterdam",
  },
  openGraph: {
    title: "SEO Rotterdam: beter gevonden worden in Google | WebBoost Partner",
    description:
      "Persoonlijke hulp bij technische SEO en lokale vindbaarheid voor ondernemers in Rotterdam en omgeving.",
    url: "https://www.webboostpartner.nl/seo-rotterdam",
    siteName: "WebBoost Partner",
    locale: "nl_NL",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SEO Rotterdam | WebBoost Partner",
    description:
      "Vinden klanten u niet in Google? Ontdek waar uw website kansen laat liggen. Persoonlijk advies en duidelijke afspraken.",
  },
};

interface FAQItem {
  q: string;
  a: string;
}

interface ContentItem {
  title: string;
  description: string;
}

const faqs: FAQItem[] = [
  {
    q: "Wat kost SEO in Rotterdam?",
    a: "Dat hangt af van uw website en de verbeteringen die nodig zijn. Ik begin met een gratis eerste websitecheck. Daarna bespreek ik welke werkzaamheden zinvol zijn en ontvangt u, indien gewenst, vooraf een duidelijk voorstel met de kosten. Technische SEO is standaard onderdeel van mijn websitepakketten. Aanvullende SEO-werkzaamheden bespreek ik afzonderlijk.",
  },
  {
    q: "Hoe lang duurt het voordat SEO resultaat oplevert?",
    a: "Dat verschilt per website, zoekopdracht en concurrentie. Google moet verbeteringen eerst opnieuw verwerken. Daardoor kan het weken tot maanden duren voordat veranderingen in uw vindbaarheid merkbaar worden. Een vaste termijn of positie in Google kan ik niet beloven.",
  },
  {
    q: "Wat is het verschil tussen technische SEO en lokale SEO?",
    a: "Technische SEO gaat over de manier waarop Google uw website kan vinden, lezen en begrijpen. Lokale SEO richt zich op uw zichtbaarheid bij zoekopdrachten in uw omgeving. Denk aan uw Google Bedrijfsprofiel, duidelijke bedrijfsgegevens en informatie over de plaatsen waar u werkt. Beide onderdelen vullen elkaar aan.",
  },
  {
    q: "Kan ik hulp krijgen met mijn Google Bedrijfsprofiel?",
    a: "Ja, ik kan met u meekijken naar de inrichting en volledigheid van uw Google Bedrijfsprofiel. Ik controleer bijvoorbeeld uw bedrijfsgegevens, categorieën en diensten en kijk of de informatie aansluit op uw website. Een goed ingericht profiel kan uw lokale zichtbaarheid ondersteunen, maar garandeert geen bepaalde positie in Google.",
  },
  {
    q: "Kan ik SEO los afnemen of alleen bij een nieuwe website?",
    a: "U kunt ook met een bestaande website bij mij terecht. Ik bekijk eerst waar de belangrijkste verbeterpunten liggen. Daarna bespreek ik welke werkzaamheden zinvol zijn en ontvangt u vooraf duidelijkheid over de kosten. Technische SEO is standaard inbegrepen bij mijn websitepakketten.",
  },
  {
    q: "Doet WebBoost Partner ook aan linkbuilding?",
    a: "Ik verzorg de interne links op uw website, zodat uw pagina's logisch met elkaar verbonden zijn. Externe links regel ik niet standaard. Heeft u samenwerkingen met andere bedrijven, brancheorganisaties of regionale platforms? Dan kunnen we bekijken of een relevante vermelding met een link naar uw website mogelijk is.",
  },
  {
    q: "Is Next.js goed voor SEO?",
    a: "Next.js biedt goede mogelijkheden om een website zoekmachinevriendelijk op te bouwen. Het gebruik van Next.js zorgt op zichzelf echter niet voor hogere posities in Google. De inhoud, relevantie, technische kwaliteit en concurrentie blijven bepalend. Op mijn pagina over Next.js en WordPress leest u meer over de verschillen.",
  },
];

const technicalItems: ContentItem[] = [
  {
    title: "Vindbaarheid van uw pagina's",
    description:
      "Ik controleer of Google uw belangrijke pagina's kan vinden en of ze in de zoekresultaten kunnen verschijnen.",
  },
  {
    title: "Duidelijke paginatitels",
    description:
      "Passende titels en beschrijvingen helpen bezoekers begrijpen wat ze op uw pagina kunnen vinden.",
  },
  {
    title: "Logische paginaopbouw",
    description:
      "Een duidelijke indeling en herkenbare koppen maken uw website overzichtelijk voor bezoekers en zoekmachines.",
  },
  {
    title: "Interne links",
    description:
      "Ik verbind relevante pagina's met elkaar, zodat bezoekers gemakkelijker doorklikken naar informatie over uw diensten.",
  },
  {
    title: "Duidelijke website-informatie",
    description:
      "Ik zorg dat de belangrijkste informatie over uw onderneming en diensten helder op uw website staat.",
  },
  {
    title: "Een goede technische basis",
    description:
      "Ik controleer onder andere de sitemap en instellingen die zoekmachines helpen uw website goed te verwerken.",
  },
];

const localItems: ContentItem[] = [
  {
    title: "Google Bedrijfsprofiel",
    description:
      "Een volledig en actueel profiel met de juiste bedrijfsgegevens, categorieën en diensten.",
  },
  {
    title: "Herkenbare bedrijfsgegevens",
    description:
      "Uw bedrijfsnaam en contactgegevens moeten op uw website en relevante andere vermeldingen overeenkomen.",
  },
  {
    title: "Uw werkgebied",
    description:
      "Duidelijke informatie over de diensten die u levert en de plaatsen waar u daadwerkelijk klanten helpt.",
  },
  {
    title: "Relevante regionale vermeldingen",
    description:
      "Vermeldingen op passende regionale websites en brancheplatforms kunnen uw lokale aanwezigheid ondersteunen.",
  },
];

const benefits = [
  "U weet welke verbeterpunten aandacht verdienen.",
  "U krijgt uitleg in begrijpelijke taal.",
  "U ontvangt vooraf duidelijkheid over werkzaamheden en kosten.",
  "U heeft rechtstreeks contact met degene die aan uw website werkt.",
];

const steps = [
  {
    number: "01",
    title: "Eerste websitecheck",
    description:
      "Ik bekijk uw website en onderzoek waar de belangrijkste technische en lokale verbeterpunten liggen.",
  },
  {
    number: "02",
    title: "Uitleg en advies",
    description:
      "Ik leg in gewone taal uit wat ik heb gevonden, waarom het belangrijk is en welke verbeteringen zinvol zijn.",
  },
  {
    number: "03",
    title: "Duidelijk voorstel",
    description:
      "U ontvangt vooraf een overzicht van de afgesproken werkzaamheden en de bijbehorende kosten.",
  },
  {
    number: "04",
    title: "Uitvoering en controle",
    description:
      "Na uw akkoord voer ik de afgesproken verbeteringen uit en controleer ik het resultaat.",
  },
];

function SectionIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-12 max-w-3xl lg:mb-16">
      <p className="mb-4 font-sans text-xs font-bold uppercase tracking-[0.2em] text-brand">
        {eyebrow}
      </p>
      <h2 className="mb-5 font-serif text-3xl leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      <p className="text-lg leading-relaxed text-foreground-muted">
        {description}
      </p>
    </div>
  );
}

function ContentGrid({ items }: { items: ContentItem[] }) {
  return (
    <div className="grid grid-cols-1 gap-x-12 gap-y-8 md:grid-cols-2 xl:grid-cols-3">
      {items.map((item, index) => (
        <div
          key={item.title}
          className="border-t border-border-subtle pt-6"
        >
          <p className="mb-3 font-sans text-xs font-semibold tracking-[0.15em] text-brand">
            {String(index + 1).padStart(2, "0")}
          </p>
          <h3 className="mb-3 font-serif text-2xl text-foreground">
            {item.title}
          </h3>
          <p className="leading-relaxed text-foreground-muted">
            {item.description}
          </p>
        </div>
      ))}
    </div>
  );
}

export default function SeoRotterdamPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://www.webboostpartner.nl/seo-rotterdam#webpage",
        url: "https://www.webboostpartner.nl/seo-rotterdam",
        name: "SEO Rotterdam: beter gevonden worden in Google",
        description:
          "Persoonlijke hulp bij technische SEO en lokale vindbaarheid voor ondernemers in Rotterdam en omgeving.",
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
        "@id": "https://www.webboostpartner.nl/seo-rotterdam#service",
        name: "SEO en lokale vindbaarheid in Rotterdam",
        serviceType: [
          "Technische SEO",
          "Lokale SEO",
          "Websiteoptimalisatie",
        ],
        description:
          "Persoonlijke ondersteuning bij technische SEO en lokale vindbaarheid voor ondernemers in Rotterdam en omgeving.",
        provider: {
          "@id": "https://www.webboostpartner.nl/#organization",
        },
        areaServed: [
          {
            "@type": "City",
            name: "Rotterdam",
          },
          {
            "@type": "City",
            name: "Capelle aan den IJssel",
          },
          {
            "@type": "City",
            name: "Krimpen aan den IJssel",
          },
          {
            "@type": "City",
            name: "Ridderkerk",
          },
          {
            "@type": "City",
            name: "Barendrecht",
          },
          {
            "@type": "City",
            name: "Schiedam",
          },
        ],
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.webboostpartner.nl/seo-rotterdam#breadcrumb",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://www.webboostpartner.nl/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "SEO Rotterdam",
            item: "https://www.webboostpartner.nl/seo-rotterdam",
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
          __html: JSON.stringify(structuredData),
        }}
      />

      <main>
        {/* HERO */}
        <section className="bg-background pt-28 pb-16 sm:pt-32 sm:pb-20 lg:flex lg:min-h-[calc(100svh-5rem)] lg:items-center lg:py-20">
          <div className="mx-auto grid w-full max-w-[1600px] grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:gap-14 lg:px-10 2xl:px-12">
            <div className="lg:col-span-7">
              <p className="mb-6 font-sans text-xs font-bold uppercase tracking-[0.25em] text-brand">
                SEO voor ondernemers in Rotterdam en omgeving
              </p>

              <h1 className="mb-8 max-w-4xl font-serif text-5xl leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-7xl 2xl:text-8xl">
                SEO Rotterdam: zorg dat klanten u vinden op het moment dat ze{" "}
                <span className="text-brand italic">zoeken</span>
              </h1>

              <p className="mb-10 max-w-3xl font-sans text-lg leading-relaxed text-foreground-muted sm:text-xl">
                Iemand in Rotterdam zoekt een dienst die u levert. Staat uw
                bedrijf dan in beeld? Ik help zzp&apos;ers en mkb-ondernemers
                om beter gevonden te worden. Ik kijk eerst wat er aan de hand
                is, leg het in gewone taal uit en bespreek vooraf wat
                verbeteren kost. U heeft rechtstreeks contact met mij.
              </p>

              <div className="flex flex-col flex-wrap gap-4 sm:flex-row">
                <Link
                  href="/contact?intent=analyse"
                  className="inline-flex items-center justify-center gap-3 rounded-sm bg-brand px-8 py-4 font-sans font-medium text-white transition-colors duration-300 hover:bg-brand-hover"
                >
                  Vraag een gratis websitecheck aan
                  <ArrowRight size={18} />
                </Link>

                <Link
                  href="/over-mij"
                  className="inline-flex items-center justify-center gap-2 rounded-sm border border-border-subtle px-8 py-4 font-sans font-medium text-foreground transition-colors duration-300 hover:border-brand hover:text-brand"
                >
                  Leer mij kennen
                </Link>
              </div>

              <ul className="mt-10 flex flex-wrap gap-x-7 gap-y-4 text-sm font-medium text-foreground-muted">
                <li className="flex items-center gap-2">
                  <Check size={17} className="text-brand" />
                  Persoonlijk contact
                </li>
                <li className="flex items-center gap-2">
                  <Check size={17} className="text-brand" />
                  Duidelijke afspraken
                </li>
                <li className="flex items-center gap-2">
                  <Check size={17} className="text-brand" />
                  Geen rankingbeloftes
                </li>
              </ul>
            </div>

            <div className="relative lg:col-span-5">
              <div className="relative isolate overflow-hidden border border-border-subtle bg-background-secondary p-7 sm:p-9 lg:p-10 xl:p-12">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-[43%] z-0 -translate-x-1/2 -translate-y-1/2 select-none font-serif text-[clamp(18rem,28vw,25rem)] leading-none tracking-[-0.12em] text-brand/[0.07]"
                >
                  W
                </span>

                <div className="relative z-10">
                  <p className="mb-5 font-sans text-xs font-bold uppercase tracking-[0.2em] text-brand">
                    Eerst inzicht, dan verbeteren
                  </p>

                  <h2 className="mb-6 max-w-md font-serif text-3xl leading-tight text-foreground sm:text-4xl">
                    Weet waar uw website kansen laat liggen.
                  </h2>

                  <p className="mb-9 max-w-lg leading-relaxed text-foreground-muted">
                    Geen onduidelijke rapporten vol vaktermen, maar een
                    persoonlijke beoordeling. U hoort wat goed gaat, wat
                    beter kan en welke stappen voor uw onderneming zinvol
                    zijn.
                  </p>

                  <div className="space-y-0 border-t border-border-subtle">
                    {[
                      {
                        number: "01",
                        title: "Ik bekijk uw website",
                        description:
                          "De belangrijkste technische en lokale aandachtspunten.",
                      },
                      {
                        number: "02",
                        title: "U krijgt begrijpelijk advies",
                        description:
                          "Wat er speelt en welke verbeteringen mogelijk zijn.",
                      },
                      {
                        number: "03",
                        title: "U beslist zelf",
                        description:
                          "U ontvangt vooraf duidelijkheid over het vervolg en de kosten.",
                      },
                    ].map((item) => (
                      <div
                        key={item.number}
                        className="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-border-subtle py-5 last:border-b-0"
                      >
                        <span className="pt-1 font-sans text-sm font-semibold text-brand">
                          {item.number}
                        </span>
                        <div>
                          <h3 className="mb-1 font-semibold text-foreground">
                            {item.title}
                          </h3>
                          <p className="text-sm leading-relaxed text-foreground-muted">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <p className="mt-7 text-sm leading-relaxed text-foreground-muted">
                    De eerste websitecheck is gratis en vrijblijvend. Het
                    uitvoeren van verbeteringen gebeurt alleen na uw akkoord.
                  </p>
                </div>
              </div>

              <p className="mt-4 text-right text-xs tracking-wide text-foreground-muted">
                WebBoost Partner · Persoonlijke SEO-begeleiding
              </p>
            </div>
          </div>
        </section>

        {/* HERKENNING */}
        <section className="bg-background-secondary py-20 sm:py-24 lg:py-32">
          <div className="mx-auto w-full max-w-[1600px] px-6 lg:px-10 2xl:px-12">
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <SectionIntro
                  eyebrow="Herkenbare situatie"
                  title="Een goede website, maar vinden klanten u wel?"
                  description="U heeft tijd en aandacht besteed aan uw onderneming en uw website. Toch blijven de bezoekers of aanvragen misschien achter. Dat kan verschillende oorzaken hebben."
                />
              </div>

              <div className="lg:col-span-7">
                <div className="grid gap-0 sm:grid-cols-2">
                  {[
                    "Uw concurrenten zijn online beter zichtbaar, terwijl u minstens zoveel te bieden heeft.",
                    "Uw website ziet er goed uit, maar levert weinig relevante bezoekers of aanvragen op.",
                    "U weet niet of het probleem bij de techniek, de teksten of de concurrentie ligt.",
                    "Eerdere SEO-aanbiedingen waren onduidelijk en stonden vol vakjargon.",
                  ].map((item, index) => (
                    <div
                      key={item}
                      className="border-t border-border-subtle py-7 sm:px-7 sm:even:border-l sm:even:pl-8"
                    >
                      <span className="mb-4 block font-serif text-3xl text-brand">
                        0{index + 1}
                      </span>
                      <p className="text-lg leading-relaxed text-foreground">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>

                <p className="mt-8 max-w-2xl text-lg leading-relaxed text-foreground-muted">
                  Vaak is er meer mogelijk dan u denkt. Maar voordat u geld
                  uitgeeft aan SEO, is het verstandig om eerst te begrijpen
                  wat er op uw website speelt.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* KORT ANTWOORD */}
        <section className="bg-background py-20 sm:py-24 lg:py-28">
          <div className="mx-auto grid w-full max-w-[1600px] gap-10 px-6 lg:grid-cols-12 lg:gap-16 lg:px-10 2xl:px-12">
            <div className="lg:col-span-4">
              <p className="mb-4 font-sans text-xs font-bold uppercase tracking-[0.2em] text-brand">
                SEO in gewone taal
              </p>
              <h2 className="font-serif text-3xl leading-tight text-foreground sm:text-4xl">
                Wat is SEO eigenlijk?
              </h2>
            </div>

            <div className="lg:col-span-8">
              <p className="mb-8 max-w-4xl text-xl leading-relaxed text-foreground-muted">
                SEO, oftewel zoekmachineoptimalisatie, helpt ervoor te zorgen
                dat Google uw website begrijpt en aan de juiste mensen kan
                tonen. Het gaat niet om zoveel mogelijk bezoekers, maar om
                mensen die daadwerkelijk zoeken naar wat uw onderneming
                aanbiedt.
              </p>

              <div className="grid gap-8 md:grid-cols-3">
                {[
                  {
                    number: "01",
                    title: "Google begrijpt uw website",
                    description:
                      "Uw website moet technisch goed in elkaar zitten, zodat zoekmachines uw pagina&apos;s kunnen vinden en verwerken.",
                  },
                  {
                    number: "02",
                    title: "Uw informatie sluit aan",
                    description:
                      "Uw pagina&apos;s geven duidelijke antwoorden op vragen en zoekopdrachten van potentiële klanten.",
                  },
                  {
                    number: "03",
                    title: "Uw werkgebied is duidelijk",
                    description:
                      "Bezoekers begrijpen welke diensten u aanbiedt en in welke plaatsen u werkzaam bent.",
                  },
                ].map((item) => (
                  <div
                    key={item.number}
                    className="border-t border-border-subtle pt-6"
                  >
                    <p className="mb-5 font-sans text-sm font-semibold text-brand">
                      {item.number}
                    </p>
                    <h3 className="mb-3 font-serif text-2xl text-foreground">
                      {item.title}
                    </h3>
                    <p className="leading-relaxed text-foreground-muted">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* TECHNISCHE SEO */}
        <section className="bg-background-secondary py-20 sm:py-24 lg:py-32">
          <div className="mx-auto w-full max-w-[1600px] px-6 lg:px-10 2xl:px-12">
            <SectionIntro
              eyebrow="Een website die Google begrijpt"
              title="Technische SEO: de basis moet kloppen"
              description="De techniek achter uw website bepaalt mede of Google uw pagina&apos;s goed kan vinden en begrijpen. U hoeft niet te weten hoe dat allemaal werkt. Ik controleer de belangrijke onderdelen en leg uit wat eventuele verbeteringen voor uw website betekenen."
            />

            <ContentGrid items={technicalItems} />

            <div className="mt-12 grid gap-8 border-t border-border-subtle pt-8 lg:grid-cols-12">
              <p className="font-serif text-2xl leading-snug text-foreground lg:col-span-5">
                Niet iedere website heeft dezelfde problemen.
              </p>
              <p className="text-lg leading-relaxed text-foreground-muted lg:col-span-7">
                Daarom begin ik met kijken naar uw bestaande website. Zo
                voorkomen we dat u betaalt voor aanpassingen die niet nodig
                zijn. Ik richt mij op de verbeteringen die voor uw situatie
                daadwerkelijk relevant zijn.
              </p>
            </div>
          </div>
        </section>

        {/* LOKALE SEO */}
        <section className="bg-background py-20 sm:py-24 lg:py-32">
          <div className="mx-auto w-full max-w-[1600px] px-6 lg:px-10 2xl:px-12">
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <SectionIntro
                  eyebrow="Zichtbaar in uw regio"
                  title="Lokale SEO in Rotterdam en omgeving"
                  description="Zoekt iemand een dienstverlener in de buurt? Dan wilt u dat uw onderneming op het juiste moment onder de aandacht komt. Lokale SEO helpt duidelijk te maken wie u bent, wat u doet en waar u klanten helpt."
                />

                <p className="text-lg leading-relaxed text-foreground-muted">
                  Denk bijvoorbeeld aan iemand die zoekt naar een loodgieter
                  in Krimpen aan den IJssel of een adviseur in Rotterdam. De
                  informatie op uw website en uw Google Bedrijfsprofiel moeten
                  aansluiten op uw werkelijke dienstverlening.
                </p>
              </div>

              <div className="lg:col-span-7">
                <ContentGrid items={localItems} />
              </div>
            </div>

            <div className="mt-16 border-t border-border-subtle pt-8">
              <p className="max-w-4xl text-lg leading-relaxed text-foreground-muted">
                Ik werk voor ondernemers in Rotterdam, Capelle aan den IJssel,
                Krimpen aan den IJssel, Ridderkerk, Barendrecht en Schiedam.
                Alleen plaatsnamen aan uw teksten toevoegen is geen goede
                strategie. De inhoud moet passen bij uw diensten en het
                gebied waarin u daadwerkelijk klanten helpt.
              </p>
            </div>
          </div>
        </section>

        {/* WAT KRIJGT DE KLANT */}
        <section className="bg-background-secondary py-20 sm:py-24 lg:py-32">
          <div className="mx-auto grid w-full max-w-[1600px] gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-10 2xl:px-12">
            <div className="lg:col-span-5">
              <SectionIntro
                eyebrow="Duidelijkheid vooraf"
                title="Wat krijgt u van mij?"
                description="U hoeft geen SEO-specialist te zijn om te begrijpen wat er met uw website moet gebeuren. Ik vertaal mijn bevindingen naar duidelijke aandachtspunten en bespreek met u welke vervolgstappen zinvol zijn."
              />

              <p className="text-lg leading-relaxed text-foreground-muted">
                De eerste websitecheck is een vrijblijvende beoordeling op
                hoofdlijnen. Het is geen uitgebreide technische audit en
                omvat geen gratis uitvoering van verbeteringen.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="space-y-0 border-t border-border-subtle">
                {[
                  {
                    number: "01",
                    title: "Een gratis eerste websitecheck",
                    description:
                      "Ik bekijk uw website en breng de belangrijkste aandachtspunten in kaart.",
                  },
                  {
                    number: "02",
                    title: "Een overzicht in gewone taal",
                    description:
                      "U hoort wat ik heb gevonden, waarom het belangrijk is en welke verbeteringen mogelijk zijn.",
                  },
                  {
                    number: "03",
                    title: "Een voorstel vooraf",
                    description:
                      "U ontvangt duidelijkheid over de werkzaamheden, de planning en de kosten voordat we beginnen.",
                  },
                  {
                    number: "04",
                    title: "Uitvoering na uw akkoord",
                    description:
                      "Ik voer de afgesproken verbeteringen uit. Aanvullend werk bespreek ik altijd vooraf.",
                  },
                  {
                    number: "05",
                    title: "Controle en vervolg",
                    description:
                      "Ik controleer de uitgevoerde aanpassingen en bespreek eventuele vervolgstappen met u.",
                  },
                ].map((item) => (
                  <div
                    key={item.number}
                    className="grid grid-cols-[2.5rem_1fr] gap-5 border-b border-border-subtle py-6 sm:grid-cols-[3.5rem_1fr] sm:gap-7"
                  >
                    <span className="pt-1 font-sans text-sm font-semibold text-brand">
                      {item.number}
                    </span>
                    <div>
                      <h3 className="mb-2 font-serif text-2xl text-foreground">
                        {item.title}
                      </h3>
                      <p className="max-w-2xl leading-relaxed text-foreground-muted">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* VERWACHTINGEN */}
        <section className="bg-background py-20 sm:py-24 lg:py-28">
          <div className="mx-auto grid w-full max-w-[1600px] gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-10 2xl:px-12">
            <div className="lg:col-span-5">
              <p className="mb-4 font-sans text-xs font-bold uppercase tracking-[0.2em] text-brand">
                Eerlijke verwachtingen
              </p>
              <h2 className="font-serif text-3xl leading-tight text-foreground sm:text-4xl lg:text-5xl">
                Wat mag u van SEO verwachten?
              </h2>
            </div>

            <div className="lg:col-span-7">
              <p className="mb-6 text-xl leading-relaxed text-foreground-muted">
                SEO is geen knop die u omzet. Google moet verbeteringen
                opnieuw verwerken en uw concurrenten werken ook aan hun
                online zichtbaarheid. Daarom kunnen resultaten weken tot
                maanden op zich laten wachten.
              </p>

              <p className="mb-8 text-lg leading-relaxed text-foreground-muted">
                Een vaste positie of een bepaald aantal aanvragen kan ik niet
                beloven. Wat ik wel doe, is werken aan verbeteringen die
                technisch en inhoudelijk te onderbouwen zijn. Daarbij kijken
                we naar wat voor uw onderneming relevant is.
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                {benefits.map((benefit) => (
                  <div key={benefit} className="flex items-start gap-3">
                    <Check
                      size={19}
                      className="mt-1 shrink-0 text-brand"
                    />
                    <p className="leading-relaxed text-foreground">
                      {benefit}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* INTERNE EN EXTERNE LINKS */}
        <section className="bg-background-secondary py-20 sm:py-24 lg:py-32">
          <div className="mx-auto grid w-full max-w-[1600px] gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-10 2xl:px-12">
            <div className="lg:col-span-5">
              <SectionIntro
                eyebrow="Verbinding en vertrouwen"
                title="Links die uw website verder helpen"
                description="Een goede verbinding tussen uw pagina&apos;s helpt bezoekers om relevante informatie te vinden. Ook vermeldingen op andere websites kunnen een rol spelen in uw online zichtbaarheid."
              />
            </div>

            <div className="grid gap-10 md:grid-cols-2 lg:col-span-7">
              <div className="border-t border-border-subtle pt-6">
                <p className="mb-4 font-sans text-xs font-bold uppercase tracking-[0.15em] text-brand">
                  Binnen uw eigen website
                </p>
                <h3 className="mb-4 font-serif text-2xl text-foreground">
                  Interne links verzorg ik zelf
                </h3>
                <p className="leading-relaxed text-foreground-muted">
                  Ik verbind relevante pagina&apos;s en diensten met elkaar.
                  Daardoor kunnen bezoekers gemakkelijker verder lezen en
                  vinden zoekmachines beter hun weg door uw website.
                </p>
              </div>

              <div className="border-t border-border-subtle pt-6">
                <p className="mb-4 font-sans text-xs font-bold uppercase tracking-[0.15em] text-brand">
                  Samenwerkingen buiten uw website
                </p>
                <h3 className="mb-4 font-serif text-2xl text-foreground">
                  Externe vermeldingen bekijken we samen
                </h3>
                <p className="leading-relaxed text-foreground-muted">
                  Heeft u samenwerkingen met andere bedrijven,
                  brancheorganisaties of regionale platforms? Dan kunnen we
                  bekijken of een relevante vermelding met een link naar uw
                  website mogelijk is. U levert de bestaande contacten of
                  samenwerkingen aan.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* NIEUWE OF BESTAANDE WEBSITE */}
        <section className="bg-background py-20 sm:py-24 lg:py-32">
          <div className="mx-auto w-full max-w-[1600px] px-6 lg:px-10 2xl:px-12">
            <SectionIntro
              eyebrow="Waar staat u nu?"
              title="SEO voor een bestaande of nieuwe website"
              description="Of u nu al een website heeft of nog een nieuwe website overweegt: de juiste aanpak begint bij uw situatie en de doelen van uw onderneming."
            />

            <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
              <div className="border-t border-border-subtle pt-7">
                <p className="mb-4 font-sans text-xs font-bold uppercase tracking-[0.15em] text-brand">
                  U heeft al een website
                </p>
                <h3 className="mb-5 font-serif text-3xl text-foreground">
                  Verbeteren wat er al staat
                </h3>
                <p className="mb-7 max-w-2xl leading-relaxed text-foreground-muted">
                  Ik bekijk waar uw bestaande website kansen laat liggen.
                  Denk aan technische aandachtspunten, een onduidelijke
                  paginastructuur of informatie die beter kan aansluiten op
                  wat uw potentiële klanten zoeken.
                </p>
                <Link
                  href="/contact?intent=analyse"
                  className="inline-flex items-center gap-2 font-medium text-brand transition-colors hover:text-brand-hover"
                >
                  Laat uw website beoordelen
                  <ArrowRight size={17} />
                </Link>
              </div>

              <div className="border-t border-border-subtle pt-7">
                <p className="mb-4 font-sans text-xs font-bold uppercase tracking-[0.15em] text-brand">
                  U wilt een nieuwe website
                </p>
                <h3 className="mb-5 font-serif text-3xl text-foreground">
                  Een goede basis vanaf het begin
                </h3>
                <p className="mb-7 max-w-2xl leading-relaxed text-foreground-muted">
                  Bij een nieuwe website neem ik technische SEO vanaf het
                  begin mee. De structuur, paginatitels en interne links
                  worden zorgvuldig ingericht. Zo hoeft u niet achteraf
                  onnodige technische achterstanden in te halen.
                </p>
                <Link
                  href="/website-laten-maken-rotterdam"
                  className="inline-flex items-center gap-2 font-medium text-brand transition-colors hover:text-brand-hover"
                >
                  Website laten maken in Rotterdam
                  <ArrowRight size={17} />
                </Link>
              </div>
            </div>

            <div className="mt-14 border-t border-border-subtle pt-8">
              <p className="max-w-4xl leading-relaxed text-foreground-muted">
                Technische SEO is standaard onderdeel van mijn{" "}
                <Link
                  href="/pakketten"
                  className="font-medium text-brand underline decoration-brand/30 underline-offset-4 transition-colors hover:decoration-brand"
                >
                  websitepakketten
                </Link>
                . Wilt u weten hoe de keuze voor een websiteplatform samenhangt
                met techniek en vindbaarheid? Lees dan ook mijn vergelijking{" "}
                <Link
                  href="/nextjs-vs-wordpress"
                  className="font-medium text-brand underline decoration-brand/30 underline-offset-4 transition-colors hover:decoration-brand"
                >
                  Next.js versus WordPress
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        {/* MIJN WERKWIJZE */}
        <section className="bg-background-secondary py-20 sm:py-24 lg:py-32">
          <div className="mx-auto w-full max-w-[1600px] px-6 lg:px-10 2xl:px-12">
            <SectionIntro
              eyebrow="Persoonlijk en overzichtelijk"
              title="Van eerste beoordeling naar gerichte verbetering"
              description="U weet vooraf waar u aan toe bent. Ik werk stap voor stap en voer alleen werkzaamheden uit waarmee u heeft ingestemd."
            />

            <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 xl:grid-cols-4">
              {steps.map((step) => (
                <div
                  key={step.number}
                  className="border-t border-border-subtle pt-6"
                >
                  <p className="mb-7 font-serif text-5xl text-brand">
                    {step.number}
                  </p>
                  <h3 className="mb-3 font-serif text-2xl text-foreground">
                    {step.title}
                  </h3>
                  <p className="leading-relaxed text-foreground-muted">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-background py-20 sm:py-24 lg:py-32">
          <div className="mx-auto grid w-full max-w-[1600px] gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-10 2xl:px-12">
            <div className="lg:col-span-4">
              <p className="mb-4 font-sans text-xs font-bold uppercase tracking-[0.2em] text-brand">
                Veelgestelde vragen
              </p>
              <h2 className="mb-6 font-serif text-3xl leading-tight text-foreground sm:text-4xl">
                Meer weten over SEO?
              </h2>
              <p className="max-w-md leading-relaxed text-foreground-muted">
                Heeft u een vraag over uw website of lokale vindbaarheid?
                Hieronder vindt u antwoorden op veelgestelde vragen.
              </p>
            </div>

            <div className="lg:col-span-8">
              <FAQ items={faqs} schemaId="seo-rotterdam" />
            </div>
          </div>
        </section>

        {/* CTA */}
        <CTASection
          wide
          title="Ontdek waar uw website kansen laat liggen"
          subtitle="Stuur mij uw website. Ik bekijk de belangrijkste technische en lokale aandachtspunten en geef u een persoonlijke, vrijblijvende terugkoppeling. U weet daarna beter welke stappen voor uw onderneming zinvol zijn."
          button="Vraag een gratis websitecheck aan"
          href="/contact?intent=analyse"
        />
      </main>
    </>
  );
}
