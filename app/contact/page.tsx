import { Suspense } from "react";
import ContactForm from "@/components/ContactForm";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | WebBoost Partner Rotterdam",
  description:
    "Neem contact op met Ron van WebBoost Partner. Bespreek uw plannen voor een nieuwe website, websiteverbetering of overstap naar Next.js. Persoonlijk advies en duidelijke afspraken.",
  alternates: { canonical: "/contact" },
};

interface ContactCardProps {
  icon: React.ComponentType<{
    size: number;
    strokeWidth?: number;
    className?: string;
  }>;
  label: string;
  children: React.ReactNode;
}

function ContactCard({ icon: Icon, label, children }: ContactCardProps) {
  return (
    <div className="bg-background border border-border-subtle p-6 rounded-sm">
      <div className="flex items-start gap-4">
        <div className="w-11 h-11 grid place-items-center bg-brand/10 text-brand rounded-full shrink-0">
          <Icon size={21} strokeWidth={1.8} />
        </div>

        <div className="min-w-0">
          <p className="font-sans text-sm text-foreground-muted mb-1.5">
            {label}
          </p>
          <div className="text-foreground font-sans">{children}</div>
        </div>
      </div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-background pt-32 pb-20 lg:pt-40 lg:pb-24">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <p className="font-sans text-sm text-brand font-medium mb-5">
            Contact
          </p>

          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl text-foreground leading-[1.05] tracking-tight mb-8">
            Laten we uw plannen{" "}
            <span className="text-brand italic">bespreken.</span>
          </h1>

          <p className="text-lg sm:text-xl max-w-3xl leading-relaxed text-foreground-muted font-sans">
            Heeft u een nieuwe website nodig, wilt u uw bestaande website
            verbeteren of overweegt u een overstap naar Next.js? Vertel mij
            wat u voor ogen heeft. Ik denk met u mee en geef u eerlijk advies
            over de mogelijkheden en de kosten.
          </p>
        </div>
      </section>

      {/* Contactgegevens en formulier */}
      <section className="bg-background-secondary py-20 sm:py-24 border-t border-border-subtle">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Contactgegevens */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h2 className="font-serif text-3xl text-foreground mb-4">
                Persoonlijk contact
              </h2>

              <p className="text-foreground-muted font-sans leading-relaxed">
                U heeft rechtstreeks contact met mij. U kunt uw vraag
                hieronder sturen, maar natuurlijk ook bellen of mailen.
              </p>
            </div>

            <div className="space-y-4">
              <ContactCard icon={Phone} label="Telefoon">
                <a
                  href="tel:+31642628242"
                  className="hover:text-brand font-medium transition-colors text-lg"
                  data-testid="contact-phone"
                >
                  06-42628242
                </a>
              </ContactCard>

              <ContactCard icon={Mail} label="E-mail">
                <a
                  href="mailto:info@webboostpartner.nl"
                  className="hover:text-brand font-medium break-all transition-colors text-lg"
                  data-testid="contact-email"
                >
                  info@webboostpartner.nl
                </a>
              </ContactCard>

              <ContactCard icon={MapPin} label="Rotterdam en omgeving">
                <span className="font-medium text-lg">Rotterdam</span>

                <p className="text-sm text-foreground-muted mt-2 leading-relaxed">
                  Ik werk voor ondernemers in Rotterdam en omliggende
                  plaatsen, waaronder Capelle aan den IJssel, Krimpen aan
                  den IJssel, Ridderkerk, Barendrecht en Schiedam.
                </p>
              </ContactCard>

              <ContactCard icon={Clock} label="Reactietijd">
                <span className="font-medium text-lg">
                  Binnen 24 tot 48 uur
                </span>

                <p className="text-sm text-foreground-muted mt-2 leading-relaxed">
                  U ontvangt persoonlijk antwoord op uw bericht. Geen
                  standaardreactie, maar een antwoord dat aansluit op uw
                  vraag.
                </p>
              </ContactCard>
            </div>
          </div>

          {/* Contactformulier */}
          <div className="lg:col-span-3">
            <Suspense
              fallback={
                <div className="bg-background border border-border-subtle p-8 rounded-sm">
                  <p className="font-sans text-sm text-foreground-muted">
                    Het contactformulier wordt geladen...
                  </p>
                </div>
              }
            >
              <ContactForm />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
