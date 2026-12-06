
import { MapPin, Sparkles } from "lucide-react";
import CTASection from "@/components/CTASection";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";
import Link from "next/link";
import type { Metadata } from "next";
import FAQ from "@/components/FAQ";

function NextjsLogoCard() {
  return (
    <div className="bg-foreground rounded-t-sm p-8 flex items-center justify-center relative z-10 min-h-[300px]">
      <svg
        viewBox="0 0 180 180"
        className="w-48 h-48"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Next.js-logo"
        role="img"
      >
        <mask id="m" maskUnits="userSpaceOnUse">
          <circle cx="90" cy="90" r="90" fill="white" />
        </mask>
        <g mask="url(#m)">
          <circle cx="90" cy="90" r="90" fill="black" />
          <path
            d="M149.5 157.5L69.5 60H60v60h8.5V72.5l72.5 93.5c3-1.8 5.8-3.9 8.5-6.3z"
            fill="white"
          />
          <path d="M146 60h-8v60h8V60z" fill="white" />
        </g>
      </svg>

      <div className="absolute bottom-6 left-0 right-0 text-center">
        <p className="font-sans text-xs text-white/60 mb-1">
          Gebouwd met
        </p>
        <p className="font-serif text-xl text-white">Next.js</p>
      </div>
    </div>
  );
}

export const metadata: Metadata = {
  title: "Over mij | Ron, webbouwer in Rotterdam | WebBoost Partner",
  description:
    "Maak kennis met Ron van WebBoost Partner. Ik bouw professionele websites op maat voor zzp'ers en mkb-bedrijven in Rotterdam en omgeving. Persoonlijk contact en duidelijke afspraken.",
  alternates: { canonical: "/over-mij" },
  keywords: [
    "webbouwer Rotterdam",
    "webdesign Rotterdam",
    "website laten maken Rotterdam",
    "Next.js specialist Rotterdam",
    "WebBoost Partner",
  ],
  openGraph: {
    title: "Over mij | Ron, webbouwer bij WebBoost Partner",
    description:
      "Maak kennis met Ron. Persoonlijk contact, professionele websites op maat en duidelijke afspraken voor ondernemers in Rotterdam en omgeving.",
    url: "https://www.webboostpartner.nl/over-mij",
    siteName: "WebBoost Partner",
    locale: "nl_NL",
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: "Over mij | Ron, webbouwer bij WebBoost Partner",
    description:
      "Persoonlijk contact en professionele websites op maat voor ondernemers in Rotterdam en omgeving.",
  },
};

interface FAQItem {
  q: string;
  a: string;
}

const faqs: FAQItem[] = [
  {
    q: "Wie is de oprichter van WebBoost Partner?",
    a: "Ik ben Ron, oprichter en webbouwer van WebBoost Partner. Vanuit Rotterdam help ik zzp'ers en mkb-bedrijven aan een professionele website die past bij hun onderneming. U heeft rechtstreeks contact met mij, van het eerste gesprek tot de oplevering.",
  },
  {
    q: "Werkt WebBoost Partner landelijk of alleen in Rotterdam?",
    a: "Ik werk voor ondernemers door heel Nederland, met een sterke focus op Rotterdam en omgeving. Denk aan Capelle aan den IJssel, Krimpen aan den IJssel, Ridderkerk, Barendrecht en Schiedam. Een kennismaking kan op locatie of online plaatsvinden.",
  },
  {
    q: "Wat maakt WebBoost Partner anders dan andere webbureaus?",
    a: "U werkt rechtstreeks met mij als webbouwer. Ik bespreek uw wensen persoonlijk, denk met u mee en maak vooraf duidelijke prijsafspraken. Ik maak ook duidelijke afspraken over de toegang tot en overdracht van de broncode. Zo weet u waar u aan toe bent en bent u niet onnodig afhankelijk van een gesloten websiteplatform.",
  },
  {
    q: "Welke technieken gebruikt WebBoost Partner?",
    a: "Ik gebruik moderne technieken om professionele websites op maat te bouwen. Welke oplossingen ik inzet, hangt af van wat uw onderneming nodig heeft. Wilt u zelf teksten of andere inhoud kunnen aanpassen, dan kan ik daarvoor een geschikt beheersysteem koppelen. De techniek ondersteunt het doel van uw website en is geen doel op zich.",
  },
];

const workAreas = [
  "Rotterdam",
  "Capelle aan den IJssel",
  "Krimpen aan den IJssel",
  "Ridderkerk",
  "Barendrecht",
  "Schiedam",
];

export default function OverMijPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Person",
                "@id": "https://www.webboostpartner.nl/over-mij#person",
                name: "Ron",
                jobTitle: "Oprichter en webbouwer",
                worksFor: {
                  "@id": "https://www.webboostpartner.nl/#organization",
                },
                url: "https://www.webboostpartner.nl/over-mij",
                image: "https://www.webboostpartner.nl/og.jpg",
                description:
                  "Ron is oprichter van WebBoost Partner en helpt zzp'ers en mkb-bedrijven met professionele websites op maat in Rotterdam en omgeving.",
                knowsAbout: [
                  "Next.js",
                  "React",
                  "TypeScript",
                  "SEO",
                  "Core Web Vitals",
                  "Webdesign",
                ],
                address: {
                  "@type": "PostalAddress",
                  addressLocality: "Rotterdam",
                  addressCountry: "NL",
                },
                sameAs: [
                  "https://www.linkedin.com/in/ron-webboostpartner",
                ],
              },
              {
                "@type": "FAQPage",
                "@id": "https://www.webboostpartner.nl/over-mij#faq",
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

      {/* Hero */}
      <section className="bg-background pt-32 pb-24 lg:pt-40 lg:pb-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-7">
            <p className="font-sans text-sm text-brand font-medium mb-5">
              Over mij
            </p>

            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl text-foreground leading-[1.05] tracking-tight mb-8">
              Ik ben Ron,{" "}
              <span className="text-brand italic">
                uw webbouwer in Rotterdam
              </span>
            </h1>

            <div className="space-y-6 text-lg max-w-2xl leading-relaxed text-foreground-muted font-sans">
              <p>
                Ik ben de oprichter van{" "}
                <strong className="text-foreground font-semibold">
                  WebBoost Partner
                </strong>
                . Ik help zzp&apos;ers en mkb-bedrijven aan een professionele
                website die past bij hun onderneming en de mensen die zij
                willen bereiken.
              </p>

              <p>
                Voor mij begint een goede website met luisteren naar uw wensen
                en begrijpen wat uw onderneming nodig heeft. Daarna zorg ik
                voor een helder ontwerp, een prettige ervaring voor bezoekers
                en een website die technisch zorgvuldig is opgebouwd. Ook de
                basis voor vindbaarheid in Google neem ik vanaf het begin mee.
              </p>

              <p>
                Ik werk bewust kleinschalig. U heeft rechtstreeks contact met
                mij, de persoon die uw website ontwerpt en bouwt. Ik denk met
                u mee, leg keuzes begrijpelijk uit en maak vooraf duidelijke
                afspraken. Zo weet u gedurende het hele traject waar u aan toe
                bent.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative max-w-sm mx-auto lg:ml-auto">
              <div className="bg-background border border-border-subtle rounded-sm shadow-soft relative z-10 overflow-hidden">
                <NextjsLogoCard />

                <div className="p-6 bg-background">
                  <p className="font-serif text-xl text-foreground mb-1">
                    Ron · Oprichter
                  </p>
                  <p className="font-sans text-sm text-foreground-muted flex items-center gap-1.5">
                    <MapPin size={16} className="text-brand" />
                    Rotterdam, Nederland
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Waar ik op let */}
      <section className="bg-background-secondary py-20 sm:py-24 border-y border-border-subtle">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="font-sans text-sm text-brand font-medium mb-4">
              Mijn uitgangspunten
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-foreground leading-tight">
              Een goede website begint bij de wensen van uw onderneming.
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Prettig in gebruik",
                desc: "Uw website moet overzichtelijk zijn en bezoekers op een eenvoudige manier helpen vinden wat ze zoeken.",
              },
              {
                title: "Technisch goed opgebouwd",
                desc: "Ik besteed aandacht aan laadtijd, mobiele weergave en een technische basis die geschikt is voor zoekmachines.",
              },
              {
                title: "Persoonlijk contact",
                desc: "U bespreekt uw wensen rechtstreeks met mij. Ik denk mee en leg keuzes en afspraken duidelijk uit.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-background border border-border-subtle p-8 rounded-sm"
              >
                <Sparkles className="text-brand mb-5" size={24} />
                <h3 className="font-serif text-2xl text-foreground mb-3">
                  {item.title}
                </h3>
                <p className="text-foreground-muted font-sans leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mijn verhaal en werkwijze */}
      <article className="bg-background py-24 sm:py-32">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <p className="font-sans text-sm text-brand font-medium mb-4">
            Mijn verhaal
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mb-6">
            Waarom ik WebBoost Partner ben gestart
          </h2>

          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Ik bouwde jarenlang websites met WordPress. Dat platform biedt
            veel mogelijkheden en is voor veel websites een goede keuze. In
            mijn eigen werk merkte ik dat de combinatie van thema&apos;s en
            plugins soms extra complexiteit met zich meebrengt. Ik wilde meer
            vrijheid om de opbouw en techniek af te stemmen op wat een website
            nodig heeft.
          </p>

          <p className="text-foreground-muted leading-relaxed mb-12 text-lg">
            Daarom ben ik mij gaan richten op Next.js. Daarmee kan ik
            websites op maat bouwen en de techniek zorgvuldig afstemmen op het
            doel van de onderneming. Niet de techniek staat voorop, maar een
            website die prettig werkt voor bezoekers en bij uw bedrijf past.
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-12 mb-6">
            Zo werk ik met u samen
          </h2>

          <p className="text-foreground-muted leading-relaxed mb-8 text-lg">
            Een goede samenwerking begint met duidelijke afspraken. U weet
            vooraf wat ik voor u ga maken, welke werkzaamheden daarbij horen
            en wat de kosten zijn.
          </p>

          <ol className="space-y-8 mb-12 text-foreground-muted text-lg font-sans">
            <li className="flex items-start gap-4">
              <span className="flex items-center justify-center shrink-0 w-8 h-8 rounded-full bg-brand/10 text-brand font-semibold text-sm">
                1
              </span>
              <div>
                <strong className="text-foreground font-semibold">
                  Kennismaking en voorstel
                </strong>
                <p className="mt-1 leading-relaxed">
                  Ik bespreek met u uw onderneming, doelgroep en wensen. Daarna
                  ontvangt u een voorstel met de werkzaamheden, planning en
                  een duidelijke prijs.
                </p>
              </div>
            </li>

            <li className="flex items-start gap-4">
              <span className="flex items-center justify-center shrink-0 w-8 h-8 rounded-full bg-brand/10 text-brand font-semibold text-sm">
                2
              </span>
              <div>
                <strong className="text-foreground font-semibold">
                  Ontwerp en inhoud
                </strong>
                <p className="mt-1 leading-relaxed">
                  Ik werk de structuur en het ontwerp uit. U levert de teksten
                  en foto&apos;s aan. Ik verzorg de plaatsing en de presentatie
                  op de website. Schrijfwerk of uitgebreid tekstredigeren kan
                  ik desgewenst als aanvullende dienst aanbieden. Daarover
                  maak ik vooraf duidelijke afspraken.
                </p>
              </div>
            </li>

            <li className="flex items-start gap-4">
              <span className="flex items-center justify-center shrink-0 w-8 h-8 rounded-full bg-brand/10 text-brand font-semibold text-sm">
                3
              </span>
              <div>
                <strong className="text-foreground font-semibold">
                  Bouw en controle
                </strong>
                <p className="mt-1 leading-relaxed">
                  Ik bouw uw website en controleer onder andere de werking op
                  mobiel en desktop, de belangrijkste functies en de
                  technische basis.
                </p>
              </div>
            </li>

            <li className="flex items-start gap-4">
              <span className="flex items-center justify-center shrink-0 w-8 h-8 rounded-full bg-brand/10 text-brand font-semibold text-sm">
                4
              </span>
              <div>
                <strong className="text-foreground font-semibold">
                  Oplevering
                </strong>
                <p className="mt-1 leading-relaxed">
                  Na de laatste controle zet ik uw website live. Ook bespreken
                  we wat er na de oplevering nodig is, bijvoorbeeld voor
                  hosting, onderhoud of verdere ondersteuning.
                </p>
              </div>
            </li>
          </ol>

          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-12 mb-6">
            Mijn werkgebied
          </h2>

          <p className="text-foreground-muted leading-relaxed mb-8 text-lg">
            Ik werk voor ondernemers door heel Nederland. Mijn focus ligt op
            Rotterdam en omliggende plaatsen. Een kennismaking kan bij u op
            locatie of eenvoudig online plaatsvinden.
          </p>

          <div className="flex flex-wrap gap-3">
            {workAreas.map((city) => (
              <span
                key={city}
                className="bg-background-secondary border border-border-subtle px-5 py-2.5 rounded-sm text-sm font-medium text-foreground"
              >
                {city}
              </span>
            ))}
          </div>
        </div>
      </article>

      {/* Portfolio */}
      <section className="bg-background-secondary border-y border-border-subtle py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="font-sans text-sm text-brand font-medium mb-4">
                Recent werk
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl text-foreground leading-[1.1] tracking-tight">
                Bekijk enkele projecten
              </h2>
              <p className="text-foreground-muted leading-relaxed mt-5 max-w-xl">
                Benieuwd hoe ik websites voor andere ondernemers heb
                opgebouwd? Bekijk een aantal projecten uit mijn portfolio.
              </p>
            </div>

            <Link
              href="/portfolio"
              className="inline-flex items-center justify-center bg-background text-foreground font-sans font-medium text-sm border border-border-subtle px-6 py-3 rounded-sm hover:bg-border-subtle transition-colors duration-200 whitespace-nowrap"
            >
              Bekijk alle projecten
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.slice(0, 3).map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                priority={index === 0}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Veelgestelde vragen */}
      <section className="bg-background py-24 sm:py-32">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <div className="mb-12">
            <p className="font-sans text-sm text-brand font-medium mb-4">
              Veelgestelde vragen
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-foreground mb-4">
              Meer over mij en mijn werk
            </h2>
            <p className="text-foreground-muted font-sans">
              Heeft u vragen over WebBoost Partner, de gebruikte technieken of
              mijn manier van werken? Hieronder vindt u meer informatie.
            </p>
          </div>

          <FAQ items={faqs} schemaId="over-mij" />
        </div>
      </section>

      {/* CTA */}
      <CTASection
        title="Zullen we kennismaken?"
        subtitle="Heeft u plannen voor een nieuwe website? Vertel mij wat u voor ogen heeft. Ik denk met u mee en geef u graag eerlijk advies."
        button="Bespreek uw website"
        href="/contact?intent=advies"
      />
    </>
  );
}
