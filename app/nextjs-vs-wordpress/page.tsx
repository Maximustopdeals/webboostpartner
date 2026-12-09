import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import CTASection from "@/components/CTASection";
import FAQ from "@/components/FAQ";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Next.js vs WordPress: welk platform kiest u? | WebBoost Partner",
  description:
    "Next.js of WordPress voor uw bedrijf? Vergelijk snelheid, SEO, veiligheid, onderhoud en kosten. Ontdek welk websiteplatform bij uw onderneming past.",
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
    "moderne website laten maken",
    "WordPress naar Next.js",
  ],
  openGraph: {
    title: "Next.js vs WordPress: welk platform kiest u?",
    description:
      "Een eerlijke vergelijking van Next.js en WordPress. Bekijk de verschillen in snelheid, SEO, onderhoud, veiligheid en kosten.",
    url: "https://www.webboostpartner.nl/nextjs-vs-wordpress",
    siteName: "WebBoost Partner",
    locale: "nl_NL",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Next.js vs WordPress: welk platform kiest u?",
    description:
      "Vergelijk Next.js en WordPress op snelheid, SEO, onderhoud en kosten. Ontdek wat bij uw onderneming past.",
  },
};

interface FAQItem {
  q: string;
  a: string;
}

const faqs: FAQItem[] = [
  {
    q: "Is Next.js beter voor SEO dan WordPress?",
    a: "Niet automatisch. Met beide systemen kunt u goed vindbaar worden in Google. Next.js geeft veel controle over de technische opbouw, paginatitels, beschrijvingen en andere SEO-instellingen. WordPress biedt hiervoor eveneens goede mogelijkheden, bijvoorbeeld via SEO-plugins. Uiteindelijk zijn onder andere de kwaliteit van de teksten, de inhoud van uw pagina&apos;s, de techniek en de gebruikerservaring bepalend.",
  },
  {
    q: "Is Next.js sneller dan WordPress?",
    a: "Next.js biedt veel mogelijkheden om websites efficiënt op te bouwen. Dat betekent niet dat iedere Next.js-website automatisch sneller is dan een WordPress-website. Een goed gebouwde en geoptimaliseerde WordPress-website kan eveneens uitstekend presteren. De hosting, techniek, afbeeldingen en gebruikte scripts maken uiteindelijk het verschil.",
  },
  {
    q: "Kan ik zelf teksten en afbeeldingen aanpassen op een Next.js-website?",
    a: "Ja, dat is mogelijk. Een Next.js-website kan worden gekoppeld aan een contentmanagementsysteem (CMS), zoals Sanity of headless WordPress. Daarmee kunt u zelf teksten, afbeeldingen en blogartikelen beheren. De inrichting en mogelijkheden worden vooraf afgestemd op uw wensen.",
  },
  {
    q: "Wat kost een overstap van WordPress naar Next.js?",
    a: "Een WordPress-naar-Next.js-migratie start bij WebBoost Partner vanaf € 1.495 exclusief btw. De uiteindelijke investering hangt af van het aantal pagina&apos;s, de bestaande functionaliteiten, de gewenste vormgeving en de complexiteit van de website. Vooraf ontvangt u een duidelijke offerte met een vaste prijs.",
  },
  {
    q: "Verlies ik mijn Google-posities bij een overstap naar Next.js?",
    a: "Een overstap hoeft niet tot verlies van bestaande Google-posities te leiden, maar vraagt om een zorgvuldige aanpak. Ik breng bestaande URL&apos;s, paginatitels, beschrijvingen en interne links in kaart. Wanneer URL&apos;s veranderen, stel ik passende 301-redirects in. Ook controleer ik de technische SEO na de migratie. Volledig behoud van posities kan echter nooit worden gegarandeerd.",
  },
  {
    q: "Wanneer kan ik beter bij WordPress blijven?",
    a: "Als uw WordPress-website goed functioneert, snel genoeg is en aansluit bij uw wensen, is overstappen niet noodzakelijk. WordPress kan ook een goede keuze zijn wanneer u afhankelijk bent van specifieke plugins of de bestaande beheeromgeving prettig vindt. Een migratie moet een duidelijk voordeel opleveren.",
  },
  {
    q: "Heb ik bij Next.js een CMS nodig?",
    a: "Niet altijd. Als uw website voornamelijk uit vaste pagina&apos;s bestaat en wijzigingen via uw webbouwer verlopen, kan een afzonderlijk CMS overbodig zijn. Wanneer u regelmatig zelf teksten, afbeeldingen of artikelen wilt aanpassen, kan een gekoppeld CMS juist een praktische oplossing zijn.",
  },
];

const comparisonRows = [
  {
    criterion: "Snelheid",
    wordpress: "Afhankelijk van hosting, thema, plugins en optimalisatie.",
    nextjs: "Veel mogelijkheden om de website gericht en efficiënt op te bouwen.",
  },
  {
    criterion: "Vindbaarheid in Google",
    wordpress: "Veel mogelijkheden via instellingen en SEO-plugins.",
    nextjs: "Veel controle over de technische SEO en de opbouw van pagina&apos;s.",
  },
  {
    criterion: "Onderhoud",
    wordpress: "Regelmatige updates van WordPress, thema&apos;s en plugins.",
    nextjs: "Updates van gebruikte software, packages en technische onderdelen.",
  },
  {
    criterion: "Veiligheid",
    wordpress: "Aandacht voor updates, plugins, accounts en hosting.",
    nextjs: "Minder afhankelijk van externe plugins, maar onderhoud blijft nodig.",
  },
  {
    criterion: "Startinvestering",
    wordpress: "Vaak voordeliger om mee te beginnen.",
    nextjs: "Maatwerk vraagt doorgaans een hogere initiële investering.",
  },
  {
    criterion: "Zelf content beheren",
    wordpress: "Uitgebreide standaard beheeromgeving.",
    nextjs: "Mogelijk via een gekoppeld CMS of maatwerkoplossing.",
  },
  {
    criterion: "Ontwerp",
    wordpress: "Veel bestaande thema&apos;s en mogelijkheden voor maatwerk.",
    nextjs: "Een ontwerp dat volledig op maat kan worden opgebouwd.",
  },
  {
    criterion: "Broncode en overdracht",
    wordpress: "Toegang en overdracht zijn afhankelijk van hosting en afspraken.",
    nextjs: "Broncode en repository kunnen volgens afspraken worden overgedragen.",
  },
  {
    criterion: "Uitbreiden",
    wordpress: "Uit te breiden met plugins en maatwerk.",
    nextjs: "Flexibel uit te breiden met eigen functionaliteiten en koppelingen.",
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
        name: "Next.js vs WordPress: welk platform kiest u?",
        description:
          "Een eerlijke vergelijking tussen WordPress en Next.js op het gebied van snelheid, SEO, veiligheid, onderhoud en kosten.",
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
        headline: "Next.js vs WordPress: welk platform kiest u?",
        description:
          "Een praktische vergelijking van Next.js en WordPress voor ondernemers die een website willen laten maken of hun bestaande website willen verbeteren.",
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
          __html: JSON.stringify(jsonLd),
        }}
      />

      {/* HERO */}
      <section className="bg-background pt-32 pb-24 lg:pt-40 lg:pb-32">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <p className="mb-6 font-sans text-xs font-bold uppercase tracking-[0.25em] text-brand">
            Next.js vs WordPress
          </p>

          <h1 className="mb-8 font-serif text-5xl leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
            Next.js <span className="italic text-brand">vs</span> WordPress
          </h1>

          <p className="mb-10 max-w-3xl font-sans text-lg leading-relaxed text-foreground-muted sm:text-xl">
            Een nieuwe website laten maken of uw bestaande website verbeteren?
            Dan is het verstandig om eerst te kijken welk platform bij uw
            onderneming past. WordPress is toegankelijk en vertrouwd. Next.js
            biedt veel vrijheid voor maatwerk en technische ontwikkeling. Ik
            vergelijk beide systemen op snelheid, vindbaarheid, veiligheid,
            onderhoud en kosten. Zo kunt u een keuze maken die aansluit bij uw
            wensen en plannen.
          </p>

          {/* Kort antwoord */}
          <div className="mb-10 max-w-3xl rounded-sm border border-border-subtle bg-background-secondary p-6 sm:p-8">
            <p className="mb-3 font-sans text-xs font-bold uppercase tracking-widest text-brand">
              Kort antwoord
            </p>

            <p className="font-sans text-base leading-relaxed text-foreground-muted">
              <strong className="font-semibold text-foreground">
                WordPress
              </strong>{" "}
              past goed wanneer u een vertrouwde beheeromgeving zoekt,
              regelmatig zelf content wilt aanpassen of voordelig wilt
              beginnen.{" "}
              <strong className="font-semibold text-foreground">
                Next.js
              </strong>{" "}
              is interessant wanneer een ontwerp op maat, technische controle
              en ruimte voor verdere ontwikkeling belangrijk zijn. Beide
              systemen kunnen goede resultaten opleveren. Een goed werkende
              WordPress-website hoeft daarom niet zonder duidelijke reden
              vervangen te worden.
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link
              href="/contact?intent=quickscan"
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-brand px-8 py-4 font-sans font-medium text-white transition-all duration-300 hover:bg-brand-hover"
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
      </section>

      {/* TWEE SYSTEMEN */}
      <section className="border-y border-border-subtle bg-background-secondary py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 md:grid-cols-2 lg:px-8">
          <div className="rounded-sm border border-border-subtle bg-background p-8 shadow-soft sm:p-10">
            <p className="mb-3 font-sans text-xs font-semibold uppercase tracking-widest text-foreground-muted">
              WordPress
            </p>

            <h2 className="mb-5 font-serif text-3xl text-foreground sm:text-4xl">
              Toegankelijk en veelzijdig
            </h2>

            <p className="mb-6 font-sans leading-relaxed text-foreground-muted">
              WordPress is een bekend systeem waarmee u zelf de inhoud van uw
              website kunt beheren. Dankzij de uitgebreide beheeromgeving,
              thema&apos;s en plugins is het voor veel ondernemers een praktische
              oplossing. U kunt bijvoorbeeld zelf pagina&apos;s aanpassen en
              artikelen publiceren.
            </p>

            <ul className="space-y-3 font-sans text-sm text-foreground-muted">
              <li className="flex items-start gap-3">
                <Check size={17} className="mt-0.5 shrink-0 text-brand" />
                Zelf teksten en afbeeldingen beheren
              </li>
              <li className="flex items-start gap-3">
                <Check size={17} className="mt-0.5 shrink-0 text-brand" />
                Veel beschikbare thema&apos;s en plugins
              </li>
              <li className="flex items-start gap-3">
                <Check size={17} className="mt-0.5 shrink-0 text-brand" />
                Geschikt voor uiteenlopende websites
              </li>
            </ul>
          </div>

          <div className="relative overflow-hidden rounded-sm bg-foreground p-8 text-white shadow-soft sm:p-10">
            <div className="pointer-events-none absolute right-0 top-0 h-32 w-32 rounded-bl-full bg-brand/10" />

            <p className="relative mb-3 font-sans text-xs font-semibold uppercase tracking-widest text-[#D1FAE5]">
              Next.js
            </p>

            <h2 className="relative mb-5 font-serif text-3xl text-white sm:text-4xl">
              Maatwerk en technische controle
            </h2>

            <p className="relative mb-6 font-sans leading-relaxed text-gray-300">
              Met Next.js bouw ik websites die volledig op uw onderneming
              kunnen worden afgestemd. Ik bepaal hoe de pagina&apos;s worden
              opgebouwd en welke onderdelen nodig zijn. Dat biedt veel
              vrijheid bij het ontwerp en geeft ruimte om de website later
              verder uit te breiden.
            </p>

            <ul className="relative space-y-3 font-sans text-sm text-gray-300">
              <li className="flex items-start gap-3">
                <Check size={17} className="mt-0.5 shrink-0 text-[#D1FAE5]" />
                Een ontwerp dat aansluit bij uw onderneming
              </li>
              <li className="flex items-start gap-3">
                <Check size={17} className="mt-0.5 shrink-0 text-[#D1FAE5]" />
                Veel controle over de technische prestaties
              </li>
              <li className="flex items-start gap-3">
                <Check size={17} className="mt-0.5 shrink-0 text-[#D1FAE5]" />
                Ruimte om de website verder uit te breiden
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* VERGELIJKINGSTABEL */}
      <section className="bg-background py-24 sm:py-32">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="mb-4 font-sans text-xs font-bold uppercase tracking-[0.2em] text-brand">
              De verschillen
            </p>

            <h2 className="mb-5 font-serif text-3xl text-foreground sm:text-4xl">
              Next.js vs WordPress vergeleken
            </h2>

            <p className="font-sans leading-relaxed text-foreground-muted">
              Wat betekenen de verschillen in de praktijk? Hieronder ziet u
              hoe beide systemen zich tot elkaar verhouden. De uiteindelijke
              kwaliteit en prestaties zijn bij beide afhankelijk van de
              technische uitvoering.
            </p>
          </div>

          <div className="overflow-x-auto rounded-sm border border-border-subtle shadow-soft">
            <table className="w-full min-w-[640px] border-collapse text-left font-sans text-sm">
              <thead>
                <tr className="border-b border-border-subtle bg-background-secondary text-foreground">
                  <th scope="col" className="p-4 font-semibold sm:p-5">
                    Onderdeel
                  </th>
                  <th scope="col" className="p-4 font-semibold sm:p-5">
                    WordPress
                  </th>
                  <th scope="col" className="p-4 font-semibold text-brand sm:p-5">
                    Next.js
                  </th>
                </tr>
              </thead>

              <tbody className="text-foreground-muted">
                {comparisonRows.map((row, index) => (
                  <tr
                    key={row.criterion}
                    className={
                      index !== comparisonRows.length - 1
                        ? "border-b border-border-subtle"
                        : ""
                    }
                  >
                    <th
                      scope="row"
                      className="bg-background-secondary/50 p-4 font-semibold text-foreground sm:p-5"
                    >
                      {row.criterion}
                    </th>

                    <td className="p-4 leading-relaxed sm:p-5">
                      {row.wordpress}
                    </td>

                    <td className="p-4 leading-relaxed sm:p-5">
                      {row.nextjs}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-5 font-sans text-xs leading-relaxed text-foreground-muted">
            Dit is een algemene vergelijking. De mogelijkheden en resultaten
            verschillen per website, technische inrichting, hosting en
            gebruikte oplossingen.
          </p>
        </div>
      </section>

      {/* ARTIKEL */}
      <article className="border-t border-border-subtle bg-background-secondary py-24 sm:py-32">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <p className="mb-10 font-sans text-sm text-foreground-muted">
            Geschreven door{" "}
            <Link
              href="/over-mij"
              className="font-medium text-brand underline decoration-brand/30 underline-offset-4 transition-colors hover:decoration-brand"
            >
              Ron, webbouwer bij WebBoost Partner
            </Link>
          </p>

          <h2 className="mb-6 mt-12 font-serif text-3xl text-foreground sm:text-4xl">
            Wat is het verschil tussen Next.js en WordPress?
          </h2>

          <p className="mb-6 text-lg leading-relaxed text-foreground-muted">
            Het belangrijkste verschil zit in de manier waarop een website
            wordt gebouwd en beheerd. WordPress heeft een uitgebreide
            standaard beheeromgeving waarmee u zelf de inhoud van uw website
            kunt aanpassen. Next.js is een techniek waarmee ik websites op
            maat bouw. De manier waarop u de inhoud beheert, hangt daarbij af
            van de gekozen inrichting.
          </p>

          <p className="mb-6 text-lg leading-relaxed text-foreground-muted">
            Bij WordPress werkt u vaak met een thema en aanvullende plugins.
            Bij Next.js wordt de website doorgaans meer op maat ontwikkeld.
            Dat geeft meer vrijheid in het ontwerp en de technische opbouw,
            maar vraagt ook om een andere manier van ontwikkelen en
            onderhouden.
          </p>

          <p className="mb-6 text-lg leading-relaxed text-foreground-muted">
            Het ene systeem is niet voor iedere onderneming de beste keuze.
            Het gaat erom welke oplossing aansluit bij uw wensen, budget en
            toekomstplannen.
          </p>

          <h2 className="mb-6 mt-12 font-serif text-3xl text-foreground sm:text-4xl">
            Snelheid en gebruiksgemak
          </h2>

          <p className="mb-6 text-lg leading-relaxed text-foreground-muted">
            Een website moet prettig werken op zowel desktop als mobiele
            apparaten. Bezoekers willen snel vinden wat ze zoeken en zonder
            onnodige vertraging contact kunnen opnemen. Een goede technische
            basis helpt daarbij.
          </p>

          <p className="mb-6 text-lg leading-relaxed text-foreground-muted">
            WordPress kan snel zijn wanneer de hosting, het thema, de plugins
            en de afbeeldingen goed zijn geoptimaliseerd. Een zwaar thema,
            veel scripts of onnodige plugins kunnen de website juist
            vertragen.
          </p>

          <p className="mb-6 text-lg leading-relaxed text-foreground-muted">
            Met Next.js kan ik de website gericht opbouwen. Ik bepaal welke
            onderdelen nodig zijn en kan de code, afbeeldingen en scripts
            afzonderlijk optimaliseren. Dat biedt veel controle, maar een
            snelle website blijft afhankelijk van een goede uitvoering.
          </p>

          <p className="mb-8 text-lg leading-relaxed text-foreground-muted">
            Google kijkt onder andere naar hoe snel de belangrijkste inhoud
            zichtbaar wordt, hoe vlot een website reageert op handelingen en
            of onderdelen tijdens het laden onverwacht verspringen. Deze
            metingen vallen onder de{" "}
            <a
              href="https://developers.google.com/search/docs/appearance/core-web-vitals"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand underline decoration-brand/30 underline-offset-4 transition-colors hover:decoration-brand"
            >
              Core Web Vitals
            </a>
            . Ze geven inzicht in de gebruikservaring van een website.
          </p>

          <h2 className="mb-6 mt-12 font-serif text-3xl text-foreground sm:text-4xl">
            SEO: is Next.js of WordPress beter voor Google?
          </h2>

          <p className="mb-6 text-lg leading-relaxed text-foreground-muted">
            Beide systemen kunnen een goede basis bieden voor vindbaarheid in
            Google. Geen van beide garandeert hogere posities. De kwaliteit
            van de inhoud, de structuur van de pagina&apos;s en de technische
            inrichting spelen allemaal een rol.
          </p>

          <p className="mb-6 text-lg leading-relaxed text-foreground-muted">
            WordPress biedt via plugins zoals Yoast SEO en Rank Math veel
            mogelijkheden om paginatitels, beschrijvingen, sitemaps en andere
            SEO-instellingen te beheren. De kwaliteit van de teksten en de
            technische inrichting blijven daarbij belangrijk.
          </p>

          <p className="mb-6 text-lg leading-relaxed text-foreground-muted">
            Bij Next.js kan ik onder andere paginatitels, beschrijvingen,
            canonical URL&apos;s, gestructureerde gegevens en interne links
            rechtstreeks in de website verwerken. Dat geeft veel controle
            over de technische basis voor zoekmachineoptimalisatie.
          </p>

          <p className="mb-8 text-lg leading-relaxed text-foreground-muted">
            Uiteindelijk is de inhoud van uw website minstens zo belangrijk.
            Goede teksten, relevante informatie, een logische paginastructuur
            en duidelijke interne links helpen zoekmachines en bezoekers uw
            website beter te begrijpen. Lees ook meer over{" "}
            <Link
              href="/seo-rotterdam"
              className="text-brand underline decoration-brand/30 underline-offset-4 transition-colors hover:decoration-brand"
            >
              SEO in Rotterdam
            </Link>
            .
          </p>

          <h2 className="mb-6 mt-12 font-serif text-3xl text-foreground sm:text-4xl">
            Veiligheid en technisch onderhoud
          </h2>

          <p className="mb-6 text-lg leading-relaxed text-foreground-muted">
            Iedere website vraagt om aandacht voor veiligheid. Bij WordPress
            moeten onder andere WordPress zelf, het thema en de plugins actueel
            worden gehouden. Ook de kwaliteit van de hosting en het beheer van
            gebruikersaccounts spelen een rol.
          </p>

          <p className="mb-6 text-lg leading-relaxed text-foreground-muted">
            Een Next.js-website kan met minder externe plugins worden gebouwd.
            Dat kan bepaalde risico&apos;s beperken. Het betekent echter niet dat
            onderhoud overbodig wordt. Ook gebruikte software, afhankelijkheden,
            formulieren, koppelingen en hosting moeten goed worden bijgehouden.
          </p>

          <p className="mb-8 text-lg leading-relaxed text-foreground-muted">
            Beide systemen vragen dus om goed beheer. Het verschil zit vooral
            in de onderdelen die onderhoud nodig hebben en de manier waarop
            dit wordt geregeld.
          </p>

          <h2 className="mb-6 mt-12 font-serif text-3xl text-foreground sm:text-4xl">
            Wat kost een website met Next.js of WordPress?
          </h2>

          <p className="mb-6 text-lg leading-relaxed text-foreground-muted">
            De kosten zijn afhankelijk van het ontwerp, het aantal pagina&apos;s,
            de gewenste mogelijkheden en de hoeveelheid maatwerk. Een
            eenvoudige WordPress-website kan voordelig worden opgezet met een
            bestaand thema. Bij een uitgebreider maatwerkproject kunnen de
            kosten voor beide systemen oplopen.
          </p>

          <p className="mb-6 text-lg leading-relaxed text-foreground-muted">
            Een Next.js-website vraagt doorgaans om meer maatwerk bij de
            ontwikkeling. Daar staat tegenover dat de technische opbouw
            volledig kan worden afgestemd op uw onderneming. Kijk daarom niet
            alleen naar de eerste investering, maar ook naar het beheer, de
            gewenste uitbreidingen en de mogelijkheden op langere termijn.
          </p>

          <p className="mb-8 text-lg leading-relaxed text-foreground-muted">
            Bij WebBoost Partner kunt u een professionele Next.js-website
            laten maken vanaf € 1.950 exclusief btw. Bekijk de{" "}
            <Link
              href="/pakketten"
              className="text-brand underline decoration-brand/30 underline-offset-4 transition-colors hover:decoration-brand"
            >
              websitepakketten en bijbehorende prijzen
            </Link>
            .
          </p>

          <h2 className="mb-6 mt-12 font-serif text-3xl text-foreground sm:text-4xl">
            Wanneer is WordPress de betere keuze?
          </h2>

          <p className="mb-6 text-lg leading-relaxed text-foreground-muted">
            WordPress is niet voor niets populair. Het systeem heeft een
            uitgebreide beheeromgeving en een groot aanbod aan plugins. Voor
            bepaalde websites is dat precies wat nodig is.
          </p>

          <ul className="mb-8 space-y-4 text-lg text-foreground-muted">
            <li className="flex items-start gap-3">
              <Check size={19} className="mt-1 shrink-0 text-brand" />
              <span>
                U wilt snel en relatief voordelig online met een vertrouwd
                systeem.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Check size={19} className="mt-1 shrink-0 text-brand" />
              <span>
                U bent afhankelijk van specifieke WordPress-plugins of
                mogelijkheden.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Check size={19} className="mt-1 shrink-0 text-brand" />
              <span>
                U wilt regelmatig zelf teksten en afbeeldingen aanpassen via
                de bestaande WordPress-omgeving.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Check size={19} className="mt-1 shrink-0 text-brand" />
              <span>
                Uw huidige website functioneert goed en sluit aan bij uw
                bedrijfsdoelen.
              </span>
            </li>
          </ul>

          <p className="mb-8 text-lg leading-relaxed text-foreground-muted">
            Als uw huidige website goed werkt, hoeft u niet over te stappen
            alleen omdat er een andere techniek bestaat. Een migratie moet
            een duidelijk voordeel opleveren.
          </p>

          <h2 className="mb-6 mt-12 font-serif text-3xl text-foreground sm:text-4xl">
            Wanneer is Next.js een interessante keuze?
          </h2>

          <p className="mb-6 text-lg leading-relaxed text-foreground-muted">
            Next.js kan interessant zijn wanneer u meer vrijheid wilt in het
            ontwerp en de technische opbouw van uw website. Vooral wanneer uw
            huidige website niet meer aansluit bij uw ambities, kan een
            maatwerkoplossing een goede volgende stap zijn.
          </p>

          <ul className="mb-8 space-y-4 text-lg text-foreground-muted">
            <li className="flex items-start gap-3">
              <Check size={19} className="mt-1 shrink-0 text-brand" />
              <span>
                U wilt een onderscheidend ontwerp dat aansluit bij uw bedrijf
                en doelgroep.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Check size={19} className="mt-1 shrink-0 text-brand" />
              <span>
                Goede technische prestaties en gebruiksgemak op mobiele
                apparaten zijn belangrijk.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Check size={19} className="mt-1 shrink-0 text-brand" />
              <span>
                U wilt een flexibele website die op basis van uw plannen kan
                worden uitgebreid.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Check size={19} className="mt-1 shrink-0 text-brand" />
              <span>
                U wilt meer controle over de technische opbouw van uw website.
              </span>
            </li>
          </ul>

          <h2 className="mb-6 mt-12 font-serif text-3xl text-foreground sm:text-4xl">
            Kan ik overstappen van WordPress naar Next.js?
          </h2>

          <p className="mb-6 text-lg leading-relaxed text-foreground-muted">
            Ja. Een bestaande WordPress-website kan worden overgezet naar
            Next.js. Daarbij is het belangrijk om niet alleen het ontwerp en
            de teksten mee te nemen, maar ook de bestaande pagina-adressen,
            paginatitels, beschrijvingen, interne links en relevante
            functionaliteiten.
          </p>

          <p className="mb-6 text-lg leading-relaxed text-foreground-muted">
            Wanneer bestaande pagina-adressen veranderen, zijn passende
            301-redirects nodig. Daarmee worden bezoekers en zoekmachines
            doorgestuurd naar de juiste nieuwe pagina. Ook moeten de nieuwe
            pagina&apos;s technisch worden gecontroleerd. Zo wordt voorkomen dat
            waardevolle onderdelen van de bestaande website onnodig verloren
            gaan.
          </p>

          <p className="mb-8 text-lg leading-relaxed text-foreground-muted">
            Bij WebBoost Partner begint een WordPress-naar-Next.js-migratie
            vanaf € 1.495 exclusief btw. Op de pagina{" "}
            <Link
              href="/wordpress-naar-nextjs"
              className="text-brand underline decoration-brand/30 underline-offset-4 transition-colors hover:decoration-brand"
            >
              WordPress naar Next.js migratie
            </Link>{" "}
            leest u hoe zo&apos;n overstap wordt aangepakt.
          </p>

          <h2 className="mb-6 mt-12 font-serif text-3xl text-foreground sm:text-4xl">
            Welke keuze past bij uw onderneming?
          </h2>

          <p className="mb-6 text-lg leading-relaxed text-foreground-muted">
            Voor zzp&apos;ers en mkb-bedrijven hangt de beste keuze af van het doel
            van de website en de manier waarop u ermee wilt werken. Heeft u
            vooral een overzichtelijke website nodig die u zelf beheert? Dan
            kan WordPress prima voldoen. Wilt u een website op maat met veel
            vrijheid in het ontwerp en de technische opbouw? Dan kan Next.js
            beter aansluiten.
          </p>

          <p className="mb-8 text-lg leading-relaxed text-foreground-muted">
            Bij WebBoost Partner bouw ik websites met Next.js omdat ik veel
            waarde hecht aan maatwerk, technische controle en ruimte voor
            verdere ontwikkeling. Dat betekent niet dat WordPress voor iedere
            ondernemer de verkeerde keuze is. Het belangrijkste is dat uw
            website aansluit bij uw onderneming en doet wat u ervan verwacht.
          </p>

          <h2 className="mb-6 mt-12 font-serif text-3xl text-foreground sm:text-4xl">
            Twijfelt u tussen WordPress en Next.js?
          </h2>

          <p className="mb-8 text-lg leading-relaxed text-foreground-muted">
            Weet u nog niet of u uw huidige WordPress-website moet behouden of
            beter kunt overstappen? Vraag dan een gratis websitecheck aan. Ik
            bekijk uw website persoonlijk en geef u een helder advies. Ook
            wanneer WordPress behouden de verstandigste keuze is.
          </p>

          <div className="border-t border-border-subtle pt-12">
            <h2 className="mb-8 font-serif text-3xl text-foreground sm:text-4xl">
              Veelgestelde vragen over Next.js en WordPress
            </h2>

            <FAQ items={faqs} schemaId="nextjs-vs-wordpress" />
          </div>
        </div>
      </article>

      <CTASection
        title="Welk websiteplatform past bij uw onderneming?"
        subtitle="Twijfelt u tussen WordPress behouden of overstappen naar Next.js? Vraag een gratis websitecheck aan. Ik bekijk uw website persoonlijk en geef u een eerlijk advies."
        button="Vraag gratis websitecheck aan"
        href="/contact?intent=quickscan"
      />
    </>
  );
}
