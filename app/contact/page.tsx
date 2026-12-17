import { Suspense, type ComponentType, type ReactNode } from "react";
import ContactForm from "@/components/ContactForm";
import {
  ArrowRight,
  Clock3,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | WebBoost Partner Rotterdam",
  description:
    "Bespreek uw plannen voor een nieuwe website, websiteverbetering of overstap naar Next.js. U krijgt persoonlijk advies en duidelijkheid over de mogelijkheden en kosten.",
  alternates: { canonical: "/contact" },
};

interface ContactCardProps {
  icon: ComponentType<{
    size?: number;
    strokeWidth?: number;
    className?: string;
  }>;
  label: string;
  children: ReactNode;
}

function ContactCard({ icon: Icon, label, children }: ContactCardProps) {
  return (
    <div className="rounded-sm border border-border-subtle bg-background p-5 sm:p-6">
      <div className="flex items-start gap-4">
        <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand/10 text-brand">
          <Icon size={20} strokeWidth={1.7} />
        </div>

        <div className="min-w-0">
          <p className="mb-1.5 font-sans text-xs font-medium uppercase tracking-[0.12em] text-foreground-muted">
            {label}
          </p>

          <div className="font-sans text-foreground">{children}</div>
        </div>
      </div>
    </div>
  );
}

const steps = [
  {
    number: "01",
    title: "U vertelt uw plannen",
    description:
      "U stuurt uw bericht via het formulier. Een korte omschrijving is voldoende om te beginnen.",
  },
  {
    number: "02",
    title: "U ontvangt persoonlijk antwoord",
    description:
      "Ik lees uw aanvraag zelf en reageer binnen 1 tot 2 werkdagen. Geen standaardreactie, maar een antwoord op uw vraag.",
  },
  {
    number: "03",
    title: "We bespreken de mogelijkheden",
    description:
      "We kijken samen welke aanpak bij uw bedrijf past. U krijgt duidelijkheid over de mogelijkheden en de kosten, zonder verplichtingen.",
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-background pb-16 pt-32 sm:pb-20 lg:pt-40">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-6 lg:grid-cols-12 lg:items-end lg:gap-16 lg:px-10 2xl:px-12">
          <div className="lg:col-span-8">
            <p className="mb-6 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              Contact · WebBoost Partner
            </p>

            <h1 className="max-w-5xl font-serif text-5xl leading-[1.06] tracking-tight text-foreground sm:text-6xl lg:text-7xl xl:text-[5.5rem]">
              Vertel mij wat u{" "}
              <span className="italic text-brand">voor ogen heeft.</span>
            </h1>

            <p className="mt-8 max-w-3xl font-sans text-lg leading-relaxed text-foreground-muted sm:text-xl">
              Wilt u een nieuwe website laten maken, uw huidige website
              verbeteren of overstappen naar Next.js? Of weet u nog niet
              precies wat uw bedrijf nodig heeft? Dan denk ik graag met u mee.
              U krijgt eerlijk advies over de mogelijkheden en de bijbehorende
              kosten.
            </p>
          </div>

          <div className="border-l border-border-subtle pl-6 lg:col-span-4 lg:mb-2 lg:pl-8">
            <p className="font-serif text-2xl leading-snug text-foreground sm:text-3xl">
              Rechtstreeks contact.
              <span className="mt-1 block italic text-brand">
                Persoonlijk advies.
              </span>
            </p>

            <p className="mt-4 max-w-sm font-sans text-sm leading-relaxed text-foreground-muted">
              U heeft direct contact met mij. Ik denk met u mee en geef u
              duidelijkheid over een passende vervolgstap.
            </p>

            <Link
              href="#contactformulier"
              className="mt-6 inline-flex items-center gap-2 font-sans text-sm font-semibold text-brand transition-colors hover:text-brand-hover"
            >
              Stuur mij uw bericht
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* Contactgegevens en formulier */}
      <section
        id="contactformulier"
        className="scroll-mt-24 border-t border-border-subtle bg-background-secondary py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto grid max-w-[1600px] gap-12 px-6 lg:grid-cols-12 lg:gap-14 lg:px-10 2xl:px-12">
          {/* Contactgegevens */}
          <aside className="lg:col-span-4">
            <div className="max-w-xl lg:sticky lg:top-28">
              <p className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-brand">
                Rechtstreeks contact
              </p>

              <h2 className="font-serif text-3xl leading-tight text-foreground sm:text-4xl">
                Ik help u graag verder.
              </h2>

              <p className="mt-5 font-sans leading-relaxed text-foreground-muted">
                U kunt bellen, mailen of uw bericht via het formulier sturen.
                Ik lees uw aanvraag persoonlijk en reageer binnen 1 tot 2
                werkdagen.
              </p>

              <div className="mt-8 space-y-4">
                <ContactCard icon={Phone} label="Telefoon">
                  <a
                    href="tel:+31642628242"
                    className="text-lg font-medium transition-colors hover:text-brand"
                    data-testid="contact-phone"
                  >
                    06-42628242
                  </a>
                </ContactCard>

                <ContactCard icon={Mail} label="E-mail">
                  <a
                    href="mailto:info@webboostpartner.nl"
                    className="break-all text-lg font-medium transition-colors hover:text-brand"
                    data-testid="contact-email"
                  >
                    info@webboostpartner.nl
                  </a>
                </ContactCard>

                <ContactCard icon={MapPin} label="Werkgebied">
                  <span className="text-lg font-medium">Rotterdam en omgeving</span>

                  <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
                    Onder andere Capelle aan den IJssel, Krimpen aan den
                    IJssel, Ridderkerk, Barendrecht en Schiedam. Voor
                    ondernemers elders in Nederland werk ik meestal online.
                  </p>
                </ContactCard>

                <ContactCard icon={Clock3} label="Reactietijd">
                  <span className="text-lg font-medium">
                    Binnen 1 tot 2 werkdagen
                  </span>

                  <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
                    U ontvangt persoonlijk antwoord dat aansluit op uw vraag.
                  </p>
                </ContactCard>
              </div>

              <p className="mt-7 border-l-2 border-brand/30 pl-4 font-sans text-sm leading-relaxed text-foreground-muted">
                Liever eerst rustig bekijken wat ik voor uw bedrijf kan
                betekenen? Bekijk dan ook mijn{" "}
                <Link
                  href="/pakketten"
                  className="font-medium text-brand underline decoration-brand/30 underline-offset-4 transition-colors hover:text-brand-hover"
                >
                  websitepakketten
                </Link>
                .
              </p>
            </div>
          </aside>

          {/* Contactformulier */}
          <div className="lg:col-span-8">
            <Suspense
              fallback={
                <div className="rounded-sm border border-border-subtle bg-background p-8">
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

      {/* Vervolgstappen */}
      <section className="bg-background py-20 sm:py-24">
        <div className="mx-auto max-w-[1600px] px-6 lg:px-10 2xl:px-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <p className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-brand">
                Na uw bericht
              </p>

              <h2 className="font-serif text-3xl leading-tight text-foreground sm:text-4xl">
                Zo gaat het verder.
              </h2>

              <p className="mt-5 max-w-md font-sans leading-relaxed text-foreground-muted">
                U weet vooraf wat u kunt verwachten. Geen ingewikkelde
                procedure, maar persoonlijk contact en duidelijke afspraken.
              </p>
            </div>

            <div className="grid gap-8 sm:grid-cols-3 lg:col-span-8">
              {steps.map((step) => (
                <div
                  key={step.number}
                  className="border-t border-border-subtle pt-5"
                >
                  <span className="font-sans text-xs font-semibold tracking-[0.16em] text-brand">
                    {step.number}
                  </span>

                  <h3 className="mt-5 font-serif text-xl leading-snug text-foreground">
                    {step.title}
                  </h3>

                  <p className="mt-3 font-sans text-sm leading-relaxed text-foreground-muted">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
