import type { LucideIcon } from "lucide-react";
import {
  Gauge,
  Search,
  MapPin,
  Handshake,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";

interface USPItem {
  icon: LucideIcon;
  title: string;
  desc: string;
}

const items: USPItem[] = [
  {
    icon: Gauge,
    title: "Snel en technisch sterk",
    desc: "Ik bouw met Next.js en besteed veel aandacht aan laadtijd, techniek en gebruiksgemak. Zo krijgt uw website een solide basis voor een prettige bezoekerservaring.",
  },
  {
    icon: Search,
    title: "Een goede basis voor SEO",
    desc: "Ik zorg voor een heldere paginastructuur, semantische HTML en een technisch goed ingerichte website. Daarmee help ik zoekmachines uw pagina's beter te begrijpen.",
  },
  {
    icon: TrendingUp,
    title: "Ontworpen met een doel",
    desc: "Een mooie website moet ook voor uw onderneming werken. Daarom let ik op duidelijke informatie, logische navigatie en herkenbare contactmogelijkheden.",
  },
  {
    icon: MapPin,
    title: "Persoonlijk contact",
    desc: "U heeft rechtstreeks contact met mij. Ik werk vanuit Rotterdam en help ondernemers in de regio met korte lijnen en duidelijke afspraken.",
  },
  {
    icon: Handshake,
    title: "Duidelijkheid vooraf",
    desc: "U weet vooraf wat ik voor u ga bouwen en wat de kosten zijn. Ik bespreek de mogelijkheden helder, zonder onnodig technisch jargon.",
  },
  {
    icon: ShieldCheck,
    title: "Een solide technische basis",
    desc: "Ik bouw zonder onnodige plug-ins en met aandacht voor veiligheid en betrouwbaarheid. Dat beperkt afhankelijkheden en maakt het beheer overzichtelijker.",
  },
];

export default function USPGrid() {
  return (
    <section
      className="bg-background-secondary py-24 sm:py-28 lg:py-32"
      data-testid="usp-grid"
    >
      <div className="mx-auto w-full max-w-[1600px] px-6 sm:px-8 lg:px-12">
        <header className="mb-16 grid gap-7 lg:mb-20 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <p className="mb-5 font-sans text-xs font-semibold uppercase tracking-[0.22em] text-brand">
              De voordelen van mijn aanpak
            </p>

            <h2 className="max-w-3xl font-serif text-4xl leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Een sterke website begint met{" "}
              <span className="italic text-brand">
                de juiste basis.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pb-1">
            <p className="max-w-xl font-sans text-base leading-relaxed text-foreground-muted sm:text-lg">
              Geen standaardoplossing, maar een website die aansluit bij uw
              onderneming. Met persoonlijke begeleiding, doordachte techniek
              en aandacht voor gebruiksgemak.
            </p>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className={`border-t border-border-subtle py-9 sm:py-10 lg:px-8 lg:py-12 ${
                  index % 3 === 0
                    ? "lg:pl-0"
                    : "lg:border-l lg:border-border-subtle"
                } ${index % 3 === 2 ? "lg:pr-0" : ""} ${
                  index < 3 ? "lg:border-b-0" : ""
                }`}
              >
                <div className="mb-7 flex items-center justify-between">
                  <Icon
                    size={25}
                    strokeWidth={1.6}
                    className="text-brand"
                    aria-hidden="true"
                  />

                  <span className="font-sans text-xs font-medium tabular-nums tracking-[0.16em] text-foreground-muted/70">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="mb-4 font-serif text-2xl leading-tight tracking-tight text-foreground">
                  {item.title}
                </h3>

                <p className="max-w-md font-sans text-sm leading-[1.85] text-foreground-muted sm:text-base">
                  {item.desc}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
