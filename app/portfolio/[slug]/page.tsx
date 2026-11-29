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

// Behoud dynamische afhandeling voor onbekende project-slugs.
export const dynamicParams = true;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const project = projects.find((p) => p.slug === resolvedParams.slug);

  if (!project) {
    return {
      title: "Project niet gevonden | WebBoost Partner",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const description = `${project.tagline} Bekijk het project en ontdek het resultaat van de websiteontwikkeling door WebBoost Partner.`;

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
  const resolvedParams = await params;
  const project = projects.find((p) => p.slug === resolvedParams.slug);

  if (!project) {
    notFound();
  }

  const faqs = [
    {
      q: `Wat was het resultaat van het project voor ${project.name}?`,
      a: `${project.resultMetric}. ${project.tagline} De website is ontwikkeld met aandacht voor gebruiksvriendelijkheid, techniek en een professionele online uitstraling.`,
    },
    {
      q: `Welke techniek is gebruikt voor ${project.name}?`,
      a: `Voor de website van ${project.name} is gebruikgemaakt van Next.js en React. Deze technische basis biedt mogelijkheden voor snelle laadtijden, een goede gebruikerservaring en een overzichtelijke codebase.`,
    },
    {
      q: project.isDemo
        ? "Is de Luxe Webshop een daadwerkelijk klantproject?"
        : "Kan ik een vergelijkbaar project laten bouwen?",
      a: project.isDemo
        ? "De Luxe Webshop is een demonstratieproject van WebBoost Partner. Het project laat zien hoe een maatwerk webshop met een hoogwaardige uitstraling en een overzichtelijk bestelproces eruit kan zien."
        : `Ik ontwikkel ook websites voor andere zzp'ers en mkb-bedrijven. Wilt u weten wat er mogelijk is voor uw onderneming? Bekijk de websitepakketten of vraag een vrijblijvend adviesgesprek aan.`,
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
        creator: {
          "@id": "https://www.webboostpartner.nl/#organization",
        },
        author: {
          "@id": "https://www.webboostpartner.nl/over-mij#person",
        },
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
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <main className="bg-background min-h-screen">
        {/* Breadcrumb & Terugknop */}
        <div className="pt-32 pb-8">
          <div className="max-w-5xl mx-auto px-6 lg:px-8">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 font-sans text-sm text-foreground-muted hover:text-brand transition-colors font-medium"
            >
              <ArrowLeft size={16} /> Terug naar overzicht
            </Link>
          </div>
        </div>

        {/* Hero Sectie */}
        <section className="pb-16 sm:pb-24">
          <div className="max-w-5xl mx-auto px-6 lg:px-8">
            <p className="font-sans text-xs uppercase tracking-[0.25em] text-brand font-bold mb-6">
              {project.isDemo ? "Conceptproject" : "Project"}
            </p>

            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl text-foreground leading-[1.05] tracking-tight mb-8">
              {project.name}
            </h1>

            <p className="text-xl text-foreground-muted leading-relaxed max-w-3xl font-sans mb-10">
              {project.tagline}
            </p>

            {/* TL;DR */}
            <div className="mb-10 bg-background-secondary p-6 sm:p-8 rounded-sm border border-border-subtle max-w-3xl">
              <p className="font-sans text-xs uppercase tracking-widest text-brand font-bold mb-3">
                {project.isDemo ? "Over dit conceptproject" : "Project in het kort"}
              </p>

              <p className="text-base leading-relaxed text-foreground-muted font-sans">
                {project.isDemo ? (
                  <>
                    Voor <strong className="text-foreground font-semibold">{project.name}</strong> ontwikkelde ik een webshopconcept op maat. De nadruk ligt op een hoogwaardige uitstraling en een overzichtelijk bestelproces.
                  </>
                ) : (
                  <>
                    Voor <strong className="text-foreground font-semibold">{project.name}</strong> ontwikkelde ik een website met als resultaat{" "}
                    <strong className="text-foreground font-semibold">
                      {project.resultMetric}
                    </strong>
                    . {project.tagline}
                  </>
                )}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-2 bg-background-secondary border border-border-subtle px-5 py-3 rounded-sm font-sans text-sm font-medium text-foreground">
                <CheckCircle2 size={18} className="text-brand" />
                {project.resultMetric}
              </span>

              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-foreground text-white px-5 py-3 rounded-sm font-sans text-sm font-medium hover:bg-brand transition-colors"
              >
                {project.isDemo ? "Bekijk het concept" : "Bezoek live website"}
                <ExternalLink size={16} />
              </a>
            </div>
          </div>
        </section>

        {/* Grote Afbeelding */}
        <section className="bg-background-secondary py-12 sm:py-20 border-y border-border-subtle">
          <div className="max-w-5xl mx-auto px-6 lg:px-8">
            <div className="relative w-full aspect-[16/9] border border-border-subtle bg-background rounded-sm shadow-soft overflow-hidden">
              <Image
                src={project.image}
                alt={`Websiteontwerp voor ${project.name}`}
                fill
                className="object-cover object-top"
                priority
              />
            </div>
          </div>
        </section>

        {/* Content & Resultaten Sectie */}
        <section className="py-24 sm:py-32">
          <div className="max-w-3xl mx-auto px-6 lg:px-8">
            <p className="text-sm font-sans text-foreground-muted mb-10">
              {project.isDemo ? "Ontwikkeld door" : "Gerealiseerd door"}{" "}
              <Link
                href="/over-mij"
                className="text-brand font-medium underline decoration-brand/30 underline-offset-4 hover:decoration-brand transition-colors"
              >
                Ron | WebBoost Partner
              </Link>
            </p>

            <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-12 mb-6">
              De <span className="text-brand italic">Uitdaging</span>
            </h2>

            <p className="text-lg text-foreground-muted leading-relaxed mb-12">
              Een goede website moet aansluiten bij de onderneming en de mensen die deze bezoeken. Bij {project.name} stond daarom een passende online presentatie centraal. De website moest de juiste uitstraling hebben, duidelijk informatie bieden en bezoekers op een prettige manier door de inhoud leiden.
            </p>

            <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-12 mb-6">
              Mijn <span className="text-brand italic">Aanpak</span>
            </h2>

            <p className="text-lg text-foreground-muted leading-relaxed mb-8">
              Ik heb bij de ontwikkeling aandacht besteed aan de uitstraling, structuur en technische basis. Daarbij stonden de volgende onderdelen centraal:
            </p>

            <ul className="space-y-4 mb-12">
              <li className="flex items-start gap-4 text-lg text-foreground-muted">
                <CheckCircle2 className="text-brand shrink-0 mt-1" size={22} />
                <span>
                  <strong className="text-foreground font-semibold">
                    Maatwerk design:
                  </strong>{" "}
                  Een herkenbare uitstraling die aansluit bij de identiteit en doelgroep van de onderneming.
                </span>
              </li>

              <li className="flex items-start gap-4 text-lg text-foreground-muted">
                <CheckCircle2 className="text-brand shrink-0 mt-1" size={22} />
                <span>
                  <strong className="text-foreground font-semibold">
                    Gebruiksvriendelijkheid:
                  </strong>{" "}
                  Een overzichtelijke structuur en prettige navigatie, met aandacht voor bezoekers op mobiel en desktop.
                </span>
              </li>

              <li className="flex items-start gap-4 text-lg text-foreground-muted">
                <CheckCircle2 className="text-brand shrink-0 mt-1" size={22} />
                <span>
                  <strong className="text-foreground font-semibold">
                    Technische basis:
                  </strong>{" "}
                  Een moderne ontwikkeling met Next.js, gericht op prestaties, toegankelijkheid en een goede technische vindbaarheid.
                </span>
              </li>
            </ul>

            <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-12 mb-6">
              Het <span className="text-brand italic">Resultaat</span>
            </h2>

            <div className="bg-background-secondary border-l-4 border-brand p-6 sm:p-8 rounded-r-sm mb-12">
              <p className="font-serif text-xl text-foreground mb-3">
                {project.resultMetric}
              </p>

              <p className="text-foreground-muted font-sans leading-relaxed">
                {project.tagline} Het resultaat is een website die aansluit bij de onderneming en haar bezoekers een professionele online ervaring biedt.
              </p>
            </div>

            {/* Testimonial Highlight */}
            {project.testimonial && (
              <div className="relative bg-foreground text-white p-8 sm:p-12 rounded-sm mb-16 shadow-soft overflow-hidden">
                <Quote
                  className="absolute top-6 left-6 text-brand opacity-20"
                  size={64}
                />

                <blockquote className="relative z-10">
                  <p className="font-serif text-xl sm:text-2xl leading-relaxed mb-6">
                    &ldquo;{project.testimonial.quote}&rdquo;
                  </p>

                  <footer className="font-sans text-sm text-brand font-medium tracking-wide">
                    {project.testimonial.author}, {project.testimonial.role}
                  </footer>
                </blockquote>
              </div>
            )}

            {/* FAQ-sectie */}
            <div className="pt-12 border-t border-border-subtle mb-16">
              <h2 className="font-serif text-3xl sm:text-4xl text-foreground mb-8">
                Veelgestelde vragen
              </h2>

              <FAQ items={faqs} schemaId={`case-${project.slug}`} />
            </div>

            {/* Interne Link / CTA */}
            <div className="text-center pt-8">
              <h3 className="font-serif text-3xl sm:text-4xl text-foreground mb-6">
                Ook een website die{" "}
                <span className="text-brand italic">
                  bij uw onderneming past?
                </span>
              </h3>

              <p className="text-lg text-foreground-muted mb-10 font-sans">
                Of u nu een nieuwe website wilt laten maken of uw bestaande website wilt verbeteren: ik denk graag met u mee. Met professioneel webdesign en een sterke technische basis help ik uw onderneming online verder.
              </p>

              <Link
                href="/contact?intent=advies"
                className="inline-flex items-center justify-center bg-brand text-white font-sans font-medium px-8 py-4 rounded-sm hover:bg-brand-hover transition-all duration-300"
              >
                Vraag een vrijblijvend adviesgesprek aan
                <ArrowRight size={18} className="ml-2" />
              </Link>

              <p className="mt-8 text-sm text-foreground-muted font-sans">
                Bekijk ook{" "}
                <Link
                  href="/pakketten"
                  className="text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand transition-colors"
                >
                  websitepakketten
                </Link>
                {" · "}
                <Link
                  href="/website-laten-maken-rotterdam"
                  className="text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand transition-colors"
                >
                  website laten maken Rotterdam
                </Link>
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
