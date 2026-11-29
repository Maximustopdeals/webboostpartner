import PricingSection from "@/components/PricingSection";
import CTASection from "@/components/CTASection";
import FAQ from "@/components/FAQ";
import Link from "next/link";
import type { Metadata } from "next";
import { ShoppingBag } from "lucide-react";

export const metadata: Metadata = {
  title: "Website Laten Maken: Prijzen & Pakketten | WebBoost Partner",
  description:
    "Wat kost een website laten maken? Bekijk mijn vier Next.js-websitepakketten vanaf € 1.950. Maatwerk webdesign, snelheid en SEO inbegrepen.",
  alternates: { canonical: "/pakketten" },
  openGraph: {
    title: "Website Laten Maken: Prijzen & Pakketten | WebBoost Partner",
    description:
      "Bekijk mijn vier Next.js-websitepakketten vanaf € 1.950. Maatwerk webdesign, technische SEO en snelle laadtijden. Heldere prijzen vooraf.",
    url: "https://www.webboostpartner.nl/pakketten",
    siteName: "WebBoost Partner",
    locale: "nl_NL",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Website Laten Maken: Prijzen & Pakketten | WebBoost Partner",
    description:
      "Vier professionele Next.js-websitepakketten vanaf € 1.950. Bekijk de mogelijkheden en ontdek welk pakket bij uw bedrijf past.",
  },
};

interface FAQItem {
  q: string;
  a: string;
}

const faqs: FAQItem[] = [
  {
    q: "Wat kost een website laten maken bij WebBoost Partner?",
    a: "Een professionele website laten maken kan bij WebBoost Partner vanaf € 1.950 excl. btw. Ik bied vier pakketten: Starter vanaf € 1.950, Professional € 3.495, Premium € 5.495 en Enterprise vanaf € 7.995. De uiteindelijke prijs hangt af van het aantal pagina's, de gewenste functionaliteit en de omvang van het project. U ontvangt vooraf altijd een duidelijke prijsopgave.",
  },
  {
    q: "Wat is het verschil tussen de websitepakketten?",
    a: "Het Starter-pakket is bedoeld voor zzp'ers en starters die een professionele website nodig hebben. Professional is geschikt voor mkb-bedrijven die meer pagina's, strategische landingspagina's en lokale SEO nodig hebben. Premium biedt uitgebreid maatwerk voor bedrijven met grotere ambities. Enterprise is bedoeld voor complexere projecten, zoals webshops, klantomgevingen en dashboards. Zo kies ik samen met u een pakket dat aansluit op uw bedrijf en doelstellingen.",
  },
  {
    q: "Zijn er verborgen kosten bij het laten maken van een website?",
    a: "Nee. Ik werk met een vooraf afgesproken vaste projectprijs. De betaling verloopt standaard in twee termijnen: 50% bij de start en 50% bij oplevering. Doorlopend onderhoud, het volledig schrijven van teksten, logo-ontwerp en aanvullende SEO-trajecten vallen buiten de standaardpakketten. Eventueel aanvullend werk bespreek ik vooraf met u.",
  },
  {
    q: "Kan ik mijn website later uitbreiden?",
    a: "Ja. Ik bouw websites op een flexibele Next.js-basis. Daardoor kan uw website meegroeien met uw onderneming. Denk aan extra pagina's, een webshop, een klantomgeving, een blog of een CMS-koppeling. U behoudt bovendien het volledige eigenaarschap van de opgeleverde code.",
  },
  {
    q: "Is websiteonderhoud inbegrepen in de pakketten?",
    a: "Doorlopend technisch onderhoud en SEO na oplevering zijn niet standaard inbegrepen. U kunt hiervoor een afzonderlijke onderhoudsafspraak maken of aanvullende werkzaamheden op uurbasis laten uitvoeren. De technische basis van Next.js is efficiënt en licht, maar periodiek onderhoud blijft belangrijk voor de veiligheid en betrouwbaarheid van uw website.",
  },
  {
    q: "Wat is niet inbegrepen bij het laten maken van een website?",
    a: "De standaardpakketten zijn exclusief het volledig schrijven of redigeren van paginateksten, het ontwerpen van een nieuw logo of een complete huisstijl, doorlopend SEO-onderhoud en linkbuilding en het beheren van betaalde advertentiecampagnes zoals Google Ads. Heeft u hierbij ondersteuning nodig? Dan bespreek ik graag de mogelijkheden en eventuele aanvullende kosten met u.",
  },
];

export default function PakkettenPage() {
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
                "@id": "https://www.webboostpartner.nl/pakketten#webpage",
                url: "https://www.webboostpartner.nl/pakketten",
                name: "Website laten maken: prijzen en pakketten | WebBoost Partner",
                description:
                  "Bekijk de vier websitepakketten van WebBoost Partner. Professioneel webdesign met Next.js, technische SEO en transparante prijzen.",
                isPartOf: { "@id": "https://www.webboostpartner.nl/#website" },
                about: { "@id": "https://www.webboostpartner.nl/#organization" },
                author: { "@id": "https://www.webboostpartner.nl/over-mij#person" },
                inLanguage: "nl-NL",
              },
              {
                "@type": "Service",
                "@id": "https://www.webboostpartner.nl/pakketten#service",
                name: "Website laten maken met Next.js",
                serviceType: "Webdesign en Next.js-websiteontwikkeling",
                description:
                  "Professionele websites op maat voor zzp'ers en mkb-bedrijven. Vier websitepakketten met aandacht voor snelheid, techniek, SEO en gebruiksvriendelijkheid.",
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
                      price: "1950",
                      priceCurrency: "EUR",
                      description:
                        "Starter: 3 tot 5 pagina's, maatwerk Next.js-design en technische SEO-basis.",
                      itemOffered: {
                        "@type": "Service",
                        name: "Starter websitepakket",
                        description:
                          "Voor zzp'ers en startende ondernemers die een professionele website nodig hebben.",
                      },
                    },
                    {
                      "@type": "Offer",
                      price: "3495",
                      priceCurrency: "EUR",
                      description:
                        "Professional: strategische landingspagina's, lokale SEO en blogmodule.",
                      itemOffered: {
                        "@type": "Service",
                        name: "Professional websitepakket",
                        description:
                          "Voor mkb-bedrijven die online willen groeien met strategische pagina's en lokale vindbaarheid.",
                      },
                    },
                    {
                      "@type": "Offer",
                      price: "5495",
                      priceCurrency: "EUR",
                      description:
                        "Premium: 10 tot 20 pagina's, maatwerkplatform, conversie-optimalisatie en integraties.",
                      itemOffered: {
                        "@type": "Service",
                        name: "Premium websitepakket",
                        description:
                          "Voor gevestigde bedrijven die een uitgebreid maatwerkplatform nodig hebben.",
                      },
                    },
                    {
                      "@type": "Offer",
                      price: "7995",
                      priceCurrency: "EUR",
                      description:
                        "Enterprise: maatwerk voor complexe processen, webshops, dashboards en headless CMS.",
                      itemOffered: {
                        "@type": "Service",
                        name: "Enterprise websitepakket",
                        description:
                          "Voor organisaties met complexe digitale processen en uitgebreide technische wensen.",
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
        <div className="max-w-5xl mx-auto px-6 lg:px-8 text-center">
          <p className="font-sans text-xs uppercase tracking-[0.25em] text-brand font-bold mb-6">
            Transparante websiteprijzen
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl text-foreground leading-[1.05] tracking-tight mb-8">
            Wat kost een website <span className="text-brand italic">laten maken?</span>
          </h1>
          <p className="text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed text-foreground-muted font-sans mb-10">
            Een professionele website begint met een goed plan en duidelijke afspraken. Bekijk mijn vier Next.js-websitepakketten voor zzp en mkb. U weet vooraf wat u krijgt en wat uw investering is.
          </p>

          {/* TL;DR */}
          <div className="bg-background-secondary p-6 sm:p-8 rounded-sm border border-border-subtle max-w-3xl mx-auto text-left">
            <p className="font-sans text-xs uppercase tracking-widest text-brand font-bold mb-3">
              Kort antwoord
            </p>
            <p className="text-base leading-relaxed text-foreground-muted font-sans">
              Een website laten maken kan bij WebBoost Partner vanaf{" "}
              <strong className="text-foreground font-semibold">€ 1.950</strong>{" "}
              excl. btw. Ik bied vier pakketten: Starter{" "}
              <strong className="text-foreground font-semibold">€ 1.950</strong>,
              Professional{" "}
              <strong className="text-foreground font-semibold">€ 3.495</strong>,
              Premium{" "}
              <strong className="text-foreground font-semibold">€ 5.495</strong>{" "}
              en Enterprise vanaf{" "}
              <strong className="text-foreground font-semibold">€ 7.995</strong>.
              Elk pakket heeft een eigen omvang en mogelijkheden. U ontvangt vooraf
              een duidelijke prijsopgave.
            </p>
          </div>
        </div>
      </section>

      {/* PRICING SECTION */}
      <div className="bg-background-secondary border-y border-border-subtle">
        <PricingSection compact />
      </div>

      {/* CONTENT SECTION */}
      <section className="bg-background py-24 sm:py-32">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <p className="text-sm font-sans text-foreground-muted mb-10">
            Geschreven door{" "}
            <Link
              href="/over-mij"
              className="text-brand font-medium underline decoration-brand/30 underline-offset-4 hover:decoration-brand transition-colors"
            >
              Ron, webbouwer bij WebBoost Partner
            </Link>
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-12 mb-6">
            Wat zit standaard in elk websitepakket?
          </h2>
          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Of u nu een compacte website nodig heeft of een uitgebreider online platform, ik vind dat de technische basis altijd goed moet zijn. Daarom besteed ik bij ieder project aandacht aan snelheid, gebruiksvriendelijkheid en vindbaarheid in Google.
          </p>
          <ul className="space-y-4 mb-8 text-foreground-muted text-lg">
            {[
              {
                t: "Maatwerk Next.js-ontwerp",
                d: "Geen standaard sjablonen, maar een professionele uitstraling die aansluit op uw onderneming en merkidentiteit.",
              },
              {
                t: "Responsive webdesign",
                d: "Een overzichtelijke website die goed werkt op smartphones, tablets en desktops.",
              },
              {
                t: "Technische SEO-optimalisatie",
                d: "Een goede technische basis met metadata, sitemaps en gestructureerde gegevens voor zoekmachines.",
              },
              {
                t: "Snelle laadtijden",
                d: "Geoptimaliseerde techniek en afbeeldingen voor een vlotte website-ervaring, ook op mobiele netwerken.",
              },
              {
                t: "Betrouwbare contactmogelijkheden",
                d: "Een werkend contactformulier met e-mailnotificaties en, waar gewenst, een WhatsApp-koppeling.",
              },
              {
                t: "Conversiegericht ontwerp",
                d: "Een logische navigatie en duidelijke actieknoppen die bezoekers helpen de volgende stap te zetten.",
              },
              {
                t: "Google Analytics 4",
                d: "Een correcte basisconfiguratie om inzicht te krijgen in het bezoek en gebruik van uw website.",
              },
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="text-brand shrink-0 mt-1 font-bold">✓</span>
                <span>
                  <strong className="text-foreground font-semibold">{item.t}</strong>{" "}
                  {item.d}
                </span>
              </li>
            ))}
          </ul>

          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-16 mb-6">
            Welk websitepakket past bij uw onderneming?
          </h2>

          <h3 className="font-serif text-2xl text-foreground mt-8 mb-3">
            Starter: € 1.950 excl. btw
          </h3>
          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Het Starter-pakket is bedoeld voor zzp'ers en startende ondernemers die professioneel online zichtbaar willen zijn. U krijgt een maatwerkwebsite met 3 tot 5 pagina's, een technische SEO-basis en aandacht voor snelheid en gebruiksgemak. Een goede keuze als u een professioneel online visitekaartje wilt dat vertrouwen uitstraalt en aanvragen kan opleveren.
          </p>

          <h3 className="font-serif text-2xl text-foreground mt-8 mb-3">
            Professional: € 3.495 excl. btw
          </h3>
          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Het Professional-pakket is geschikt voor mkb-ondernemers die hun website actief willen inzetten om nieuwe klanten te bereiken. Naast de basis krijgt u onder andere strategische landingspagina's, lokale SEO gericht op Rotterdam en omgeving en een blog- of nieuwsmodule. Zo ontstaat er meer ruimte om uw diensten en expertise gericht onder de aandacht te brengen.
          </p>

          <h3 className="font-serif text-2xl text-foreground mt-8 mb-3">
            Premium: € 5.495 excl. btw
          </h3>
          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Het Premium-pakket is bedoeld voor gevestigde bedrijven die behoefte hebben aan een uitgebreider digitaal platform. Ik realiseer een maatwerkwebsite met 10 tot 20 pagina's, aandacht voor conversie en passende animaties. Ook koppelingen met bijvoorbeeld een CRM- of boekingssysteem behoren tot de mogelijkheden.
          </p>

          <h3 className="font-serif text-2xl text-foreground mt-8 mb-3">
            Enterprise: vanaf € 7.995 excl. btw
          </h3>
          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Het Enterprise-pakket is bedoeld voor organisaties met complexere digitale wensen. Denk aan grotere webshops, klantomgevingen, dashboards en uitgebreide API-koppelingen. Afhankelijk van het project kan ik een headless CMS integreren, zodat u uw content flexibel kunt beheren. De exacte investering bepaal ik op basis van uw wensen en de benodigde functionaliteit.
          </p>

          <p className="text-brand font-medium mb-8">
            Heeft u andere wensen? Ik bespreek graag de mogelijkheden voor maatwerk.
          </p>

          {/* Callout box */}
          <div className="bg-background-secondary border-l-4 border-brand p-6 sm:p-8 my-10 rounded-r-sm">
            <h3 className="font-serif text-2xl text-foreground mb-3 flex items-center gap-2">
              <ShoppingBag className="text-brand" size={24} /> Een webshop laten maken?
            </h3>
            <p className="text-foreground-muted leading-relaxed text-lg">
              Wilt u producten online verkopen? Dan is het Enterprise-pakket een mogelijk vertrekpunt. Ik kan onder andere veilige betaaloplossingen zoals iDEAL via Mollie of Stripe integreren, productpagina's inrichten en een beheersysteem realiseren waarmee u uw assortiment en voorraad kunt beheren. De exacte aanpak hangt af van het aantal producten en de gewenste functionaliteit.
            </p>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-12 mb-6">
            Wat is niet inbegrepen bij de websitepakketten?
          </h2>
          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Ik vind het belangrijk dat vooraf duidelijk is wat u van een websitepakket mag verwachten. Daarom vallen de volgende werkzaamheden buiten de standaardpakketten:
          </p>
          <ul className="space-y-4 mb-8 text-foreground-muted text-lg">
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>Het volledig schrijven of redigeren van paginateksten.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>Het ontwerpen van een compleet nieuw logo of een uitgebreide huisstijl.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>Doorlopend SEO-onderhoud en linkbuilding na oplevering.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>Het opzetten en beheren van betaalde advertentiecampagnes, zoals Google Ads.</span>
            </li>
          </ul>
          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Heeft u hierbij ondersteuning nodig? Dan bespreek ik graag met u wat nodig is en welk aanvullend voorstel daarbij past.
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-12 mb-6">
            Hoe verloopt de betaling?
          </h2>
          <p className="text-foreground-muted leading-relaxed mb-10 text-lg">
            U betaalt standaard in twee termijnen: 50% bij de start van het project en de resterende 50% bij oplevering, nadat u de website heeft kunnen controleren. Zo zijn de afspraken vooraf helder en weet u precies waar u aan toe bent.
          </p>

          <p className="text-foreground-muted leading-relaxed mb-12 text-lg">
            Wilt u weten waarom ik met Next.js werk? Lees dan{" "}
            <Link
              href="/nextjs-vs-wordpress"
              className="text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand transition-colors"
            >
              Next.js vs WordPress
            </Link>{" "}
            of bekijk mijn pagina over{" "}
            <Link
              href="/website-laten-maken-rotterdam"
              className="text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand transition-colors"
            >
              website laten maken in Rotterdam
            </Link>
            . Heeft u vooral hulp nodig bij uw online vindbaarheid? Bekijk dan{" "}
            <Link
              href="/seo-rotterdam"
              className="text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand transition-colors"
            >
              SEO Rotterdam
            </Link>
            .
          </p>

          <div className="pt-12 border-t border-border-subtle mt-16">
            <h2 className="font-serif text-3xl sm:text-4xl text-foreground mb-8">
              Veelgestelde vragen over websiteprijzen
            </h2>
            <FAQ items={faqs} schemaId="pakketten" />
          </div>
        </div>
      </section>

      <CTASection
        title="Welk websitepakket past bij uw plannen?"
        subtitle="Twijfelt u over de juiste aanpak of investering? Ik bespreek graag uw wensen en adviseer welk websitepakket het beste aansluit op uw onderneming."
        button="Plan een vrijblijvend adviesgesprek"
        href="/contact?intent=advies"
      />
    </>
  );
}
