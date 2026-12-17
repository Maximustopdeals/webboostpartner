import PricingSection from "@/components/PricingSection";
import CTASection from "@/components/CTASection";
import FAQ from "@/components/FAQ";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Website laten maken: pakketten en prijzen vanaf € 1.950 | WebBoost Partner",
  description:
    "Wat kost een website laten maken? Vergelijk de vier websitepakketten van WebBoost Partner vanaf € 1.950 excl. btw. Duidelijke prijzen en persoonlijk contact.",
  alternates: { canonical: "/pakketten" },
  openGraph: {
    title: "Website laten maken: pakketten en prijzen | WebBoost Partner",
    description:
      "Vergelijk de Starter-, Professional-, Premium- en Enterprise-pakketten. Bekijk wat u krijgt en wat een website laten maken kost.",
    url: "https://www.webboostpartner.nl/pakketten",
    siteName: "WebBoost Partner",
    locale: "nl_NL",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Websitepakketten en prijzen | WebBoost Partner",
    description:
      "Vergelijk vier websitepakketten vanaf € 1.950 excl. btw. Duidelijke afspraken en persoonlijk contact.",
  },
};

interface FAQItem {
  q: string;
  a: string;
}

const faqs: FAQItem[] = [
  {
    q: "Wat kost een website laten maken bij WebBoost Partner?",
    a: "De websitepakketten beginnen bij € 1.950 exclusief btw. De prijs van uw website hangt onder andere af van het aantal pagina's, de gewenste functies en de omvang van het project. U ontvangt vooraf een offerte met een vaste projectprijs. De pakketprijzen staan bovenaan deze pagina.",
  },
  {
    q: "Wat is het verschil tussen de websitepakketten?",
    a: "Starter is een professionele basiswebsite voor zzp'ers en starters. Professional biedt meer pagina's, mogelijkheden om uw diensten te presenteren en lokale SEO. Premium is bedoeld voor uitgebreider maatwerk en mogelijke systeemkoppelingen. Enterprise is gericht op grotere projecten, zoals een webshop, klantomgeving of uitgebreide koppelingen. In de vergelijkingstabel ziet u de belangrijkste verschillen.",
  },
  {
    q: "Zijn er verborgen kosten?",
    a: "Ik bespreek vooraf welke onderdelen binnen uw pakket vallen en welke aanvullende kosten eventueel van toepassing zijn. Denk bijvoorbeeld aan hosting na de inbegrepen periode, een domeinnaam, externe software of betaalde licenties. Aanvullend werk bespreek ik vooraf en neem ik alleen op in het project na uw akkoord.",
  },
  {
    q: "Moet ik zelf teksten en foto's aanleveren?",
    a: "Ja. Bij alle pakketten levert u zelf de teksten en foto's aan. Ik verzorg de structuur, het ontwerp, de vormgeving en de plaatsing van uw inhoud. Heeft u hulp nodig bij het schrijven of uitgebreid redigeren van teksten? Dan kan ik dit als aanvullende opdracht verzorgen. U ontvangt daarvoor vooraf een prijsopgave.",
  },
  {
    q: "Kan ik mijn website later uitbreiden?",
    a: "Ja. Afhankelijk van de gekozen techniek en de bestaande website kunnen later pagina's en functies worden toegevoegd. Denk bijvoorbeeld aan een blog, een beheeromgeving, een boekingsfunctie of een koppeling met een ander systeem. Ik bespreek vooraf welke mogelijkheden er zijn en wat een uitbreiding kost.",
  },
  {
    q: "Is hosting inbegrepen bij de websitepakketten?",
    a: "Bij Starter is hosting niet inbegrepen. Bij Professional, Premium en Enterprise zijn de eerste drie maanden hosting inbegrepen. Na deze periode bespreek ik de kosten en voorwaarden vooraf met u. Zo weet u waar u aan toe bent voordat eventuele hostingkosten ingaan.",
  },
  {
    q: "Is technisch onderhoud inbegrepen?",
    a: "Doorlopend technisch onderhoud na oplevering is niet standaard inbegrepen. Hosting en onderhoud zijn verschillende diensten. Als u wilt dat ik uw website na oplevering blijf onderhouden, kunnen we daar afzonderlijke afspraken over maken of werkzaamheden op uurbasis uitvoeren.",
  },
  {
    q: "Wie betaalt de domeinnaam, e-mail en externe diensten?",
    a: "De kosten voor een domeinnaam, zakelijke e-mail, externe software, CMS-diensten en eventuele licenties zijn niet automatisch onderdeel van de pakketprijs. Welke diensten nodig zijn, verschilt per project. Ik bespreek dit vooraf met u, zodat duidelijk is welke accounts en eventuele abonnementen nodig zijn en welke kosten daarbij horen.",
  },
  {
    q: "Hoe verloopt de betaling?",
    a: "De betaling verloopt standaard in twee termijnen: 50% bij de start van het project en 50% bij oplevering, nadat u de website heeft kunnen controleren. De projectprijs en de afspraken over de oplevering worden vooraf vastgelegd.",
  },
  {
    q: "Wat als mijn wensen niet binnen een pakket passen?",
    a: "Dan bespreek ik graag uw plannen. Op basis van de gewenste pagina's, functies en koppelingen bepaal ik welke aanpak geschikt is. U ontvangt vooraf een voorstel met de werkzaamheden, planning en prijs.",
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.webboostpartner.nl/pakketten#webpage",
      url: "https://www.webboostpartner.nl/pakketten",
      name: "Website laten maken: pakketten en prijzen | WebBoost Partner",
      description:
        "Vergelijk de vier websitepakketten van WebBoost Partner en bekijk de mogelijkheden en prijzen.",
      isPartOf: { "@id": "https://www.webboostpartner.nl/#website" },
      about: { "@id": "https://www.webboostpartner.nl/#organization" },
      author: { "@id": "https://www.webboostpartner.nl/over-mij#person" },
      inLanguage: "nl-NL",
    },
    {
      "@type": "Service",
      "@id": "https://www.webboostpartner.nl/pakketten#service",
      name: "Website laten maken",
      serviceType: "Webdesign en websiteontwikkeling",
      description:
        "Maatwerkwebsites voor zzp'ers en mkb-bedrijven. Vier pakketten voor uiteenlopende wensen en projectomvang. Bij Professional, Premium en Enterprise zijn de eerste drie maanden hosting inbegrepen.",
      provider: { "@id": "https://www.webboostpartner.nl/#organization" },
      areaServed: [
        { "@type": "City", name: "Rotterdam" },
        { "@type": "Country", name: "Nederland" },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Websitepakketten WebBoost Partner",
        itemListElement: [
          {
            "@type": "Offer",
            name: "Starter",
            price: "1950",
            priceCurrency: "EUR",
            description:
              "Website met 3 tot 5 pagina's, ontwerp op maat, technische basis voor Google, contactformulier en Google Analytics 4. Hosting is niet inbegrepen.",
            itemOffered: {
              "@type": "Service",
              name: "Starter websitepakket",
            },
          },
          {
            "@type": "Offer",
            name: "Professional",
            price: "3495",
            priceCurrency: "EUR",
            description:
              "Website met maximaal 10 pagina's, aparte dienstenpagina's, lokale SEO voor Rotterdam, blog- of nieuwsmodule en WhatsApp-knop. Inclusief de eerste drie maanden hosting.",
            itemOffered: {
              "@type": "Service",
              name: "Professional websitepakket",
            },
          },
          {
            "@type": "Offer",
            name: "Premium",
            price: "5495",
            priceCurrency: "EUR",
            description:
              "Maatwerkplatform met 10 tot 20 pagina's, extra aandacht voor gebruiksgemak en aanvragen, animaties, mogelijke systeemkoppelingen en een SEO-strategie bij oplevering. Inclusief de eerste drie maanden hosting.",
            itemOffered: {
              "@type": "Service",
              name: "Premium websitepakket",
            },
          },
          {
            "@type": "Offer",
            name: "Enterprise",
            description:
              "Maatwerkoplossing vanaf € 7.995 exclusief btw voor onder andere webshops, klantomgevingen, beheeromgevingen en koppelingen met externe systemen. Inclusief de eerste drie maanden hosting.",
            price: "7995",
            priceCurrency: "EUR",
            itemOffered: {
              "@type": "Service",
              name: "Enterprise websitepakket",
            },
          },
        ],
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.webboostpartner.nl/pakketten#breadcrumb",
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
          name: "Pakketten",
          item: "https://www.webboostpartner.nl/pakketten",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.webboostpartner.nl/pakketten#faq",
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

const comparisonRows = [
  {
    label: "Aantal pagina's",
    values: ["3 tot 5", "Tot 10", "10 tot 20", "Op maat"],
  },
  {
    label: "Ontwerp op maat",
    values: ["Ja", "Ja", "Ja", "Ja"],
  },
  {
    label: "Technische basis voor Google",
    values: ["Ja", "Ja", "Ja", "Ja"],
  },
  {
    label: "Lokale SEO Rotterdam",
    values: ["—", "Ja", "Ja", "Ja"],
  },
  {
    label: "Blog of nieuwsmodule",
    values: ["—", "Ja", "Ja", "Ja"],
  },
  {
    label: "Koppeling met andere systemen",
    values: ["—", "—", "Mogelijk", "Uitgebreid"],
  },
  {
    label: "Webshop of klantomgeving",
    values: ["—", "—", "—", "Mogelijk"],
  },
  {
    label: "Eerste drie maanden hosting",
    values: ["—", "Inbegrepen", "Inbegrepen", "Inbegrepen"],
  },
];

const packageFit = [
  {
    name: "Starter",
    audience: "Voor zzp'ers en starters",
    title: "Professioneel online beginnen",
    description:
      "U wilt uw onderneming goed presenteren, duidelijk uitleggen wat u doet en potentiële klanten een eenvoudige manier bieden om contact op te nemen. Starter biedt daarvoor een overzichtelijke basis.",
  },
  {
    name: "Professional",
    audience: "Voor groeiende mkb-bedrijven",
    title: "Meer ruimte voor uw diensten",
    description:
      "U heeft meerdere diensten of richt zich op verschillende doelgroepen. Met aparte pagina's en aandacht voor lokale vindbaarheid kan uw website beter aansluiten op wat potentiële klanten zoeken.",
  },
  {
    name: "Premium",
    audience: "Voor gevestigde bedrijven",
    title: "Meer mogelijkheden en maatwerk",
    description:
      "Uw website moet meer ondersteunen dan alleen informatie geven. Denk aan aanvullende functies, een koppeling met een klantensysteem of een uitgebreidere digitale presentatie van uw bedrijf.",
  },
  {
    name: "Enterprise",
    audience: "Voor complexe projecten",
    title: "Een oplossing afgestemd op uw processen",
    description:
      "Uw organisatie heeft bijvoorbeeld een webshop, klantomgeving, beheeromgeving of meerdere systeemkoppelingen nodig. We brengen eerst de wensen en processen in kaart en bepalen daarna de passende oplossing.",
  },
];

export default function PakkettenPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />

      <section className="bg-background pb-20 pt-32 sm:pb-24 lg:pb-28 lg:pt-40">
        <div className="mx-auto grid max-w-[1600px] items-center gap-12 px-6 lg:grid-cols-12 lg:gap-10 lg:px-10 xl:px-14">
          <div className="lg:col-span-7">
            <p className="mb-6 font-sans text-sm font-medium tracking-wide text-brand">
              Websitepakketten
            </p>

            <h1 className="max-w-4xl font-serif text-5xl leading-[1.06] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
              Wat kost een website{" "}
              <span className="italic text-brand">laten maken?</span>
            </h1>

            <p className="mt-8 max-w-2xl font-sans text-lg leading-relaxed text-foreground-muted sm:text-xl">
              Een goede website begint met duidelijke afspraken. U weet vooraf
              wat u krijgt, wat het kost en wat u zelf aanlevert. Bekijk de
              vier pakketten voor zzp&apos;ers en mkb-ondernemers.
            </p>

            <p className="mt-5 max-w-2xl font-sans leading-relaxed text-foreground-muted">
              Past geen van de vier precies bij uw plannen? Dan bespreek ik
              graag welke oplossing wel aansluit op uw onderneming.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/contact?intent=advies"
                className="inline-flex items-center justify-center gap-3 bg-brand px-7 py-4 font-sans text-sm font-medium text-white transition-colors hover:bg-brand-hover"
              >
                Bespreek uw website
                <span aria-hidden="true">→</span>
              </Link>

              <a
                href="#websitepakketten"
                className="inline-flex items-center gap-2 px-2 py-3 font-sans text-sm font-medium text-foreground underline decoration-brand/30 underline-offset-4 transition-colors hover:text-brand"
              >
                Bekijk de pakketten
              </a>
            </div>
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
                <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-brand">
                  Duidelijkheid vooraf
                </p>

                <h2 className="mt-5 max-w-md font-serif text-3xl leading-tight text-foreground sm:text-4xl">
                  Een passende website begint met een goed gesprek.
                </h2>

                <p className="mt-5 max-w-md font-sans leading-relaxed text-foreground-muted">
                  Ik kijk naar uw onderneming, uw klanten en wat uw website
                  moet bereiken. Daarna ontvangt u een voorstel dat past bij
                  uw wensen en budget.
                </p>

                <div className="mt-9 border-t border-border-subtle pt-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <p className="font-serif text-3xl text-brand">4</p>
                      <p className="mt-1 font-sans text-sm text-foreground-muted">
                        Pakketten
                      </p>
                    </div>

                    <div>
                      <p className="font-serif text-3xl text-brand">€ 1.950</p>
                      <p className="mt-1 font-sans text-sm text-foreground-muted">
                        Vanafprijs excl. btw
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-7 border-t border-border-subtle pt-6">
                  <p className="font-sans text-sm leading-relaxed text-foreground">
                    U ontvangt vooraf een offerte met een vaste projectprijs.
                    Aanvullend werk bespreek ik eerst met u.
                  </p>
                </div>
              </div>
            </div>

            <p className="relative z-10 mt-4 text-right font-sans text-xs text-foreground-muted">
              Persoonlijk advies, heldere afspraken.
            </p>
          </div>
        </div>
      </section>

      <div className="border-y border-border-subtle bg-background-secondary">
        <PricingSection compact />
      </div>

      <section className="bg-background py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1600px] px-6 lg:px-10 xl:px-14">
          <div className="mb-12 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="mb-4 font-sans text-sm font-medium text-brand">
                In één oogopslag
              </p>

              <h2 className="font-serif text-4xl leading-tight text-foreground sm:text-5xl">
                De pakketten naast elkaar.
              </h2>
            </div>

            <p className="max-w-xl font-sans leading-relaxed text-foreground-muted lg:col-span-5 lg:justify-self-end">
              Vergelijk de belangrijkste onderdelen en ontdek welk pakket het
              beste aansluit op de omvang en functies die u nodig heeft.
            </p>
          </div>

          <div className="overflow-x-auto border border-border-subtle bg-background">
            <table className="w-full min-w-[760px] border-collapse text-left font-sans text-sm">
              <thead>
                <tr className="bg-background-secondary">
                  <th
                    scope="col"
                    className="w-[28%] px-5 py-5 font-semibold text-foreground sm:px-7"
                  >
                    Onderdeel
                  </th>
                  {["Starter", "Professional", "Premium", "Enterprise"].map(
                    (name) => (
                      <th
                        key={name}
                        scope="col"
                        className="px-4 py-5 font-semibold text-foreground sm:px-5"
                      >
                        {name}
                      </th>
                    ),
                  )}
                </tr>
              </thead>

              <tbody>
                {comparisonRows.map((row) => (
                  <tr
                    key={row.label}
                    className="border-t border-border-subtle"
                  >
                    <th
                      scope="row"
                      className="px-5 py-5 font-medium text-foreground sm:px-7"
                    >
                      {row.label}
                    </th>

                    {row.values.map((value, index) => (
                      <td
                        key={`${row.label}-${index}`}
                        className={`px-4 py-5 sm:px-5 ${
                          value === "—"
                            ? "text-foreground-muted/60"
                            : "text-foreground-muted"
                        }`}
                      >
                        {value}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-4 font-sans text-xs leading-relaxed text-foreground-muted">
            De tabel geeft de belangrijkste verschillen weer. De precieze
            invulling en eventuele aanvullende functies worden vastgelegd in
            uw offerte.
          </p>
        </div>
      </section>

      <section className="bg-background-secondary py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1600px] px-6 lg:px-10 xl:px-14">
          <div className="mb-14 max-w-3xl">
            <p className="mb-4 font-sans text-sm font-medium text-brand">
              Een keuze die bij u past
            </p>

            <h2 className="font-serif text-4xl leading-tight text-foreground sm:text-5xl">
              Welk pakket past bij uw onderneming?
            </h2>

            <p className="mt-6 font-sans text-lg leading-relaxed text-foreground-muted">
              Het juiste pakket hangt niet alleen af van het aantal pagina&apos;s.
              Het gaat vooral om wat u met uw website wilt bereiken en welke
              mogelijkheden daarvoor nodig zijn.
            </p>
          </div>

          <div className="grid gap-0 border-y border-border-subtle md:grid-cols-2 xl:grid-cols-4">
            {packageFit.map((item, index) => (
              <article
                key={item.name}
                className={`py-9 md:px-7 lg:py-11 ${
                  index % 2 === 0 ? "md:border-r border-border-subtle" : ""
                } ${
                  index < 2 ? "xl:border-b-0" : ""
                } ${
                  index > 0 ? "border-t border-border-subtle md:border-t-0" : ""
                } ${
                  index > 1 ? "xl:border-l border-border-subtle" : ""
                }`}
              >
                <p className="mb-5 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-brand">
                  {item.audience}
                </p>

                <h3 className="font-serif text-2xl text-foreground">
                  {item.name}
                </h3>

                <h4 className="mt-4 font-sans text-base font-semibold text-foreground">
                  {item.title}
                </h4>

                <p className="mt-4 font-sans text-sm leading-relaxed text-foreground-muted">
                  {item.description}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-12 flex flex-col gap-6 border-t border-border-subtle pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl font-sans leading-relaxed text-foreground-muted">
              Past uw wens niet direct binnen een pakket? Dan bespreek ik graag
              welke aanpak en investering bij uw situatie passen.
            </p>

            <Link
              href="/contact?intent=advies"
              className="inline-flex shrink-0 items-center gap-3 font-sans text-sm font-semibold text-brand underline decoration-brand/30 underline-offset-4 transition-colors hover:text-brand-hover"
            >
              Bespreek uw plannen
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-background py-20 sm:py-24 lg:py-28">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-10 xl:px-14">
          <div className="lg:col-span-5">
            <p className="mb-4 font-sans text-sm font-medium text-brand">
              Online verkopen
            </p>

            <h2 className="font-serif text-4xl leading-tight text-foreground sm:text-5xl">
              Een webshop laten maken.
            </h2>
          </div>

          <div className="lg:col-span-7">
            <p className="font-sans text-lg leading-relaxed text-foreground-muted">
              Wilt u producten online verkopen? Dan kan Enterprise een
              vertrekpunt zijn. Afhankelijk van uw wensen kan ik
              productpagina&apos;s, betaalmogelijkheden, voorraadbeheer en
              koppelingen met bestaande systemen realiseren.
            </p>

            <p className="mt-5 font-sans leading-relaxed text-foreground-muted">
              De juiste oplossing hangt af van uw assortiment, de manier
              waarop u bestellingen verwerkt en de systemen die u al gebruikt.
              Daarom bespreken we eerst wat uw webshop nodig heeft. Daarna
              ontvangt u een voorstel met de bijbehorende werkzaamheden en
              kosten.
            </p>

            <Link
              href="/contact?intent=webshop"
              className="mt-8 inline-flex items-center gap-3 font-sans text-sm font-semibold text-brand underline decoration-brand/30 underline-offset-4 transition-colors hover:text-brand-hover"
            >
              Bespreek uw webshop
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-background-secondary py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1600px] px-6 lg:px-10 xl:px-14">
          <div className="mb-12 max-w-3xl">
            <p className="mb-4 font-sans text-sm font-medium text-brand">
              De basis van ieder project
            </p>

            <h2 className="font-serif text-4xl leading-tight text-foreground sm:text-5xl">
              Wat krijgt u bij ieder pakket?
            </h2>

            <p className="mt-6 font-sans text-lg leading-relaxed text-foreground-muted">
              Ongeacht het gekozen pakket werk ik aan een website die past bij
              uw onderneming en prettig werkt voor uw bezoekers.
            </p>
          </div>

          <div className="grid gap-x-12 gap-y-10 md:grid-cols-2 xl:grid-cols-3">
            {[
              {
                title: "Ontwerp op maat",
                description:
                  "Een uitstraling die aansluit op uw onderneming, huisstijl en doelgroep.",
              },
              {
                title: "Geschikt voor ieder scherm",
                description:
                  "Een duidelijke indeling voor smartphones, tablets en computers.",
              },
              {
                title: "Technische basis voor Google",
                description:
                  "Aandacht voor paginatitels, beschrijvingen en een logische websitestructuur.",
              },
              {
                title: "Zorgvuldige technische opbouw",
                description:
                  "Aandacht voor de opbouw van de website, code en het gebruik van afbeeldingen.",
              },
              {
                title: "Passende contactmogelijkheden",
                description:
                  "De contactmogelijkheden die bij uw pakket horen, zoals een formulier of WhatsApp-knop.",
              },
              {
                title: "Uw eigen broncode",
                description:
                  "U ontvangt de broncode in een eigen Git-repository. Zo blijft de code overdraagbaar en zit u niet vast aan een gesloten websitebouwer.",
              },
            ].map((item, index) => (
              <article
                key={item.title}
                className="border-t border-border-subtle pt-6"
              >
                <p className="mb-4 font-serif text-2xl text-brand">
                  0{index + 1}
                </p>

                <h3 className="font-sans text-lg font-semibold text-foreground">
                  {item.title}
                </h3>

                <p className="mt-3 max-w-md font-sans text-sm leading-relaxed text-foreground-muted">
                  {item.description}
                </p>
              </article>
            ))}
          </div>

          <p className="mt-12 border-t border-border-subtle pt-6 font-sans text-sm leading-relaxed text-foreground-muted">
            Welke pagina&apos;s, functies en contactmogelijkheden precies zijn
            inbegrepen, hangt af van het gekozen pakket en de afspraken in uw
            offerte.
          </p>
        </div>
      </section>

      <section className="bg-background py-20 sm:py-24 lg:py-28">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-10 xl:px-14">
          <div className="lg:col-span-5">
            <p className="mb-4 font-sans text-sm font-medium text-brand">
              Samen aan de slag
            </p>

            <h2 className="font-serif text-4xl leading-tight text-foreground sm:text-5xl">
              Wat levert u zelf aan?
            </h2>
          </div>

          <div className="lg:col-span-7">
            <p className="font-sans text-lg leading-relaxed text-foreground-muted">
              U levert de teksten en foto&apos;s voor uw website aan. Ik verzorg
              de structuur, het ontwerp, de vormgeving en de plaatsing van uw
              inhoud. Daarbij kijk ik hoe de informatie het beste over uw
              website verdeeld kan worden.
            </p>

            <p className="mt-5 font-sans leading-relaxed text-foreground-muted">
              Heeft u nog geen teksten of wilt u bestaande teksten uitgebreid
              laten aanpassen? Dan kan ik dat als aanvullende opdracht
              verzorgen. U ontvangt vooraf een aparte prijsopgave.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-background-secondary py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1600px] px-6 lg:px-10 xl:px-14">
          <div className="mb-14 max-w-3xl">
            <p className="mb-4 font-sans text-sm font-medium text-brand">
              Heldere voorwaarden
            </p>

            <h2 className="font-serif text-4xl leading-tight text-foreground sm:text-5xl">
              Hosting, onderhoud en externe diensten.
            </h2>

            <p className="mt-6 font-sans text-lg leading-relaxed text-foreground-muted">
              Naast de projectprijs kunnen er kosten zijn voor diensten die
              nodig zijn om uw website online te zetten of te beheren. Ik
              bespreek vooraf welke daarvan voor uw project van toepassing
              zijn.
            </p>
          </div>

          <div className="grid gap-10 border-t border-border-subtle pt-9 md:grid-cols-2 xl:grid-cols-3">
            <article>
              <h3 className="font-serif text-2xl text-foreground">
                Hosting
              </h3>

              <p className="mt-4 font-sans text-sm leading-relaxed text-foreground-muted">
                Bij Starter is hosting niet inbegrepen. Bij Professional,
                Premium en Enterprise zijn de eerste drie maanden hosting
                inbegrepen. Na deze periode bespreek ik de kosten en
                voorwaarden vooraf met u.
              </p>
            </article>

            <article>
              <h3 className="font-serif text-2xl text-foreground">
                Technisch onderhoud
              </h3>

              <p className="mt-4 font-sans text-sm leading-relaxed text-foreground-muted">
                Hosting betekent niet automatisch dat doorlopend technisch
                onderhoud is inbegrepen. Updates, controles en aanpassingen
                na oplevering vallen buiten de standaardpakketten. Hiervoor
                kunnen we afzonderlijke afspraken maken.
              </p>
            </article>

            <article>
              <h3 className="font-serif text-2xl text-foreground">
                Domeinnaam en e-mail
              </h3>

              <p className="mt-4 font-sans text-sm leading-relaxed text-foreground-muted">
                Een domeinnaam en zakelijke e-mail zijn afzonderlijke
                diensten. We bespreken of u deze al heeft of dat er nieuwe
                diensten nodig zijn. Eventuele registratie- en
                abonnementskosten worden vooraf duidelijk gemaakt.
              </p>
            </article>

            <article>
              <h3 className="font-serif text-2xl text-foreground">
                Vercel en andere diensten
              </h3>

              <p className="mt-4 font-sans text-sm leading-relaxed text-foreground-muted">
                Voor het online plaatsen en hosten van een Next.js-website
                kan bijvoorbeeld Vercel worden gebruikt. Welke hosting- en
                technische diensten nodig zijn, hangt af van uw website en
                de gekozen oplossing.
              </p>
            </article>

            <article>
              <h3 className="font-serif text-2xl text-foreground">
                CMS en softwarelicenties
              </h3>

              <p className="mt-4 font-sans text-sm leading-relaxed text-foreground-muted">
                Heeft uw website een aparte beheeromgeving of externe
                software nodig? Dan bespreken we welke dienst geschikt is
                en of daar abonnementen of licenties bij horen.
              </p>
            </article>

            <article>
              <h3 className="font-serif text-2xl text-foreground">
                Accounts en eigenaarschap
              </h3>

              <p className="mt-4 font-sans text-sm leading-relaxed text-foreground-muted">
                We leggen vooraf vast welke accounts nodig zijn, wie daarvan
                eigenaar is en wie eventuele abonnementen betaalt. Zo blijft
                duidelijk welke diensten bij uw website horen en welke
                afspraken daarvoor gelden.
              </p>
            </article>
          </div>

          <div className="mt-12 border-t border-border-subtle pt-8">
            <h3 className="font-serif text-2xl text-foreground">
              Wat valt buiten de standaardpakketten?
            </h3>

            <ul className="mt-6 grid gap-x-12 gap-y-4 font-sans text-sm leading-relaxed text-foreground-muted md:grid-cols-2">
              <li>Het volledig schrijven of uitgebreid redigeren van teksten.</li>
              <li>Het ontwerpen van een nieuw logo of complete huisstijl.</li>
              <li>Doorlopend SEO-onderhoud en linkbuilding na oplevering.</li>
              <li>Het opzetten en beheren van Google Ads-campagnes.</li>
              <li>Doorlopend technisch onderhoud na oplevering.</li>
              <li>Externe abonnementen, licenties en diensten die niet in de offerte zijn opgenomen.</li>
            </ul>

            <p className="mt-7 max-w-3xl font-sans text-sm leading-relaxed text-foreground-muted">
              Aanvullend werk bespreek ik altijd vooraf met u. U ontvangt
              duidelijkheid over de werkzaamheden en eventuele extra kosten
              voordat ik daarmee begin.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-background py-20 sm:py-24 lg:py-28">
        <div className="mx-auto grid max-w-[1600px] gap-10 px-6 lg:grid-cols-12 lg:gap-16 lg:px-10 xl:px-14">
          <div className="lg:col-span-5">
            <p className="mb-4 font-sans text-sm font-medium text-brand">
              Duidelijke afspraken
            </p>

            <h2 className="font-serif text-4xl leading-tight text-foreground sm:text-5xl">
              Hoe verloopt de betaling?
            </h2>
          </div>

          <div className="lg:col-span-7">
            <p className="font-sans text-lg leading-relaxed text-foreground-muted">
              De betaling verloopt standaard in twee termijnen. U betaalt
              50% bij de start van het project en de resterende 50% bij
              oplevering, nadat u de website heeft kunnen controleren.
            </p>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div className="border-t border-border-subtle pt-5">
                <p className="font-serif text-4xl text-brand">50%</p>
                <p className="mt-2 font-sans text-sm font-medium text-foreground">
                  Bij de start
                </p>
                <p className="mt-2 font-sans text-sm leading-relaxed text-foreground-muted">
                  Na akkoord op de offerte en de gemaakte projectafspraken.
                </p>
              </div>

              <div className="border-t border-border-subtle pt-5">
                <p className="font-serif text-4xl text-brand">50%</p>
                <p className="mt-2 font-sans text-sm font-medium text-foreground">
                  Bij oplevering
                </p>
                <p className="mt-2 font-sans text-sm leading-relaxed text-foreground-muted">
                  Nadat u de website heeft kunnen controleren.
                </p>
              </div>
            </div>

            <p className="mt-8 font-sans text-sm leading-relaxed text-foreground-muted">
              De projectprijs, werkzaamheden en afspraken over de oplevering
              worden vooraf vastgelegd in de offerte.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-background-secondary py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1600px] px-6 lg:px-10 xl:px-14">
          <div className="mb-12 max-w-3xl">
            <p className="mb-4 font-sans text-sm font-medium text-brand">
              Verder lezen
            </p>

            <h2 className="font-serif text-4xl leading-tight text-foreground sm:text-5xl">
              Meer weten voordat u kiest?
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <Link
              href="/nextjs-vs-wordpress"
              className="group border-t border-border-subtle py-6 transition-colors hover:border-brand"
            >
              <h3 className="font-serif text-2xl text-foreground transition-colors group-hover:text-brand">
                Next.js of WordPress?
              </h3>

              <p className="mt-3 font-sans text-sm leading-relaxed text-foreground-muted">
                Lees over de verschillen en ontdek welk systeem bij uw
                onderneming past.
              </p>

              <span className="mt-5 inline-flex items-center gap-2 font-sans text-sm font-semibold text-brand">
                Bekijk de vergelijking
                <ArrowRight size={15} aria-hidden="true" />
              </span>
            </Link>

            <Link
              href="/website-laten-maken-rotterdam"
              className="group border-t border-border-subtle py-6 transition-colors hover:border-brand"
            >
              <h3 className="font-serif text-2xl text-foreground transition-colors group-hover:text-brand">
                Website laten maken
              </h3>

              <p className="mt-3 font-sans text-sm leading-relaxed text-foreground-muted">
                Bekijk hoe een websiteproject bij WebBoost Partner verloopt.
              </p>

              <span className="mt-5 inline-flex items-center gap-2 font-sans text-sm font-semibold text-brand">
                Lees over mijn aanpak
                <ArrowRight size={15} aria-hidden="true" />
              </span>
            </Link>

            <Link
              href="/seo-rotterdam"
              className="group border-t border-border-subtle py-6 transition-colors hover:border-brand"
            >
              <h3 className="font-serif text-2xl text-foreground transition-colors group-hover:text-brand">
                SEO in Rotterdam
              </h3>

              <p className="mt-3 font-sans text-sm leading-relaxed text-foreground-muted">
                Lees hoe uw website beter kan aansluiten op wat klanten zoeken.
              </p>

              <span className="mt-5 inline-flex items-center gap-2 font-sans text-sm font-semibold text-brand">
                Bekijk de SEO-aanpak
                <ArrowRight size={15} aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-background py-20 sm:py-24 lg:py-28">
        <div className="mx-auto grid max-w-[1600px] gap-10 px-6 lg:grid-cols-12 lg:gap-16 lg:px-10 xl:px-14">
          <div className="lg:col-span-5">
            <p className="mb-4 font-sans text-sm font-medium text-brand">
              Veelgestelde vragen
            </p>

            <h2 className="font-serif text-4xl leading-tight text-foreground sm:text-5xl">
              Vragen over websiteprijzen en pakketten.
            </h2>

            <p className="mt-6 font-sans leading-relaxed text-foreground-muted">
              Heeft u na het lezen nog vragen? Ik bespreek graag wat uw
              onderneming nodig heeft en welke kosten daarbij horen.
            </p>
          </div>

          <div className="lg:col-span-7">
            <FAQ items={faqs} schemaId="pakketten" />
          </div>
        </div>
      </section>

      <CTASection
        title="Welk websitepakket past bij uw onderneming?"
        subtitle="Heeft u vragen over de pakketten of wilt u uw plannen bespreken? Ik denk graag met u mee en geef u vooraf duidelijkheid over de mogelijkheden en kosten."
        button="Bespreek uw website"
        href="/contact?intent=advies"
      />
    </>
  );
}
