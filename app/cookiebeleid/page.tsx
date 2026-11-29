export const metadata = {
  title: "Cookiebeleid & Disclaimer | WebBoost Partner",
  description:
    "Lees hoe WebBoost Partner omgaat met cookievoorkeuren, analytische opslag, externe links en het gebruik van informatie op deze website.",
};

export default function CookiebeleidPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-background pt-32 pb-16 lg:pt-40 lg:pb-20">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <h1 className="font-serif text-5xl sm:text-6xl text-foreground leading-[1.05] tracking-tight mb-6">
            <span className="block">
              <span className="text-brand italic">Cookie</span>beleid
            </span>
          </h1>
          <p className="text-lg leading-relaxed text-foreground-muted font-sans max-w-2xl">
            Laatst bijgewerkt:{" "}
            <strong className="text-foreground font-semibold">
              29-11-2026
            </strong>
            . WebBoost Partner gebruikt browseropslag en, na uw toestemming,
            analytische technologie om het gebruik van de website beter te
            begrijpen. In dit beleid leest u hoe dit werkt en welke keuzes u
            heeft.
          </p>
        </div>
      </section>

      {/* Cookiebeleid Content */}
      <section className="bg-background-secondary py-16 sm:py-24 border-t border-border-subtle">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="font-serif text-2xl sm:text-3xl text-foreground mb-4 pb-3 border-b border-border-subtle">
              1. Wat zijn cookies?
            </h2>
            <p className="text-base text-foreground-muted leading-relaxed mb-4 font-sans">
              Cookies zijn kleine tekstbestanden die door een website op uw
              computer, tablet of telefoon kunnen worden geplaatst. Daarnaast
              kan een website gebruikmaken van andere technieken, zoals lokale
              browseropslag (localStorage). Deze technieken kunnen bijvoorbeeld
              worden gebruikt om uw voorkeuren te onthouden of om inzicht te
              krijgen in het gebruik van een website.
            </p>
          </div>

          <div className="mb-12">
            <h2 className="font-serif text-2xl sm:text-3xl text-foreground mb-4 pb-3 border-b border-border-subtle">
              2. Welke technieken gebruiken wij?
            </h2>
            <p className="text-base text-foreground-muted leading-relaxed mb-4 font-sans">
              WebBoost Partner maakt gebruik van de volgende categorieën:
            </p>
            <ul className="space-y-4 text-base text-foreground-muted leading-relaxed font-sans pl-2">
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
                <span>
                  <strong className="text-foreground font-semibold">
                    Noodzakelijke technieken
                  </strong>
                  <br />
                  De website gebruikt lokale browseropslag om uw keuze voor
                  cookievoorkeuren te onthouden. Deze opslag is nodig om te
                  voorkomen dat de cookiebanner bij ieder bezoek opnieuw
                  verschijnt.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
                <span>
                  <strong className="text-foreground font-semibold">
                    Analytische technieken
                  </strong>
                  <br />
                  Na uw toestemming kan Google Tag Manager worden geladen om
                  analytische diensten te activeren. Hiermee kan informatie
                  worden verzameld over het gebruik van de website, bijvoorbeeld
                  welke pagina&apos;s worden bezocht. Welke gegevens precies
                  worden verwerkt, is afhankelijk van de ingestelde
                  meetdiensten.
                </span>
              </li>
            </ul>
          </div>

          <div className="mb-12">
            <h2 className="font-serif text-2xl sm:text-3xl text-foreground mb-4 pb-3 border-b border-border-subtle">
              3. Overzicht van browseropslag en analytische cookies
            </h2>

            <div className="overflow-x-auto border border-border-subtle rounded-sm shadow-soft">
              <table className="w-full text-sm font-sans">
                <thead>
                  <tr className="bg-background-secondary text-foreground border-b border-border-subtle">
                    <th className="text-left p-4 font-semibold uppercase tracking-wider text-xs">
                      Naam
                    </th>
                    <th className="text-left p-4 font-semibold uppercase tracking-wider text-xs">
                      Type
                    </th>
                    <th className="text-left p-4 font-semibold uppercase tracking-wider text-xs">
                      Doel
                    </th>
                    <th className="text-left p-4 font-semibold uppercase tracking-wider text-xs text-brand">
                      Bewaartermijn
                    </th>
                  </tr>
                </thead>
                <tbody className="text-foreground-muted">
                  <tr className="border-b border-border-subtle hover:bg-background/50 transition-colors">
                    <td className="p-4 font-medium text-foreground">
                      cookie-consent
                    </td>
                    <td className="p-4">Lokale browseropslag</td>
                    <td className="p-4">
                      Onthoudt uw keuze voor cookievoorkeuren
                    </td>
                    <td className="p-4">
                      Totdat u de browseropslag wist
                    </td>
                  </tr>
                  <tr className="hover:bg-background/50 transition-colors">
                    <td className="p-4 font-medium text-foreground">
                      Analytische cookies
                    </td>
                    <td className="p-4">Analytisch</td>
                    <td className="p-4">
                      Kunnen worden geplaatst door analytische diensten die via
                      Google Tag Manager worden geactiveerd
                    </td>
                    <td className="p-4">
                      Afhankelijk van de gebruikte dienst en configuratie
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="text-base text-foreground-muted leading-relaxed mt-4 font-sans">
              De exacte namen en bewaartermijnen van eventuele analytische
              cookies zijn afhankelijk van de configuratie van de gebruikte
              meetdiensten. Daarom worden deze niet afzonderlijk vermeld zolang
              die gegevens niet zijn vastgesteld.
            </p>
          </div>

          <div className="mb-12">
            <h2 className="font-serif text-2xl sm:text-3xl text-foreground mb-4 pb-3 border-b border-border-subtle">
              4. Uw cookievoorkeuren wijzigen
            </h2>
            <p className="text-base text-foreground-muted leading-relaxed mb-4 font-sans">
              Bij uw eerste bezoek kunt u kiezen tussen het accepteren van alle
              cookies en het uitsluitend toestaan van functionele voorkeuren.
              Als u alleen functionele voorkeuren kiest, wordt analytische
              opslag niet toegestaan. U kunt uw keuze later opnieuw aanpassen
              via de cookievoorkeuren op onze website.
            </p>
            <p className="text-base text-foreground-muted leading-relaxed mb-4 font-sans">
              U kunt daarnaast cookies en lokale browseropslag verwijderen via
              de instellingen van uw browser. Houd er rekening mee dat de
              website uw eerdere voorkeur dan niet meer kan onthouden en de
              cookiebanner opnieuw kan tonen.
            </p>
          </div>

          <div className="mb-12">
            <h2 className="font-serif text-2xl sm:text-3xl text-foreground mb-4 pb-3 border-b border-border-subtle">
              5. Diensten van derden
            </h2>
            <p className="text-base text-foreground-muted leading-relaxed mb-4 font-sans">
              Voor het laden van analytische diensten kan WebBoost Partner
              gebruikmaken van Google Tag Manager. Na uw toestemming kunnen
              hiermee andere meetdiensten worden geactiveerd. De verwerking
              van gegevens door deze diensten valt mede onder het privacy- en
              cookiebeleid van de betreffende aanbieder.
            </p>
            <p className="text-base text-foreground-muted leading-relaxed mb-4 font-sans">
              Onze website kan ook links bevatten naar externe websites, zoals
              LinkedIn of projectportfolio&apos;s van klanten. Deze websites
              kunnen hun eigen cookies en vergelijkbare technieken gebruiken.
              WebBoost Partner heeft geen controle over de manier waarop deze
              externe partijen daarmee omgaan.
            </p>
          </div>

          <div className="mb-12">
            <h2 className="font-serif text-2xl sm:text-3xl text-foreground mb-4 pb-3 border-b border-border-subtle">
              6. Wijzigingen in dit cookiebeleid
            </h2>
            <p className="text-base text-foreground-muted leading-relaxed mb-4 font-sans">
              WebBoost Partner kan dit cookiebeleid aanpassen wanneer de
              website, gebruikte technieken of toepasselijke regelgeving
              verandert. De meest recente versie is altijd op deze pagina te
              raadplegen.
            </p>
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="bg-background py-16 sm:py-24 border-t border-border-subtle">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mb-8 pb-4 border-b border-border-subtle">
            Disclaimer
          </h2>

          <div className="mb-12">
            <h3 className="font-serif text-2xl text-foreground mb-4 pb-2 border-b border-border-subtle">
              1. Algemeen
            </h3>
            <p className="text-base text-foreground-muted leading-relaxed mb-4 font-sans">
              De informatie op deze website is met zorg samengesteld.
              WebBoost Partner spant zich in om de inhoud actueel, juist en
              duidelijk te houden. Desondanks kan niet worden gegarandeerd dat
              alle informatie op deze website te allen tijde volledig en
              foutloos is.
            </p>
          </div>

          <div className="mb-12">
            <h3 className="font-serif text-2xl text-foreground mb-4 pb-2 border-b border-border-subtle">
              2. Aansprakelijkheid
            </h3>
            <p className="text-base text-foreground-muted leading-relaxed mb-4 font-sans">
              WebBoost Partner besteedt zorg aan de beschikbaarheid en
              betrouwbaarheid van deze website. Het gebruik van de informatie
              op deze website is voor eigen verantwoordelijkheid. Voor zover
              wettelijk toegestaan, is WebBoost Partner niet aansprakelijk voor
              schade die voortvloeit uit het gebruik van deze website of de
              daarop aangeboden informatie. Dit laat wettelijke rechten en
              aanspraken die niet mogen worden uitgesloten onverlet.
            </p>
          </div>

          <div className="mb-12">
            <h3 className="font-serif text-2xl text-foreground mb-4 pb-2 border-b border-border-subtle">
              3. Links naar derden
            </h3>
            <p className="text-base text-foreground-muted leading-relaxed mb-4 font-sans">
              Deze website kan links bevatten naar externe websites. WebBoost
              Partner is niet verantwoordelijk voor de inhoud, privacypraktijken
              of beschikbaarheid van deze websites. Het bezoeken van een
              externe website valt onder de voorwaarden en het privacybeleid van
              de betreffende aanbieder.
            </p>
          </div>

          <div className="mb-12">
            <h3 className="font-serif text-2xl text-foreground mb-4 pb-2 border-b border-border-subtle">
              4. Intellectueel eigendom
            </h3>
            <p className="text-base text-foreground-muted leading-relaxed mb-4 font-sans">
              Alle rechten op de inhoud van deze website, waaronder teksten,
              afbeeldingen, logo&apos;s, ontwerpen en code, berusten bij
              WebBoost Partner of de betreffende rechthebbenden. Zonder
              voorafgaande schriftelijke toestemming is het niet toegestaan om
              materiaal van deze website te kopiëren, reproduceren of
              verspreiden, tenzij dit wettelijk is toegestaan of anders is
              aangegeven.
            </p>
          </div>

          <div className="mb-12">
            <h3 className="font-serif text-2xl text-foreground mb-4 pb-2 border-b border-border-subtle">
              5. SEO-resultaten en prestatieclaims
            </h3>
            <p className="text-base text-foreground-muted leading-relaxed mb-4 font-sans">
              Op deze website kunnen prestatie-indicatoren worden genoemd,
              zoals laadtijden en scores uit Google PageSpeed Insights. Deze
              cijfers zijn gebaseerd op metingen van specifieke projecten op
              een bepaald moment. Resultaten kunnen per website, apparaat,
              meetmoment en situatie verschillen. Er wordt geen garantie gegeven
              dat toekomstige projecten dezelfde resultaten behalen. Ook
              SEO-resultaten zijn afhankelijk van factoren zoals concurrentie,
              wijzigingen in zoekmachine-algoritmen en de kwaliteit van de
              aangeleverde content.
            </p>
          </div>

          <div className="mb-12">
            <h3 className="font-serif text-2xl text-foreground mb-4 pb-2 border-b border-border-subtle">
              6. Wijzigingen
            </h3>
            <p className="text-base text-foreground-muted leading-relaxed mb-4 font-sans">
              WebBoost Partner behoudt zich het recht voor om deze disclaimer
              aan te passen. De meest recente versie is altijd op deze pagina
              beschikbaar.
            </p>
          </div>

          <div className="pt-8 border-t border-border-subtle mt-16">
            <p className="text-sm text-foreground-muted leading-relaxed font-sans">
              WebBoost Partner &middot; Neeltje Griffijnstraat 12, 3065 KD
              Rotterdam &middot; info@webboostpartner.nl
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
