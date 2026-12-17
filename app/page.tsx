import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Check } from "lucide-react";

import USPGrid from "@/components/USPGrid";
import WebsiteCheckSection from "@/components/WebsiteCheckSection";
import CTASection from "@/components/CTASection";
import FAQ from "@/components/FAQ";

export const metadata: Metadata = {
  title: "Webdesign Rotterdam | Persoonlijk & professioneel | WebBoost Partner",
  description:
    "Op zoek naar professioneel webdesign in Rotterdam? Ik bouw snelle, gebruiksvriendelijke Next.js-websites voor zzp'ers en mkb. Persoonlijk contact en duidelijke prijzen.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Webdesign Rotterdam | WebBoost Partner",
    description:
      "Professioneel webdesign voor zzp'ers en mkb in Rotterdam en omgeving. Persoonlijke begeleiding, doordachte techniek en duidelijke afspraken.",
    url: "https://www.webboostpartner.nl/",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Webdesign Rotterdam | WebBoost Partner",
    description:
      "Persoonlijk webdesign voor ondernemers in Rotterdam en omgeving.",
  },
};

interface FAQItem {
  q: string;
  a: string;
}

const faqs: FAQItem[] = [
  {
    q: "Wat kost professioneel webdesign in Rotterdam?",
    a: "Mijn websitepakketten beginnen bij € 1.950 excl. btw. De uiteindelijke investering hangt af van de omvang, functionaliteit en wensen van uw website. U ontvangt vooraf een duidelijk voorstel. Bekijk de pakketten en prijzen voor meer informatie.",
  },
  {
    q: "Wat moet ik zelf aanleveren voor mijn website?",
    a: "U levert in principe uw eigen teksten en foto's aan. Ik verzorg de structuur, vormgeving, plaatsing en technische verwerking. Heeft u nog geen geschikte webteksten? Dan kan ik het schrijven of uitgebreid redigeren daarvan als aanvullende dienst voor u verzorgen. Dit bespreek ik vooraf met u.",
  },
  {
    q: "Krijg ik de broncode van mijn website?",
    a: "Ja. U ontvangt de broncode van uw website in een eigen Git-repository. U bent daardoor niet afhankelijk van een gesloten websiteplatform. U kunt de website zelf laten beheren, aan een andere ontwikkelaar overdragen of naar een andere geschikte hostingomgeving verplaatsen.",
  },
  {
    q: "Waarom bouwt u met Next.js in plaats van WordPress?",
    a: "Next.js biedt veel mogelijkheden om een snelle, op maat gemaakte website te bouwen met controle over de techniek. WordPress kan juist handig zijn wanneer u veel zelf wilt aanpassen of afhankelijk bent van bestaande plugins en integraties. Welke oplossing het beste past, hangt af van uw wensen. Ik help u graag een passende keuze te maken.",
  },
  {
    q: "Werkt WebBoost Partner alleen in Rotterdam?",
    a: "Mijn focus ligt op Rotterdam en omliggende plaatsen zoals Capelle aan den IJssel, Krimpen aan den IJssel, Ridderkerk, Barendrecht en Schiedam. Ook voor ondernemers buiten deze regio bespreek ik graag de mogelijkheden. Contact kan online of, waar passend, op locatie.",
  },
  {
    q: "Hoe lang duurt het bouwen van een website?",
    a: "De doorlooptijd hangt af van het aantal pagina's, de gewenste functionaliteiten en hoe snel teksten en foto's beschikbaar zijn. Vooraf bespreek ik de planning en de verschillende stappen, zodat u weet waar u aan toe bent.",
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": "https://www.webboostpartner.nl/#service",
      name: "WebBoost Partner",
      image: "https://www.webboostpartner.nl/og.jpg",
      url: "https://www.webboostpartner.nl/",
      priceRange: "€€",
      description:
        "Persoonlijk webdesign en Next.js-websiteontwikkeling voor zzp'ers en mkb-bedrijven in Rotterdam en omgeving.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Rotterdam",
        addressCountry: "NL",
      },
      areaServed: [
        {
          "@type": "City",
          name: "Rotterdam",
        },
        {
          "@type": "City",
          name: "Capelle aan den IJssel",
        },
        {
          "@type": "City",
          name: "Krimpen aan den IJssel",
        },
        {
          "@type": "City",
          name: "Ridderkerk",
        },
        {
          "@type": "City",
          name: "Barendrecht",
        },
        {
          "@type": "City",
          name: "Schiedam",
        },
      ],
      parentOrganization: {
        "@id": "https://www.webboostpartner.nl/#organization",
      },
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.webboostpartner.nl/#faq",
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

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      {/* Editorial Luxury hero */}
      <section className="relative isolate overflow-hidden bg-background">
        <div className="mx-auto w-full max-w-[1800px] px-6 pb-16 pt-20 sm:px-8 sm:pb-20 sm:pt-24 lg:px-12 lg:pb-16 lg:pt-20">
          <div className="grid items-center gap-14 lg:min-h-[680px] lg:grid-cols-12 lg:gap-10 xl:gap-16">
            {/* Hoofdboodschap */}
            <div className="relative z-10 lg:col-span-7">
              <p className="mb-7 flex items-center gap-4 font-sans text-xs font-semibold uppercase tracking-[0.22em] text-brand">
                <span
                  aria-hidden="true"
                  className="h-px w-10 bg-brand"
                />
                WebBoost Partner
                <span className="text-foreground-muted">Rotterdam</span>
              </p>

              <h1 className="mb-8 max-w-4xl font-serif text-[clamp(3.1rem,6.2vw,6.6rem)] leading-[0.99] tracking-tight text-foreground">
                Websites voor
                <br />
                ondernemers
                <span className="mt-2 block italic text-brand">
                  met ambitie.
                </span>
              </h1>

              <p className="mb-6 max-w-2xl font-sans text-lg leading-[1.8] text-foreground-muted sm:text-xl">
                Ik ontwerp hoogwaardige websites die de identiteit en ambities
                van uw onderneming versterken. Met een doordachte online
                uitstraling presenteert u uw bedrijf professioneel en geeft u
                bezoekers een helder beeld van wat u te bieden heeft.
              </p>

              <p className="mb-9 max-w-2xl font-sans text-base leading-[1.8] text-foreground-muted">
                U heeft rechtstreeks contact met mij. Ik begeleid het traject
                van het eerste gesprek en de structuur tot het ontwerp, de
                technische realisatie en de oplevering. Zo weet u precies wie
                aan uw website werkt en waar u aan toe bent.
              </p>

              <div className="mb-12 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                <Link
                  href="/contact?intent=advies"
                  className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-sm bg-brand px-8 py-4 font-sans text-sm font-semibold text-white transition-colors duration-300 hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  Bespreek uw website
                  <ArrowRight
                    size={18}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>

                <Link
                  href="/website-laten-maken-rotterdam"
                  className="group inline-flex min-h-12 items-center gap-2 px-2 py-3 font-sans text-sm font-semibold text-foreground transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
                >
                  Bekijk de mogelijkheden
                  <ArrowRight
                    size={16}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </div>

              {/* Vertrouwenspunten */}
              <div className="grid gap-4 border-t border-border-subtle pt-7 sm:grid-cols-3 sm:gap-5">
                {[
                  "Duidelijke prijsafspraken",
                  "Eigen broncode",
                  "Rechtstreeks contact",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 font-sans text-sm font-medium text-foreground"
                  >
                    <Check
                      size={17}
                      className="shrink-0 text-brand"
                      aria-hidden="true"
                    />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Redactioneel beeldvlak */}
            <div className="relative lg:col-span-5 lg:pl-3">
              <div className="relative min-h-[440px] overflow-hidden bg-background-secondary px-7 py-9 sm:min-h-[500px] sm:px-10 sm:py-12 lg:min-h-[590px] lg:px-11 lg:py-12">
                {/* Subtiele grafische details */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-28 -top-24 h-80 w-80 rounded-full border border-brand/10"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-12 h-60 w-60 rounded-full border border-brand/10"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-brand-soft/50 blur-3xl"
                />

                <div className="relative flex h-full min-h-[360px] flex-col justify-between sm:min-h-[400px] lg:min-h-[490px]">
                  <div className="flex items-center justify-between border-b border-brand/15 pb-5">
                    <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-brand sm:text-xs">
                      WebBoost Partner
                    </span>
                    <span className="font-sans text-xs tracking-[0.12em] text-foreground-muted">
                      01 — 03
                    </span>
                  </div>

                  <div className="relative py-12 sm:py-14">
                    <span
                      aria-hidden="true"
                      className="absolute -left-2 -top-12 select-none font-serif text-[clamp(10rem,19vw,17rem)] leading-none text-brand/[0.055]"
                    >
                      W
                    </span>

                    <div className="relative">
                      <p className="mb-5 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                        Uw onderneming, online
                      </p>

                      <p className="max-w-md font-serif text-4xl leading-[1.12] tracking-tight text-foreground sm:text-5xl lg:text-[3.4rem]">
                        Een uitstraling die bij uw ambities past.
                      </p>

                      <div className="mt-7 h-px w-16 bg-brand" />

                      <p className="mt-6 max-w-sm font-sans text-sm leading-relaxed text-foreground-muted sm:text-base">
                        Doordacht ontworpen. Persoonlijk begeleid. Met oog
                        voor ieder detail.
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-brand/15 pt-6">
                    <p className="mb-5 font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-foreground-muted sm:text-xs">
                      Van eerste gesprek tot oplevering
                    </p>

                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { number: "01", label: "Strategie" },
                        { number: "02", label: "Ontwerp" },
                        { number: "03", label: "Realisatie" },
                      ].map((step) => (
                        <div key={step.number}>
                          <span className="mb-2 block font-serif text-2xl text-brand">
                            {step.number}
                          </span>
                          <span className="font-sans text-xs font-medium text-foreground sm:text-sm">
                            {step.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <p className="mt-4 text-right font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-foreground-muted">
                Persoonlijk webdesign · Rotterdam en omgeving
              </p>
            </div>
          </div>

          {/* Interne navigatie */}
          <div className="mt-16 border-t border-border-subtle pt-7 lg:mt-12">
            <div className="grid gap-5 font-sans text-sm leading-relaxed text-foreground-muted md:grid-cols-2 md:gap-10">
              <p>
                <strong className="font-semibold text-foreground">
                  Mijn diensten:
                </strong>{" "}
                <Link
                  href="/website-laten-maken-rotterdam"
                  className="underline decoration-transparent underline-offset-4 transition-colors hover:text-brand hover:decoration-brand"
                >
                  Website laten maken
                </Link>
                {" · "}
                <Link
                  href="/seo-rotterdam"
                  className="underline decoration-transparent underline-offset-4 transition-colors hover:text-brand hover:decoration-brand"
                >
                  SEO Rotterdam
                </Link>
                {" · "}
                <Link
                  href="/pakketten"
                  className="underline decoration-transparent underline-offset-4 transition-colors hover:text-brand hover:decoration-brand"
                >
                  Pakketten en prijzen
                </Link>
              </p>

              <p>
                <strong className="font-semibold text-foreground">
                  Meer over mijn werkwijze:
                </strong>{" "}
                <Link
                  href="/over-mij"
                  className="underline decoration-transparent underline-offset-4 transition-colors hover:text-brand hover:decoration-brand"
                >
                  Over mij
                </Link>
                {" · "}
                <Link
                  href="/wordpress-naar-nextjs"
                  className="underline decoration-transparent underline-offset-4 transition-colors hover:text-brand hover:decoration-brand"
                >
                  WordPress naar Next.js
                </Link>
                {" · "}
                <Link
                  href="/nextjs-vs-wordpress"
                  className="underline decoration-transparent underline-offset-4 transition-colors hover:text-brand hover:decoration-brand"
                >
                  Next.js versus WordPress
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Voordelen */}
      <USPGrid />

      {/* Gratis websitecheck */}
      <WebsiteCheckSection />

      {/* Veelgestelde vragen */}
      <section className="bg-background-secondary py-24 sm:py-28 lg:py-32">
        <div className="mx-auto w-full max-w-[1600px] px-6 sm:px-8 lg:px-12">
          <div className="mx-auto mb-12 max-w-3xl text-center lg:mb-16">
            <p className="mb-5 font-sans text-xs font-semibold uppercase tracking-[0.22em] text-brand">
              Veelgestelde vragen
            </p>

            <h2 className="mb-6 font-serif text-4xl leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Goed om vooraf te weten.
            </h2>

            <p className="font-sans text-base leading-relaxed text-foreground-muted sm:text-lg">
              Heeft u vragen over de kosten, de techniek of de samenwerking?
              Hieronder vindt u alvast antwoord op veelgestelde vragen.
            </p>
          </div>

          <div className="mx-auto max-w-4xl">
            <FAQ items={faqs} schemaId="home" />
          </div>
        </div>
      </section>

      {/* Afsluitende uitnodiging */}
      <CTASection wide />
    </>
  );
}
