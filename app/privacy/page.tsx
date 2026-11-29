import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacyverklaring | WebBoost Partner",
  description:
    "Lees hoe WebBoost Partner omgaat met uw persoonsgegevens, contactaanvragen, cookies en uw privacyrechten.",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-background pt-32 pb-16 lg:pt-40 lg:pb-20">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <h1 className="font-serif text-5xl sm:text-6xl text-foreground leading-[1.05] tracking-tight mb-6">
            <span className="block">
              <span className="text-brand italic">Privacy</span>verklaring
            </span>
          </h1>
          <p className="text-lg leading-relaxed text-foreground-muted font-sans max-w-2xl">
            Laatst bijgewerkt:{" "}
            <strong className="text-foreground font-semibold">
              29-11-2026
            </strong>
            . WebBoost Partner respecteert uw privacy en gaat zorgvuldig om met
            uw persoonsgegevens. In deze verklaring leest u welke gegevens ik
            verwerk, waarom ik dat doe en welke rechten u heeft.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="bg-background-secondary py-16 sm:py-24 border-t border-border-subtle">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          {/* 1. Wie ben ik? */}
          <div className="mb-12">
            <h2 className="font-serif text-2xl sm:text-3xl text-foreground mb-4 pb-3 border-b border-border-subtle">
              1. Wie ben ik?
            </h2>
            <p className="text-base text-foreground-muted leading-relaxed mb-4 font-sans">
              WebBoost Partner is een eenmanszaak gevestigd aan de Neeltje
              Griffijnstraat 12, 3065 KD Rotterdam. Ik ben verantwoordelijk
              voor de verwerking van persoonsgegevens zoals beschreven in deze
              privacyverklaring.
            </p>
            <p className="text-base text-foreground-muted leading-relaxed font-sans">
              <strong className="text-foreground font-semibold">
                Contact:
              </strong>{" "}
              <a
                href="mailto:info@webboostpartner.nl"
                className="text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand transition-colors font-medium"
              >
                info@webboostpartner.nl
              </a>{" "}
              &middot; 06-42628242
            </p>
          </div>

          {/* 2. Welke gegevens verwerk ik? */}
          <div className="mb-12">
            <h2 className="font-serif text-2xl sm:text-3xl text-foreground mb-4 pb-3 border-b border-border-subtle">
              2. Welke gegevens verwerk ik?
            </h2>
            <p className="text-base text-foreground-muted leading-relaxed mb-4 font-sans">
              Ik verwerk alleen persoonsgegevens die nodig zijn voor het
              beantwoorden van aanvragen, het uitvoeren van opdrachten en het
              functioneren en beveiligen van mijn website. Afhankelijk van uw
              contact met mij kan het gaan om:
            </p>
            <ul className="space-y-3 text-base text-foreground-muted leading-relaxed font-sans pl-2">
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
                <span>
                  <strong className="text-foreground font-semibold">
                    Contactgegevens:
                  </strong>{" "}
                  uw naam, e-mailadres, telefoonnummer en bedrijfsnaam. Het
                  telefoonnummer en de bedrijfsnaam zijn niet verplicht in het
                  contactformulier.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
                <span>
                  <strong className="text-foreground font-semibold">
                    Website- en aanvraaggegevens:
                  </strong>{" "}
                  het adres van uw website, uw bericht of toelichting en uw
                  voorkeur voor bijvoorbeeld een website-analyse, offerte of
                  adviesgesprek.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
                <span>
                  <strong className="text-foreground font-semibold">
                    Communicatie:
                  </strong>{" "}
                  berichten die u mij toestuurt via het contactformulier,
                  e-mail of telefoon en eventuele vervolgcommunicatie over uw
                  aanvraag of opdracht.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
                <span>
                  <strong className="text-foreground font-semibold">
                    Herkomstgegevens:
                  </strong>{" "}
                  informatie die u vrijwillig invult over hoe u WebBoost
                  Partner heeft gevonden. Ook kan de website een aanvraagbron
                  registreren die via de gebruikte link wordt meegestuurd.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
                <span>
                  <strong className="text-foreground font-semibold">
                    Technische gegevens:
                  </strong>{" "}
                  gegevens die nodig kunnen zijn voor het functioneren en
                  beveiligen van de website, zoals IP-adres, browsertype,
                  bezochte pagina&apos;s en technische verbindingsgegevens.
                  Wanneer u toestemming geeft voor statistieken, kunnen
                  aanvullende gegevens via Google Analytics worden verwerkt.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
                <span>
                  <strong className="text-foreground font-semibold">
                    Opdrachtgegevens:
                  </strong>{" "}
                  informatie die u tijdens een project aanlevert, zoals
                  teksten, afbeeldingen, logo&apos;s en andere gegevens die
                  nodig zijn om uw website te realiseren.
                </span>
              </li>
            </ul>
          </div>

          {/* 3. Waarom verwerk ik uw gegevens? */}
          <div className="mb-12">
            <h2 className="font-serif text-2xl sm:text-3xl text-foreground mb-4 pb-3 border-b border-border-subtle">
              3. Waarom verwerk ik uw gegevens?
            </h2>
            <p className="text-base text-foreground-muted leading-relaxed mb-4 font-sans">
              Ik gebruik uw persoonsgegevens uitsluitend voor doelen die
              verband houden met mijn dienstverlening en de werking van de
              website:
            </p>
            <ul className="space-y-3 text-base text-foreground-muted leading-relaxed font-sans pl-2">
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
                <span>Het beantwoorden van uw vragen en aanvragen.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
                <span>
                  Het opstellen van offertes en het uitvoeren van opdrachten.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
                <span>
                  Het onderhouden van contact over uw aanvraag of opdracht en
                  het verlenen van nazorg.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
                <span>
                  Het analyseren en verbeteren van de website en mijn
                  dienstverlening, voor zover dit is toegestaan.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
                <span>
                  Het beveiligen van de website en het voorkomen van misbruik.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
                <span>
                  Het voldoen aan wettelijke verplichtingen, zoals de fiscale
                  administratie.
                </span>
              </li>
            </ul>
          </div>

          {/* 4. Rechtsgrondslag */}
          <div className="mb-12">
            <h2 className="font-serif text-2xl sm:text-3xl text-foreground mb-4 pb-3 border-b border-border-subtle">
              4. Rechtsgrondslag
            </h2>
            <p className="text-base text-foreground-muted leading-relaxed mb-4 font-sans">
              Ik verwerk uw persoonsgegevens alleen wanneer daarvoor een
              geldige rechtsgrondslag uit de Algemene Verordening
              Gegevensbescherming (AVG) bestaat. Dit kan zijn:
            </p>
            <ul className="space-y-3 text-base text-foreground-muted leading-relaxed font-sans pl-2">
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
                <span>
                  <strong className="text-foreground font-semibold">
                    Uitvoering van een overeenkomst of voorbereidende
                    werkzaamheden:
                  </strong>{" "}
                  bijvoorbeeld wanneer u een offerte aanvraagt of een opdracht
                  met mij aangaat.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
                <span>
                  <strong className="text-foreground font-semibold">
                    Wettelijke verplichting:
                  </strong>{" "}
                  bijvoorbeeld voor het bewaren van gegevens die nodig zijn
                  voor mijn fiscale administratie.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
                <span>
                  <strong className="text-foreground font-semibold">
                    Gerechtvaardigd belang:
                  </strong>{" "}
                  bijvoorbeeld voor het beveiligen van de website, het
                  beantwoorden van zakelijke correspondentie en het verbeteren
                  van mijn dienstverlening, voor zover mijn belangen zwaarder
                  wegen dan uw privacybelangen.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
                <span>
                  <strong className="text-foreground font-semibold">
                    Toestemming:
                  </strong>{" "}
                  bijvoorbeeld voor het plaatsen van niet-noodzakelijke
                  analytische cookies en het verzamelen van statistieken
                  waarvoor toestemming vereist is. U kunt uw toestemming
                  intrekken.
                </span>
              </li>
            </ul>
          </div>

          {/* 5. Bewaartermijn */}
          <div className="mb-12">
            <h2 className="font-serif text-2xl sm:text-3xl text-foreground mb-4 pb-3 border-b border-border-subtle">
              5. Bewaartermijn
            </h2>
            <p className="text-base text-foreground-muted leading-relaxed mb-4 font-sans">
              Ik bewaar uw persoonsgegevens niet langer dan noodzakelijk is
              voor het doel waarvoor ze zijn verzameld. Daarbij hanteer ik de
              volgende uitgangspunten:
            </p>
            <ul className="space-y-3 text-base text-foreground-muted leading-relaxed font-sans pl-2">
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
                <span>
                  <strong className="text-foreground font-semibold">
                    Aanvragen, offertes en correspondentie:
                  </strong>{" "}
                  in beginsel maximaal 2 jaar na het laatste contact, tenzij
                  een langere bewaartermijn noodzakelijk is voor een lopende
                  opdracht, een geschil of een wettelijke verplichting.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
                <span>
                  <strong className="text-foreground font-semibold">
                    Financiële administratie:
                  </strong>{" "}
                  de gegevens die onder de fiscale bewaarplicht vallen, bewaar
                  ik in principe 7 jaar, conform de wettelijke termijn.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
                <span>
                  <strong className="text-foreground font-semibold">
                    Opdrachtgegevens:
                  </strong>{" "}
                  deze bewaar ik zolang dat nodig is voor de uitvoering,
                  afronding en eventuele nazorg van de opdracht en voor zover
                  wettelijke verplichtingen dat vereisen.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
                <span>
                  <strong className="text-foreground font-semibold">
                    Analyticsgegevens:
                  </strong>{" "}
                  de bewaartermijn is afhankelijk van de instellingen van de
                  gebruikte analysedienst.
                </span>
              </li>
            </ul>
            <p className="text-base text-foreground-muted leading-relaxed mt-4 font-sans">
              Wanneer gegevens niet meer nodig zijn, verwijder ik deze of
              anonimiseer ik ze. Een verzoek tot verwijdering betekent niet
              automatisch dat ik gegevens kan verwijderen die ik wettelijk
              verplicht ben te bewaren.
            </p>
          </div>

          {/* 6. Delen met derden */}
          <div className="mb-12">
            <h2 className="font-serif text-2xl sm:text-3xl text-foreground mb-4 pb-3 border-b border-border-subtle">
              6. Delen met derden
            </h2>
            <p className="text-base text-foreground-muted leading-relaxed mb-4 font-sans">
              Ik verkoop uw persoonsgegevens niet aan derden. Wel maak ik
              gebruik van dienstverleners die bepaalde gegevens verwerken
              wanneer dat nodig is voor mijn website en dienstverlening:
            </p>
            <ul className="space-y-3 text-base text-foreground-muted leading-relaxed font-sans pl-2">
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
                <span>
                  <strong className="text-foreground font-semibold">
                    Vercel:
                  </strong>{" "}
                  voor de hosting en technische werking van mijn website.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
                <span>
                  <strong className="text-foreground font-semibold">
                    Resend:
                  </strong>{" "}
                  voor het verwerken en verzenden van berichten die via het
                  contactformulier worden ingediend. Uw aanvraag wordt per
                  e-mail naar info@webboostpartner.nl verzonden. Het
                  e-mailadres dat u invult, wordt gebruikt als antwoordadres.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
                <span>
                  <strong className="text-foreground font-semibold">
                    Google Tag Manager en Google Analytics:
                  </strong>{" "}
                  voor het beheren van meetinstrumenten en het verzamelen van
                  websitegegevens wanneer de betreffende diensten actief zijn
                  en u daarvoor toestemming heeft gegeven.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
                <span>
                  <strong className="text-foreground font-semibold">
                    Overheidsinstanties:
                  </strong>{" "}
                  wanneer ik daartoe wettelijk verplicht ben, bijvoorbeeld op
                  verzoek van de Belastingdienst.
                </span>
              </li>
            </ul>
            <p className="text-base text-foreground-muted leading-relaxed mt-4 font-sans">
              Met dienstverleners die namens mij persoonsgegevens verwerken,
              worden waar vereist afspraken gemaakt over de bescherming van
              deze gegevens. Afhankelijk van de gebruikte dienst en de
              technische instellingen kan verwerking buiten de Europese
              Economische Ruimte plaatsvinden. In dat geval moet deze
              verwerking voldoen aan de wettelijke vereisten voor
              internationale doorgifte van persoonsgegevens.
            </p>
            <p className="text-base text-foreground-muted leading-relaxed mt-4 font-sans">
              Via het contactformulier worden aanvragen per e-mail verzonden.
              De contactformulierroute slaat de inhoud van uw aanvraag niet op
              in een eigen database.
            </p>
          </div>

          {/* 7. Beveiliging */}
          <div className="mb-12">
            <h2 className="font-serif text-2xl sm:text-3xl text-foreground mb-4 pb-3 border-b border-border-subtle">
              7. Beveiliging
            </h2>
            <p className="text-base text-foreground-muted leading-relaxed mb-4 font-sans">
              Ik neem passende technische en organisatorische maatregelen om
              uw persoonsgegevens te beschermen tegen verlies, onbevoegde
              toegang, misbruik of ongewenste wijziging. De website maakt
              gebruik van een beveiligde HTTPS-verbinding. Daarnaast maak ik
              gebruik van dienstverleners die nodig zijn voor de hosting en
              verwerking van berichten.
            </p>
            <p className="text-base text-foreground-muted leading-relaxed font-sans">
              Ondanks deze maatregelen kan geen enkele gegevensoverdracht via
              internet of digitale opslag volledige veiligheid garanderen.
              Heeft u het vermoeden dat uw gegevens niet goed zijn beveiligd?
              Neem dan contact met mij op.
            </p>
          </div>

          {/* 8. Uw rechten */}
          <div className="mb-12">
            <h2 className="font-serif text-2xl sm:text-3xl text-foreground mb-4 pb-3 border-b border-border-subtle">
              8. Uw rechten
            </h2>
            <p className="text-base text-foreground-muted leading-relaxed mb-4 font-sans">
              Op grond van de Algemene Verordening Gegevensbescherming (AVG)
              heeft u verschillende rechten met betrekking tot uw
              persoonsgegevens:
            </p>
            <ul className="space-y-3 text-base text-foreground-muted leading-relaxed font-sans pl-2">
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
                <span>
                  <strong className="text-foreground font-semibold">
                    Recht op inzage:
                  </strong>{" "}
                  u mag opvragen welke persoonsgegevens ik van u verwerk.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
                <span>
                  <strong className="text-foreground font-semibold">
                    Recht op correctie:
                  </strong>{" "}
                  u mag onjuiste of onvolledige gegevens laten aanpassen.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
                <span>
                  <strong className="text-foreground font-semibold">
                    Recht op verwijdering:
                  </strong>{" "}
                  u mag verzoeken om verwijdering van uw persoonsgegevens,
                  voor zover ik deze niet wettelijk hoef te bewaren.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
                <span>
                  <strong className="text-foreground font-semibold">
                    Recht op beperking:
                  </strong>{" "}
                  u mag in bepaalde situaties verzoeken om de verwerking van
                  uw gegevens tijdelijk te beperken.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
                <span>
                  <strong className="text-foreground font-semibold">
                    Recht op dataportabiliteit:
                  </strong>{" "}
                  u mag uw gegevens in een gestructureerd en gangbaar digitaal
                  formaat ontvangen, wanneer dit recht van toepassing is.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
                <span>
                  <strong className="text-foreground font-semibold">
                    Recht van bezwaar:
                  </strong>{" "}
                  u mag bezwaar maken tegen bepaalde verwerkingen op basis van
                  een gerechtvaardigd belang.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2.5 shrink-0" />
                <span>
                  <strong className="text-foreground font-semibold">
                    Recht om toestemming in te trekken:
                  </strong>{" "}
                  wanneer een verwerking op uw toestemming is gebaseerd, kunt
                  u deze toestemming op ieder moment intrekken. Dit heeft geen
                  terugwerkende kracht.
                </span>
              </li>
            </ul>
            <p className="text-base text-foreground-muted leading-relaxed mt-6 font-sans">
              U kunt uw verzoek indienen via{" "}
              <a
                href="mailto:info@webboostpartner.nl"
                className="text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand transition-colors font-medium"
              >
                info@webboostpartner.nl
              </a>
              . Om misbruik te voorkomen, kan ik u vragen uw identiteit te
              bevestigen. Ik reageer in principe binnen één maand. In
              uitzonderlijke gevallen kan deze termijn volgens de AVG met
              maximaal twee maanden worden verlengd. Als dat nodig is, informeer
              ik u daarover.
            </p>
          </div>

          {/* 9. Klachten */}
          <div className="mb-12">
            <h2 className="font-serif text-2xl sm:text-3xl text-foreground mb-4 pb-3 border-b border-border-subtle">
              9. Klachten
            </h2>
            <p className="text-base text-foreground-muted leading-relaxed mb-4 font-sans">
              Heeft u een klacht over de manier waarop ik met uw
              persoonsgegevens omga? Neem dan eerst contact met mij op, zodat
              ik kan proberen het probleem op te lossen.
            </p>
            <p className="text-base text-foreground-muted leading-relaxed font-sans">
              U heeft daarnaast het recht om een klacht in te dienen bij de
              Autoriteit Persoonsgegevens. Meer informatie vindt u op{" "}
              <a
                href="https://autoriteitpersoonsgegevens.nl"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand transition-colors font-medium"
              >
                autoriteitpersoonsgegevens.nl
              </a>
              .
            </p>
          </div>

          {/* 10. Wijzigingen */}
          <div className="mb-12">
            <h2 className="font-serif text-2xl sm:text-3xl text-foreground mb-4 pb-3 border-b border-border-subtle">
              10. Wijzigingen
            </h2>
            <p className="text-base text-foreground-muted leading-relaxed mb-4 font-sans">
              Ik kan deze privacyverklaring aanpassen wanneer mijn
              dienstverlening, website of de wet- en regelgeving daarom vraagt.
              De meest actuele versie staat altijd op deze pagina. Bovenaan de
              verklaring vindt u de datum waarop deze voor het laatst is
              bijgewerkt.
            </p>
          </div>

          {/* Contactgegevens */}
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
