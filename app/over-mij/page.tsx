import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, MapPin, MessageCircle } from "lucide-react";
import CTASection from "@/components/CTASection";
import FAQ from "@/components/FAQ";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Over Ron | Webbouwer in Rotterdam | WebBoost Partner",
  description:
    "Maak kennis met Ron, oprichter van WebBoost Partner. Persoonlijke webbouwer voor zzp'ers en mkb in Rotterdam en omgeving. Rechtstreeks contact en duidelijke afspraken.",
  alternates: { canonical: "/over-mij" },
  openGraph: {
    title: "Over Ron | Webbouwer in Rotterdam | WebBoost Partner",
    description:
      "Maak kennis met Ron van WebBoost Partner. Een zelfstandige webbouwer met persoonlijke aandacht, rechtstreeks contact en duidelijke afspraken.",
    url: "https://www.webboostpartner.nl/over-mij",
    siteName: "WebBoost Partner",
    locale: "nl_NL",
    type: "profile",
    images: [
      {
        url: "/images/Ron van Webboostpartner.jpg",
        width: 1247,
        height: 1600,
        alt: "Ron, oprichter van WebBoost Partner",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Over Ron | Webbouwer bij WebBoost Partner",
    description:
      "Maak kennis met Ron. Persoonlijk contact en professionele websites op maat voor ondernemers in Rotterdam en omgeving.",
    images: ["/images/Ron van Webboostpartner.jpg"],
  },
};

interface FAQItem {
  q: string;
  a: string;
}

const faqs: FAQItem[] = [
  {
    q: "Wie is de oprichter van WebBoost Partner?",
    a: "Ik ben Ron, oprichter en webbouwer van WebBoost Partner. Ik help zzp'ers en mkb-ondernemers met professionele websites op maat. U heeft rechtstreeks contact met mij, van het eerste gesprek tot de oplevering.",
  },
  {
    q: "Waar werkt WebBoost Partner vanuit?",
    a: "WebBoost Partner werkt vanuit Rotterdam. Ik ontvang geen klanten op mijn thuisadres. Een kennismaking vindt online plaats of, in overleg, bij u op locatie.",
  },
  {
    q: "Werkt WebBoost Partner alleen in Rotterdam?",
    a: "Nee. Ik werk voor ondernemers door heel Nederland. Mijn focus ligt op Rotterdam en omliggende plaatsen, zoals Capelle aan den IJssel, Krimpen aan den IJssel, Ridderkerk, Barendrecht en Schiedam.",
  },
  {
    q: "Wat kan ik verwachten van de samenwerking?",
    a: "U bespreekt uw wensen rechtstreeks met mij. Ik denk mee over wat uw onderneming nodig heeft, leg keuzes begrijpelijk uit en maak vooraf duidelijke afspraken over de werkzaamheden, planning en kosten.",
  },
  {
    q: "Welke technieken gebruikt WebBoost Partner?",
    a: "Voor maatwerkwebsites gebruik ik Next.js. Ik heb ook ervaring met WordPress en kan daarom met u bespreken welke aanpak bij uw situatie past. Als u zelf teksten of andere inhoud wilt aanpassen, kunnen we bekijken welk beheersysteem daarvoor geschikt is.",
  },
  {
    q: "Kan ik de website later zelf beheren of laten uitbreiden?",
    a: "Dat hangt af van de gewenste functies en de afspraken voor uw website. Als u zelf inhoud wilt aanpassen, kan ik een passend beheersysteem meenemen in het voorstel. Ook toekomstige uitbreidingen kunnen we vooraf of op een later moment bespreken.",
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

const expectations = [
  {
    title: "Eerst begrijpen wat u nodig heeft",
    description:
      "Ik wil weten wat uw onderneming doet, wie u wilt bereiken en wat uw website voor u moet betekenen. Zo maken we keuzes die aansluiten op uw bedrijf.",
  },
  {
    title: "Duidelijke uitleg en afspraken",
    description:
      "Ik leg mogelijkheden en keuzes uit in begrijpelijke taal. U weet vooraf welke werkzaamheden ik uitvoer, hoe de planning eruitziet en wat de kosten zijn.",
  },
  {
    title: "Rechtstreeks contact",
    description:
      "U heeft contact met degene die uw website ontwerpt en bouwt. Er is geen verkoper of tussenpersoon die uw wensen eerst moet doorgeven.",
  },
  {
    title: "Aandacht voor de bezoeker",
    description:
      "Een website moet niet alleen mooi zijn. Bezoekers moeten snel begrijpen wat u aanbiedt en eenvoudig kunnen vinden hoe ze contact opnemen.",
  },
  {
    title: "Een zorgvuldige technische basis",
    description:
      "Ik besteed aandacht aan de mobiele weergave, laadtijd, structuur en de basis voor vindbaarheid in Google. Zonder beloftes over posities die niemand kan garanderen.",
  },
  {
    title: "Een oplossing die bij u past",
    description:
      "Niet iedere onderneming heeft dezelfde website nodig. Ik bespreek daarom welke functies nuttig zijn en welke mogelijkheden u niet nodig heeft.",
  },
];

export default function OverMijPage() {
  const structuredData = {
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
        image:
          "https://www.webboostpartner.nl/images/Ron%20van%20Webboostpartner.jpg",
        description:
          "Ron is oprichter van WebBoost Partner. Hij helpt zzp'ers en mkb-ondernemers met professionele websites op maat en werkt vanuit Rotterdam.",
        knowsAbout: [
          "Next.js",
          "React",
          "TypeScript",
          "Webdesign",
          "Technische SEO",
          "Websiteontwikkeling",
        ],
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.webboostpartner.nl/over-mij#faq",
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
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
          __html: JSON.stringify(structuredData),
        }}
      />

      {/* Hero */}
      <section className="bg-background pb-20 pt-28 sm:pb-24 sm:pt-32 lg:pb-28 lg:pt-36">
        <div className="mx-auto grid max-w-[1600px] items-center gap-12 px-6 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12 xl:px-16">
          <div className="lg:col-span-7">
            <p className="mb-5 font-sans text-sm font-medium tracking-wide text-brand">
              Over WebBoost Partner
            </p>

            <h1 className="max-w-4xl font-serif text-5xl leading-[1.06] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
              Aangenaam, ik ben Ron.
              <span className="mt-2 block italic text-brand">
                Uw webbouwer in Rotterdam.
              </span>
            </h1>

            <div className="mt-8 max-w-2xl space-y-5 font-sans text-lg leading-relaxed text-foreground-muted">
              <p>
                Ik ben de oprichter van{" "}
                <strong className="font-semibold text-foreground">
                  WebBoost Partner
                </strong>
                . Ik help zzp&apos;ers en mkb-ondernemers aan een professionele
                website die past bij hun bedrijf en de mensen die zij willen
                bereiken.
              </p>

              <p>
                Ik werk zelfstandig en bewust kleinschalig. Dat betekent dat
                u rechtstreeks contact heeft met mij, de persoon die uw
                website ontwerpt en bouwt. Ik luister naar uw wensen, denk met
                u mee en leg keuzes uit in begrijpelijke taal.
              </p>

              <p>
                Mijn uitgangspunt is eenvoudig: een website moet uw onderneming
                goed presenteren en uw bezoekers helpen om de juiste volgende
                stap te zetten. Daar werk ik zorgvuldig naartoe, met duidelijke
                afspraken vooraf.
              </p>
            </div>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link
                href="/contact?intent=advies"
                className="inline-flex items-center justify-center gap-3 bg-brand px-7 py-4 font-sans text-sm font-semibold text-white transition-colors duration-200 hover:bg-brand-hover"
              >
                Plan een kennismaking
                <ArrowRight size={17} aria-hidden="true" />
              </Link>

              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 font-sans text-sm font-semibold text-brand transition-colors hover:text-brand-hover"
              >
                Bekijk mijn werk
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative isolate mx-auto max-w-lg overflow-hidden border border-border-subtle bg-background-secondary p-5 sm:p-7 lg:ml-auto lg:p-8">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[39%] z-0 -translate-x-1/2 -translate-y-1/2 select-none font-serif text-[clamp(17rem,27vw,24rem)] leading-none tracking-[-0.12em] text-brand/[0.07]"
              >
                W
              </span>

              <div className="relative z-10 mx-auto max-w-[390px] overflow-hidden border border-border-subtle bg-background shadow-soft">
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <Image
                    src="/images/Ron van Webboostpartner.jpg"
                    alt="Ron, oprichter van WebBoost Partner"
                    fill
                    priority
                    sizes="(min-width: 1024px) 390px, (min-width: 640px) 420px, 100vw"
                    className="object-cover"
                  />
                </div>

                <div className="bg-background p-5 sm:p-6">
                  <p className="font-serif text-2xl text-foreground">
                    Ron
                  </p>
                  <p className="mt-1 font-sans text-sm text-foreground-muted">
                    Oprichter en webbouwer
                  </p>
                  <div className="mt-4 flex items-center gap-2 border-t border-border-subtle pt-4 font-sans text-sm text-foreground-muted">
                    <MapPin size={16} className="shrink-0 text-brand" />
                    Werkzaam vanuit Rotterdam
                  </div>
                </div>
              </div>

              <p className="relative z-10 mt-5 text-center font-sans text-xs leading-relaxed text-foreground-muted">
                Persoonlijk contact, van eerste gesprek tot oplevering.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Persoonlijke motivatie */}
      <section className="bg-background-secondary py-20 sm:py-24 lg:py-28">
        <div className="mx-auto grid max-w-[1500px] gap-10 px-6 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12 xl:px-16">
          <div className="lg:col-span-5">
            <p className="mb-4 font-sans text-sm font-medium text-brand">
              Mijn verhaal
            </p>

            <h2 className="max-w-xl font-serif text-4xl leading-tight tracking-tight text-foreground sm:text-5xl">
              Waarom ik websites bouw voor ondernemers.
            </h2>
          </div>

          <div className="space-y-6 font-sans text-lg leading-relaxed text-foreground-muted lg:col-span-7">
            <p>
              Mijn interesse in webontwikkeling begon ruim vijf jaar geleden.
              De combinatie van techniek, vormgeving en online zichtbaarheid
              sprak mij direct aan. Sindsdien richt ik mij op het bouwen van
              doordachte websites die ondernemers helpen hun bedrijf
              professioneel te presenteren en online verder te groeien.
            </p>

            <p>
              In de loop der jaren heb ik veel ervaring opgedaan met
              WordPress. Hoewel dit voor veel organisaties een prima platform
              is, zocht ik naar meer vrijheid om websites sneller, veiliger en
              volledig op maat te ontwikkelen. Daarom heb ik mij
              gespecialiseerd in Next.js. Hiermee ben ik minder afhankelijk
              van zware standaardtemplates en kan ik een website bouwen die
              aansluit op wat uw bedrijf daadwerkelijk nodig heeft.
            </p>

            <p>
              Toch draait het voor mij niet om de techniek alleen. Voor u als
              ondernemer is vooral belangrijk dat uw website bij uw bedrijf
              past, prettig werkt op ieder apparaat en bezoekers overtuigt om
              contact op te nemen. De techniek vormt de basis die dit achter
              de schermen ondersteunt, met aandacht voor snelheid,
              gebruiksgemak en vindbaarheid.
            </p>

            <p>
              Wilt u weten wat de verschillen tussen Next.js en WordPress
              zijn? In mijn vergelijking zet ik de belangrijkste voordelen en
              aandachtspunten overzichtelijk voor u op een rij.
            </p>

            <Link
              href="/nextjs-vs-wordpress"
              className="inline-flex items-center gap-2 font-sans text-sm font-semibold text-brand transition-colors hover:text-brand-hover"
            >
              Lees Next.js versus WordPress
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Wat u mag verwachten */}
      <section className="bg-background py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1500px] px-6 sm:px-8 lg:px-12 xl:px-16">
          <div className="mb-14 grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="mb-4 font-sans text-sm font-medium text-brand">
                Mijn manier van werken
              </p>

              <h2 className="max-w-3xl font-serif text-4xl leading-tight tracking-tight text-foreground sm:text-5xl">
                Wat u van mij mag verwachten.
              </h2>
            </div>

            <p className="max-w-xl font-sans text-base leading-relaxed text-foreground-muted lg:col-span-5 lg:justify-self-end">
              Een prettige samenwerking begint met aandacht voor uw wensen.
              Dit zijn de uitgangspunten die ik bij ieder project belangrijk
              vind.
            </p>
          </div>

          <div className="grid gap-x-10 gap-y-10 border-t border-border-subtle pt-8 md:grid-cols-2 xl:grid-cols-3">
            {expectations.map((item, index) => (
              <article key={item.title} className="relative">
                <div className="mb-5 flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand/10 font-sans text-sm font-semibold text-brand">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <Check
                    size={17}
                    className="text-brand"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mb-3 font-serif text-2xl text-foreground">
                  {item.title}
                </h3>

                <p className="max-w-lg font-sans text-sm leading-relaxed text-foreground-muted sm:text-base">
                  {item.description}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-14 border-t border-border-subtle pt-8">
            <p className="max-w-3xl font-sans text-base leading-relaxed text-foreground-muted">
              Benieuwd hoe dit er in de praktijk uitziet? Op de pagina over
              een website laten maken in Rotterdam leest u hoe een project
              verloopt, van de eerste kennismaking tot de oplevering.
            </p>

            <Link
              href="/website-laten-maken-rotterdam"
              className="mt-5 inline-flex items-center gap-2 font-sans text-sm font-semibold text-brand transition-colors hover:text-brand-hover"
            >
              Bekijk mijn werkwijze
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Werkgebied */}
      <section className="bg-background-secondary py-20 sm:py-24 lg:py-28">
        <div className="mx-auto grid max-w-[1500px] gap-10 px-6 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12 xl:px-16">
          <div className="lg:col-span-5">
            <p className="mb-4 font-sans text-sm font-medium text-brand">
              Werkgebied
            </p>

            <h2 className="max-w-xl font-serif text-4xl leading-tight tracking-tight text-foreground sm:text-5xl">
              Vanuit Rotterdam, voor ondernemers in heel Nederland.
            </h2>
          </div>

          <div className="lg:col-span-7">
            <p className="max-w-2xl font-sans text-lg leading-relaxed text-foreground-muted">
              Ik werk voor ondernemers door heel Nederland. Mijn focus ligt
              op Rotterdam en omliggende plaatsen. Omdat veel contact online
              kan plaatsvinden, is afstand meestal geen belemmering om samen
              aan uw website te werken.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {workAreas.map((city) => (
                <span
                  key={city}
                  className="border border-border-subtle bg-background px-4 py-2.5 font-sans text-sm font-medium text-foreground"
                >
                  {city}
                </span>
              ))}
            </div>

            <div className="mt-10 flex items-start gap-4 border-t border-border-subtle pt-7">
              <MessageCircle
                size={22}
                className="mt-1 shrink-0 text-brand"
                aria-hidden="true"
              />

              <div>
                <h3 className="font-serif text-xl text-foreground">
                  Kennismaken op een manier die bij u past
                </h3>
                <p className="mt-2 max-w-xl font-sans leading-relaxed text-foreground-muted">
                  Ik ontvang geen klanten op mijn thuisadres. We kunnen
                  online kennismaken of, als dat prettiger is, een afspraak
                  maken bij u op locatie.
                </p>

                <Link
                  href="/contact?intent=advies"
                  className="mt-4 inline-flex items-center gap-2 font-sans text-sm font-semibold text-brand transition-colors hover:text-brand-hover"
                >
                  Neem contact op
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio-verwijzing */}
      <section className="bg-background py-20 sm:py-24 lg:py-28">
        <div className="mx-auto grid max-w-[1500px] items-center gap-8 px-6 sm:px-8 lg:grid-cols-12 lg:px-12 xl:px-16">
          <div className="lg:col-span-8">
            <p className="mb-4 font-sans text-sm font-medium text-brand">
              Mijn werk
            </p>

            <h2 className="max-w-3xl font-serif text-4xl leading-tight tracking-tight text-foreground sm:text-5xl">
              Een indruk krijgen van mijn werk?
            </h2>

            <p className="mt-5 max-w-2xl font-sans text-lg leading-relaxed text-foreground-muted">
              In mijn portfolio vindt u voorbeelden van websites die ik voor
              ondernemers heb gebouwd, onder andere in de kraamzorg,
              schoonmaakbranche en rijschoolsector.
            </p>
          </div>

          <div className="lg:col-span-4 lg:justify-self-end">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-3 bg-brand px-7 py-4 font-sans text-sm font-semibold text-white transition-colors duration-200 hover:bg-brand-hover"
            >
              Bekijk het portfolio
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Veelgestelde vragen */}
      <section className="bg-background-secondary py-20 sm:py-24 lg:py-28">
        <div className="mx-auto grid max-w-[1500px] gap-10 px-6 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12 xl:px-16">
          <div className="lg:col-span-4">
            <p className="mb-4 font-sans text-sm font-medium text-brand">
              Veelgestelde vragen
            </p>

            <h2 className="font-serif text-4xl leading-tight tracking-tight text-foreground sm:text-5xl">
              Meer over mij en mijn werk.
            </h2>

            <p className="mt-5 font-sans leading-relaxed text-foreground-muted">
              Heeft u nog vragen over WebBoost Partner of de samenwerking?
              Misschien vindt u hieronder alvast het antwoord.
            </p>
          </div>

          <div className="lg:col-span-8">
            <FAQ items={faqs} schemaId="over-mij" />
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        title="Zullen we kennismaken?"
        subtitle="Heeft u plannen voor een nieuwe website of wilt u uw huidige website verbeteren? Vertel mij wat u voor ogen heeft. Ik denk graag met u mee en geef u eerlijk advies over de mogelijkheden."
        button="Bespreek uw website"
        href="/contact?intent=advies"
      />
    </>
  );
}
