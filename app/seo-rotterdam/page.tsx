import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import CTASection from "@/components/CTASection";
import FAQ from "@/components/FAQ";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SEO Rotterdam | Technische SEO en lokale vindbaarheid",
  description:
    "Wilt u beter gevonden worden in Rotterdam? Ik help ondernemers met technische SEO, lokale vindbaarheid en websiteoptimalisatie. Persoonlijk contact en duidelijke afspraken.",
  alternates: {
    canonical: "/seo-rotterdam",
  },
  openGraph: {
    title: "SEO Rotterdam | WebBoost Partner",
    description:
      "Persoonlijke hulp bij technische SEO, lokale vindbaarheid en websiteoptimalisatie in Rotterdam en omgeving.",
    url: "https://www.webboostpartner.nl/seo-rotterdam",
    siteName: "WebBoost Partner",
    locale: "nl_NL",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SEO Rotterdam | WebBoost Partner",
    description:
      "Technische SEO en lokale vindbaarheid voor ondernemers in Rotterdam. Rechtstreeks contact met uw websitebouwer.",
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
    a: "Dat hangt af van uw website en de verbeteringen die nodig zijn. Ik begin met een vrijblijvende beoordeling van uw website. Daarna bespreek ik welke werkzaamheden zinvol zijn en ontvangt u, indien gewenst, vooraf een duidelijk voorstel. Technische SEO is standaard onderdeel van mijn websitepakketten. Aanvullende werkzaamheden bespreek ik afzonderlijk.",
  },
  {
    q: "Hoe lang duurt het voordat SEO resultaat oplevert?",
    a: "Dat verschilt per website, zoekopdracht en concurrentie. Technische verbeteringen kunnen vaak direct worden doorgevoerd. Het effect op uw organische vindbaarheid wordt meestal pas na verloop van tijd zichtbaar. Bij concurrerende zoekopdrachten kan het meerdere maanden duren voordat veranderingen in posities merkbaar worden. Een vaste termijn of positie kan ik niet garanderen.",
  },
  {
    q: "Wat is het verschil tussen technische SEO en lokale SEO?",
    a: "Technische SEO richt zich op de technische toegankelijkheid en structuur van uw website. Denk aan indexeerbaarheid, metadata, interne links, gestructureerde gegevens en websiteprestaties. Lokale SEO helpt zoekmachines en potentiële klanten begrijpen waar uw onderneming actief is. Denk aan uw Google Bedrijfsprofiel, consistente bedrijfsgegevens en relevante lokale informatie.",
  },
  {
    q: "Kan ik hulp krijgen met mijn Google Bedrijfsprofiel?",
    a: "Ik kan met u meekijken naar de inrichting en optimalisatie van uw Google Bedrijfsprofiel. Daarbij kijk ik onder andere naar de bedrijfscategorie, bedrijfsomschrijving, diensten en contactgegevens. Ook controleer ik of de informatie aansluit op uw website. Een goed ingericht profiel ondersteunt uw lokale zichtbaarheid, maar garandeert geen bepaalde positie in Google.",
  },
  {
    q: "Kan ik SEO los afnemen of alleen bij een nieuwe website?",
    a: "Technische SEO is standaard inbegrepen bij mijn websitepakketten. Heeft u al een bestaande website, dan kan ik eerst de technische en inhoudelijke verbeterpunten beoordelen. Op basis daarvan bespreek ik welke aanvullende werkzaamheden mogelijk en zinvol zijn.",
  },
  {
    q: "Doet WebBoost Partner ook aan linkbuilding?",
    a: "Ik kijk naar de kwaliteit en relevantie van externe verwijzingen naar uw website. Waar dat passend is, bespreek ik mogelijkheden voor relevante lokale vermeldingen en samenwerkingen. Ik richt mij liever op duurzame, relevante verwijzingen dan op grote aantallen links zonder duidelijke waarde.",
  },
  {
    q: "Is Next.js goed voor SEO?",
    a: "Next.js biedt goede technische mogelijkheden om een website zoekmachinevriendelijk op te bouwen. Denk aan pagina's die goed door zoekmachines verwerkt kunnen worden, afzonderlijke metadata en geoptimaliseerde afbeeldingen. Het gebruik van Next.js levert op zichzelf geen hogere posities op. De inhoud, relevantie, techniek en concurrentie blijven bepalend.",
  },
];

const technicalItems: ContentItem[] = [
  {
    title: "Indexeerbaarheid",
    description:
      "Ik controleer of zoekmachines uw belangrijke pagina's kunnen vinden en opnemen in de zoekresultaten.",
  },
  {
    title: "Paginatitels en beschrijvingen",
    description:
      "Passende titels en beschrijvingen helpen zoekmachines en bezoekers begrijpen waar een pagina over gaat.",
  },
  {
    title: "Gestructureerde gegevens",
    description:
      "Aanvullende informatie over uw website en onderneming helpt zoekmachines de inhoud beter te begrijpen.",
  },
  {
    title: "Interne links",
    description:
      "Een logische verbinding tussen uw pagina's helpt bezoekers en zoekmachines belangrijke informatie te vinden.",
  },
  {
    title: "Sitemap en robots.txt",
    description:
      "Ik zorg voor een duidelijke sitemap en passende richtlijnen voor zoekmachines.",
  },
  {
    title: "Duidelijke paginaopbouw",
    description:
      "Een logische indeling met duidelijke koppen maakt uw pagina's overzichtelijker en toegankelijker.",
  },
];

const localItems: ContentItem[] = [
  {
    title: "Google Bedrijfsprofiel",
    description:
      "Een volledig en actueel bedrijfsprofiel met de juiste gegevens, categorieën en diensten.",
  },
  {
    title: "Consistente bedrijfsgegevens",
    description:
      "Uw bedrijfsnaam, adresgegevens en contactinformatie moeten op relevante plekken overeenkomen.",
  },
  {
    title: "Lokale informatie",
    description:
      "Informatie die aansluit op uw diensten, doelgroep en het gebied waarin u daadwerkelijk werkzaam bent.",
  },
  {
    title: "Relevante vermeldingen",
    description:
      "Vermeldingen op betrouwbare regionale websites en brancheplatforms kunnen bijdragen aan uw lokale zichtbaarheid.",
  },
];

const performanceItems: ContentItem[] = [
  {
    title: "Laadtijd van de belangrijkste inhoud",
    description:
      "Hoe snel het belangrijkste zichtbare onderdeel van uw pagina verschijnt.",
  },
  {
    title: "Reactie op bezoekers",
    description:
      "Hoe snel uw website reageert wanneer iemand bijvoorbeeld op een knop klikt of een menu opent.",
  },
  {
    title: "Stabiliteit van de pagina",
    description:
      "Of onderdelen van uw website tijdens het laden onverwacht verspringen.",
  },
];

const nextjsItems: ContentItem[] = [
  {
    title: "Goed verwerkbare pagina's",
    description:
      "Pagina's kunnen vooraf of op de server worden opgebouwd, zodat zoekmachines de inhoud goed kunnen verwerken.",
  },
  {
    title: "Eigen instellingen per pagina",
    description:
      "Iedere pagina kan een passende titel, beschrijving en andere zoekmachine-instellingen krijgen.",
  },
  {
    title: "Geoptimaliseerde afbeeldingen",
    description:
      "Afbeeldingen worden afgestemd op het scherm en de manier waarop bezoekers uw website bekijken.",
  },
  {
    title: "Efficiënt laden",
    description:
      "Ook lettertypen en andere onderdelen worden zorgvuldig ingericht om onnodige vertraging te beperken.",
  },
];

function ContentList({ items }: { items: ContentItem[] }) {
  return (
    <ul className="space-y-5 mb-8 text-foreground-muted text-lg">
      {items.map((item) => (
        <li key={item.title} className="flex items-start gap-3">
          <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
          <span>
            <strong className="text-foreground font-semibold">
              {item.title}
            </strong>{" "}
            · {item.description}
          </span>
        </li>
      ))}
    </ul>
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
        name: "SEO Rotterdam | Technische SEO en lokale vindbaarheid",
        description:
          "Persoonlijke hulp bij technische SEO, lokale vindbaarheid en websiteoptimalisatie voor ondernemers in Rotterdam en omgeving.",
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
        name: "Technische SEO en lokale vindbaarheid",
        serviceType: [
          "Technische SEO",
          "Lokale SEO",
          "Websiteoptimalisatie",
          "Core Web Vitals optimalisatie",
        ],
        description:
          "Persoonlijke ondersteuning bij technische SEO, lokale vindbaarheid en websiteoptimalisatie voor ondernemers in Rotterdam en omgeving.",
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
            name: "Schiedam",
          },
          {
            "@type": "City",
            name: "Barendrecht",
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
      {/* STRUCTURED DATA */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />

      {/* HERO */}
      <section className="bg-background pt-32 pb-24 lg:pt-40 lg:pb-32">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <p className="font-sans text-xs uppercase tracking-[0.25em] text-brand font-bold mb-6">
            Technische SEO & lokale vindbaarheid
          </p>

          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl text-foreground leading-[1.05] tracking-tight mb-8">
            SEO Rotterdam voor een website die{" "}
            <span className="text-brand italic">
              beter gevonden wordt
            </span>
          </h1>

          <p className="text-lg sm:text-xl max-w-3xl leading-relaxed text-foreground-muted font-sans mb-10">
            Wanneer potentiële klanten in Google zoeken naar uw
            diensten, wilt u dat uw onderneming zichtbaar is. Ik help
            zzp&apos;ers en mkb-ondernemers in Rotterdam met een goede
            technische basis, lokale vindbaarheid en het verbeteren
            van bestaande websites. U heeft rechtstreeks contact met
            mij. Ik kijk samen met u waar verbeteringen mogelijk zijn
            en bespreek vooraf wat daarvoor nodig is.
          </p>

          <div className="bg-background-secondary p-6 sm:p-8 rounded-sm border border-border-subtle max-w-3xl mb-10">
            <p className="font-sans text-xs uppercase tracking-widest text-brand font-bold mb-3">
              Mijn aanpak
            </p>

            <p className="text-base leading-relaxed text-foreground-muted font-sans">
              Ik kijk naar de technische basis van uw website, de
              paginastructuur en de mogelijkheden om uw lokale
              vindbaarheid te verbeteren. Bij een nieuwe website neem
              ik technische SEO vanaf het begin mee. Heeft u al een
              website? Dan breng ik eerst de belangrijkste
              verbeterpunten in kaart. U ontvangt vooraf duidelijkheid
              over de werkzaamheden en de kosten.
            </p>
          </div>

          <ul className="flex flex-wrap items-center gap-x-8 gap-y-4 text-sm font-medium text-foreground mb-12">
            <li className="flex items-center gap-2">
              <Check size={18} className="text-brand" />
              Technische SEO
            </li>
            <li className="flex items-center gap-2">
              <Check size={18} className="text-brand" />
              Lokale vindbaarheid
            </li>
            <li className="flex items-center gap-2">
              <Check size={18} className="text-brand" />
              Goede websiteprestaties
            </li>
            <li className="flex items-center gap-2">
              <Check size={18} className="text-brand" />
              Rechtstreeks contact
            </li>
          </ul>

          <div className="flex flex-col sm:flex-row gap-4 flex-wrap">
            <Link
              href="/contact?intent=analyse"
              className="inline-flex items-center justify-center gap-2 bg-brand text-white font-sans font-medium px-8 py-4 rounded-sm hover:bg-brand-hover transition-all duration-300"
            >
              Vraag een websitecheck aan <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* AANDACHTSPUNTEN */}
      <section className="bg-background-secondary py-24 sm:py-32 border-y border-border-subtle">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl mb-14">
            <p className="font-sans text-xs uppercase tracking-[0.2em] text-brand font-bold mb-4">
              Een sterke basis
            </p>

            <h2 className="font-serif text-3xl sm:text-4xl text-foreground mb-5">
              Waar ik bij SEO op let
            </h2>

            <p className="text-lg leading-relaxed text-foreground-muted">
              Goede vindbaarheid begint met een website die technisch
              goed werkt, relevante informatie biedt en aansluit op
              wat uw potentiële klanten zoeken.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                k: "Technische SEO",
                v: "Een toegankelijke website met een logische structuur en correcte indexering.",
                num: "01",
              },
              {
                k: "Lokale vindbaarheid",
                v: "Duidelijke informatie over uw onderneming, diensten en werkgebied.",
                num: "02",
              },
              {
                k: "Websiteprestaties",
                v: "Aandacht voor laadtijden, stabiliteit en gebruiksgemak.",
                num: "03",
              },
            ].map((item) => (
              <div
                key={item.num}
                className="bg-background border border-border-subtle p-8 sm:p-10 rounded-sm shadow-soft flex flex-col items-start"
              >
                <p className="font-sans text-xs uppercase tracking-widest text-foreground-muted font-semibold mb-4">
                  {item.k}
                </p>

                <p className="font-serif text-6xl text-brand mb-4">
                  {item.num}
                </p>

                <p className="text-foreground-muted font-sans leading-relaxed">
                  {item.v}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INHOUDELIJKE PAGINA */}
      <article className="bg-background py-24 sm:py-32">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <p className="text-sm font-sans text-foreground-muted mb-10">
            Geschreven door{" "}
            <Link
              href="/over-mij"
              className="text-brand font-medium underline decoration-brand/30 underline-offset-4 hover:decoration-brand transition-colors"
            >
              Ron · WebBoost Partner
            </Link>
          </p>

          {/* WAAROM SEO */}
          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-12 mb-6">
            Waarom SEO in Rotterdam belangrijk is
          </h2>

          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Wanneer iemand in Rotterdam zoekt naar een product of
            dienst, wilt u dat uw onderneming tussen de relevante
            zoekresultaten verschijnt. Daarvoor is meer nodig dan
            alleen een website met de juiste zoekwoorden. Google moet
            uw website goed kunnen begrijpen en bezoekers moeten snel
            vinden wat zij zoeken.
          </p>

          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Een goede SEO-basis bestaat uit verschillende onderdelen.
            De techniek moet in orde zijn, de inhoud moet aansluiten
            op wat bezoekers zoeken en uw website moet duidelijk
            maken welke diensten u aanbiedt en in welke regio u
            werkzaam bent. Die onderdelen moeten elkaar versterken.
          </p>

          {/* TECHNISCHE SEO */}
          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-16 mb-6">
            Technische SEO
          </h2>

          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Technische SEO zorgt ervoor dat zoekmachines uw website
            goed kunnen vinden, begrijpen en opnemen in de
            zoekresultaten. Ook draagt een goede technische basis bij
            aan een prettige ervaring voor bezoekers.
          </p>

          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Bij het bouwen en verbeteren van websites besteed ik
            onder andere aandacht aan:
          </p>

          <ContentList items={technicalItems} />

          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Niet iedere website heeft dezelfde verbeterpunten.
            Daarom kijk ik eerst naar de bestaande situatie. Zo
            kunnen we bepalen welke technische aanpassingen
            daadwerkelijk nodig zijn.
          </p>

          {/* LOKALE SEO */}
          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-16 mb-6">
            Lokale SEO in Rotterdam
          </h2>

          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Lokale SEO helpt uw onderneming zichtbaar te worden bij
            zoekopdrachten met een plaatsnaam of regionale intentie.
            Denk aan potentiële klanten die in Rotterdam zoeken naar
            een dienstverlener in hun omgeving.
          </p>

          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Ik kijk daarbij naar verschillende onderdelen die
            bijdragen aan een duidelijke lokale online aanwezigheid:
          </p>

          <ContentList items={localItems} />

          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Ik richt mij op ondernemers in Rotterdam en omliggende
            plaatsen, waaronder Capelle aan den IJssel, Krimpen aan
            den IJssel, Ridderkerk, Schiedam en Barendrecht. De inhoud
            van uw website moet aansluiten op uw werkelijke
            dienstverlening en het gebied waarin u klanten helpt.
            Alleen plaatsnamen toevoegen is geen effectieve lokale
            SEO-strategie.
          </p>

          {/* CORE WEB VITALS */}
          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-16 mb-6">
            Core Web Vitals en websiteprestaties
          </h2>

          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Een website moet niet alleen goed gevonden worden, maar
            ook prettig werken. Google gebruikt Core Web Vitals om
            belangrijke onderdelen van de gebruikerservaring te
            meten. Daarbij wordt onder andere gekeken naar:
          </p>

          <ContentList items={performanceItems} />

          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Ik bouw websites met Next.js en besteed aandacht aan
            laadtijden, afbeeldingen, lettertypen en de opbouw van
            pagina&apos;s. Daarmee werk ik aan een snelle en stabiele
            gebruikerservaring. De uiteindelijke prestaties zijn
            afhankelijk van onder andere de inhoud, hosting en
            gebruikte functionaliteiten.
          </p>

          {/* NEXT.JS SEO */}
          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-16 mb-6">
            SEO voor Next.js websites
          </h2>

          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Next.js biedt goede mogelijkheden om een website
            technisch zoekmachinevriendelijk op te bouwen. Het helpt
            mij om de pagina&apos;s, afbeeldingen en instellingen
            zorgvuldig in te richten. Daardoor kan ik vanaf de
            technische basis rekening houden met vindbaarheid en
            gebruiksgemak.
          </p>

          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Ik besteed daarbij onder andere aandacht aan:
          </p>

          <ContentList items={nextjsItems} />

          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Het gebruik van Next.js zorgt op zichzelf niet voor
            hogere posities in Google. De technische mogelijkheden
            helpen wel om een goede basis te bouwen. Uiteindelijk
            bepalen ook de inhoud, concurrentie, relevantie en
            autoriteit van uw website hoe goed u gevonden wordt.
          </p>

          {/* NIEUWE EN BESTAANDE WEBSITES */}
          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-16 mb-6">
            SEO bij een nieuwe of bestaande website
          </h2>

          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Bij een nieuwe website neem ik technische SEO vanaf het
            begin mee. Ik besteed aandacht aan de paginastructuur,
            paginatitels, interne links, indexeerbaarheid en
            websiteprestaties. Zo ontstaat een goede technische basis
            waarop u verder kunt bouwen.
          </p>

          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Heeft u al een website? Dan kan ik eerst bekijken waar
            verbeteringen mogelijk zijn. Denk aan technische
            knelpunten, een onduidelijke paginastructuur of
            mogelijkheden om bestaande informatie beter te laten
            aansluiten op relevante zoekopdrachten.
          </p>

          <p className="text-foreground-muted leading-relaxed mb-12 text-lg">
            Ik bespreek vooraf welke werkzaamheden zinvol zijn en
            wat de kosten daarvan zijn. Advies over de inhoud en
            structuur van uw pagina&apos;s hoort daarbij. Het
            schrijven of uitgebreid herschrijven van webteksten is
            aanvullend werk. Als dat nodig is, bespreek ik dit
            vooraf met u en ontvangt u daarvoor een afzonderlijk
            voorstel. U heeft rechtstreeks contact met mij en weet
            precies wie uw website beoordeelt en aan de verbeteringen
            werkt.
          </p>

          {/* MIJN AANPAK */}
          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-16 mb-6">
            Mijn werkwijze
          </h2>

          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Ik begin met een vrijblijvende beoordeling van uw
            website. Daarbij kijk ik naar de technische basis,
            paginastructuur, vindbaarheid en gebruikerservaring.
            Vervolgens bespreek ik met u welke verbeteringen
            prioriteit hebben.
          </p>

          <ul className="space-y-5 mb-8 text-foreground-muted text-lg">
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  1. Analyse
                </strong>{" "}
                · Ik onderzoek de technische staat van uw website
                en breng mogelijke verbeterpunten in kaart.
              </span>
            </li>

            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  2. Advies
                </strong>{" "}
                · Ik bespreek welke verbeteringen het meeste
                aandacht verdienen en wat daarvoor nodig is.
              </span>
            </li>

            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  3. Uitvoering
                </strong>{" "}
                · Na uw akkoord voer ik de afgesproken technische
                verbeteringen uit. Eventuele aanvullende
                werkzaamheden bespreek ik vooraf met u.
              </span>
            </li>

            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  4. Controle
                </strong>{" "}
                · Ik controleer de aanpassingen en bespreek
                eventuele vervolgstappen.
              </span>
            </li>
          </ul>

          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            U ontvangt vooraf duidelijkheid over de werkzaamheden
            en de kosten. Ik doe geen beloftes over vaste
            Google-posities, maar richt mij op verbeteringen die
            technisch en inhoudelijk onderbouwd zijn.
          </p>

          {/* WEBSITE LATEN MAKEN */}
          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-16 mb-6">
            Website laten maken en SEO in één
          </h2>

          <p className="text-foreground-muted leading-relaxed mb-12 text-lg">
            De technische basis van een website heeft invloed op
            de mogelijkheden voor verdere SEO-optimalisatie.
            Daarom besteed ik bij een nieuwe website vanaf het
            begin aandacht aan structuur, snelheid, metadata en
            indexeerbaarheid.
            Bent u op zoek naar een nieuwe website? Bekijk dan
            ook mijn pagina over{" "}
            <Link
              href="/website-laten-maken-rotterdam"
              className="text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand transition-colors"
            >
              een website laten maken in Rotterdam
            </Link>
            . Technische SEO is standaard opgenomen in mijn{" "}
            <Link
              href="/pakketten"
              className="text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand transition-colors"
            >
              websitepakketten en prijzen
            </Link>
            .
          </p>

          {/* FAQ */}
          <div className="pt-12 border-t border-border-subtle mt-16">
            <h2 className="font-serif text-3xl sm:text-4xl text-foreground mb-8">
              Veelgestelde vragen over SEO in Rotterdam
            </h2>

            <FAQ items={faqs} schemaId="seo-rotterdam" />
          </div>
        </div>
      </article>

      {/* CTA */}
      <CTASection
        title="Ontdek waar uw website SEO-kansen laat liggen"
        subtitle="Stuur mij uw website en ik bekijk welke technische en lokale verbeterpunten aandacht verdienen. U ontvangt een persoonlijke en vrijblijvende terugkoppeling."
        button="Vraag een websitecheck aan"
        href="/contact?intent=analyse"
      />
    </>
  );
}
