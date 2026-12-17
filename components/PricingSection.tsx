"use client";

import Link from "next/link";
import {
  Check,
  Zap,
  TrendingUp,
  Star,
  Layers,
  ArrowRight,
} from "lucide-react";

interface PricingPackage {
  id: string;
  name: string;
  price: string;
  priceIncl: string;
  icon: React.ReactNode;
  forWho: string;
  promise: string;
  inheritFrom?: string;
  features: string[];
  highlighted?: boolean;
  hostingIncluded?: boolean;
}

interface PricingSectionProps {
  compact?: boolean;
}

const packages: PricingPackage[] = [
  {
    id: "starter",
    name: "Starter",
    price: "€ 1.950",
    priceIncl: "€ 2.359,50",
    icon: <Zap size={26} strokeWidth={1.5} />,
    forWho: "Voor zzp'ers en starters die professioneel online willen beginnen.",
    promise:
      "Een overzichtelijke website waarmee klanten zien wie u bent, wat u doet en hoe ze u bereiken.",
    features: [
      "3 tot 5 pagina's",
      "Ontwerp op maat",
      "Technische basis voor Google",
      "Contactformulier",
      "Google Analytics 4",
    ],
  },
  {
    id: "professional",
    name: "Professional",
    price: "€ 3.495",
    priceIncl: "€ 4.228,95",
    icon: <TrendingUp size={26} strokeWidth={1.5} />,
    forWho:
      "Voor mkb-ondernemers die hun diensten en werkgebied uitgebreider willen presenteren.",
    promise:
      "Meer ruimte om uw diensten onder de aandacht te brengen en regionale klanten te bereiken.",
    inheritFrom: "Starter",
    highlighted: true,
    hostingIncluded: true,
    features: [
      "Tot 10 pagina's",
      "Aparte pagina's voor diensten of doelgroepen",
      "Lokale SEO voor Rotterdam",
      "Blog- of nieuwsmodule",
      "Duidelijke routes naar contact",
      "WhatsApp-knop",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    price: "€ 5.495",
    priceIncl: "€ 6.648,95",
    icon: <Star size={26} strokeWidth={1.5} />,
    forWho:
      "Voor gevestigde bedrijven die meer mogelijkheden en maatwerk nodig hebben.",
    promise:
      "Een uitgebreider platform dat aansluit op uw bedrijfsprocessen en verdere groei.",
    inheritFrom: "Professional",
    hostingIncluded: true,
    features: [
      "10 tot 20 pagina's",
      "Uitgebreid maatwerkplatform",
      "Extra aandacht voor gebruiksgemak en aanvragen",
      "Vloeiende animaties",
      "Mogelijke koppeling met CRM of boekingssysteem",
      "SEO-strategie bij oplevering",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: "Vanaf € 7.995",
    priceIncl: "Vanaf € 9.673,95",
    icon: <Layers size={26} strokeWidth={1.5} />,
    forWho:
      "Voor organisaties met uitgebreide digitale wensen en complexe processen.",
    promise:
      "Een oplossing op maat die aansluit op uw systemen, klanten en manier van werken.",
    inheritFrom: "Premium",
    hostingIncluded: true,
    features: [
      "Projectstrategie en maatwerk",
      "Aparte omgeving om inhoud te beheren",
      "Webshop of klantomgeving",
      "Koppelingen met andere systemen",
      "Mogelijkheden voor grote productcatalogi",
      "Nazorg en support volgens afspraak",
    ],
  },
];

export default function PricingSection({
  compact = false,
}: PricingSectionProps) {
  return (
    <section
      id="websitepakketten"
      aria-labelledby="websitepakketten-titel"
      className={`py-20 sm:py-24 lg:py-28 ${
        compact ? "bg-transparent" : "bg-background-secondary"
      }`}
    >
      <div className="mx-auto max-w-[1600px] px-6 lg:px-10 xl:px-14">
        {!compact && (
          <div className="mb-14 max-w-3xl lg:mb-16">
            <p className="mb-4 font-sans text-sm font-medium text-brand">
              Websitepakketten
            </p>

            <h2
              id="websitepakketten-titel"
              className="mb-6 font-serif text-4xl leading-tight tracking-tight text-foreground sm:text-5xl"
            >
              Een website die past bij uw onderneming.
            </h2>

            <p className="max-w-2xl font-sans text-lg leading-relaxed text-foreground-muted">
              Bekijk de mogelijkheden en ontdek welk pakket aansluit op uw
              onderneming. U ontvangt vooraf een duidelijke offerte met een
              vaste projectprijs.
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 xl:grid-cols-4 xl:gap-6">
          {packages.map((pkg) => (
            <article
              key={pkg.id}
              id={`pakket-${pkg.id}`}
              aria-labelledby={`pakket-${pkg.id}-titel`}
              className={`relative flex scroll-mt-28 flex-col border p-7 transition-all duration-300 sm:p-8 ${
                pkg.highlighted
                  ? "border-brand bg-brand text-white shadow-soft"
                  : "border-border-subtle bg-background text-foreground hover:border-brand/40 hover:shadow-soft"
              }`}
            >
              <div
                aria-hidden="true"
                className={`mb-7 ${
                  pkg.highlighted ? "text-emerald-200" : "text-brand"
                }`}
              >
                {pkg.icon}
              </div>

              <h3
                id={`pakket-${pkg.id}-titel`}
                className={`mb-4 font-serif text-2xl ${
                  pkg.highlighted ? "text-white" : "text-foreground"
                }`}
              >
                {pkg.name}
              </h3>

              <div className="mb-7">
                <p
                  className={`font-serif text-[clamp(1.9rem,2.4vw,2.5rem)] leading-tight tracking-tight ${
                    pkg.highlighted ? "text-white" : "text-foreground"
                  }`}
                >
                  {pkg.price}
                </p>

                <p
                  className={`mt-2 font-sans text-xs ${
                    pkg.highlighted
                      ? "text-white/70"
                      : "text-foreground-muted"
                  }`}
                >
                  {pkg.priceIncl} incl. 21% btw
                </p>
              </div>

              <div
                className={`mb-6 border-y py-5 ${
                  pkg.highlighted
                    ? "border-white/20"
                    : "border-border-subtle"
                }`}
              >
                <p
                  className={`mb-2 font-sans text-xs font-semibold uppercase tracking-[0.12em] ${
                    pkg.highlighted
                      ? "text-emerald-200"
                      : "text-foreground-muted"
                  }`}
                >
                  Voor wie?
                </p>

                <p
                  className={`font-sans text-sm leading-relaxed ${
                    pkg.highlighted ? "text-white/85" : "text-foreground-muted"
                  }`}
                >
                  {pkg.forWho}
                </p>

                <p
                  className={`mt-4 font-sans text-sm font-medium leading-relaxed ${
                    pkg.highlighted ? "text-white" : "text-foreground"
                  }`}
                >
                  {pkg.promise}
                </p>
              </div>

              {pkg.hostingIncluded ? (
                <p
                  className={`mb-5 inline-flex items-center gap-2 font-sans text-xs font-medium ${
                    pkg.highlighted ? "text-emerald-200" : "text-brand"
                  }`}
                >
                  <Check size={15} aria-hidden="true" />
                  Eerste 3 maanden hosting inbegrepen
                </p>
              ) : (
                <p className="mb-5 font-sans text-xs text-foreground-muted">
                  Hosting niet inbegrepen
                </p>
              )}

              {pkg.inheritFrom && (
                <p
                  className={`mb-4 font-sans text-xs font-semibold ${
                    pkg.highlighted
                      ? "text-emerald-200"
                      : "text-foreground"
                  }`}
                >
                  Alles uit {pkg.inheritFrom}, plus:
                </p>
              )}

              <ul className="mb-9 flex-1 space-y-4">
                {pkg.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check
                      size={16}
                      strokeWidth={2}
                      aria-hidden="true"
                      className={`mt-0.5 shrink-0 ${
                        pkg.highlighted ? "text-emerald-200" : "text-brand"
                      }`}
                    />

                    <span
                      className={`font-sans text-sm leading-relaxed ${
                        pkg.highlighted
                          ? "text-white/90"
                          : "text-foreground-muted"
                      }`}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
                href={`/contact?intent=pakket_${pkg.id}`}
                aria-label={`Offerte aanvragen voor het ${pkg.name}-pakket`}
                className={`mt-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 font-sans text-sm font-medium transition-colors duration-200 ${
                  pkg.highlighted
                    ? "bg-background text-brand hover:bg-white"
                    : "bg-brand text-white hover:bg-brand-hover"
                }`}
              >
                Offerte aanvragen
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>

        <p className="mt-8 max-w-4xl font-sans text-sm leading-relaxed text-foreground-muted">
          Alle pakketprijzen zijn exclusief btw. De getoonde bedragen inclusief
          btw zijn berekend met 21% btw. Bij Professional, Premium en Enterprise
          zijn de eerste drie maanden hosting inbegrepen. Hosting na deze
          periode wordt vooraf met u besproken. U levert zelf de teksten en
          foto&apos;s aan. Aanvullende werkzaamheden worden vooraf apart
          geoffreerd.
        </p>
      </div>
    </section>
  );
}
