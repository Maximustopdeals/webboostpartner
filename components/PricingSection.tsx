"use client";

import React from "react";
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
  badge?: string;
  icon: React.ReactNode;
  forWho: string;
  promise: string;
  inheritFrom?: string;
  features: string[];
  highlighted?: boolean;
  isCustom?: boolean;
  hostingIncluded?: boolean;
}

interface PricingSectionProps {
  compact?: boolean;
}

const packages: PricingPackage[] = [
  {
    id: "starter",
    name: "Starter",
    price: "€1.950",
    priceIncl: "€2.359,50",
    icon: <Zap size={28} strokeWidth={1.5} />,
    forWho:
      "Voor zzp'ers en starters die een professionele website nodig hebben.",
    promise:
      "Een overzichtelijke website met de belangrijkste onderdelen voor uw onderneming.",
    features: [
      "3 tot 5 pagina's",
      "Maatwerk Next.js-ontwerp",
      "Technische SEO-basis",
      "Contactformulier",
      "Google Analytics 4-configuratie",
    ],
  },
  {
    id: "professional",
    name: "Professional",
    price: "€3.495",
    priceIncl: "€4.228,95",
    badge: "Meest gekozen",
    icon: <TrendingUp size={28} strokeWidth={1.5} />,
    forWho:
      "Voor mkb-ondernemers die hun diensten uitgebreider online willen presenteren.",
    promise:
      "Meer ruimte voor pagina's, lokale vindbaarheid en aanvullende functionaliteit.",
    inheritFrom: "Starter",
    highlighted: true,
    hostingIncluded: true,
    features: [
      "Tot 10 pagina's",
      "Strategische landingspagina's",
      "Lokale SEO Rotterdam",
      "Blog- of nieuwsmodule",
      "Conversie-optimalisatie",
      "WhatsApp-integratie",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    price: "€5.495",
    priceIncl: "€6.648,95",
    icon: <Star size={28} strokeWidth={1.5} />,
    forWho:
      "Voor gevestigde bedrijven die een uitgebreidere maatwerkwebsite nodig hebben.",
    promise:
      "Een uitgebreider platform met ruimte voor maatwerk en systeemkoppelingen.",
    inheritFrom: "Professional",
    hostingIncluded: true,
    features: [
      "10 tot 20 pagina's",
      "Volledig maatwerkplatform",
      "Uitgebreide conversie-optimalisatie",
      "Vloeiende animaties",
      "CRM- en boekingssysteemintegraties op basis van de projectscope",
      "Uitgebreide SEO-strategie",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: "€7.995+",
    priceIncl: "€9.673,95+",
    icon: <Layers size={28} strokeWidth={1.5} />,
    forWho:
      "Voor organisaties met complexe digitale wensen en uitgebreide functionaliteit.",
    promise:
      "Een oplossing op maat, afgestemd op uw systemen en bedrijfsprocessen.",
    inheritFrom: "Premium",
    hostingIncluded: true,
    isCustom: true,
    features: [
      "Maatwerk en projectstrategie",
      "Headless CMS-koppeling",
      "Webshop of klantomgeving",
      "Complexe API-koppelingen",
      "Aanvullende nazorg en support op basis van afspraken",
      "Mogelijkheden voor grote productcatalogi",
    ],
  },
];

export default function PricingSection({
  compact = false,
}: PricingSectionProps) {
  return (
    <section
      id="websitepakketten"
      aria-label="Websitepakketten en prijzen"
      className={`py-20 sm:py-24 ${
        compact ? "bg-transparent" : "bg-background-secondary"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {!compact && (
          <div className="max-w-3xl mb-14">
            <p className="font-sans text-sm text-brand font-medium mb-4">
              Websitepakketten
            </p>

            <h2
              id="websitepakketten-titel"
              className="font-serif text-4xl sm:text-5xl text-foreground leading-[1.1] tracking-tight mb-6"
            >
              Een website die past bij uw onderneming.
            </h2>

            <p className="text-lg text-foreground-muted max-w-2xl font-sans leading-relaxed">
              Bekijk de mogelijkheden en kies het pakket dat aansluit op uw
              wensen. U ontvangt vooraf een duidelijke prijsopgave, zodat u
              weet welke werkzaamheden en kosten u kunt verwachten.
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {packages.map((pkg) => (
            <article
              key={pkg.id}
              id={`pakket-${pkg.id}`}
              aria-labelledby={`pakket-${pkg.id}-titel`}
              className={`relative flex flex-col p-7 sm:p-8 rounded-sm transition-all duration-300 scroll-mt-24 ${
                pkg.highlighted
                  ? "bg-foreground text-white shadow-soft border border-foreground"
                  : "bg-background border border-border-subtle shadow-sm hover:shadow-soft hover:border-foreground-muted/30"
              }`}
            >
              {pkg.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand text-white px-4 py-1 rounded-full text-xs font-medium whitespace-nowrap z-20">
                  {pkg.badge}
                </div>
              )}

              <div
                aria-hidden="true"
                className={`mb-6 ${
                  pkg.highlighted ? "text-emerald-300" : "text-brand"
                }`}
              >
                {pkg.icon}
              </div>

              <h3
                id={`pakket-${pkg.id}-titel`}
                className={`font-serif text-2xl mb-3 ${
                  pkg.highlighted ? "text-white" : "text-foreground"
                }`}
              >
                {pkg.name}
              </h3>

              <div className="mb-6">
                <p
                  className={`font-serif text-4xl tracking-tight ${
                    pkg.highlighted ? "text-white" : "text-foreground"
                  }`}
                >
                  {pkg.price}{" "}
                  <span
                    className={`text-sm font-sans font-medium ${
                      pkg.highlighted
                        ? "text-white/70"
                        : "text-foreground-muted"
                    }`}
                  >
                    excl. btw
                  </span>
                </p>

                <p
                  className={`text-xs mt-2 font-sans ${
                    pkg.highlighted
                      ? "text-white/60"
                      : "text-foreground-muted"
                  }`}
                >
                  {pkg.priceIncl} incl. 21% btw
                </p>
              </div>

              {pkg.hostingIncluded && (
                <div
                  className={`flex items-center gap-2 mb-6 py-3 px-3 border rounded-sm ${
                    pkg.highlighted
                      ? "border-emerald-300/30 bg-white/5 text-emerald-300"
                      : "border-brand/20 bg-brand/5 text-brand"
                  }`}
                >
                  <Check
                    size={15}
                    strokeWidth={2}
                    className="shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-medium font-sans">
                    3 maanden hosting inbegrepen
                  </span>
                </div>
              )}

              <p
                className={`text-sm leading-relaxed mb-4 font-sans ${
                  pkg.highlighted
                    ? "text-white/80"
                    : "text-foreground-muted"
                }`}
              >
                {pkg.forWho}
              </p>

              <p
                className={`text-sm font-medium leading-relaxed mb-6 pb-6 border-b ${
                  pkg.highlighted
                    ? "text-white border-white/20"
                    : "text-foreground border-border-subtle"
                }`}
              >
                {pkg.promise}
              </p>

              {pkg.inheritFrom && (
                <p
                  className={`font-sans text-xs mb-4 font-semibold ${
                    pkg.highlighted
                      ? "text-emerald-300"
                      : "text-foreground-muted"
                  }`}
                >
                  Alles uit {pkg.inheritFrom}, plus:
                </p>
              )}

              <ul className="space-y-4 mb-8 flex-1">
                {pkg.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check
                      size={17}
                      aria-hidden="true"
                      className={`mt-0.5 shrink-0 ${
                        pkg.highlighted
                          ? "text-emerald-300"
                          : "text-brand"
                      }`}
                    />

                    <span
                      className={`text-sm font-sans leading-relaxed ${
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
                className={`mt-auto inline-flex items-center justify-center gap-2 font-sans font-medium px-5 py-3.5 rounded-sm transition-colors duration-200 text-sm ${
                  pkg.highlighted
                    ? "bg-brand text-white hover:bg-brand-hover"
                    : "bg-background-secondary text-foreground hover:bg-border-subtle"
                }`}
              >
                Offerte aanvragen
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>

        <p className="text-sm text-foreground-muted leading-relaxed mt-8 max-w-3xl">
          Alle prijzen zijn exclusief btw, tenzij anders vermeld. Bij
          Professional, Premium en Enterprise zijn de eerste drie maanden
          hosting inbegrepen. Hosting na deze periode wordt vooraf met u
          besproken. U levert zelf de teksten en foto&apos;s aan. Aanvullende
          werkzaamheden, zoals tekstschrijven of uitgebreid tekstredigeren,
          bespreek ik vooraf met u. De Enterprise-prijs is een vanafprijs; de
          uiteindelijke investering hangt af van de gewenste functionaliteit
          en projectomvang.
        </p>
      </div>
    </section>
  );
}
