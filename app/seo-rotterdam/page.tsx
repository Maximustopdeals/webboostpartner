import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import CTASection from "@/components/CTASection";
import FAQ from "@/components/FAQ";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SEO Rotterdam | Technische en lokale SEO | WebBoost Partner",
  description:
    "Meer lokale vindbaarheid in Rotterdam? Ik help ondernemers met technische SEO, lokale SEO en Core Web Vitals. Bekijk mijn aanpak en vraag een gratis websitecheck aan.",
  alternates: { canonical: "/seo-rotterdam" },
  keywords: [
    "SEO Rotterdam",
    "lokale SEO Rotterdam",
    "SEO specialist Rotterdam",
    "technische SEO",
    "vindbare website Rotterdam",
    "SEO voor zzp en mkb",
  ],
  openGraph: {
    title: "SEO Rotterdam | Technische en lokale SEO",
    description:
      "Persoonlijke SEO-begeleiding voor ondernemers in Rotterdam. Aandacht voor techniek, lokale vindbaarheid en een sterke websitebasis.",
    url: "https://www.webboostpartner.nl/seo-rotterdam",
    siteName: "WebBoost Partner",
    locale: "nl_NL",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SEO Rotterdam | WebBoost Partner",
    description:
      "Technische SEO en lokale vindbaarheid voor zzp'ers en mkb-bedrijven in Rotterdam.",
  },
};

interface MetricItem {
  k: string;
  v: string;
  num: string;
}

interface FAQItem {
  q: string;
  a: string;
}

const faqs: FAQItem[] = [
  {
    q: "Wat kost SEO in Rotterdam?",
    a: "Ik begin met een vrijblijvende analyse van uw website. Daarna bespreek ik welke verbeteringen zinvol zijn en ontvangt u, indien gewenst, een voorstel op maat. Technische SEO is standaard onderdeel van mijn websitepakketten. Voor aanvullende SEO-werkzaamheden bespreek ik vooraf de werkzaamheden en kosten.",
  },
  {
    q: "Hoe lang duurt het voordat SEO resultaat oplevert?",
    a: "Dat verschilt per website, zoekwoord en concurrentie. Technische verbeteringen kunnen relatief snel worden doorgevoerd. Het effect op organische vindbaarheid wordt meestal pas na verloop van tijd zichtbaar. Bij concurrerende zoekopdrachten kan het meerdere maanden duren voordat veranderingen in posities merkbaar worden. Een vaste termijn of positie kan ik niet garanderen.",
  },
  {
    q: "Wat is het verschil tussen technische SEO en lokale SEO?",
    a: "Technische SEO richt zich op de technische toegankelijkheid en structuur van uw website. Denk aan indexeerbaarheid, metadata, sitemap, gestructureerde data en laadtijden. Lokale SEO helpt zoekmachines en potentiële klanten begrijpen in welke regio u actief bent. Denk aan uw Google Bedrijfsprofiel, consistente bedrijfsgegevens en relevante lokale content.",
  },
  {
    q: "Kan ik hulp krijgen met mijn Google Bedrijfsprofiel?",
    a: "Ja, ik kan met u meekijken naar de inrichting en optimalisatie van uw Google Bedrijfsprofiel. Daarbij kijk ik onder andere naar de bedrijfscategorie, bedrijfsomschrijving, diensten, contactgegevens en de aansluiting op uw website. Een goed ingericht profiel ondersteunt uw lokale online zichtbaarheid, maar garandeert geen bepaalde positie in Google.",
  },
  {
    q: "Kan ik SEO los afnemen of alleen bij een nieuwe website?",
    a: "Technische SEO is standaard inbegrepen bij mijn websitepakketten. Heeft u al een bestaande website, dan kan ik eerst de technische en inhoudelijke verbeterpunten beoordelen. Op basis daarvan bespreek ik welke aanvullende werkzaamheden mogelijk en zinvol zijn.",
  },
  {
    q: "Doet WebBoost Partner ook aan linkbuilding?",
    a: "Ik kijk naar de kwaliteit en relevantie van externe verwijzingen naar uw website. Waar dat passend is, bespreek ik mogelijkheden voor relevante lokale vermeldingen en samenwerkingen. Ik richt mij liever op duurzame, relevante verwijzingen dan op grote aantallen links zonder duidelijke waarde.",
  },
];

export default function SeoRotterdamPage() {
  return (
    <>
      {/* JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebPage",
                "@id": "https://www.webboostpartner.nl/seo-rotterdam#webpage",
                url: "https://www.webboostpartner.nl/seo-rotterdam",
                name: "SEO Rotterdam | Technische en lokale SEO",
                description:
                  "Technische en lokale SEO voor ondernemers in Rotterdam. Aandacht voor websiteprestaties, structuur en lokale vindbaarheid.",
                isPartOf: { "@id": "https://www.webboostpartner.nl/#website" },
                about: { "@id": "https://www.webboostpartner.nl/#organization" },
                author: { "@id": "https://www.webboostpartner.nl/over-mij#person" },
                inLanguage: "nl-NL",
              },
              {
                "@type": "Service",
                "@id": "https://www.webboostpartner.nl/seo-rotterdam#service",
                name: "SEO Rotterdam",
                serviceType: [
                  "Technische SEO",
                  "Lokale SEO",
                  "Websiteoptimalisatie",
                  "Core Web Vitals optimalisatie",
                ],
                description:
                  "Technische en lokale SEO voor ondernemers in Rotterdam en omgeving. Met aandacht voor websiteprestaties, indexeerbaarheid, gestructureerde data en lokale vindbaarheid.",
                provider: { "@id": "https://www.webboostpartner.nl/#organization" },
                areaServed: [
                  { "@type": "City", name: "Rotterdam" },
                  { "@type": "City", name: "Capelle aan den IJssel" },
                  { "@type": "City", name: "Schiedam" },
                  { "@type": "City", name: "Barendrecht" },
                ],
                offers: {
                  "@type": "Offer",
                  priceCurrency: "EUR",
                  price: "0",
                  description:
                    "Vrijblijvende eerste websitecheck. Aanvullende SEO-werkzaamheden op aanvraag.",
                },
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
              {
                "@type": "FAQPage",
                "@id": "https://www.webboostpartner.nl/seo-rotterdam#faq",
                mainEntity: faqs.map((f) => ({
                  "@type": "Question",
                  name: f.q,
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: f.a,
                  },
                })),
              },
            ],
          }),
        }}
      />

      {/* HERO */}
      <section className="bg-background pt-32 pb-24 lg:pt-40 lg:pb-32">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <p className="font-sans text-xs uppercase tracking-[0.25em] text-brand font-bold mb-6">
            SEO Rotterdam
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl text-foreground leading-[1.05] tracking-tight mb-8">
            SEO Rotterdam voor een website die{" "}
            <span className="text-brand italic">gevonden wordt</span>
          </h1>
          <p className="text-lg sm:text-xl max-w-3xl leading-relaxed text-foreground-muted font-sans mb-10">
            Een professionele website is een goed begin. Maar hoe vinden
            potentiële klanten uw bedrijf in Google? Ik help zzp&apos;ers en
            mkb-bedrijven in Rotterdam met{" "}
            <strong className="text-foreground font-semibold">
              technische SEO en lokale vindbaarheid
            </strong>
            . Zo krijgt uw website een sterke basis om online beter zichtbaar
            te worden.
          </p>

          {/* TL;DR */}
          <div className="bg-background-secondary p-6 sm:p-8 rounded-sm border border-border-subtle max-w-3xl mb-10">
            <p className="font-sans text-xs uppercase tracking-widest text-brand font-bold mb-3">
              Kort antwoord
            </p>
            <p className="text-base leading-relaxed text-foreground-muted font-sans">
              Ik help ondernemers in Rotterdam met{" "}
              <strong className="text-foreground font-semibold">
                technische SEO
              </strong>{" "}
              en{" "}
              <strong className="text-foreground font-semibold">
                lokale SEO
              </strong>
              . Denk aan een goede websitestructuur, indexeerbaarheid,
              gestructureerde data, Core Web Vitals en lokale bedrijfsinformatie.
              Technische SEO is standaard onderdeel van mijn websitepakketten.
              Heeft u al een website? Dan kunt u beginnen met een gratis en
              vrijblijvende websitecheck.
            </p>
          </div>

          <ul className="flex flex-wrap items-center gap-x-8 gap-y-4 text-sm font-medium text-foreground mb-12">
            <li className="flex items-center gap-2">
              <Check size={18} className="text-brand" /> Lokale SEO
            </li>
            <li className="flex items-center gap-2">
              <Check size={18} className="text-brand" /> Technische SEO
            </li>
            <li className="flex items-center gap-2">
              <Check size={18} className="text-brand" /> Core Web Vitals
            </li>
            <li className="flex items-center gap-2">
              <Check size={18} className="text-brand" /> Gratis websitecheck
            </li>
          </ul>

          <div className="flex flex-col sm:flex-row gap-4 flex-wrap">
            <Link
              href="/contact?intent=analyse"
              className="inline-flex items-center justify-center gap-2 bg-brand text-white font-sans font-medium px-8 py-4 rounded-sm hover:bg-brand-hover transition-all duration-300"
            >
              Vraag gratis websitecheck aan <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* METRICS SECTIE */}
      <section className="bg-background-secondary py-24 sm:py-32 border-y border-border-subtle">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid md:grid-cols-3 gap-8">
          {[
            {
              k: "Technische SEO",
              v: "Metadata, indexeerbaarheid en gestructureerde data",
              num: "01",
            },
            {
              k: "Lokale SEO",
              v: "Bedrijfsprofiel, bedrijfsgegevens en regionale content",
              num: "02",
            },
            {
              k: "Websiteprestaties",
              v: "Aandacht voor LCP, INP en CLS",
              num: "03",
            },
          ].map((m: MetricItem, index: number) => (
            <div
              key={index}
              className="bg-background border border-border-subtle p-8 sm:p-10 rounded-sm shadow-soft flex flex-col items-start"
            >
              <p className="font-sans text-xs uppercase tracking-widest text-foreground-muted font-semibold mb-4">
                {m.k}
              </p>
              <p className="font-serif text-6xl text-brand mb-4">{m.num}</p>
              <p className="text-foreground-muted font-sans leading-relaxed">
                {m.v}
              </p>
            </div>
          ))}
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
              Ron · WebBoost Partner
            </Link>
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-12 mb-6">
            Waarom SEO in Rotterdam belangrijk is
          </h2>
          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Wanneer iemand in Rotterdam zoekt naar een product of dienst, wilt
            u dat uw bedrijf tussen de relevante zoekresultaten verschijnt.
            Daarvoor is meer nodig dan alleen een website met de juiste
            zoekwoorden. Google moet uw website goed kunnen begrijpen en
            bezoekers moeten snel vinden wat zij zoeken.
          </p>
          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Mijn aanpak bestaat uit drie onderdelen:{" "}
            <strong className="text-foreground font-semibold">
              technische SEO
            </strong>
            ,{" "}
            <strong className="text-foreground font-semibold">
              lokale SEO
            </strong>{" "}
            en een duidelijke{" "}
            <strong className="text-foreground font-semibold">
              contentstructuur
            </strong>
            . Samen vormen deze onderdelen een goede basis voor uw online
            vindbaarheid.
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-12 mb-6">
            Technische SEO
          </h2>
          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Technische SEO zorgt ervoor dat zoekmachines uw website goed kunnen
            crawlen, begrijpen en indexeren. Bij het bouwen en optimaliseren
            van websites besteed ik onder andere aandacht aan:
          </p>
          <ul className="space-y-4 mb-8 text-foreground-muted text-lg">
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  Schema.org markup
                </strong>{" "}
                · Gestructureerde gegevens die zoekmachines extra context
                geven over uw website en bedrijf.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  Semantische HTML
                </strong>{" "}
                · Een logische heading-structuur en toegankelijke
                HTML-elementen.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  Sitemap.xml
                </strong>{" "}
                · Een overzicht van belangrijke pagina&apos;s dat zoekmachines
                helpt uw website te ontdekken.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  Robots.txt
                </strong>{" "}
                · Duidelijke crawlrichtlijnen voor zoekmachines.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  Metadata en Open Graph
                </strong>{" "}
                · Passende paginatitels, beschrijvingen en previews voor
                sociale media.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  Canonical URLs
                </strong>{" "}
                · Helpen zoekmachines de voorkeursversie van een pagina te
                herkennen.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  SSL en HTTPS
                </strong>{" "}
                · Een beveiligde verbinding tussen uw website en bezoekers.
              </span>
            </li>
          </ul>

          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-12 mb-6">
            Lokale SEO Rotterdam
          </h2>
          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Lokale SEO helpt uw bedrijf zichtbaar te worden bij zoekopdrachten
            met een plaatsnaam of regionale intentie. Denk aan iemand die in
            Rotterdam zoekt naar een loodgieter, fysiotherapeut of
            webbouwer. Ik kijk daarbij naar verschillende lokale signalen:
          </p>
          <ul className="space-y-4 mb-8 text-foreground-muted text-lg">
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  Google Bedrijfsprofiel
                </strong>{" "}
                · Een volledig en actueel bedrijfsprofiel met de juiste
                gegevens en categorieën.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  Lokale structured data
                </strong>{" "}
                · Bedrijfsinformatie die zoekmachines helpt uw onderneming
                beter te begrijpen.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  NAP-consistentie
                </strong>{" "}
                · Overal dezelfde naam, adresgegevens en contactinformatie.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  Lokale content
                </strong>{" "}
                · Relevante informatie over uw diensten en het gebied waarin
                u actief bent.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  Relevante vermeldingen
                </strong>{" "}
                · Vermeldingen op betrouwbare regionale websites en
                brancheplatforms.
              </span>
            </li>
          </ul>
          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Ik richt mij op ondernemers in Rotterdam en omliggende plaatsen,
            waaronder Capelle aan den IJssel, Schiedam en Barendrecht. De
            inhoud van uw website moet aansluiten op uw werkelijke
            dienstverlening en het gebied waarin u klanten helpt. Alleen
            plaatsnamen toevoegen is geen effectieve lokale SEO-strategie.
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-12 mb-6">
            Core Web Vitals optimalisatie
          </h2>
          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Een website moet niet alleen goed gevonden worden, maar ook prettig
            werken. Google gebruikt Core Web Vitals om belangrijke onderdelen
            van de gebruikerservaring te meten. De drie belangrijkste
            meetwaarden zijn:
          </p>
          <ul className="space-y-4 mb-8 text-foreground-muted text-lg">
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">LCP</strong>{" "}
                · Meet hoe snel het grootste zichtbare contentelement wordt
                geladen.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">INP</strong>{" "}
                · Meet hoe snel de website reageert op interacties van
                bezoekers.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">CLS</strong>{" "}
                · Meet hoeveel onverwachte verschuivingen er in de
                pagina-indeling optreden.
              </span>
            </li>
          </ul>
          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Ik bouw websites met{" "}
            <strong className="text-foreground font-semibold">Next.js</strong>{" "}
            en besteed aandacht aan laadtijden, afbeeldingen, lettertypen en
            de opbouw van pagina&apos;s. Daarmee werk ik aan een snelle en
            stabiele gebruikerservaring. De uiteindelijke prestaties zijn
            afhankelijk van onder andere de inhoud, hosting en gebruikte
            functionaliteiten.
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-12 mb-6">
            SEO voor Next.js websites
          </h2>
          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Next.js biedt veel mogelijkheden om technische SEO zorgvuldig in
            te richten. Het framework is flexibel en geeft mij controle over
            de manier waarop pagina&apos;s worden opgebouwd en aangeboden aan
            zoekmachines. Ik maak onder andere gebruik van:
          </p>
          <ul className="space-y-4 mb-8 text-foreground-muted text-lg">
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  SSR en SSG
                </strong>{" "}
                · Pagina&apos;s kunnen vooraf of op aanvraag aan de serverzijde
                worden opgebouwd.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  Metadata API
                </strong>{" "}
                · Afzonderlijke titels, beschrijvingen en canonicals per
                pagina.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  next/image
                </strong>{" "}
                · Ondersteuning voor geoptimaliseerde afbeeldingen en
                moderne afbeeldingsformaten.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  next/font
                </strong>{" "}
                · Lettertypen lokaal laden en externe fontverzoeken beperken.
              </span>
            </li>
          </ul>
          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Het gebruik van Next.js zorgt op zichzelf niet voor hogere
            posities in Google. De technische mogelijkheden helpen wel om een
            goede basis te bouwen. Uiteindelijk bepalen ook de inhoud,
            concurrentie, relevantie en autoriteit van uw website hoe goed u
            gevonden wordt.
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-12 mb-6">
            Mijn aanpak voor SEO
          </h2>
          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Ik begin met een{" "}
            <strong className="text-foreground font-semibold">
              gratis websitecheck
            </strong>
            . Daarbij bekijk ik uw website en breng ik mogelijke verbeterpunten
            in kaart. Denk aan de technische basis, paginastructuur,
            vindbaarheid en gebruikerservaring. Vervolgens bespreek ik met u
            welke stappen prioriteit hebben.
          </p>
          <ul className="space-y-4 mb-8 text-foreground-muted text-lg">
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  Analyse
                </strong>{" "}
                · Ik onderzoek de technische staat van uw website en de
                belangrijkste kansen.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  Prioriteiten bepalen
                </strong>{" "}
                · Ik bespreek welke verbeteringen het meeste aandacht
                verdienen.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  Optimaliseren
                </strong>{" "}
                · De afgesproken technische en inhoudelijke verbeteringen
                worden uitgevoerd.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  Controleren
                </strong>{" "}
                · Ik controleer de aanpassingen en kijk waar verdere
                optimalisatie zinvol is.
              </span>
            </li>
          </ul>
          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            U ontvangt vooraf duidelijkheid over de werkzaamheden en de
            kosten. Ik doe geen beloftes over vaste Google-posities, maar
            richt mij op verbeteringen die technisch en inhoudelijk
            onderbouwd zijn.
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-12 mb-6">
            Website laten maken en SEO in één
          </h2>
          <p className="text-foreground-muted leading-relaxed mb-12 text-lg">
            De technische basis van een website heeft invloed op de
            mogelijkheden voor verdere SEO-optimalisatie. Daarom besteed ik
            bij een nieuwe website vanaf het begin aandacht aan structuur,
            snelheid, metadata en indexeerbaarheid. Bent u op zoek naar een
            nieuwe website? Bekijk dan ook mijn pagina over{" "}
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

          <div className="pt-12 border-t border-border-subtle mt-16">
            <h2 className="font-serif text-3xl sm:text-4xl text-foreground mb-8">
              Veelgestelde vragen over SEO in Rotterdam
            </h2>
            <FAQ items={faqs} schemaId="seo-rotterdam" />
          </div>
        </div>
      </article>

      {/* CTA Sectie */}
      <CTASection
        title="Ontdek waar uw website SEO-kansen laat liggen"
        subtitle="Stuur mij uw website en ik bekijk welke technische en lokale verbeterpunten aandacht verdienen. U ontvangt een persoonlijke en vrijblijvende terugkoppeling."
        button="Vraag gratis websitecheck aan"
        href="/contact?intent=analyse"
      />
    </>
  );
}
