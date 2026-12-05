import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  Quote,
} from "lucide-react";
import { projects } from "@/data/projects";
import FAQ from "@/components/FAQ";

export const dynamicParams = true;

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return {
      title: "Project niet gevonden | WebBoost Partner",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const description = `${project.name}: ${project.tagline} Bekijk het project en lees de ervaring van de klant.`;

  return {
    title: `${project.name} | Portfolio | WebBoost Partner`,
    description,
    alternates: {
      canonical: `/portfolio/${project.slug}`,
    },
    openGraph: {
      title: `${project.name} | Portfolio | WebBoost Partner`,
      description,
      url: `https://www.webboostpartner.nl/portfolio/${project.slug}`,
      siteName: "WebBoost Partner",
      locale: "nl_NL",
      type: "article",
      images: [
        {
          url: project.image,
          alt: `Websiteproject: ${project.name}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.name} | Portfolio | WebBoost Partner`,
      description,
      images: [project.image],
    },
  };
}

export default async function CasePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  const faqs = [
    {
      q: `Wat laat het project ${project.name} zien?`,
      a: `${project.tagline} De projectpagina geeft een indruk van de gemaakte website en de aandachtspunten bij de ontwikkeling.`,
    },
    {
      q: `Welke techniek is gebruikt voor ${project.name}?`,
      a: `De websites in dit portfolio zijn ontwikkeld met Next.js en React. Deze technische basis biedt ruimte voor maatwerk, een overzichtelijke structuur en aandacht voor prestaties en gebruiksvriendelijkheid.`,
    },
    {
      q: project.isDemo
        ? "Is de Luxe Webshop een daadwerkelijk klantproject?"
        : "Kan ik een vergelijkbare website laten ontwikkelen?",
      a: project.isDemo
        ? "Nee. De Luxe Webshop is een conceptproject van WebBoost Partner. Het laat zien hoe een webshop met een hoogwaardige uitstraling en een overzichtelijk bestelproces vorm kan krijgen."
        : "Dat is mogelijk. Iedere onderneming heeft eigen wensen en doelen. Ik bespreek graag uw plannen en kijk samen met u welke aanpak bij uw situatie past.",
    },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `https://www.webboostpartner.nl/portfolio/${project.slug}#case`,
        name: `Project: ${project.name}`,
        description: project.tagline,
        url: `https://www.webboostpartner.nl/portfolio/${project.slug}`,
        image: `https://www.webboostpartner.nl${project.image}`,
        creator: {
          "@id": "https://www.webboostpartner.nl/#organization",
        },
        author: {
          "@id": "https://www.webboostpartner.nl/over-mij#person",
        },
        inLanguage: "nl-NL",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `https://www.webboostpartner.nl/portfolio/${project.slug}#breadcrumb`,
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
          {
            "@type": "ListItem",
            position: 3,
            name: project.name,
            item: `https://www.webboostpartner.nl/portfolio/${project.slug}`,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `https://www.webboostpartner.nl/portfolio/${project.slug}#faq`,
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

  const scoreCategories = [
    {
      key: "performance",
      label: "Prestaties",
    },
    {
      key: "accessibility",
      label: "Toegankelijkheid",
    },
    {
      key: "bestPractices",
      label: "Praktische tips",
    },
    {
      key: "seo",
      label: "SEO",
    },
  ] as const;

  const hasOlderGoudenWiegjeScores =
    project.slug === "kraamzorg-t-gouden-wiegje";

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <main className="min-h-screen bg-background">
        {/* Terug naar portfolio */}
        <div className="pb-8 pt-32">
          <div className="mx-auto max-w-5xl px-6 lg:px-8">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 font-sans text-sm font-medium text-foreground-muted transition-colors hover:text-brand"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              Terug naar portfolio
            </Link>
          </div>
        </div>

        {/* Introductie */}
        <section className="pb-16 sm:pb-24">
          <div className="mx-auto max-w-5xl px-6 lg:px-8">
            <p className="mb-6 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              {project.isDemo ? "Conceptproject" : "Websiteproject"}
            </p>

            <h1 className="mb-8 font-serif text-5xl leading-[1.08] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
              {project.name}
            </h1>

            <p className="mb-10 max-w-3xl font-sans text-lg leading-relaxed text-foreground-muted sm:text-xl">
              {project.tagline}
            </p>

            <div className="max-w-3xl border-l-2 border-brand pl-5 sm:pl-6">
              <p className="mb-2 font-sans text-xs font-semibold uppercase tracking-[0.15em] text-brand">
                {project.isDemo ? "Over dit concept" : "Over dit project"}
              </p>

              <p className="font-sans text-base leading-relaxed text-foreground">
                {project.resultMetric}
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Bezoek ${project.name} (opent in nieuw tabblad)`}
                className="inline-flex items-center justify-center gap-2 rounded-sm bg-brand px-6 py-3 font-sans text-sm font-medium text-white transition-colors hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accessible focus-visible:ring-offset-2"
              >
                {project.isDemo ? "Bekijk het concept" : "Bezoek website"}
                <ExternalLink size={16} aria-hidden="true" />
              </a>

              <Link
                href="/contact?intent=advies"
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-border-subtle px-6 py-3 font-sans text-sm font-medium text-foreground transition-colors hover:bg-background-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accessible focus-visible:ring-offset-2"
              >
                Bespreek uw website
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* Projectafbeelding */}
        <section className="border-y border-border-subtle bg-background-secondary py-12 sm:py-20">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-sm border border-border-subtle bg-background">
              <Image
                src={project.image}
                alt={`Websiteontwerp voor ${project.name}`}
                fill
                className="object-contain object-center"
                sizes="(max-width: 768px) 100vw, 1152px"
                priority
              />
            </div>
          </div>
        </section>

        {/* Projectinformatie */}
        <section className="bg-background py-20 sm:py-28">
          <div className="mx-auto max-w-3xl px-6 lg:px-8">
            <p className="mb-5 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              De ontwikkeling
            </p>

            <h2 className="mb-6 font-serif text-3xl leading-tight text-foreground sm:text-4xl">
              Een website die past bij de onderneming.
            </h2>

            <p className="mb-8 font-sans text-base leading-relaxed text-foreground-muted sm:text-lg">
              Een website moet aansluiten bij de onderneming en de mensen die
              deze bezoeken. De uitstraling, structuur en informatie moeten
              samen een duidelijk beeld geven van wat een organisatie te bieden
              heeft.
            </p>

            <p className="mb-12 font-sans text-base leading-relaxed text-foreground-muted sm:text-lg">
              Bij dit project stond de volgende invulling centraal:
            </p>

            <div className="mb-14 border-y border-border-subtle py-7">
              <div className="flex items-start gap-4">
                <CheckCircle2
                  size={21}
                  className="mt-1 shrink-0 text-brand"
                  aria-hidden="true"
                />

                <div>
                  <h3 className="mb-2 font-sans text-base font-semibold text-foreground">
                    De uitstraling en presentatie
                  </h3>

                  <p className="font-sans text-sm leading-relaxed text-foreground-muted">
                    {project.tagline}
                  </p>
                </div>
              </div>

              <div className="mt-7 flex items-start gap-4">
                <CheckCircle2
                  size={21}
                  className="mt-1 shrink-0 text-brand"
                  aria-hidden="true"
                />

                <div>
                  <h3 className="mb-2 font-sans text-base font-semibold text-foreground">
                    Structuur en gebruiksgemak
                  </h3>

                  <p className="font-sans text-sm leading-relaxed text-foreground-muted">
                    Een overzichtelijke opbouw helpt bezoekers om de informatie
                    te vinden die voor hen van belang is.
                  </p>
                </div>
              </div>

              <div className="mt-7 flex items-start gap-4">
                <CheckCircle2
                  size={21}
                  className="mt-1 shrink-0 text-brand"
                  aria-hidden="true"
                />

                <div>
                  <h3 className="mb-2 font-sans text-base font-semibold text-foreground">
                    Technische uitvoering
                  </h3>

                  <p className="font-sans text-sm leading-relaxed text-foreground-muted">
                    De website is ontwikkeld met aandacht voor een solide
                    technische basis, prestaties en een prettige ervaring op
                    verschillende schermformaten.
                  </p>
                </div>
              </div>
            </div>

            <p className="font-sans text-sm leading-relaxed text-foreground-muted">
              Het project is gerealiseerd door{" "}
              <Link
                href="/over-mij"
                className="font-medium text-brand-accessible underline decoration-brand/30 underline-offset-4 transition-colors hover:text-brand"
              >
                Ron van WebBoost Partner
              </Link>
              . U heeft tijdens een project rechtstreeks contact met mij.
            </p>
          </div>
        </section>

        {/* PageSpeed Insights */}
        {project.pageSpeed && (
          <section className="border-y border-border-subtle bg-background-secondary py-16 sm:py-20">
            <div className="mx-auto max-w-4xl px-6 lg:px-8">
              <div className="mb-8 max-w-2xl">
                <p className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                  Technische kwaliteit
                </p>

                <h2 className="mb-4 font-serif text-3xl text-foreground sm:text-4xl">
                  PageSpeed Insights
                </h2>

                <p className="font-sans leading-relaxed text-foreground-muted">
                  Voor dit project is een meting uitgevoerd met Google
                  PageSpeed Insights. Hieronder ziet u de scores die tijdens
                  deze meting zijn behaald.
                </p>

                <p className="mt-3 font-sans text-sm text-foreground-muted">
                  Meetdatum: {project.pageSpeed.measuredAt}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {(
                  [
                    {
                      label: "Mobiel",
                      scores: project.pageSpeed.mobile,
                    },
                    {
                      label: "Desktop",
                      scores: project.pageSpeed.desktop,
                    },
                  ] as const
                ).map((device) => (
                  <div
                    key={device.label}
                    className="border border-border-subtle bg-background p-6 sm:p-7"
                  >
                    <h3 className="mb-6 font-serif text-2xl text-foreground">
                      {device.label}
                    </h3>

                    <div className="space-y-4">
                      {scoreCategories.map((category) => (
                        <div
                          key={category.key}
                          className="flex items-center justify-between gap-4 border-b border-border-subtle pb-3 last:border-0 last:pb-0"
                        >
                          <span className="font-sans text-sm text-foreground-muted">
                            {category.label}
                          </span>

                          <span className="font-sans text-sm font-semibold tabular-nums text-foreground">
                            {device.scores[category.key]}/100
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-6 max-w-3xl font-sans text-xs leading-relaxed text-foreground-muted">
                Dit zijn momentopnamen uit Google PageSpeed Insights. De scores
                kunnen bij een nieuwe meting veranderen. Ze zijn geen garantie
                voor toekomstige resultaten of een weergave van de ervaringen
                van alle echte websitebezoekers.
              </p>
            </div>
          </section>
        )}

        {/* Ervaring van de klant */}
        {project.testimonial && (
          <section className="bg-background py-20 sm:py-28">
            <div className="mx-auto max-w-4xl px-6 lg:px-8">
              <p className="mb-5 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                Ervaring van de klant
              </p>

              <div className="relative border-y border-border-subtle py-9 sm:py-12">
                <Quote
                  size={36}
                  className="mb-6 text-brand"
                  aria-hidden="true"
                />

                <blockquote>
                  <p className="font-serif text-2xl leading-relaxed text-foreground sm:text-3xl">
                    &ldquo;{project.testimonial.quote}&rdquo;
                  </p>

                  <footer className="mt-8 font-sans text-sm font-medium text-foreground">
                    {project.testimonial.author}
                    <span className="mt-1 block font-normal text-foreground-muted">
                      {project.testimonial.role}
                    </span>
                  </footer>
                </blockquote>

                {hasOlderGoudenWiegjeScores && (
                  <p className="mt-8 border-t border-border-subtle pt-5 font-sans text-xs leading-relaxed text-foreground-muted">
                    De PageSpeed-cijfers die in deze oorspronkelijke
                    klantreactie worden genoemd, hebben betrekking op een
                    eerdere meting. De actuele meting van 5 december 2026 staat
                    afzonderlijk vermeld bij de technische resultaten hierboven.
                  </p>
                )}
              </div>
            </div>
          </section>
        )}

        {/* Veelgestelde vragen */}
        <section className="border-t border-border-subtle bg-background-secondary py-20 sm:py-28">
          <div className="mx-auto max-w-3xl px-6 lg:px-8">
            <div className="mb-10">
              <h2 className="font-serif text-3xl text-foreground sm:text-4xl">
                Veelgestelde vragen
              </h2>

              <p className="mt-4 font-sans leading-relaxed text-foreground-muted">
                Meer informatie over dit project en de mogelijkheden voor uw
                eigen website.
              </p>
            </div>

            <FAQ items={faqs} schemaId={`case-${project.slug}`} />
          </div>
        </section>

        {/* Contact */}
        <section className="bg-background py-20 text-center sm:py-28">
          <div className="mx-auto max-w-3xl px-6 lg:px-8">
            <p className="mb-5 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              Uw eigen project
            </p>

            <h2 className="mb-6 font-serif text-3xl leading-tight text-foreground sm:text-4xl">
              Ook een website die bij uw onderneming past?
            </h2>

            <p className="mb-10 font-sans text-base leading-relaxed text-foreground-muted sm:text-lg">
              Heeft u plannen voor een nieuwe website of wilt u uw bestaande
              website vernieuwen? Ik bespreek graag uw wensen en denk met u mee
              over een passende oplossing.
            </p>

            <Link
              href="/contact?intent=advies"
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-brand px-8 py-4 font-sans text-sm font-medium text-white transition-colors duration-300 hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accessible focus-visible:ring-offset-2"
            >
              Bespreek uw website
              <ArrowRight size={18} aria-hidden="true" />
            </Link>

            <p className="mt-8 font-sans text-sm text-foreground-muted">
              Bekijk ook mijn{" "}
              <Link
                href="/pakketten"
                className="font-medium text-brand-accessible underline decoration-brand/30 underline-offset-4 transition-colors hover:text-brand"
              >
                websitepakketten
              </Link>{" "}
              of lees meer over{" "}
              <Link
                href="/over-mij"
                className="font-medium text-brand-accessible underline decoration-brand/30 underline-offset-4 transition-colors hover:text-brand"
              >
                mijn werkwijze
              </Link>
              .
            </p>
          </div>
        </section>
      </main>
    </>
  );
}