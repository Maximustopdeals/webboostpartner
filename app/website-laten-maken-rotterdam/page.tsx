import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import FAQ from "@/components/FAQ";
import CTASection from "@/components/CTASection";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Website laten maken Rotterdam | Vanaf € 1.950",
  description:
    "Een website laten maken in Rotterdam? Ik bouw professionele Next.js-websites voor zzp en mkb. Maatwerk, technische SEO en een vaste prijs.",
  keywords: [
    "website laten maken Rotterdam",
    "webdesign Rotterdam",
    "website bouwen Rotterdam",
    "professionele website Rotterdam",
    "website laten maken zzp",
    "website laten maken mkb",
    "Next.js website Rotterdam",
    "websitebouwer Rotterdam",
  ],
  alternates: { canonical: "/website-laten-maken-rotterdam" },
  openGraph: {
    title: "Website laten maken Rotterdam | Vanaf € 1.950",
    description:
      "Ik bouw professionele Next.js-websites voor zzp en mkb in Rotterdam. Maatwerk, technische SEO, persoonlijk contact en een vaste prijs.",
    url: "https://www.webboostpartner.nl/website-laten-maken-rotterdam",
    siteName: "WebBoost Partner",
    locale: "nl_NL",
    type: "website",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Website laten maken in Rotterdam | WebBoost Partner",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Website laten maken Rotterdam | Vanaf € 1.950",
    description:
      "Professionele Next.js-websites voor zzp en mkb. Maatwerk, technische SEO en persoonlijk contact.",
    images: ["/og.jpg"],
  },
};

interface FAQItem {
  q: string;
  a: string;
}

const faqs: FAQItem[] = [
  {
    q: "Wat kost een website laten maken in Rotterdam?",
    a: "Een professionele website laten maken bij WebBoost Partner kan vanaf € 1.950 excl. btw. De uiteindelijke prijs hangt af van het aantal pagina's, het ontwerp en de gewenste functionaliteiten. Vooraf ontvangt u een duidelijke offerte met een vaste prijs. Zo weet u precies waar u aan toe bent.",
  },
  {
    q: "Hoe lang duurt het bouwen van een website?",
    a: "Voor veel reguliere websiteprojecten reken ik op ongeveer 2 tot 4 weken. De exacte doorlooptijd hangt af van de omvang van de website, de gewenste functionaliteiten en de beschikbaarheid van teksten en afbeeldingen. Vooraf bespreek ik met u een realistische planning.",
  },
  {
    q: "Moet ik zelf teksten en foto's aanleveren?",
    a: "Ja. U levert de teksten en foto's voor uw website aan. Ik verzorg de structuur, het ontwerp, de plaatsing van de inhoud en de technische optimalisatie. Heeft u hulp nodig bij het schrijven of uitgebreid aanpassen van teksten? Dan bespreek ik dat vooraf als aanvullende opdracht.",
  },
  {
    q: "Krijg ik de broncode van mijn website in eigendom?",
    a: "Ja. Ik lever de website op met de bijbehorende broncode in een eigen Git-repository. U bent daardoor niet afhankelijk van een gesloten websiteplatform. U kunt de code zelf beheren, laten aanpassen door een andere ontwikkelaar of op een andere geschikte omgeving laten hosten.",
  },
  {
    q: "Is SEO inbegrepen bij een nieuwe website?",
    a: "Technische SEO vormt een standaard onderdeel van de websites die ik bouw. Denk aan een goede paginastructuur, metadata, semantische HTML, een sitemap en aandacht voor Core Web Vitals. Voor aanvullende werkzaamheden aan lokale SEO, content of bestaande websites maak ik vooraf aparte afspraken.",
  },
  {
    q: "Waarom bouwt u websites met Next.js in plaats van WordPress?",
    a: "Next.js geeft mij veel controle over de techniek, prestaties en opbouw van een website. Ook is er minder afhankelijkheid van een groot aantal plugins. WordPress kan voor bepaalde projecten nog steeds een goede keuze zijn. Ik kijk daarom naar uw wensen en leg uit welk platform het beste bij uw situatie past.",
  },
  {
    q: "Werkt WebBoost Partner ook buiten Rotterdam?",
    a: "Ja. Ik werk voor ondernemers in heel Nederland, met een sterke focus op Rotterdam en omgeving. Denk aan Capelle aan den IJssel, Krimpen aan den IJssel, Ridderkerk, Barendrecht en Schiedam. Een kennismaking kan online of, indien gewenst, op locatie.",
  },
];

export default function WebsiteRotterdamPage() {
  return (
    <>
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebPage",
                "@id": "https://www.webboostpartner.nl/website-laten-maken-rotterdam#webpage",
                url: "https://www.webboostpartner.nl/website-laten-maken-rotterdam",
                name: "Website laten maken Rotterdam | WebBoost Partner",
                description:
                  "Een professionele website laten maken in Rotterdam? WebBoost Partner bouwt maatwerk Next.js-websites voor zzp en mkb, met aandacht voor prestaties, technische SEO en gebruiksvriendelijkheid.",
                isPartOf: { "@id": "https://www.webboostpartner.nl/#website" },
                about: { "@id": "https://www.webboostpartner.nl/#organization" },
                inLanguage: "nl-NL",
              },
              {
                "@type": "Service",
                "@id": "https://www.webboostpartner.nl/website-laten-maken-rotterdam#service",
                name: "Website laten maken in Rotterdam",
                serviceType: "Webdesign en Next.js-websiteontwikkeling",
                description:
                  "Maatwerk websites voor zzp en mkb in Rotterdam en omgeving, met aandacht voor techniek, snelheid, gebruiksvriendelijkheid en technische SEO. Vanaf € 1.950 excl. btw.",
                provider: { "@id": "https://www.webboostpartner.nl/#organization" },
                areaServed: [
                  { "@type": "City", name: "Rotterdam" },
                  { "@type": "Country", name: "Nederland" },
                ],
                offers: {
                  "@type": "Offer",
                  priceCurrency: "EUR",
                  price: "1950",
                  description: "Website laten maken vanaf € 1.950 excl. btw",
                },
              },
              {
                "@type": "FAQPage",
                "@id": "https://www.webboostpartner.nl/website-laten-maken-rotterdam#faq",
                mainEntity: faqs.map((f) => ({
                  "@type": "Question",
                  name: f.q,
                  acceptedAnswer: { "@type": "Answer", text: f.a },
                })),
              },
            ],
          }),
        }}
      />

      {/* HERO */}
      <section className="bg-background pt-32 pb-24 lg:pt-40 lg:pb-32">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <p className="font-sans text-xs uppercase tracking-[0.25em] text-brand font-bold mb-6">
            Website laten maken Rotterdam
          </p>

          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl text-foreground leading-[1.05] tracking-tight mb-8">
            Website laten maken in{" "}
            <span className="text-brand italic">Rotterdam</span>
          </h1>

          <p className="text-lg sm:text-xl max-w-3xl leading-relaxed text-foreground-muted font-sans mb-10">
            Een professionele website die uw bedrijf goed presenteert,
            prettig werkt op ieder apparaat en technisch klaar is voor
            online groei. Ik bouw maatwerk Next.js-websites voor zzp&apos;ers
            en mkb-bedrijven, met persoonlijke begeleiding, technische SEO
            en een duidelijke vaste prijs.
          </p>

          {/* Kort antwoord */}
          <div className="bg-background-secondary p-6 sm:p-8 rounded-sm border border-border-subtle max-w-3xl mb-10">
            <p className="font-sans text-xs uppercase tracking-widest text-brand font-bold mb-3">
              Kort antwoord
            </p>
            <p className="text-base leading-relaxed text-foreground-muted font-sans">
              Een website laten maken bij WebBoost Partner kan vanaf{" "}
              <strong className="text-foreground font-semibold">
                € 1.950 excl. btw
              </strong>
              . U krijgt een maatwerk Next.js-website met aandacht voor{" "}
              <strong className="text-foreground font-semibold">
                snelheid, technische SEO en gebruiksvriendelijkheid
              </strong>
              . U heeft rechtstreeks contact met mij en ontvangt vooraf
              een duidelijke offerte met een vaste prijs.
            </p>
          </div>

          <ul className="flex flex-wrap items-center gap-x-8 gap-y-4 text-sm font-medium text-foreground mb-12">
            <li className="flex items-center gap-2">
              <Check size={18} className="text-brand" /> Maatwerk design
            </li>
            <li className="flex items-center gap-2">
              <Check size={18} className="text-brand" /> Technische SEO
            </li>
            <li className="flex items-center gap-2">
              <Check size={18} className="text-brand" /> Vaste prijs vanaf € 1.950
            </li>
            <li className="flex items-center gap-2">
              <Check size={18} className="text-brand" /> Persoonlijk contact
            </li>
          </ul>

          <div className="flex flex-col sm:flex-row gap-4 flex-wrap">
            <Link
              href="/contact?intent=advies"
              className="inline-flex items-center justify-center gap-2 bg-brand text-white font-sans font-medium px-8 py-4 rounded-sm hover:bg-brand-hover transition-all duration-300"
            >
              Vraag vrijblijvend advies aan <ArrowRight size={18} />
            </Link>
            <Link
              href="/pakketten"
              className="inline-flex items-center justify-center gap-2 bg-background-secondary text-foreground font-sans font-medium px-8 py-4 rounded-sm hover:bg-border-subtle transition-all duration-300"
            >
              Bekijk pakketten & prijzen
            </Link>
          </div>
        </div>
      </section>

      {/* Recent werk */}
      <section className="bg-background-secondary py-24 sm:py-32 border-y border-border-subtle">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-5">
            <p className="font-sans text-xs uppercase tracking-[0.25em] text-brand font-bold mb-4">
              Recent werk
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-foreground leading-[1.1] tracking-tight">
              Websites die
              <br />
              presteren.
            </h2>
          </div>
          <div className="lg:col-span-7">
            <p className="text-lg leading-relaxed text-foreground-muted font-sans mb-8">
              Van lokale dienstverleners tot gespecialiseerde projecten:
              ik bouw websites die passen bij het bedrijf en de mensen
              die het bedrijf wil bereiken. Bij{" "}
              <strong className="text-foreground font-semibold">
                Marley&apos;s Kraamzorg
              </strong>{" "}
              behaalde de website bijvoorbeeld een PageSpeed-score van
              100/100 in een meting. Dat laat zien wat een zorgvuldig
              opgebouwde en geoptimaliseerde website kan bereiken.
            </p>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 bg-foreground text-white px-8 py-4 font-sans font-medium text-sm rounded-sm hover:bg-foreground/90 transition-colors"
            >
              Bekijk mijn projecten <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Inhoudelijke SEO-content */}
      <article className="bg-background py-24 sm:py-32">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-4 mb-6">
            Waarom een professionele website het verschil maakt
          </h2>

          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Uw website is vaak het eerste contactmoment met een potentiële
            klant. Bezoekers willen snel begrijpen wat u aanbiedt, voor wie
            u werkt en waarom uw bedrijf een goede keuze is. Een duidelijke
            presentatie en prettige gebruikerservaring helpen om vertrouwen
            op te bouwen.
          </p>

          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Een trage, onduidelijke of verouderde website kan bezoekers
            onzeker maken. Een professionele website brengt uw diensten
            helder in beeld en maakt het eenvoudig om contact op te nemen.
            Goed{" "}
            <strong className="text-foreground font-semibold">
              webdesign in Rotterdam
            </strong>{" "}
            draait daarom niet alleen om uitstraling, maar ook om inhoud,
            techniek en gebruiksgemak.
          </p>

          <p className="text-foreground-muted leading-relaxed mb-6 text-lg font-medium">
            Met een sterke website:
          </p>

          <ul className="space-y-4 mb-10 text-foreground-muted text-lg">
            <li className="flex items-start gap-3">
              <Check className="text-brand shrink-0 mt-1" size={20} />
              <span>
                <strong className="text-foreground font-semibold">
                  Bouwt u vertrouwen
                </strong>{" "}
                door een professionele uitstraling en heldere informatie.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Check className="text-brand shrink-0 mt-1" size={20} />
              <span>
                <strong className="text-foreground font-semibold">
                  Maakt u contact eenvoudig
                </strong>{" "}
                met duidelijke contactmogelijkheden en logische
                contactknoppen.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Check className="text-brand shrink-0 mt-1" size={20} />
              <span>
                <strong className="text-foreground font-semibold">
                  Vergroot u uw online vindbaarheid
                </strong>{" "}
                met een goede technische basis en relevante inhoud. Lees
                meer over{" "}
                <Link
                  href="/seo-rotterdam"
                  className="text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand transition-colors"
                >
                  lokale SEO in Rotterdam
                </Link>
                .
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Check className="text-brand shrink-0 mt-1" size={20} />
              <span>
                <strong className="text-foreground font-semibold">
                  Bespaart u tijd
                </strong>{" "}
                doordat bezoekers zelf snel de juiste informatie en
                antwoorden kunnen vinden.
              </span>
            </li>
          </ul>

          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-16 mb-6">
            Wat u krijgt bij WebBoost Partner
          </h2>

          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Ik bouw iedere website met aandacht voor strategie, ontwerp,
            techniek en vindbaarheid. Het resultaat is een maatwerk website
            die aansluit bij uw onderneming en een stevige basis biedt om
            online verder te groeien. U heeft gedurende het project
            rechtstreeks contact met mij als webbouwer.
          </p>

          <ul className="space-y-4 mb-10 text-foreground-muted text-lg">
            <li className="flex items-start gap-3">
              <Check className="text-brand shrink-0 mt-1" size={20} />
              <span>
                <strong className="text-foreground font-semibold">
                  Maatwerk design
                </strong>{" "}
                Geen standaardtemplate, maar een ontwerp dat past bij uw
                bedrijf, merk en doelgroep.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Check className="text-brand shrink-0 mt-1" size={20} />
              <span>
                <strong className="text-foreground font-semibold">
                  Aandacht voor snelheid
                </strong>{" "}
                Ik optimaliseer de website voor snelle laadtijden en goede
                prestaties op mobiel en desktop.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Check className="text-brand shrink-0 mt-1" size={20} />
              <span>
                <strong className="text-foreground font-semibold">
                  Technische SEO inbegrepen
                </strong>{" "}
                Een goede paginastructuur, metadata, semantische HTML,
                sitemap en aandacht voor Core Web Vitals.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Check className="text-brand shrink-0 mt-1" size={20} />
              <span>
                <strong className="text-foreground font-semibold">
                  Logische en gebruiksvriendelijke structuur
                </strong>{" "}
                Bezoekers vinden eenvoudig de informatie die ze zoeken
                en weten hoe ze contact kunnen opnemen.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Check className="text-brand shrink-0 mt-1" size={20} />
              <span>
                <strong className="text-foreground font-semibold">
                  Volledig responsief
                </strong>{" "}
                De website wordt geschikt gemaakt voor telefoons, tablets
                en desktops.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Check className="text-brand shrink-0 mt-1" size={20} />
              <span>
                <strong className="text-foreground font-semibold">
                  Vaste prijs vooraf
                </strong>{" "}
                U ontvangt vooraf een duidelijke offerte, zodat u weet
                welke werkzaamheden en kosten u kunt verwachten.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Check className="text-brand shrink-0 mt-1" size={20} />
              <span>
                <strong className="text-foreground font-semibold">
                  Rechtstreeks contact met de webbouwer
                </strong>{" "}
                U bespreekt uw wensen direct met mij. U heeft geen
                accountmanager of tussenpersoon.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Check className="text-brand shrink-0 mt-1" size={20} />
              <span>
                <strong className="text-foreground font-semibold">
                  Eigenaarschap van de broncode
                </strong>{" "}
                U ontvangt de broncode in een eigen Git-repository en
                bent niet gebonden aan een gesloten websiteplatform.
              </span>
            </li>
          </ul>

          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-16 mb-6">
            Voor wie bouw ik websites in Rotterdam?
          </h2>

          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Ik werk vooral voor zelfstandig ondernemers en mkb-bedrijven
            die een professionele website nodig hebben om hun diensten
            goed te presenteren. Denk aan zzp&apos;ers, lokale dienstverleners
            en bedrijven die online een betrouwbare indruk willen maken.
          </p>

          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Of u nu een aannemer bent in Capelle aan den IJssel, een coach
            in Hillegersberg, een fysiotherapeut in Kralingen of een
            dienstverlener in het centrum van Rotterdam: uw website moet
            duidelijk maken wat u doet en waarom klanten voor uw
            onderneming kunnen kiezen.
          </p>

          <p className="text-foreground-muted leading-relaxed mb-10 text-lg">
            Ik bouw websites die niet alleen aansluiten bij uw huidige
            aanbod, maar ook ruimte bieden voor toekomstige uitbreidingen.
            Denk aan nieuwe diensten, aanvullende pagina&apos;s of extra
            werkgebieden. Zo kan uw online aanwezigheid meegroeien met
            uw bedrijf.
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-16 mb-6">
            Hoe verloopt het laten maken van een website?
          </h2>

          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Een nieuw websiteproject begint met een gesprek over uw
            onderneming, doelgroep en wensen. Ik bespreek welke pagina&apos;s
            nodig zijn, welke functionaliteiten belangrijk zijn en wat
            de website moet opleveren. Op basis daarvan ontvangt u een
            duidelijke offerte met een vaste prijs.
          </p>

          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Na akkoord ga ik aan de slag met de structuur, het ontwerp en
            de technische opbouw. U levert hiervoor de teksten en foto&apos;s
            aan. Ik plaats deze inhoud op de juiste plekken en zorg voor
            een verzorgde presentatie, een logische navigatie en een
            technisch goed opgebouwde website.
          </p>

          <p className="text-foreground-muted leading-relaxed mb-10 text-lg">
            Voor veel reguliere websiteprojecten bedraagt de doorlooptijd
            ongeveer 2 tot 4 weken. Na afronding controleer ik de website
            en bespreek ik de oplevering met u. Zo weet u wat er is gebouwd
            en hoe u verder kunt met uw nieuwe website.
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-16 mb-6">
            Waarom bouw ik websites met Next.js?
          </h2>

          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            WordPress is een bekend en veelzijdig contentmanagementsysteem.
            Voor veel websites is het een prima oplossing. Bij websites
            met veel plugins, thema-aanpassingen en uitbreidingen kan het
            beheer echter complexer worden. Met Next.js kan ik de techniek
            gericht opbouwen en heb ik veel controle over de prestaties
            en structuur.
          </p>

          <ul className="space-y-4 mb-8 text-foreground-muted text-lg">
            <li className="flex items-start gap-3">
              <Check className="text-brand shrink-0 mt-1" size={20} />
              <span>
                <strong className="text-foreground font-semibold">
                  Controle over prestaties
                </strong>{" "}
                Ik kan de code en paginaopbouw gericht optimaliseren
                voor snelle laadtijden.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Check className="text-brand shrink-0 mt-1" size={20} />
              <span>
                <strong className="text-foreground font-semibold">
                  Minder afhankelijkheid van plugins
                </strong>{" "}
                Functionaliteiten worden gericht gebouwd in plaats van
                voor iedere uitbreiding een extra plugin te gebruiken.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Check className="text-brand shrink-0 mt-1" size={20} />
              <span>
                <strong className="text-foreground font-semibold">
                  Technische controle over SEO
                </strong>{" "}
                De paginastructuur, metadata en technische onderdelen
                zijn nauwkeurig in te richten.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Check className="text-brand shrink-0 mt-1" size={20} />
              <span>
                <strong className="text-foreground font-semibold">
                  Flexibel uitbreidbaar
                </strong>{" "}
                De website kan worden uitgebreid met nieuwe pagina&apos;s
                en maatwerkfunctionaliteiten.
              </span>
            </li>
          </ul>

          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Next.js is niet automatisch voor iedere onderneming de beste
            keuze. Het hangt af van uw wensen, budget en manier van werken.
            Ik bespreek daarom vooraf welke oplossing het beste bij uw
            situatie past. In mijn vergelijking leest u meer over{" "}
            <Link
              href="/nextjs-vs-wordpress"
              className="text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand transition-colors"
            >
              Next.js versus WordPress
            </Link>
            .
          </p>

          <p className="text-foreground-muted leading-relaxed mb-12 text-lg">
            Heeft u al een WordPress-website en wilt u overstappen? Bekijk
            dan mijn uitleg over{" "}
            <Link
              href="/wordpress-naar-nextjs"
              className="text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand transition-colors"
            >
              WordPress naar Next.js migreren
            </Link>
            .
          </p>

          {/* FAQ */}
          <div className="pt-12 border-t border-border-subtle mt-16">
            <h2 className="font-serif text-3xl sm:text-4xl text-foreground mb-8">
              Veelgestelde vragen over een website laten maken
            </h2>
            <FAQ items={faqs} schemaId="website-laten-maken-rotterdam" />
          </div>
        </div>
      </article>

      {/* CTA Sectie */}
      <CTASection
        title="Toe aan een professionele website?"
        subtitle="Vertel mij over uw plannen. Ik denk met u mee, bekijk wat uw onderneming nodig heeft en geef eerlijk advies. Vrijblijvend en zonder verplichtingen."
        button="Plan een vrijblijvend adviesgesprek"
        href="/contact?intent=advies"
      />
    </>
  );
}
