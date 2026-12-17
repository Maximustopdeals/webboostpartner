import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Algemene voorwaarden | WebBoost Partner",
  description:
    "Bekijk de algemene voorwaarden van WebBoost Partner voor zakelijke opdrachten op het gebied van webdesign, webontwikkeling, SEO en websiteonderhoud.",
  alternates: {
    canonical: "/voorwaarden",
  },
};

type SectionData = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  privacyLink?: boolean;
};

const sections: SectionData[] = [
  {
    title: "Definities",
    bullets: [
      "WebBoost Partner: de aanbieder van de diensten zoals vermeld in de offerte of opdrachtbevestiging.",
      "Opdrachtgever: de natuurlijke persoon of rechtspersoon die handelt in de uitoefening van een beroep of bedrijf en met WebBoost Partner een overeenkomst sluit.",
      "Overeenkomst: iedere schriftelijke afspraak tussen WebBoost Partner en opdrachtgever over het leveren van diensten.",
      "Diensten: webdesign, webontwikkeling, SEO, websiteonderhoud, automatiseringen, AI-oplossingen en overige werkzaamheden die WebBoost Partner aanbiedt.",
      "Project: het geheel van werkzaamheden en overeengekomen resultaten zoals omschreven in de offerte of opdrachtbevestiging.",
      "Meerwerk: werkzaamheden die buiten de oorspronkelijk overeengekomen opdracht vallen.",
    ],
  },
  {
    title: "Toepasselijkheid",
    paragraphs: [
      "Deze algemene voorwaarden zijn van toepassing op alle offertes, aanbiedingen, opdrachten en overeenkomsten van WebBoost Partner met zakelijke opdrachtgevers.",
      "WebBoost Partner richt haar dienstverlening op zakelijke opdrachtgevers. Opdrachtgever verklaart de diensten af te nemen in de uitoefening van een beroep of bedrijf. Deze bepaling laat eventuele dwingendrechtelijke bescherming die in een concreet geval van toepassing is onverlet.",
      "Afwijkingen van deze voorwaarden zijn uitsluitend geldig wanneer deze vooraf schriftelijk zijn overeengekomen. Algemene voorwaarden van opdrachtgever zijn niet van toepassing, tenzij WebBoost Partner deze uitdrukkelijk schriftelijk heeft aanvaard.",
      "Wanneer een bepaling uit deze voorwaarden nietig blijkt of wordt vernietigd, blijven de overige bepalingen van kracht. Partijen zullen in dat geval een vervangende bepaling overeenkomen die zoveel mogelijk aansluit bij het doel van de oorspronkelijke bepaling.",
    ],
  },
  {
    title: "Offertes en totstandkoming",
    paragraphs: [
      "Offertes van WebBoost Partner zijn 30 dagen geldig, tenzij anders vermeld.",
      "Een overeenkomst komt tot stand zodra opdrachtgever de offerte schriftelijk of per e-mail accepteert, of zodra WebBoost Partner met instemming van opdrachtgever met de uitvoering begint.",
      "De offerte of opdrachtbevestiging beschrijft de overeengekomen werkzaamheden, resultaten, prijs, planning, betalingswijze en eventuele bijzondere voorwaarden.",
      "Bij tegenstrijdigheid tussen documenten geldt de volgende volgorde: de meest recente schriftelijk overeengekomen projectspecifieke afspraken, de offerte of opdrachtbevestiging en vervolgens deze algemene voorwaarden.",
      "Aanpassingen of aanvullingen op een bestaande opdracht zijn pas bindend nadat deze schriftelijk zijn bevestigd.",
    ],
  },
  {
    title: "Uitvoering van de opdracht",
    bullets: [
      "WebBoost Partner voert de overeenkomst naar beste inzicht en vermogen uit. Tenzij uitdrukkelijk een concreet resultaat is overeengekomen, betreft dit een inspanningsverplichting.",
      "WebBoost Partner mag voor de uitvoering derden inschakelen wanneer dat nodig is. Daarbij wordt zorgvuldig gehandeld.",
      "Opgegeven opleverdata en doorlooptijden zijn indicatief, tenzij schriftelijk uitdrukkelijk een bindende termijn is overeengekomen.",
      "Opdrachtgever levert tijdig de informatie, teksten, afbeeldingen, toegangen, materialen en feedback aan die nodig zijn voor de uitvoering.",
      "Vertraging door het niet of niet tijdig aanleveren van informatie of feedback kan gevolgen hebben voor de planning en opleverdatum.",
      "WebBoost Partner geeft geen garantie op specifieke posities in zoekmachines, bezoekersaantallen, conversies, omzet of andere commerciële resultaten, tenzij daarover uitdrukkelijk schriftelijke afspraken zijn gemaakt.",
    ],
  },
  {
    title: "Prijzen en betaling",
    bullets: [
      "Alle prijzen zijn in euro's en exclusief btw, tenzij uitdrukkelijk anders vermeld.",
      "De overeengekomen projectprijs, betalingswijze en betalingstermijnen worden vastgelegd in de offerte of opdrachtbevestiging.",
      "Bij een eenmalige betaling kan WebBoost Partner werken met een aanbetaling en een restantbetaling bij oplevering. De exacte bedragen worden vooraf schriftelijk overeengekomen.",
      "Voor het Starterpakket kan opdrachtgever kiezen voor een eenmalige betaling van € 1.950,- exclusief btw: € 975,- bij opdracht en € 975,- bij oplevering.",
      "Als alternatief kan opdrachtgever kiezen voor gespreide betaling van in totaal € 2.145,- exclusief btw: een aanbetaling van € 975,- en vervolgens zes maandelijkse termijnen van € 195,- exclusief btw. De betalingstermijnen en factuurdata worden vastgelegd in de offerte of opdrachtbevestiging.",
      "De hogere totaalprijs bij gespreide betaling is de overeengekomen prijs voor deze betaalmogelijkheid. Het betreft een betalingsregeling voor de websiteopdracht en geen onderhoudsabonnement of afzonderlijke doorlopende dienstverlening.",
      "De betalingsregeling verandert niets aan de omvang van de opdracht, de overeengekomen kwaliteit of de rechten die opdrachtgever na volledige betaling verkrijgt.",
      "Facturen dienen binnen 14 dagen na factuurdatum te worden voldaan, tenzij schriftelijk een andere termijn is overeengekomen.",
      "Bij niet-tijdige betaling is opdrachtgever, voor zover wettelijk van toepassing, de wettelijke handelsrente verschuldigd vanaf het moment dat opdrachtgever in verzuim is.",
      "Redelijke buitengerechtelijke incassokosten en eventuele gerechtelijke kosten kunnen in rekening worden gebracht voor zover de wet dit toestaat.",
      "Bij betalingsachterstand mag WebBoost Partner werkzaamheden opschorten nadat opdrachtgever hiervan op de hoogte is gesteld. Opschorting gebeurt met inachtneming van de overeenkomst en toepasselijke wetgeving.",
    ],
  },
  {
    title: "Oplevering en acceptatie",
    paragraphs: [
      "Na oplevering heeft opdrachtgever 10 werkdagen om het werk te beoordelen en eventuele gebreken of afwijkingen van de overeengekomen opdracht schriftelijk te melden.",
      "WebBoost Partner krijgt vervolgens een redelijke gelegenheid om geconstateerde gebreken die binnen de oorspronkelijke opdracht vallen te herstellen.",
      "Wijzigingen en aanvullende wensen buiten de overeengekomen opdracht gelden als meerwerk.",
      "Wanneer opdrachtgever niet binnen de beoordelingstermijn reageert, mag WebBoost Partner het werk als geaccepteerd beschouwen, voor zover opdrachtgever het werk redelijkerwijs heeft kunnen beoordelen. Dit laat aanspraken op verborgen gebreken onverlet.",
      "De oplevering van een website en de overdracht van intellectuele eigendomsrechten zijn afzonderlijke momenten. De overdracht vindt plaats overeenkomstig artikel 8.",
    ],
  },
  {
    title: "Meerwerk en aanvullende werkzaamheden",
    paragraphs: [
      "Werkzaamheden die buiten de oorspronkelijke opdracht vallen, gelden als meerwerk. Hieronder kunnen onder andere extra pagina's, aanvullende functionaliteiten, uitgebreide content, koppelingen, vertalingen en wijzigingen na goedkeuring van het ontwerp vallen.",
      "WebBoost Partner bespreekt de aard, planning en verwachte kosten van meerwerk vooraf met opdrachtgever.",
      "Meerwerk wordt uitsluitend uitgevoerd nadat opdrachtgever hiermee schriftelijk akkoord is gegaan. Het wordt gefactureerd tegen het overeengekomen uurtarief of een afzonderlijk afgesproken bedrag.",
    ],
  },
  {
    title: "Intellectueel eigendom en overdracht",
    bullets: [
      "Na volledige betaling van alle bedragen die betrekking hebben op het betreffende project draagt WebBoost Partner de overdraagbare auteursrechten op de specifiek voor opdrachtgever ontwikkelde en in de offerte of opdrachtbevestiging omschreven onderdelen aan opdrachtgever over.",
      "De overeenkomst tot overdracht wordt schriftelijk vastgelegd. De daadwerkelijke levering van de auteursrechten wordt uitgevoerd door middel van een afzonderlijke, daartoe bestemde overdrachtsakte.",
      "De overdracht omvat de specifiek voor opdrachtgever ontwikkelde onderdelen die in de projectdocumentatie zijn omschreven, waaronder de overeengekomen vormgeving, maatwerkcode, pagina-opbouw en projectbestanden, voor zover daarop overdraagbare rechten van WebBoost Partner rusten.",
      "De overdracht geeft opdrachtgever het recht de overgedragen onderdelen te gebruiken, openbaar te maken, te verveelvoudigen, aan te passen, te laten onderhouden en door derden te laten beheren of doorontwikkelen.",
      "De overdracht van de specifiek ontwikkelde onderdelen staat volledig los van hosting, onderhoud of andere doorlopende dienstverlening. Opdrachtgever behoudt de overgedragen rechten ook wanneer geen onderhoudsovereenkomst wordt afgesloten of een bestaande onderhoudsovereenkomst eindigt.",
      "Generieke code, bestaande componenten, ontwikkelmethoden, frameworks, bibliotheken, hulpmiddelen, technieken en onderdelen die WebBoost Partner onafhankelijk van het project heeft ontwikkeld of gebruikt, vallen niet onder de overdracht.",
      "Voor zover generieke of herbruikbare onderdelen in de website zijn verwerkt, verkrijgt opdrachtgever een blijvend, niet-exclusief en wereldwijd gebruiksrecht voor zover nodig om de overgedragen website te gebruiken, te onderhouden en te laten aanpassen. Dit gebruiksrecht geeft geen recht op zelfstandige exploitatie of verkoop van die onderdelen buiten de website.",
      "Voor software, frameworks, open-sourcecomponenten, lettertypen, afbeeldingen, plug-ins, API's en andere onderdelen van derden gelden de licentievoorwaarden van de betreffende rechthebbenden. Deze rechten worden niet door WebBoost Partner overgedragen.",
      "Materialen die door opdrachtgever zijn aangeleverd, blijven eigendom van opdrachtgever of de oorspronkelijke rechthebbende. Opdrachtgever staat ervoor in dat deze materialen rechtmatig mogen worden gebruikt.",
      "Voor zover wettelijk toegestaan stemt opdrachtgever ermee in dat WebBoost Partner het afgeronde project als referentie in het eigen portfolio mag tonen, tenzij partijen vooraf schriftelijk anders overeenkomen. Vertrouwelijke informatie en persoonsgegevens worden daarbij niet zonder geldige grondslag openbaar gemaakt.",
    ],
  },
  {
    title: "Hosting, domeinnaam en onderhoud",
    bullets: [
      "Hosting en domeinnaam vallen niet automatisch binnen de prijs van een websiteproject, tenzij dit uitdrukkelijk schriftelijk is overeengekomen.",
      "Het uitgangspunt is dat opdrachtgever zelf contracthouder is bij de hostingprovider en domeinregistrar en de bijbehorende kosten rechtstreeks aan deze leveranciers betaalt.",
      "WebBoost Partner kan de technische configuratie en inrichting van hosting en domein verzorgen voor zover dit binnen de overeengekomen opdracht valt.",
      "Onderhoud is een afzonderlijke, vrijwillige dienstverlening. De inhoud, prijs, looptijd, inbegrepen werkzaamheden, ondersteuningslimieten en opzegtermijn worden vastgelegd in een afzonderlijke onderhoudsovereenkomst.",
      "Het einde of ontbreken van een onderhoudsovereenkomst heeft geen invloed op de eigendoms- en gebruiksrechten die opdrachtgever na volledige betaling en overdracht van de website heeft verkregen.",
      "Onderhoud omvat uitsluitend de werkzaamheden die uitdrukkelijk in de onderhoudsovereenkomst zijn beschreven. Nieuwe functionaliteiten, uitbreidingen, grote upgrades, migraties en herstel van problemen buiten de overeengekomen onderhoudswerkzaamheden kunnen als meerwerk worden aangeboden.",
      "WebBoost Partner kan geen ononderbroken werking of 100% beschikbaarheid van externe hosting- en infrastructuurdiensten garanderen.",
      "Storingen, wijzigingen, beperkingen of beëindiging van diensten door externe leveranciers kunnen invloed hebben op de website. WebBoost Partner zal zich inspannen om problemen binnen de overeengekomen dienstverlening op te lossen.",
    ],
  },
  {
    title: "Derden en externe diensten",
    paragraphs: [
      "Voor de uitvoering van opdrachten kan gebruik worden gemaakt van diensten, software, API's, hostingplatforms en andere producten van derden.",
      "Kosten voor externe licenties, abonnementen, API-gebruik, betaalde software en andere diensten van derden zijn niet inbegrepen, tenzij schriftelijk anders overeengekomen.",
      "WebBoost Partner informeert opdrachtgever vooraf wanneer voor een opdracht aanvullende externe kosten noodzakelijk zijn. Deze kosten worden alleen na akkoord van opdrachtgever aangegaan of doorberekend.",
      "WebBoost Partner is niet verantwoordelijk voor wijzigingen in voorwaarden, tarieven, beschikbaarheid of functionaliteit van externe leveranciers, voor zover deze buiten de redelijke invloed van WebBoost Partner liggen.",
    ],
  },
  {
    title: "Vertrouwelijkheid",
    paragraphs: [
      "Beide partijen behandelen vertrouwelijke informatie die zij tijdens de uitvoering van de overeenkomst ontvangen zorgvuldig en maken deze niet zonder toestemming openbaar.",
      "Deze verplichting geldt niet wanneer verstrekking noodzakelijk is voor de uitvoering van de overeenkomst, wanneer de informatie al openbaar is of wanneer openbaarmaking op grond van wet of rechterlijk bevel verplicht is.",
    ],
  },
  {
    title: "Aansprakelijkheid",
    bullets: [
      "WebBoost Partner is uitsluitend aansprakelijk voor directe schade die het rechtstreekse gevolg is van een toerekenbare tekortkoming in de uitvoering van de overeenkomst, voor zover deze aansprakelijkheid volgens de wet niet kan worden uitgesloten.",
      "Voor zover wettelijk toegestaan is de aansprakelijkheid per gebeurtenis of samenhangende reeks van gebeurtenissen beperkt tot het bedrag dat opdrachtgever voor de betreffende opdracht aan WebBoost Partner heeft betaald, met een maximum van € 10.000,-.",
      "WebBoost Partner is, voor zover wettelijk toegestaan, niet aansprakelijk voor indirecte schade, waaronder gevolgschade, gederfde winst, gemiste besparingen, verlies van gegevens of schade door bedrijfsstagnatie.",
      "WebBoost Partner is niet aansprakelijk voor schade die ontstaat door onjuiste of onvolledige informatie van opdrachtgever, onjuist gebruik van geleverde diensten of ingrijpen van derden, voor zover deze omstandigheden niet aan WebBoost Partner kunnen worden toegerekend.",
      "De beperkingen in dit artikel gelden niet wanneer schade het gevolg is van opzet of bewuste roekeloosheid van WebBoost Partner, en evenmin voor zover een beperking op grond van dwingend recht niet is toegestaan.",
      "Iedere aanspraak op schadevergoeding dient binnen een redelijke termijn na ontdekking schriftelijk bij WebBoost Partner te worden gemeld, met inachtneming van de wettelijke verjaringstermijnen.",
    ],
  },
  {
    title: "Opschorting, beëindiging en ontbinding",
    bullets: [
      "Opdrachtgever kan een projectopdracht schriftelijk beëindigen. In dat geval vindt afrekening plaats van de reeds uitgevoerde werkzaamheden en de redelijkerwijs gemaakte of aangegane kosten, met inachtneming van de wet en de gemaakte projectafspraken.",
      "Een betalingsregeling voor een websiteproject is geen doorlopend onderhouds- of hostingabonnement. De betalingsverplichtingen volgen uit de overeengekomen projectprijs en het betalingsschema in de offerte.",
      "De gevolgen van voortijdige beëindiging van een project met gespreide betaling worden beoordeeld aan de hand van de overeenkomst, de reeds uitgevoerde werkzaamheden, de gemaakte kosten en de toepasselijke wettelijke regels.",
      "Onderhouds- en hostingovereenkomsten zijn afzonderlijke overeenkomsten. De looptijd, eventuele minimale contractduur en opzegtermijn worden uitsluitend bepaald door de betreffende overeenkomst.",
      "Wanneer een partij wezenlijk tekortschiet in de nakoming van de overeenkomst, mag de andere partij de overeenkomst schriftelijk ontbinden nadat een redelijke termijn is geboden om de tekortkoming te herstellen, tenzij herstel niet mogelijk is of niet kan worden verlangd.",
      "Bij betalingsachterstand, misbruik van geleverde diensten of andere ernstige tekortkomingen mag WebBoost Partner passende maatregelen nemen, waaronder opschorting van werkzaamheden, met inachtneming van de toepasselijke wetgeving.",
    ],
  },
  {
    title: "Overmacht",
    paragraphs: [
      "Bij overmacht kan WebBoost Partner de uitvoering van de overeenkomst opschorten zolang de overmachtssituatie voortduurt.",
      "Onder overmacht vallen omstandigheden buiten de redelijke invloed van WebBoost Partner, zoals storingen bij hosting- en internetproviders, cyberaanvallen, grootschalige netwerkstoringen, uitval van externe software of API's, overheidsmaatregelen en andere onvoorziene omstandigheden waardoor uitvoering redelijkerwijs niet mogelijk is.",
      "Wanneer de overmachtssituatie langer dan 60 dagen duurt, mogen beide partijen de overeenkomst schriftelijk beëindigen voor het deel dat nog niet is uitgevoerd. Reeds uitgevoerde werkzaamheden en gemaakte kosten blijven verschuldigd, voor zover wettelijk toegestaan.",
    ],
  },
  {
    title: "Privacy en AVG",
    privacyLink: true,
    paragraphs: [
      "Op de verwerking van persoonsgegevens door WebBoost Partner is de privacyverklaring van toepassing.",
      "Wanneer WebBoost Partner bij de uitvoering van een opdracht persoonsgegevens verwerkt namens opdrachtgever, leggen partijen de afspraken hierover waar nodig vast in een afzonderlijke verwerkersovereenkomst overeenkomstig artikel 28 AVG.",
    ],
  },
  {
    title: "Toepasselijk recht en geschillen",
    paragraphs: [
      "Op alle overeenkomsten tussen WebBoost Partner en opdrachtgever is Nederlands recht van toepassing.",
      "Partijen proberen geschillen eerst in onderling overleg op te lossen. Wanneer dit niet lukt, wordt het geschil voorgelegd aan de bevoegde rechter in Rotterdam, tenzij dwingende wettelijke bepalingen een andere rechter aanwijzen.",
    ],
  },
  {
    title: "Wijzigingen",
    paragraphs: [
      "WebBoost Partner mag deze algemene voorwaarden wijzigen. De meest actuele versie wordt op deze pagina gepubliceerd.",
      "Wijzigingen gelden voor nieuwe opdrachten vanaf de publicatiedatum. Voor bestaande overeenkomsten blijven de eerder overeengekomen voorwaarden gelden, tenzij partijen schriftelijk anders overeenkomen of een wijziging wettelijk noodzakelijk is.",
      "Wanneer voor een doorlopende overeenkomst een wijziging noodzakelijk is, wordt opdrachtgever daarover tijdig en op passende wijze geïnformeerd. Dwingendrechtelijke regels over wijziging van overeenkomsten blijven van toepassing.",
    ],
  },
];

function Section({
  section,
  index,
}: {
  section: SectionData;
  index: number;
}) {
  return (
    <section className="mb-12">
      <h2 className="font-serif text-2xl sm:text-3xl text-foreground mb-4 pb-3 border-b border-border-subtle">
        {index + 1}. {section.title}
      </h2>

      {section.paragraphs?.map((paragraph, paragraphIndex) => (
        <p
          key={`${index}-p-${paragraphIndex}`}
          className="text-base text-foreground-muted leading-relaxed mb-4 font-sans last:mb-0"
        >
          {paragraph}
          {section.privacyLink && paragraphIndex === 0 && (
            <>
              {" "}
              De{" "}
              <a
                href="/privacy"
                className="text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand transition-colors font-medium"
              >
                privacyverklaring
              </a>{" "}
              is op de website beschikbaar.
            </>
          )}
        </p>
      ))}

      {section.bullets && (
        <ul className="space-y-3 text-base text-foreground-muted leading-relaxed font-sans pl-2">
          {section.bullets.map((item, itemIndex) => (
            <li
              key={`${index}-b-${itemIndex}`}
              className="flex items-start gap-3"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default function VoorwaardenPage() {
  return (
    <>
      <section className="bg-background pt-32 pb-16 lg:pt-40 lg:pb-20">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <h1 className="font-serif text-5xl sm:text-6xl text-foreground leading-[1.05] tracking-tight mb-6">
            <span className="block">
              Algemene{" "}
              <span className="text-brand italic">voorwaarden</span>
            </span>
          </h1>

          <p className="text-lg leading-relaxed text-foreground-muted font-sans max-w-2xl">
            Deze algemene voorwaarden zijn van toepassing op zakelijke
            opdrachten tussen WebBoost Partner en opdrachtgevers die handelen
            in de uitoefening van een beroep of bedrijf.
          </p>

          <p className="text-sm text-foreground-muted font-sans mt-5">
            Laatst bijgewerkt:{" "}
            <strong className="text-foreground font-semibold">
              17-12-2026
            </strong>
          </p>
        </div>
      </section>

      <section className="bg-background-secondary py-16 sm:py-24 border-t border-border-subtle">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          {sections.map((section, index) => (
            <Section
              key={section.title}
              section={section}
              index={index}
            />
          ))}

          <div className="pt-8 border-t border-border-subtle mt-16">
            <p className="text-sm text-foreground-muted leading-relaxed font-sans">
              WebBoost Partner &middot; info@webboostpartner.nl
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
