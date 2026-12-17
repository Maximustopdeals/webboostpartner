import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";
import PortfolioProjectGrid from "@/components/PortfolioProjectGrid";
import FAQ from "@/components/FAQ";

export const metadata: Metadata = {
  title: "Portfolio: websites voor ondernemers | WebBoost Partner Rotterdam",
  description:
    "Bekijk websites voor kraamzorg, schoonmaak en een autorijschool, met ervaringen van ondernemers. Maatwerkwebsites van WebBoost Partner.",
  alternates: {
    canonical: "/portfolio",
  },
  openGraph: {
    title: "Portfolio: websites voor ondernemers | WebBoost Partner",
    description:
      "Bekijk gerealiseerde websites voor verschillende ondernemers en ontdek wat WebBoost Partner per project heeft ontwikkeld.",
    url: "https://www.webboostpartner.nl/portfolio",
    siteName: "WebBoost Partner",
    locale: "nl_NL",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Portfolio | WebBoost Partner",
    description:
      "Bekijk websites voor verschillende ondernemers en lees hun ervaringen met WebBoost Partner.",
  },
};

interface FAQItem {
  q: string;
  a: string;
}

const faqs: FAQItem[] = [
  {
    q: "Voor welke bedrijven ontwikkelt WebBoost Partner websites?",
    a: "Ik ontwikkel websites voor zzp'ers en mkb-bedrijven in verschillende branches. In dit portfolio ziet u onder andere projecten voor kraamzorg, schoonmaak en een autorijschool. Ook is een webshopconcept opgenomen. Mijn werkwijze is niet gebonden aan één branche.",
  },
  {
    q: "Kan ik zien hoe ondernemers de samenwerking hebben ervaren?",
    a: "Bij verschillende projecten vindt u een reactie van de ondernemer. De citaten zijn weergegeven zoals ze zijn aangeleverd en geven een indruk van hun ervaring met de website en de samenwerking.",
  },
  {
    q: "Kan ik de websites zelf bekijken?",
    a: "Ja. Bij ieder project vindt u een link naar de betreffende website. Daarnaast kunt u de projectpagina openen voor meer informatie over het project.",
  },
  {
    q: "Worden de websites ook technisch getest?",
    a: "Tijdens de ontwikkeling besteed ik aandacht aan de technische kwaliteit van de website. Voor enkele projecten zijn PageSpeed Insights-metingen beschikbaar. Deze scores zijn momentopnamen en kunnen in de loop van de tijd veranderen.",
  },
  {
    q: "Kan ik een vergelijkbare website laten ontwikkelen?",
    a: "Iedere onderneming en iedere opdracht is anders. Ik bespreek graag uw wensen en kijk samen met u welke aanpak daarbij past. Op de pagina met websitepakketten vindt u de verschillende mogelijkheden en prijzen.",
  },
];

export default function PortfolioPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": "https://www.webboostpartner.nl/portfolio#webpage",
        url: "https://www.webboostpartner.nl/portfolio",
        name: "Portfolio: websites voor ondernemers | WebBoost Partner",
        description:
          "Een selectie van websiteprojecten die WebBoost Partner voor ondernemers heeft ontwikkeld.",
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
        mainEntity: {
          "@type": "ItemList",
          name: "Websiteprojecten van WebBoost Partner",
          numberOfItems: projects.length,
          itemListElement: projects.map((project, index) => ({
            "@type": "ListItem",
            position: index + 1,
            url: `https://www.webboostpartner.nl/portfolio/${project.slug}`,
            name: project.name,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.webboostpartner.nl/portfolio#breadcrumb",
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
            name: "Portfolio",
            item: "https://www.webboostpartner.nl/portfolio",
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.webboostpartner.nl/portfolio#faq",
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

  return (
    <main className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* Hero */}
      <section className="bg-background pb-20 pt-32 sm:pb-24 lg:pb-28 lg:pt-40">
        <div className="mx-auto grid max-w-[1600px] grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-12 xl:px-16">
          <div className="lg:col-span-7">
            <p className="mb-6 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              Portfolio · Mijn werk
            </p>

            <h1 className="max-w-4xl font-serif text-5xl leading-[1.06] tracking-tight text-foreground sm:text-6xl lg:text-7xl xl:text-[5.5rem]">
              Websites die passen bij{" "}
              <span className="text-brand italic">de ondernemer erachter.</span>
            </h1>

            <p className="mt-8 max-w-3xl font-sans text-lg leading-relaxed text-foreground-muted sm:text-xl">
              Een website moet laten zien waar uw onderneming voor staat en
              bezoekers helpen de juiste stap te zetten. In dit portfolio ziet
              u hoe ik dat voor verschillende ondernemers heb aangepakt.
            </p>

            <p className="mt-5 max-w-3xl font-sans leading-relaxed text-foreground-muted">
              Mijn projecten lopen uiteen van kraamzorg tot schoonmaak en
              rijlessen. In de kraamzorg heb ik inmiddels meerdere praktijken
              geholpen met een eigen website. Die ervaring neem ik mee, maar
              mijn werkwijze is niet gebonden aan één branche. Ik kijk altijd
              naar wat uw onderneming en uw klanten nodig hebben.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact?intent=advies"
                className="inline-flex min-h-12 items-center justify-center gap-3 bg-brand px-7 py-3 font-sans text-sm font-semibold text-white transition-colors hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accessible focus-visible:ring-offset-2"
              >
                Bespreek uw website
                <ArrowRight size={17} aria-hidden="true" />
              </Link>

              <Link
                href="/over-mij"
                className="inline-flex min-h-12 items-center justify-center gap-2 border border-border-subtle px-7 py-3 font-sans text-sm font-medium text-foreground transition-colors hover:border-brand hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accessible focus-visible:ring-offset-2"
              >
                Meer over mij
              </Link>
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
                <p className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-brand">
                  Een selectie uit de praktijk
                </p>

                <div className="mt-10 border-b border-border-subtle pb-7">
                  <p className="font-serif text-6xl leading-none text-foreground sm:text-7xl">
                    09
                  </p>
                  <p className="mt-3 font-sans text-sm text-foreground-muted">
                    Projecten in dit portfolio
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-6 py-7">
                  <div>
                    <p className="font-serif text-3xl text-foreground">01</p>
                    <p className="mt-2 font-sans text-sm leading-relaxed text-foreground-muted">
                      Persoonlijke aanpak per onderneming
                    </p>
                  </div>
                  <div>
                    <p className="font-serif text-3xl text-foreground">02</p>
                    <p className="mt-2 font-sans text-sm leading-relaxed text-foreground-muted">
                      Aandacht voor ontwerp en techniek
                    </p>
                  </div>
                </div>

                <p className="border-t border-border-subtle pt-6 font-sans text-sm leading-relaxed text-foreground-muted">
                  Van een nieuwe website tot het vernieuwen van een bestaande
                  presentatie. Ieder project vraagt om een eigen aanpak.
                </p>
              </div>
            </div>
            <p className="mt-4 text-right font-sans text-xs text-foreground-muted">
              WebBoost Partner · Rotterdam
            </p>
          </div>
        </div>
      </section>

      {/* Projecten */}
      <section
        aria-label="Overzicht van websiteprojecten"
        className="border-y border-border-subtle bg-background-secondary py-20 sm:py-28"
      >
        <div className="mx-auto max-w-[1600px] px-6 lg:px-12 xl:px-16">
          <div className="mb-12 max-w-3xl">
            <p className="mb-5 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              Van opdracht naar resultaat
            </p>
            <h2 className="font-serif text-4xl leading-tight text-foreground sm:text-5xl">
              Een selectie van mijn projecten
            </h2>
            <p className="mt-5 font-sans text-base leading-relaxed text-foreground-muted sm:text-lg">
              Bekijk wat ik voor verschillende ondernemers heb ontwikkeld.
              Bij ieder project leest u over de website en vindt u, waar
              beschikbaar, de ervaring van de ondernemer zelf.
            </p>
          </div>

          <PortfolioProjectGrid projects={projects} />
        </div>
      </section>

      {/* Persoonlijke samenwerking */}
      <section className="bg-background py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-12 px-6 lg:grid-cols-12 lg:gap-20 lg:px-12 xl:px-16">
          <div className="lg:col-span-5">
            <p className="mb-5 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              Persoonlijke samenwerking
            </p>
            <h2 className="font-serif text-4xl leading-tight text-foreground sm:text-5xl">
              Een goede website begint met goed luisteren.
            </h2>
          </div>

          <div className="space-y-5 font-sans leading-relaxed text-foreground-muted lg:col-span-6 lg:col-start-7">
            <p>
              Een website ontwikkelen is meer dan een ontwerp maken. Het begint
              met begrijpen wat uw onderneming doet, wie uw bezoekers zijn en
              wat zij op uw website moeten kunnen vinden.
            </p>

            <p>
              Ik bespreek uw wensen en doelen en vertaal die naar een passende
              structuur, een verzorgde vormgeving en een technische uitvoering
              die aansluit bij uw opdracht.
            </p>

            <p>
              U heeft tijdens het traject rechtstreeks contact met mij. Ik denk
              met u mee, leg keuzes begrijpelijk uit en maak vooraf duidelijke
              afspraken over de werkzaamheden, planning en kosten.
            </p>

            <Link
              href="/over-mij"
              className="inline-flex items-center gap-2 pt-3 font-sans text-sm font-semibold text-brand-accessible transition-colors hover:text-brand"
            >
              Meer over mij en mijn werkwijze
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-background-secondary py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <div className="mb-12">
            <p className="mb-5 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              Veelgestelde vragen
            </p>
            <h2 className="font-serif text-4xl leading-tight text-foreground sm:text-5xl">
              Vragen over mijn werk
            </h2>
            <p className="mt-5 font-sans leading-relaxed text-foreground-muted">
              Meer informatie over de projecten en de manier waarop ik websites
              voor ondernemers ontwikkel.
            </p>
          </div>

          <FAQ items={faqs} schemaId="portfolio" />
        </div>
      </section>

      {/* Contact */}
      <section className="border-t border-border-subtle bg-background py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
          <p className="mb-5 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            Uw plannen bespreken
          </p>

          <h2 className="font-serif text-4xl leading-tight text-foreground sm:text-5xl">
            Wilt u ook een website die bij uw onderneming past?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl font-sans text-base leading-relaxed text-foreground-muted sm:text-lg">
            Heeft u plannen voor een nieuwe website of wilt u uw bestaande
            website vernieuwen? Ik denk graag met u mee over een aanpak die
            aansluit bij uw bedrijf, uw klanten en uw manier van werken.
          </p>

          <Link
            href="/contact?intent=advies"
            className="mt-9 inline-flex min-h-12 items-center justify-center gap-3 bg-brand px-8 py-4 font-sans text-sm font-semibold text-white transition-colors duration-300 hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accessible focus-visible:ring-offset-2"
          >
            Bespreek uw website
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
