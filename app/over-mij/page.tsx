
import { MapPin, Sparkles } from "lucide-react";
import CTASection from "@/components/CTASection";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";
import Link from "next/link";
import type { Metadata } from "next";
import FAQ from "@/components/FAQ";

function NextjsLogoCard() {
  return (
    <div className="relative z-10 flex min-h-[300px] items-center justify-center rounded-t-sm bg-foreground p-8">
      <svg
        viewBox="0 0 180 180"
        className="h-48 w-48"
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
        <p className="mb-1 font-sans text-xs text-white/60">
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
    "Maak kennis met Ron van WebBoost Partner. Vanuit Rotterdam bouw ik professionele websites op maat voor zzp'ers en mkb-bedrijven. Persoonlijk contact en duidelijke afspraken.",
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
    q: "Waar is WebBoost Partner gevestigd?",
    a: "WebBoost Partner is gevestigd in Rotterdam. Ik werk vanuit huis en houd de onderneming bewust kleinschalig. Een kennismaking kan online of, in overleg, bij u op locatie plaatsvinden.",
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
      <section className="bg-background pb-24 pt-32 lg:pb-32 lg:pt-40">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <p className="mb-5 font-sans text-sm font-medium text-brand">
              Over mij
            </p>

            <h1 className="mb-8 font-serif text-5xl leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
              Ik ben Ron,{" "}
              <span className="italic text-brand">
                uw webbouwer in Rotterdam
              </span>
            </h1>

            <div className="max-w-2xl space-y-6 font-sans text-lg leading-relaxed text-foreground-muted">
              <p>
                Ik ben de oprichter van{" "}
                <strong className="font-semibold text-foreground">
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
                Ik werk bewust zelfstandig en kleinschalig. U heeft rechtstreeks
                contact met mij, de persoon die uw website ontwerpt en bouwt.
                Ik denk met u mee, leg keuzes begrijpelijk uit en maak vooraf
                duidelijke afspraken. Zo weet u gedurende het hele traject
                waar u aan toe bent.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm lg:ml-auto">
              <div className="relative z-10 overflow-hidden rounded-sm border border-border-subtle bg-background shadow-soft">
                <NextjsLogoCard />

                <div className="bg-background p-6">
                  <p className="mb-1 font-serif text-xl text-foreground">
                    Ron · Oprichter
                  </p>
                  <p className="flex items-center gap-1.5 font-sans text-sm text-foreground-muted">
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
      <section className="border-y border-border-subtle bg-background-secondary py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-12 max-w-2xl">
            <p className="mb-4 font-sans text-sm font-medium text-brand">
              Mijn uitgangspunten
            </p>
            <h2 className="font-serif text-3xl leading-tight text-foreground sm:text-4xl">
              Een goede website begint bij de wensen van uw onderneming.
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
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
                className="rounded-sm border border-border-subtle bg-background p-8"
              >
                <Sparkles className="mb-5 text-brand" size={24} />
                <h3 className="mb-3 font-serif text-2xl text-foreground">
                  {item.title}
                </h3>
                <p className="font-sans leading-relaxed text-foreground-muted">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mijn verhaal en werkwijze */}
      <article className="bg-background py-24 sm:py-32">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <p className="mb-4 font-sans text-sm font-medium text-brand">
            Mijn verhaal
          </p>

          <h2 className="mb-6 font-serif text-3xl text-foreground sm:text-4xl">
            Waarom ik WebBoost Partner ben gestart
          </h2>

          <p className="mb-6 text-lg leading-relaxed text-foreground-muted">
            Ik bouwde jarenlang websites met WordPress. Dat platform biedt veel
            mogelijkheden en is voor veel websites een goede keuze. In mijn
            eigen werk merkte ik dat de combinatie van thema&apos;s en plugins
            soms extra complexiteit met zich meebrengt. Ik wilde meer vrijheid
            om de opbouw en techniek af te stemmen op wat een website nodig
            heeft.
          </p>

          <p className="mb-12 text-lg leading-relaxed text-foreground-muted">
            Daarom ben ik mij gaan richten op Next.js. Daarmee kan ik websites
            op maat bouwen en de techniek zorgvuldig afstemmen op het doel van
            de onderneming. Niet de techniek staat voorop, maar een website die
            prettig werkt voor bezoekers en bij uw bedrijf past.
          </p>

          <h2 className="mb-6 mt-12 font-serif text-3xl text-foreground sm:text-4xl">
            Zo werk ik met u samen
          </h2>

          <p className="mb-8 text-lg leading-relaxed text-foreground-muted">
            Een goede samenwerking begint met duidelijke afspraken. U weet
            vooraf wat ik voor u ga maken, welke werkzaamheden daarbij horen en
            wat de kosten zijn.
          </p>

          <ol className="mb-12 space-y-8 font-sans text-lg text-foreground-muted">
            <li className="flex items-start gap-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand/10 text-sm font-semibold text-brand">
                1
              </span>
              <div>
                <strong className="font-semibold text-foreground">
                  Kennismaking en voorstel
                </strong>
                <p className="mt-1 leading-relaxed">
                  Ik bespreek met u uw onderneming, doelgroep en wensen. Daarna
                  ontvangt u een voorstel met de werkzaamheden, planning en een
                  duidelijke prijs.
                </p>
              </div>
            </li>

            <li className="flex items-start gap-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand/10 text-sm font-semibold text-brand">
                2
              </span>
              <div>
                <strong className="font-semibold text-foreground">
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
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand/10 text-sm font-semibold text-brand">
                3
              </span>
              <div>
                <strong className="font-semibold text-foreground">
                  Bouw en controle
                </strong>
                <p className="mt-1 leading-relaxed">
                  Ik bouw uw website en controleer onder andere de werking op
                  mobiel en desktop, de belangrijkste functies en de technische
                  basis.
                </p>
              </div>
            </li>

            <li className="flex items-start gap-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand/10 text-sm font-semibold text-brand">
                4
              </span>
              <div>
                <strong className="font-semibold text-foreground">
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

          <h2 className="mb-6 mt-12 font-serif text-3xl text-foreground sm:text-4xl">
            Mijn werkgebied
          </h2>

          <p className="mb-8 text-lg leading-relaxed text-foreground-muted">
            Ik werk voor ondernemers door heel Nederland. Mijn focus ligt op
            Rotterdam en omliggende plaatsen. Een kennismaking kan bij u op
            locatie of eenvoudig online plaatsvinden.
          </p>

          <div className="flex flex-wrap gap-3">
            {workAreas.map((city) => (
              <span
                key={city}
                className="rounded-sm border border-border-subtle bg-background-secondary px-5 py-2.5 text-sm font-medium text-foreground"
              >
                {city}
              </span>
            ))}
          </div>

          <section className="mt-16 rounded-sm border border-border-subtle bg-background-secondary p-7 sm:p-8">
            <div className="mb-4 flex items-center gap-3">
              <MapPin size={22} className="shrink-0 text-brand" />
              <h2 className="font-serif text-2xl text-foreground">
                Werken vanuit Rotterdam
              </h2>
            </div>

            <p className="leading-relaxed text-foreground-muted">
              WebBoost Partner werkt vanuit een thuiswerkplek in Rotterdam.
              Daardoor kan ik mijn onderneming kleinschalig houden en
              rechtstreeks contact met mijn klanten onderhouden. Voor een
              kennismaking of overleg spreken we online af of plannen we, in
              overleg, een afspraak bij u op locatie.
            </p>
          </section>
        </div>
      </article>

      {/* Portfolio */}
      <section className="border-y border-border-subtle bg-background-secondary py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="mb-4 font-sans text-sm font-medium text-brand">
                Recent werk
              </p>
              <h2 className="font-serif text-4xl leading-[1.1] tracking-tight text-foreground sm:text-5xl">
                Bekijk enkele projecten
              </h2>
              <p className="mt-5 max-w-xl leading-relaxed text-foreground-muted">
                Benieuwd hoe ik websites voor andere ondernemers heb
                opgebouwd? Bekijk een aantal projecten uit mijn portfolio.
              </p>
            </div>

            <Link
              href="/portfolio"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-sm border border-border-subtle bg-background px-6 py-3 font-sans text-sm font-medium text-foreground transition-colors duration-200 hover:bg-border-subtle"
            >
              Bekijk alle projecten
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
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
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <div className="mb-12">
            <p className="mb-4 font-sans text-sm font-medium text-brand">
              Veelgestelde vragen
            </p>
            <h2 className="mb-4 font-serif text-4xl text-foreground sm:text-5xl">
              Meer over mij en mijn werk
            </h2>
            <p className="font-sans text-foreground-muted">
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
