"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";

interface Project {
  name: string;
  url: string;
  tagline: string;
  resultMetric: string;
  image: string;
  testimonial?: {
    quote: string;
    author: string;
    role: string;
  };
  isDemo?: boolean;
}

export default function PortfolioSection() {
  const projects: Project[] = [
    {
      name: "Marley's Kraamzorg",
      url: "https://www.marleyskraamzorg.nl",
      tagline:
        "Volledig maatwerkplatform met een warme, betrouwbare branding en intuïtieve aanmeldingsflow.",
      resultMetric: "Laadtijd 0.6s · Direct online aanmeldingen",
      image: "/images/portfolio/marleyskraamzorg-hero.jpg",
      testimonial: {
        quote:
          "Ik ben ontzettend blij met mijn nieuwe website. Het geeft precies de warme, persoonlijke uitstraling die ik wilde. Klanten vinden mij nu veel makkelijker online en de site voelt echt als een verlengstuk van mijn praktijk.",
        author: "Lisa",
        role: "Oprichter, Marley's Kraamzorg",
      },
    },
    {
      name: "DTG Cleaning",
      url: "https://dtgcleaning.nl",
      tagline:
        "Razendsnel lokaal SEO-platform ingericht op directe offerte-aanvragen in de schoonmaakbranche.",
      resultMetric: "Top 3 posities · Stijging in online aanvragen",
      image: "/images/portfolio/dtg-cleaning.jpg",
      testimonial: {
        quote:
          "De nieuwe website is een enorme sprong vooruit. Hij laadt razendsnel en ziet er professioneel uit. Ik krijg nu veel meer aanvragen via de site.",
        author: "Dominique",
        role: "Eigenaar, D.T.G. Cleaning",
      },
    },
    {
      name: "Autorijschool Valberg",
      url: "https://autorijschoolvalberg.nl",
      tagline:
        "Conversiegerichte landingspagina's met slimme call-to-actions voor een constante stroom nieuwe leerlingen.",
      resultMetric: "5-Sterren UX · Flink meer lesaanmeldingen",
      image: "/images/portfolio/valberg.jpg",
      testimonial: {
        quote:
          "De website is modern, overzichtelijk en trekt precies de juiste doelgroep aan. Het aantal aanmeldingen via de site is flink gestegen.",
        author: "Roy",
        role: "Eigenaar, Autorijschool Valberg",
      },
    },
    {
      name: "Luxe Webshop",
      url: "https://luxe-webshop.vercel.app",
      tagline:
        "High-end, ultrasnel e-commerce platform met maatwerk design en vlekkeloze betaalintegraties.",
      resultMetric: "Headless Commerce Showcase",
      image: "/images/portfolio/luxe-webshop.jpg",
      isDemo: true,
    },
    {
      name: "Inas Kraamzorg",
      url: "https://inaskraamzorg.nl",
      tagline:
        "Zorgplatform met meertalige ondersteuning en een uiterst toegankelijke mobiele structuur.",
      resultMetric: "100% Core Web Vitals score",
      image: "/images/portfolio/inas.jpg",
      testimonial: {
        quote:
          "De website straalt precies de warmte en professionaliteit uit die bij mijn praktijk past. Ik merk dat aanstaande ouders mij nu makkelijker weten te vinden.",
        author: "Fatima",
        role: "Oprichter, Inas Kraamzorg",
      },
    },
    {
      name: "Cindy's Kraamzorg",
      url: "https://cindyskraamzorg.nl",
      tagline:
        "WordPress migratie naar Next.js. Volledige modernisering en eliminatie van plugin-onderhoud.",
      resultMetric: "Hostingkosten verlaagd · 3x snellere laadtijd",
      image: "/images/portfolio/cindys-kraamzorg.jpg",
      testimonial: {
        quote:
          "De nieuwe website is zoveel sneller en professioneler. En ik bespaar nu maandelijks op mijn hostingkosten. Maar wat ik het fijnste vind: de site voelt weer als mij.",
        author: "Cindy",
        role: "Eigenaar, Cindy's Kraamzorg",
      },
    },
  ];

  return (
    <section
      className="overflow-hidden bg-background py-20 sm:py-28 lg:py-32"
      data-testid="portfolio-section"
    >
      <div className="mx-auto w-full max-w-[1600px] px-6 sm:px-8 lg:px-12">
        {/* Introductie */}
        <header className="mb-16 grid gap-7 lg:mb-24 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <p className="mb-5 font-sans text-xs font-semibold uppercase tracking-[0.22em] text-brand">
              Geselecteerd werk
            </p>

            <h2 className="max-w-4xl font-serif text-4xl leading-[1.12] tracking-tight text-foreground text-balance sm:text-5xl lg:text-6xl">
              Websites die passen bij de onderneming erachter.
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pb-1">
            <p className="max-w-xl font-sans text-base leading-relaxed text-foreground-muted sm:text-lg">
              Iedere onderneming heeft een eigen verhaal en ambities. In deze
              projecten ziet u hoe ik die vertaal naar een professionele
              online presentatie, met aandacht voor uitstraling,
              gebruikservaring en technische kwaliteit.
            </p>
          </div>
        </header>

        {/* Projectpresentaties */}
        <div>
          {projects.map((project, index) => {
            const imageOnRight = index % 2 === 1;

            return (
              <article
                key={project.name}
                className="grid gap-8 border-t border-border-subtle py-12 sm:py-16 lg:grid-cols-12 lg:items-center lg:gap-14 lg:py-20 xl:gap-20"
              >
                {/* Projectafbeelding */}
                <div
                  className={`relative lg:col-span-7 ${
                    imageOnRight ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="relative aspect-[5/4] overflow-hidden bg-background-secondary p-4 sm:p-6 lg:p-8">
                    <Image
                      src={project.image}
                      alt={`Websitepresentatie van ${project.name}`}
                      fill
                      priority={index === 0}
                      sizes="(max-width: 1023px) 100vw, 58vw"
                      className="object-contain object-center transition-transform duration-700 ease-out hover:scale-[1.025]"
                    />
                  </div>

                  {project.isDemo && (
                    <span className="absolute left-4 top-4 bg-brand px-3 py-2 font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-white sm:left-6 sm:top-6">
                      Conceptproject
                    </span>
                  )}

                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-5 -right-1 font-serif text-6xl text-brand/10 sm:text-8xl"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Projectinformatie */}
                <div
                  className={`relative lg:col-span-5 ${
                    imageOnRight ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="mb-5 flex items-center gap-4">
                    <span className="font-sans text-xs font-semibold tabular-nums tracking-[0.16em] text-brand">
                      PROJECT {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="h-px flex-1 bg-border-subtle" />
                  </div>

                  <h3 className="mb-5 font-serif text-3xl leading-tight tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]">
                    {project.name}
                  </h3>

                  <p className="mb-5 font-sans text-base leading-relaxed text-foreground-muted sm:text-lg">
                    {project.tagline}
                  </p>

                  <p className="mb-8 font-sans text-sm font-semibold leading-relaxed text-brand">
                    {project.resultMetric}
                  </p>

                  {project.testimonial && (
                    <blockquote className="mb-8 border-l-2 border-brand/30 py-1 pl-5">
                      <p className="font-serif text-lg italic leading-relaxed text-foreground sm:text-xl">
                        &ldquo;{project.testimonial.quote}&rdquo;
                      </p>

                      <footer className="mt-4 font-sans text-xs font-semibold uppercase tracking-[0.12em] text-foreground-muted">
                        {project.testimonial.author}
                        <span className="mx-2 text-brand/50">·</span>
                        {project.testimonial.role}
                      </footer>
                    </blockquote>
                  )}

                  {project.isDemo && (
                    <p className="mb-8 border-l-2 border-brand/30 py-1 pl-5 font-sans text-sm leading-relaxed text-foreground-muted">
                      Dit project laat zien welke mogelijkheden maatwerk
                      e-commerce biedt. Het is een demonstratieproject.
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Bekijk de website van ${project.name} (opent in een nieuw tabblad)`}
                      className="group inline-flex items-center gap-2 font-sans text-sm font-semibold text-brand transition-colors hover:text-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-4"
                    >
                      Bekijk website
                      <ExternalLink
                        size={15}
                        aria-hidden="true"
                        className="transition-transform duration-300 group-hover:translate-x-0.5"
                      />
                    </a>

                    <Link
                      href="/contact?intent=quickscan"
                      className="group inline-flex items-center gap-2 font-sans text-sm font-semibold text-foreground transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-4"
                    >
                      Bespreek uw mogelijkheden
                      <ArrowRight
                        size={16}
                        aria-hidden="true"
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Afsluitende uitnodiging */}
        <div className="mt-8 border-t border-border-subtle py-14 sm:py-20">
          <div className="grid gap-7 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-8">
              <p className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                Uw onderneming verdient dezelfde aandacht
              </p>

              <h3 className="max-w-3xl font-serif text-3xl leading-tight tracking-tight text-foreground text-balance sm:text-4xl lg:text-5xl">
                Wat kunnen we samen voor uw online presentatie betekenen?
              </h3>
            </div>

            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <Link
                href="/contact?intent=quickscan"
                className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-sm bg-brand px-7 py-4 font-sans text-sm font-semibold text-white transition-colors duration-300 hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
              >
                Bespreek uw mogelijkheden
                <ArrowRight
                  size={17}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
