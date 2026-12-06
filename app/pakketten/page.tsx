import PricingSection from "@/components/PricingSection";
import CTASection from "@/components/CTASection";
import FAQ from "@/components/FAQ";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Websitepakketten en prijzen | WebBoost Partner",
  description:
    "Bekijk de vier websitepakketten van WebBoost Partner. Een maatwerkwebsite vanaf € 1.950 excl. btw, met duidelijke afspraken over inhoud, hosting en kosten.",
  alternates: { canonical: "/pakketten" },
  openGraph: {
    title: "Websitepakketten en prijzen | WebBoost Partner",
    description:
      "Vergelijk de Starter-, Professional-, Premium- en Enterprise-pakketten. Bekijk de mogelijkheden, prijzen en inbegrepen hosting.",
    url: "https://www.webboostpartner.nl/pakketten",
    siteName: "WebBoost Partner",
    locale: "nl_NL",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Websitepakketten en prijzen | WebBoost Partner",
    description:
      "Bekijk de websitepakketten van WebBoost Partner. Maatwerkwebsites vanaf € 1.950 excl. btw.",
  },
};

interface FAQItem {
  q: string;
  a: string;
}

const faqs: FAQItem[] = [
  {
    q: "Wat kost een website laten maken bij WebBoost Partner?",
    a: "Een website laten maken kan bij WebBoost Partner vanaf € 1.950 excl. btw. Het Starter-pakket kost € 1.950, Professional € 3.495 en Premium € 5.495. Het Enterprise-pakket begint bij € 7.995 excl. btw. De uiteindelijke prijs hangt onder andere af van het aantal pagina's, de gewenste functionaliteit en de omvang van het project. U ontvangt vooraf een duidelijke prijsopgave.",
  },
  {
    q: "Wat is het verschil tussen de websitepakketten?",
    a: "Starter is bedoeld voor zzp'ers en startende ondernemers die een professionele website nodig hebben. Professional biedt meer ruimte voor pagina's, strategische landingspagina's, lokale SEO en een blog- of nieuwsmodule. Premium is gericht op uitgebreider maatwerk, met onder andere 10 tot 20 pagina's, conversie-optimalisatie en mogelijkheden voor systeemintegraties. Enterprise is bedoeld voor complexere projecten, zoals een webshop, klantomgeving of uitgebreide API-koppelingen. Bij Professional, Premium en Enterprise zijn de eerste drie maanden hosting inbegrepen.",
  },
  {
    q: "Zijn er verborgen kosten bij het laten maken van een website?",
    a: "Ik werk met een vooraf afgesproken projectprijs. De betaling verloopt standaard in twee termijnen: 50% bij de start en 50% bij oplevering. Bij Professional, Premium en Enterprise zijn de eerste drie maanden hosting inbegrepen. Hosting na deze periode wordt vooraf apart besproken. Werkzaamheden die buiten het gekozen pakket vallen, bespreek ik eveneens vooraf met u. Denk bijvoorbeeld aan het schrijven van teksten, een nieuw logo, doorlopend onderhoud of aanvullende SEO-werkzaamheden.",
  },
  {
    q: "Moet ik zelf teksten en foto's aanleveren?",
    a: "Ja. Bij alle websitepakketten levert u zelf de teksten en foto's aan. Ik verzorg de structuur, het ontwerp, de vormgeving en de plaatsing van de inhoud. Heeft u hulp nodig bij het schrijven of uitgebreid redigeren van teksten? Dan bespreek ik dat als aanvullende opdracht en ontvangt u vooraf een prijsopgave.",
  },
  {
    q: "Kan ik mijn website later uitbreiden?",
    a: "Ja. Een website op basis van Next.js kan later worden uitgebreid met bijvoorbeeld extra pagina's, nieuwe functionaliteit, een blog, een CMS-koppeling of een klantomgeving. De mogelijkheden en kosten hangen af van de gewenste uitbreiding. Afspraken over toegang tot en overdracht van de broncode worden vooraf duidelijk vastgelegd. Eventuele licenties en diensten van externe aanbieders vallen onder de voorwaarden van die aanbieders.",
  },
  {
    q: "Is hosting inbegrepen bij de websitepakketten?",
    a: "Bij het Starter-pakket is hosting niet inbegrepen. Bij Professional, Premium en Enterprise zijn de eerste drie maanden hosting inbegrepen. Na deze periode bespreek ik de hostingkosten en voorwaarden vooraf met u. Hosting is iets anders dan technisch onderhoud. Doorlopend technisch onderhoud en SEO na oplevering zijn niet standaard inbegrepen.",
  },
  {
    q: "Is websiteonderhoud inbegrepen in de pakketten?",
    a: "Doorlopend technisch onderhoud en SEO na oplevering zijn niet standaard inbegrepen. Hiervoor kunnen we afzonderlijke afspraken maken of werkzaamheden op uurbasis uitvoeren. De drie maanden hosting bij Professional, Premium en Enterprise hebben uitsluitend betrekking op hosting en betekenen niet dat doorlopend onderhoud is inbegrepen.",
  },
  {
    q: "Wat is niet inbegrepen bij de websitepakketten?",
    a: "U levert zelf de teksten en foto's aan. Het volledig schrijven of uitgebreid redigeren van teksten, het ontwerpen van een nieuw logo of een complete huisstijl, doorlopend SEO-onderhoud, linkbuilding en het beheren van advertentiecampagnes zoals Google Ads vallen buiten de standaardpakketten. Aanvullend werk bespreek ik vooraf met u.",
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.webboostpartner.nl/pakketten#webpage",
      url: "https://www.webboostpartner.nl/pakketten",
      name: "Websitepakketten en prijzen | WebBoost Partner",
      description:
        "Bekijk de vier websitepakketten van WebBoost Partner en vergelijk de mogelijkheden, prijzen en inbegrepen hosting.",
      isPartOf: { "@id": "https://www.webboostpartner.nl/#website" },
      about: { "@id": "https://www.webboostpartner.nl/#organization" },
      author: { "@id": "https://www.webboostpartner.nl/over-mij#person" },
      inLanguage: "nl-NL",
    },
    {
      "@type": "Service",
      "@id": "https://www.webboostpartner.nl/pakketten#service",
      name: "Website laten maken met Next.js",
      serviceType: "Webdesign en websiteontwikkeling",
      description:
        "Maatwerkwebsites voor zzp'ers en mkb-bedrijven, met verschillende pakketten voor uiteenlopende wensen en projectomvang. Bij Professional, Premium en Enterprise zijn de eerste drie maanden hosting inbegrepen.",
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
              "Website met 3 tot 5 pagina's, maatwerk Next.js-design, technische SEO-basis, contactformulier en Google Analytics 4-configuratie. Hosting is niet inbegrepen.",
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
              "Website met maximaal 10 pagina's, strategische landingspagina's, lokale SEO voor Rotterdam, blog- of nieuwsmodule en WhatsApp-integratie. Inclusief de eerste drie maanden hosting.",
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
              "Maatwerkwebsite met 10 tot 20 pagina's, conversie-optimalisatie, animaties en mogelijkheden voor CRM- en boekingssysteemintegraties. Inclusief de eerste drie maanden hosting. De precieze mogelijkheden zijn afhankelijk van de gewenste koppeling en projectomvang.",
            itemOffered: {
              "@type": "Service",
              name: "Premium websitepakket",
            },
          },
          {
            "@type": "Offer",
            name: "Enterprise",
            price: "7995",
            priceCurrency: "EUR",
            description:
              "Maatwerkoplossing vanaf € 7.995 excl. btw voor onder andere webshops, klantomgevingen, headless CMS en complexe API-koppelingen. Inclusief de eerste drie maanden hosting. Aanvullende nazorg en support kunnen op basis van afzonderlijke afspraken onderdeel zijn van het project.",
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

export default function PakkettenPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />

      <section className="bg-background pt-32 pb-24 lg:pt-40 lg:pb-28">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 text-center">
          <p className="font-sans text-sm text-brand font-medium mb-6">
            Websitepakketten
          </p>

          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl text-foreground leading-[1.05] tracking-tight mb-8">
            Wat kost een website{" "}
            <span className="text-brand italic">laten maken?</span>
          </h1>

          <p className="text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed text-foreground-muted font-sans mb-10">
            Een goede website begint met duidelijke afspraken. Bekijk de vier
            websitepakketten voor zzp en mkb en ontdek welke mogelijkheden
            aansluiten op uw onderneming.
          </p>

          <div className="max-w-3xl mx-auto text-left border-t border-b border-border-subtle py-7">
            <p className="text-sm font-medium text-foreground mb-3">
              De prijzen in het kort
            </p>

            <p className="text-foreground-muted leading-relaxed font-sans">
              De pakketten beginnen bij{" "}
              <strong className="text-foreground font-semibold">
                € 1.950 excl. btw (€ 2.359,50 incl. btw)
              </strong>
              . Starter kost € 1.950 excl. btw (€ 2.359,50 incl. btw),
              Professional € 3.495 excl. btw (€ 4.228,95 incl. btw) en Premium
              € 5.495 excl. btw (€ 6.648,95 incl. btw). Enterprise begint bij
              € 7.995 excl. btw (€ 9.673,95 incl. btw). De uiteindelijke
              investering hangt af van de omvang en functionaliteit van uw
              website.
            </p>

            <p className="text-sm text-foreground-muted leading-relaxed mt-4">
              Bij Professional, Premium en Enterprise zijn de eerste drie
              maanden hosting inbegrepen.
            </p>
          </div>
        </div>
      </section>

      <div className="bg-background-secondary border-y border-border-subtle">
        <PricingSection compact />
      </div>

      <section className="bg-background py-24 sm:py-28">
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
            Wat kunt u van een websitepakket verwachten?
          </h2>

          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Ik bouw websites op maat met Next.js. Daarbij verzorg ik de
            structuur, het ontwerp, de vormgeving en de technische uitwerking.
            De inhoud van uw website stem ik af op uw onderneming en de
            informatie die u wilt overbrengen.
          </p>

          <ul className="space-y-5 mb-10 text-foreground-muted text-lg">
            <li>
              <strong className="text-foreground font-semibold">
                Maatwerk ontwerp
              </strong>
              <p className="mt-1">
                Een ontwerp dat aansluit op uw onderneming, huisstijl en
                doelgroep.
              </p>
            </li>
            <li>
              <strong className="text-foreground font-semibold">
                Responsive webdesign
              </strong>
              <p className="mt-1">
                Een duidelijke indeling die geschikt is voor smartphones,
                tablets en desktops.
              </p>
            </li>
            <li>
              <strong className="text-foreground font-semibold">
                Technische SEO-basis
              </strong>
              <p className="mt-1">
                Aandacht voor onder andere paginatitels, metadata en de
                technische structuur van de website.
              </p>
            </li>
            <li>
              <strong className="text-foreground font-semibold">
                Technische optimalisatie
              </strong>
              <p className="mt-1">
                Een zorgvuldige opbouw van de website en optimalisatie van
                onderdelen zoals afbeeldingen en code.
              </p>
            </li>
            <li>
              <strong className="text-foreground font-semibold">
                Contactmogelijkheden
              </strong>
              <p className="mt-1">
                De contactmogelijkheden die bij het gekozen pakket horen,
                zoals een contactformulier of WhatsApp-integratie.
              </p>
            </li>
          </ul>

          <p className="text-foreground-muted leading-relaxed mb-12 text-lg">
            Welke onderdelen precies zijn inbegrepen, verschilt per pakket.
            Hieronder leest u wat de belangrijkste verschillen zijn.
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-16 mb-8">
            Welk websitepakket past bij uw onderneming?
          </h2>

          <h3 className="font-serif text-2xl text-foreground mt-10 mb-3">
            Starter: € 1.950 excl. btw
          </h3>
          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Starter is bedoeld voor zzp&apos;ers en startende ondernemers die
            een professionele website nodig hebben. Het pakket bestaat uit 3
            tot 5 pagina&apos;s, een maatwerk Next.js-ontwerp, een technische
            SEO-basis, een contactformulier en een Google Analytics 4-setup.
            Daarmee krijgt u een overzichtelijke website met de belangrijkste
            onderdelen om uw onderneming online te presenteren.
          </p>

          <h3 className="font-serif text-2xl text-foreground mt-10 mb-3">
            Professional: € 3.495 excl. btw
          </h3>
          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Professional biedt meer ruimte voor ondernemers die hun diensten
            uitgebreider willen presenteren. Het pakket bevat maximaal 10
            pagina&apos;s, strategische landingspagina&apos;s, lokale SEO
            gericht op Rotterdam, een blog- of nieuwsmodule en
            WhatsApp-integratie. De eerste drie maanden hosting zijn
            inbegrepen. Dit geldt ook voor Premium en Enterprise.
          </p>

          <h3 className="font-serif text-2xl text-foreground mt-10 mb-3">
            Premium: € 5.495 excl. btw
          </h3>
          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Premium is bedoeld voor bedrijven die een uitgebreidere
            maatwerkwebsite nodig hebben. U krijgt 10 tot 20 pagina&apos;s,
            een maatwerkplatform en extra aandacht voor de gebruikerservaring
            en conversie. Ook animaties en koppelingen met bijvoorbeeld een
            CRM- of boekingssysteem behoren tot de mogelijkheden. De eerste
            drie maanden hosting zijn inbegrepen. De precieze mogelijkheden
            en kosten van systeemkoppelingen zijn afhankelijk van het gewenste
            systeem en de projectomvang. Dit bespreek ik vooraf met u.
          </p>

          <h3 className="font-serif text-2xl text-foreground mt-10 mb-3">
            Enterprise: vanaf € 7.995 excl. btw
          </h3>
          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Enterprise is bedoeld voor organisaties met uitgebreidere
            technische wensen of complexe digitale processen. Denk aan een
            webshop, klantomgeving, headless CMS of koppelingen met externe
            systemen via API&apos;s. Ook de eerste drie maanden hosting zijn
            inbegrepen. Aanvullende nazorg en support kunnen op basis van
            afzonderlijke afspraken onderdeel zijn van het project. De
            precieze invulling, benodigde functionaliteit en investering
            bespreek ik op basis van uw wensen en de omvang van het project.
          </p>

          <p className="text-foreground-muted leading-relaxed mb-12 text-lg">
            Heeft u een specifieke wens die niet direct binnen een pakket
            past? Dan bespreek ik graag welke aanpak daarvoor geschikt is.
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-16 mb-6">
            Een webshop laten maken
          </h2>
          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Wilt u producten online verkopen? Dan kan het Enterprise-pakket
            een vertrekpunt zijn. Afhankelijk van uw wensen kan ik onder andere
            productpagina&apos;s, betaaloplossingen en voorraadbeheer
            realiseren. Ook koppelingen met bestaande systemen kunnen onderdeel
            zijn van het project. De benodigde functionaliteit en kosten
            bespreek ik vooraf met u.
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-16 mb-6">
            Wat levert u zelf aan?
          </h2>
          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Om vooraf duidelijke afspraken te kunnen maken, is het belangrijk
            dat u weet welke onderdelen u zelf aanlevert. Bij alle
            websitepakketten verzorgt u de teksten en foto&apos;s voor uw
            website. Ik help met de structuur, het ontwerp, de vormgeving en
            de plaatsing van deze inhoud.
          </p>

          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Heeft u nog geen teksten of wilt u bestaande teksten uitgebreid
            laten aanpassen? Dan kan ik dit als aanvullende opdracht verzorgen.
            U ontvangt daarvoor vooraf een aparte prijsopgave.
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-16 mb-6">
            Hosting en onderhoud
          </h2>
          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Bij Professional, Premium en Enterprise zijn de eerste drie
            maanden hosting inbegrepen. Na deze periode bespreek ik de
            hostingkosten en voorwaarden vooraf met u. Zo weet u waar u aan
            toe bent voordat eventuele kosten ingaan.
          </p>

          <p className="text-foreground-muted leading-relaxed mb-12 text-lg">
            Hosting en technisch onderhoud zijn niet hetzelfde. Doorlopend
            technisch onderhoud en SEO na oplevering zijn niet standaard
            inbegrepen. Hiervoor kunnen we afzonderlijke afspraken maken of
            werkzaamheden op uurbasis uitvoeren.
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-16 mb-6">
            Welke werkzaamheden vallen buiten de pakketten?
          </h2>
          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            De volgende werkzaamheden zijn niet standaard inbegrepen:
          </p>

          <ul className="space-y-4 mb-8 text-foreground-muted text-lg list-disc pl-6 marker:text-brand">
            <li>Het volledig schrijven of uitgebreid redigeren van teksten.</li>
            <li>Het ontwerpen van een nieuw logo of een complete huisstijl.</li>
            <li>Doorlopend SEO-onderhoud en linkbuilding na oplevering.</li>
            <li>Het opzetten en beheren van Google Ads-campagnes.</li>
            <li>Doorlopend technisch onderhoud na oplevering.</li>
          </ul>

          <p className="text-foreground-muted leading-relaxed mb-12 text-lg">
            Aanvullende werkzaamheden bespreek ik altijd vooraf met u. Zo is
            duidelijk wat er wordt uitgevoerd en welke kosten daarbij horen.
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-16 mb-6">
            Hoe verloopt de betaling?
          </h2>
          <p className="text-foreground-muted leading-relaxed mb-10 text-lg">
            De betaling verloopt standaard in twee termijnen: 50% bij de start
            van het project en de resterende 50% bij oplevering, nadat u de
            website heeft kunnen controleren. De projectprijs en de afspraken
            over de oplevering worden vooraf vastgelegd.
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-16 mb-6">
            Waarom werken met Next.js?
          </h2>
          <p className="text-foreground-muted leading-relaxed mb-12 text-lg">
            Next.js biedt veel mogelijkheden voor maatwerk en technische
            uitbreidingen. Benieuwd naar de verschillen met WordPress? Lees
            dan mijn uitleg over{" "}
            <Link
              href="/nextjs-vs-wordpress"
              className="text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand transition-colors"
            >
              Next.js vs WordPress
            </Link>
            . Wilt u meer weten over mijn aanpak in de regio? Bekijk dan ook{" "}
            <Link
              href="/website-laten-maken-rotterdam"
              className="text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand transition-colors"
            >
              website laten maken in Rotterdam
            </Link>{" "}
            en mijn pagina over{" "}
            <Link
              href="/seo-rotterdam"
              className="text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand transition-colors"
            >
              SEO in Rotterdam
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
        title="Welk websitepakket past bij uw onderneming?"
        subtitle="Heeft u vragen over de pakketten of wilt u uw plannen bespreken? Ik denk graag met u mee en geef u vooraf duidelijkheid over de mogelijkheden en kosten."
        button="Bespreek uw website"
        href="/contact?intent=advies"
      />
    </>
  );
}
