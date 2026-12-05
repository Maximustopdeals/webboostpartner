import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";
import FAQ from "@/components/FAQ";

export const metadata: Metadata = {
  title: "Portfolio | Websiteprojecten WebBoost Partner",
  description:
    "Bekijk websites die ik voor ondernemers en organisaties heb ontwikkeld. Ontdek de projecten, mijn werkwijze en ervaringen van klanten van WebBoost Partner.",
  alternates: {
    canonical: "/portfolio",
  },
  openGraph: {
    title: "Portfolio | Websiteprojecten WebBoost Partner",
    description:
      "Een overzicht van websiteprojecten voor verschillende ondernemingen, met aandacht voor uitstraling, gebruiksgemak en technische kwaliteit.",
    url: "https://www.webboostpartner.nl/portfolio",
    siteName: "WebBoost Partner",
    locale: "nl_NL",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Portfolio | WebBoost Partner",
    description:
      "Bekijk websiteprojecten en lees hoe klanten de samenwerking met WebBoost Partner hebben ervaren.",
  },
};

interface FAQItem {
  q: string;
  a: string;
}

const faqs: FAQItem[] = [
  {
    q: "Voor welke bedrijven zijn de websites ontwikkeld?",
    a: "In het portfolio staan projecten voor verschillende ondernemingen en dienstverleners. U vindt er onder andere websites voor kraamzorg, schoonmaak en een autorijschool. Ook is er een webshopconcept opgenomen.",
  },
  {
    q: "Kan ik zien hoe klanten de samenwerking hebben ervaren?",
    a: "Bij verschillende projecten vindt u een reactie van de ondernemer. Deze klantreacties geven een indruk van de ervaring met het project en het uiteindelijke resultaat. De citaten zijn weergegeven zoals ze zijn aangeleverd.",
  },
  {
    q: "Kan ik de websites zelf bekijken?",
    a: "Ja. Bij de projecten vindt u een link naar de betreffende website. U kunt daarnaast de projectpagina openen voor meer informatie over het ontwerp en de uitgangspunten van het project.",
  },
  {
    q: "Worden de websites ook technisch getest?",
    a: "Bij de ontwikkeling besteed ik aandacht aan de technische kwaliteit van de website. Voor een aantal projecten zijn ook PageSpeed Insights-metingen beschikbaar. Deze metingen geven een beeld van de prestaties op het moment van testen en zijn geen garantie voor toekomstige scores.",
  },
  {
    q: "Kan ik een vergelijkbare website laten ontwikkelen?",
    a: "Dat kan. Iedere onderneming en iedere opdracht is anders. Ik bespreek graag uw wensen en kijk samen met u welke aanpak en welk websitepakket daarbij passen.",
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
        name: "Portfolio | Websiteprojecten WebBoost Partner",
        description:
          "Een overzicht van websiteprojecten die door WebBoost Partner zijn ontwikkeld.",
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

      {/* Introductie */}
      <section className="bg-background pb-20 pt-32 sm:pb-24 lg:pt-40">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <p className="mb-6 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            Mijn werk
          </p>

          <h1 className="mb-8 font-serif text-5xl leading-[1.08] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
            Websites met aandacht voor{" "}
            <span className="text-brand italic">ondernemers.</span>
          </h1>

          <p className="mb-8 max-w-3xl font-sans text-lg leading-relaxed text-foreground-muted sm:text-xl">
            Iedere onderneming heeft een eigen verhaal en een eigen manier van
            werken. Dat verdient een website die daarbij past. In dit portfolio
            vindt u een selectie van websites die ik voor ondernemers en
            organisaties heb ontwikkeld.
          </p>

          <p className="max-w-3xl font-sans text-base leading-relaxed text-foreground-muted">
            Van een nieuwe website tot het vernieuwen van een bestaande
            presentatie. Bij ieder project besteed ik aandacht aan de uitstraling,
            de inhoudelijke structuur en de technische uitvoering. De ervaringen
            van klanten geven u daarnaast een beeld van de samenwerking.
          </p>
        </div>
      </section>

      {/* Projecten */}
      <section
        aria-label="Overzicht van websiteprojecten"
        className="border-y border-border-subtle bg-background-secondary py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-12 max-w-2xl">
            <h2 className="mb-4 font-serif text-3xl text-foreground sm:text-4xl">
              Een selectie van mijn projecten
            </h2>

            <p className="font-sans leading-relaxed text-foreground-muted">
              Bekijk de websites, lees de ervaringen van klanten en ontdek
              verschillende toepassingen van maatwerk webdesign.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                priority={index === 0}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Werkwijze */}
      <section className="bg-background py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
          <div>
            <p className="mb-5 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              Persoonlijke samenwerking
            </p>

            <h2 className="font-serif text-3xl leading-tight text-foreground sm:text-4xl">
              Een website begint met goed luisteren.
            </h2>
          </div>

          <div className="space-y-5 font-sans leading-relaxed text-foreground-muted">
            <p>
              Een website ontwikkelen is meer dan een ontwerp maken. Het begint
              met begrijpen wat een onderneming doet, wie de bezoekers zijn en
              welke informatie zij nodig hebben.
            </p>

            <p>
              Daarom bespreek ik vooraf uw wensen en de doelen van de website.
              Vervolgens vertaal ik die naar een passende structuur, een
              verzorgde vormgeving en een technische basis die aansluit bij het
              project.
            </p>

            <p>
              U heeft rechtstreeks contact met mij tijdens het traject. Zo zijn
              de lijnen kort en weet u bij wie u terechtkunt met vragen.
            </p>

            <Link
              href="/over-mij"
              className="inline-flex items-center gap-2 pt-2 font-sans text-sm font-medium text-brand-accessible transition-colors hover:text-brand"
            >
              Meer over mij en mijn werkwijze
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Veelgestelde vragen */}
      <section className="bg-background-secondary py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="mb-4 font-serif text-3xl text-foreground sm:text-4xl">
              Veelgestelde vragen
            </h2>

            <p className="font-sans leading-relaxed text-foreground-muted">
              Meer informatie over de projecten en de manier waarop ik websites
              ontwikkel.
            </p>
          </div>

          <FAQ items={faqs} schemaId="portfolio" />
        </div>
      </section>

      {/* Contact */}
      <section className="border-t border-border-subtle bg-background py-20 text-center sm:py-28">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <p className="mb-5 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            Uw plannen bespreken
          </p>

          <h2 className="mb-6 font-serif text-3xl leading-tight text-foreground sm:text-4xl">
            Heeft u plannen voor een nieuwe website?
          </h2>

          <p className="mb-10 font-sans text-base leading-relaxed text-foreground-muted sm:text-lg">
            Ik denk graag met u mee over een website die past bij uw onderneming,
            uw klanten en uw manier van werken.
          </p>

          <Link
            href="/contact?intent=advies"
            className="inline-flex items-center justify-center gap-2 rounded-sm bg-brand px-8 py-4 font-sans text-sm font-medium text-white transition-colors duration-300 hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accessible focus-visible:ring-offset-2"
          >
            Bespreek uw website
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}