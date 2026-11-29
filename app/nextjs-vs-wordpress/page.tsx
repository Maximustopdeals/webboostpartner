import Link from "next/link";
import { ArrowRight } from "lucide-react";
import CTASection from "@/components/CTASection";
import FAQ from "@/components/FAQ";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Next.js vs WordPress: wat past bij uw bedrijf? | WebBoost Partner",
  description:
    "Next.js of WordPress? Vergelijk beide systemen op snelheid, SEO, veiligheid, onderhoud en kosten. Ontdek welk websiteplatform bij uw onderneming past.",
  alternates: { canonical: "/nextjs-vs-wordpress" },
  keywords: [
    "Next.js vs WordPress",
    "WordPress alternatief",
    "WordPress of Next.js",
    "moderne website vs WordPress",
    "trage WordPress website",
    "website snelheid",
  ],
  openGraph: {
    title: "Next.js vs WordPress: wat past bij uw bedrijf?",
    description:
      "Een eerlijke vergelijking van Next.js en WordPress op snelheid, SEO, onderhoud en veiligheid. Ontdek welk platform bij uw onderneming past.",
    url: "https://www.webboostpartner.nl/nextjs-vs-wordpress",
    siteName: "WebBoost Partner",
    locale: "nl_NL",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Next.js vs WordPress: wat past bij uw bedrijf?",
    description:
      "Snelheid, vindbaarheid, onderhoud en kosten. Ontdek de verschillen tussen Next.js en WordPress.",
  },
};

interface FAQItem {
  q: string;
  a: string;
}

const faqs: FAQItem[] = [
  {
    q: "Is Next.js beter voor SEO dan WordPress?",
    a: "Niet automatisch. Met beide systemen kunt u goed vindbaar worden in Google. Next.js biedt veel controle over technische SEO, metadata, gestructureerde gegevens en de opbouw van pagina's. WordPress kan eveneens uitstekend presteren, maar de uiteindelijke resultaten hangen onder andere af van de technische inrichting, hosting, content en optimalisatie. Next.js biedt een sterke technische basis voor websites waarbij snelheid en prestaties belangrijk zijn.",
  },
  {
    q: "Kan ik zelf content aanpassen in een Next.js-website?",
    a: "Ja. Ik kan een Next.js-website koppelen aan een gebruiksvriendelijk contentmanagementsysteem (CMS), bijvoorbeeld Sanity of headless WordPress. Daarmee kunt u teksten, afbeeldingen en blogartikelen zelf aanpassen. Welke mogelijkheden u krijgt, stem ik vooraf af op uw wensen.",
  },
  {
    q: "Wat kost een overstap van WordPress naar Next.js?",
    a: "Een migratie start bij WebBoost Partner vanaf € 1.495 exclusief btw. De uiteindelijke prijs hangt af van het aantal pagina's, de bestaande functionaliteiten en de complexiteit van uw website. Vooraf ontvangt u een duidelijke offerte met een vaste prijs.",
  },
  {
    q: "Verlies ik mijn Google-posities bij een overstap?",
    a: "Dat hoeft niet. Een zorgvuldige migratie begint met het in kaart brengen van bestaande URL's, metadata en interne links. Als URL's veranderen, stel ik passende 301-redirects in. Ook controleer ik de technische SEO na de overstap. Zo beperk ik het risico op verlies van bestaande vindbaarheid.",
  },
  {
    q: "Wanneer is WordPress de betere keuze?",
    a: "WordPress kan een goede keuze zijn als u snel en voordelig online wilt, afhankelijk bent van specifieke plugins of graag werkt met de vertrouwde beheeromgeving. Voor eenvoudige websites die goed functioneren, is overstappen niet altijd nodig.",
  },
];

export default function NextjsVsWordpressPage() {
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
                "@id": "https://www.webboostpartner.nl/nextjs-vs-wordpress#webpage",
                url: "https://www.webboostpartner.nl/nextjs-vs-wordpress",
                name: "Next.js vs WordPress: wat past bij uw bedrijf?",
                description:
                  "Een vergelijking tussen WordPress en Next.js op het gebied van snelheid, SEO, onderhoud, veiligheid en kosten.",
                isPartOf: { "@id": "https://www.webboostpartner.nl/#website" },
                about: { "@id": "https://www.webboostpartner.nl/#organization" },
                author: { "@id": "https://www.webboostpartner.nl/over-mij#person" },
                inLanguage: "nl-NL",
              },
              {
                "@type": "FAQPage",
                "@id": "https://www.webboostpartner.nl/nextjs-vs-wordpress#faq",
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
            Next.js vs WordPress
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl text-foreground leading-[1.05] tracking-tight mb-8">
            Next.js <span className="text-brand italic">vs</span> WordPress
          </h1>
          <p className="text-lg sm:text-xl max-w-3xl leading-relaxed text-foreground-muted font-sans mb-10">
            Twee veelgebruikte manieren om een website te bouwen, elk met eigen
            voordelen. Geen ingewikkeld technisch verhaal, maar een heldere
            vergelijking. Wat betekenen de verschillen voor de{" "}
            <strong className="text-foreground font-semibold">
              snelheid, vindbaarheid, het onderhoud en de groei
            </strong>{" "}
            van uw onderneming?
          </p>

          {/* TL;DR */}
          <div className="bg-background-secondary p-6 sm:p-8 rounded-sm border border-border-subtle max-w-3xl mb-10">
            <p className="font-sans text-xs uppercase tracking-widest text-brand font-bold mb-3">
              Kort antwoord
            </p>
            <p className="text-base leading-relaxed text-foreground-muted font-sans">
              <strong className="text-foreground font-semibold">Next.js</strong>{" "}
              biedt een sterke technische basis voor snelle, op maat gemaakte
              websites met veel controle over SEO en prestaties.{" "}
              <strong className="text-foreground font-semibold">WordPress</strong>{" "}
              is toegankelijk, flexibel en vaak voordeliger om mee te starten.
              Voor zzp&apos;ers en mkb-bedrijven in Rotterdam die waarde hechten
              aan snelheid, maatwerk en online vindbaarheid, kan Next.js een
              uitstekende keuze zijn. Een goed werkende WordPress-website hoeft
              echter niet zonder reden vervangen te worden.
            </p>
          </div>

          <div className="mt-8">
            <Link
              href="/contact?intent=quickscan"
              className="inline-flex items-center justify-center gap-2 bg-brand text-white font-sans font-medium px-8 py-4 rounded-sm hover:bg-brand-hover transition-all duration-300"
            >
              Vraag gratis website-scan aan <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* SIDE-BY-SIDE */}
      <section className="bg-background-secondary py-24 sm:py-32 border-y border-border-subtle">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid md:grid-cols-2 gap-8">
          {/* WordPress Card */}
          <div className="bg-background border border-border-subtle p-8 sm:p-10 rounded-sm shadow-soft">
            <p className="font-sans text-xs uppercase tracking-widest text-foreground-muted font-semibold mb-3">
              WordPress
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-foreground mb-5">
              De bekende standaard
            </h2>
            <p className="text-foreground-muted leading-relaxed font-sans">
              WordPress wordt wereldwijd voor miljoenen websites gebruikt. Het
              systeem is toegankelijk, flexibel en vertrouwd. U kunt relatief
              eenvoudig online gaan en teksten en afbeeldingen beheren via een
              uitgebreide beheeromgeving.
            </p>
          </div>

          {/* Next.js Card */}
          <div className="bg-foreground text-white p-8 sm:p-10 rounded-sm shadow-soft relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand/10 rounded-bl-full pointer-events-none" />
            <p className="font-sans text-xs uppercase tracking-widest text-brand font-semibold mb-3">
              Moderne website (Next.js)
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-white mb-5">
              De moderne aanpak
            </h2>
            <p className="leading-relaxed text-gray-300 font-sans">
              Met Next.js bouw ik websites op maat, met veel aandacht voor
              snelheid, technische SEO en gebruiksgemak. De techniek biedt
              mogelijkheden om een website efficiënt op te bouwen, zonder
              afhankelijk te zijn van een groot aantal WordPress-plugins.
            </p>
          </div>
        </div>
      </section>

      {/* VERGELIJKINGSTABEL */}
      <section className="bg-background py-24 sm:py-32">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mb-8 text-center">
            Next.js vs WordPress in één tabel
          </h2>
          <div className="overflow-x-auto border border-border-subtle rounded-sm shadow-soft">
            <table className="w-full text-sm font-sans">
              <thead>
                <tr className="bg-background-secondary text-foreground border-b border-border-subtle">
                  <th className="text-left p-4 sm:p-5 font-semibold uppercase tracking-wider text-xs">
                    Criterium
                  </th>
                  <th className="text-left p-4 sm:p-5 font-semibold uppercase tracking-wider text-xs">
                    WordPress
                  </th>
                  <th className="text-left p-4 sm:p-5 font-semibold uppercase tracking-wider text-xs text-brand">
                    Next.js
                  </th>
                </tr>
              </thead>
              <tbody className="text-foreground-muted">
                <tr className="border-b border-border-subtle hover:bg-background-secondary/30 transition-colors">
                  <td className="p-4 sm:p-5 font-medium text-foreground bg-background-secondary/50">
                    Snelheid
                  </td>
                  <td className="p-4 sm:p-5">
                    Afhankelijk van hosting, thema en plugins
                  </td>
                  <td className="p-4 sm:p-5">
                    Veel controle over prestaties en laadtijd
                  </td>
                </tr>
                <tr className="border-b border-border-subtle hover:bg-background-secondary/30 transition-colors">
                  <td className="p-4 sm:p-5 font-medium text-foreground bg-background-secondary/50">
                    SEO
                  </td>
                  <td className="p-4 sm:p-5">
                    Uit te breiden met SEO-plugins
                  </td>
                  <td className="p-4 sm:p-5">
                    Veel technische SEO-mogelijkheden ingebouwd
                  </td>
                </tr>
                <tr className="border-b border-border-subtle hover:bg-background-secondary/30 transition-colors">
                  <td className="p-4 sm:p-5 font-medium text-foreground bg-background-secondary/50">
                    Onderhoud
                  </td>
                  <td className="p-4 sm:p-5">
                    Regelmatige updates van kern, thema en plugins
                  </td>
                  <td className="p-4 sm:p-5">
                    Geen standaard pluginonderhoud; wel technische updates
                  </td>
                </tr>
                <tr className="border-b border-border-subtle hover:bg-background-secondary/30 transition-colors">
                  <td className="p-4 sm:p-5 font-medium text-foreground bg-background-secondary/50">
                    Veiligheid
                  </td>
                  <td className="p-4 sm:p-5">
                    Regelmatige updates en goede beveiliging belangrijk
                  </td>
                  <td className="p-4 sm:p-5">
                    Minder afhankelijk van plugins aan de voorkant
                  </td>
                </tr>
                <tr className="border-b border-border-subtle hover:bg-background-secondary/30 transition-colors">
                  <td className="p-4 sm:p-5 font-medium text-foreground bg-background-secondary/50">
                    Kosten start
                  </td>
                  <td className="p-4 sm:p-5">
                    Vaak voordeliger om mee te starten
                  </td>
                  <td className="p-4 sm:p-5">
                    Hogere initiële investering voor maatwerk
                  </td>
                </tr>
                <tr className="border-b border-border-subtle hover:bg-background-secondary/30 transition-colors">
                  <td className="p-4 sm:p-5 font-medium text-foreground bg-background-secondary/50">
                    Eigenaarschap
                  </td>
                  <td className="p-4 sm:p-5">
                    Afhankelijk van hosting en gebruikte oplossingen
                  </td>
                  <td className="p-4 sm:p-5">
                    Volledige toegang tot de eigen code en repository
                  </td>
                </tr>
                <tr className="hover:bg-background-secondary/30 transition-colors">
                  <td className="p-4 sm:p-5 font-medium text-foreground bg-background-secondary/50">
                    Schaalbaarheid
                  </td>
                  <td className="p-4 sm:p-5">
                    Uit te breiden met thema&apos;s en plugins
                  </td>
                  <td className="p-4 sm:p-5">
                    Flexibel uit te breiden met maatwerk
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CONTENT / ARTIKEL */}
      <article className="bg-background-secondary py-24 sm:py-32 border-t border-border-subtle">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <p className="text-sm font-sans text-foreground-muted mb-10">
            Geschreven door{" "}
            <Link
              href="/over-mij"
              className="text-brand font-medium underline decoration-brand/30 underline-offset-4 hover:decoration-brand transition-colors"
            >
              Ron, webbouwer bij WebBoost Partner
            </Link>
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-12 mb-6">
            Waar gaat het echt om?
          </h2>
          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Het gaat niet alleen om de techniek achter een website, maar vooral
            om wat u daarvan merkt als ondernemer. Hoe snel opent uw website op
            een mobiele telefoon? Hoe goed is uw bedrijf vindbaar in Google? En
            hoeveel tijd en aandacht vraagt het onderhoud?
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-12 mb-6">
            Snelheid en aanvragen
          </h2>
          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Een snelle website zorgt voor een prettige gebruikerservaring. Ook
            kan snelheid bijdragen aan betere prestaties in Google. Zowel
            WordPress als Next.js kan snel zijn, maar de technische aanpak
            verschilt:
          </p>
          <ul className="space-y-4 mb-6 text-foreground-muted text-lg">
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  WordPress
                </strong>{" "}
                Een goede hostingomgeving, een licht thema en zorgvuldig gekozen
                plugins kunnen zorgen voor uitstekende prestaties. Veel zware
                plugins en onnodige scripts kunnen een website echter vertragen.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  Next.js
                </strong>{" "}
                De website wordt op maat opgebouwd. Daardoor kan ik de code,
                afbeeldingen en scripts gericht optimaliseren, zonder onnodige
                onderdelen toe te voegen.
              </span>
            </li>
          </ul>
          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Lees hoe Google{" "}
            <a
              href="https://developers.google.com/search/docs/appearance/core-web-vitals"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand transition-colors"
            >
              Core Web Vitals meet
            </a>{" "}
            en waarom deze prestaties belangrijk zijn voor de gebruikerservaring.
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-12 mb-6">
            Vindbaarheid in Google
          </h2>
          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Een website moet niet alleen mooi zijn, maar ook goed vindbaar zijn
            voor potentiële klanten. Daarbij spelen onder andere de technische
            opbouw, inhoud, snelheid en mobiele gebruiksvriendelijkheid een rol.
          </p>
          <ul className="space-y-4 mb-8 text-foreground-muted text-lg">
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  WordPress
                </strong>{" "}
                Met plugins zoals Yoast SEO of Rank Math kunt u veel SEO-instellingen
                beheren. Een goede technische basis blijft daarbij belangrijk.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  Next.js
                </strong>{" "}
                Metadata, semantische HTML, gestructureerde gegevens en technische
                optimalisaties kunnen rechtstreeks in de website worden verwerkt.
                Dat geeft veel controle over de SEO-basis.
              </span>
            </li>
          </ul>

          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-12 mb-6">
            Veiligheid
          </h2>
          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Een veilige website vraagt om een goede technische inrichting.
            Beide systemen kunnen veilig worden gebruikt, maar de aandachtspunten
            verschillen.
          </p>
          <ul className="space-y-4 mb-8 text-foreground-muted text-lg">
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  WordPress
                </strong>{" "}
                WordPress vraagt om regelmatige updates van de kern, thema&apos;s
                en plugins. Ook goede hosting en beveiligingsmaatregelen zijn
                belangrijk.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  Next.js
                </strong>{" "}
                Een maatwerkwebsite kan met minder externe plugins en onderdelen
                worden opgebouwd. Dat kan het aanvalsoppervlak verkleinen, mits
                de applicatie en gebruikte afhankelijkheden goed worden onderhouden.
              </span>
            </li>
          </ul>

          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-12 mb-6">
            Onderhoud en tijd
          </h2>
          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Ook na de oplevering heeft een website aandacht nodig. Het verschil
            zit vooral in de manier waarop het technische onderhoud is geregeld.
          </p>
          <ul className="space-y-4 mb-8 text-foreground-muted text-lg">
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  WordPress
                </strong>{" "}
                Updates van plugins, thema en WordPress zelf zijn belangrijk
                voor de veiligheid en werking van de website.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                <strong className="text-foreground font-semibold">
                  Next.js
                </strong>{" "}
                Er is geen standaard pluginonderhoud nodig. Wel moeten gebruikte
                packages, hosting en technische onderdelen periodiek worden
                gecontroleerd en bijgewerkt.
              </span>
            </li>
          </ul>

          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-12 mb-6">
            Wanneer past WordPress beter?
          </h2>
          <ul className="space-y-4 mb-8 text-foreground-muted text-lg">
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                U wilt snel en voordelig online met een vertrouwd systeem.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                U bent afhankelijk van specifieke WordPress-plugins.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                U wilt zelf uw website beheren via een vertrouwde
                beheeromgeving.
              </span>
            </li>
          </ul>

          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-12 mb-6">
            Wanneer past een moderne website beter?
          </h2>
          <ul className="space-y-4 mb-8 text-foreground-muted text-lg">
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                Snelheid, mobiele gebruiksvriendelijkheid en online vindbaarheid
                zijn belangrijk voor uw onderneming.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                U wilt een uniek ontwerp dat aansluit bij uw bedrijf en doelgroep.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>
                U zoekt een flexibel fundament dat u kunt uitbreiden zonder
                afhankelijk te zijn van een groot aantal plugins.
              </span>
            </li>
          </ul>

          <p className="text-foreground-muted leading-relaxed mb-6 text-lg">
            Voor veel zzp&apos;ers en mkb-bedrijven in Rotterdam kan een moderne
            Next.js-website een interessante stap zijn. Zeker wanneer de huidige
            WordPress-website traag is, lastig te onderhouden is of niet meer
            aansluit bij de ambities van uw onderneming. Het belangrijkste is
            dat de techniek past bij uw doelen.
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mt-12 mb-6">
            Wat is de volgende stap?
          </h2>
          <p className="text-foreground-muted leading-relaxed mb-12 text-lg">
            Twijfelt u tussen WordPress behouden of overstappen naar Next.js?
            Bekijk dan mijn pagina over{" "}
            <Link
              href="/wordpress-naar-nextjs"
              className="text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand transition-colors"
            >
              WordPress naar Next.js migratie
            </Link>{" "}
            of vraag een gratis website-scan aan. Ik bekijk uw huidige website
            persoonlijk en geef u een eerlijk advies, ook als WordPress voor u
            de betere keuze is.
          </p>

          <div className="pt-12 border-t border-border-subtle">
            <h2 className="font-serif text-3xl sm:text-4xl text-foreground mb-8">
              Veelgestelde vragen
            </h2>
            <FAQ items={faqs} schemaId="nextjs-vs-wordpress" />
          </div>
        </div>
      </article>

      <CTASection
        title="Ontdek welk websiteplatform bij uw doelen past"
        subtitle="Vraag een gratis website-scan aan. Ik bekijk uw huidige website persoonlijk en stuur u binnen 48 uur een eerlijk advies, zonder verplichtingen."
        button="Vraag gratis website-scan aan"
        href="/contact?intent=quickscan"
      />
    </>
  );
}
