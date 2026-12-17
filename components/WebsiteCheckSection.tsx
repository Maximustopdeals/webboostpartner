import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

const benefits = [
  "Controle van de prestaties op mobiel en desktop",
  "Beoordeling van belangrijke technische SEO-aspecten",
  "Drie tot vijf concrete verbeterpunten",
  "Persoonlijke terugkoppeling rechtstreeks van mij",
];

export default function WebsiteCheckSection() {
  return (
    <section
      aria-labelledby="websitecheck-heading"
      className="relative overflow-hidden bg-background py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto grid w-full max-w-[1600px] items-center gap-14 px-6 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
        <div className="lg:col-span-7">
          <p className="mb-5 font-sans text-xs font-semibold uppercase tracking-[0.22em] text-brand">
            Gratis en vrijblijvend
          </p>

          <h2
            id="websitecheck-heading"
            className="mb-7 max-w-3xl font-serif text-4xl leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-6xl"
          >
            Benieuwd hoe uw website ervoor staat?
          </h2>

          <p className="mb-6 max-w-2xl font-sans text-base leading-relaxed text-foreground-muted sm:text-lg">
            Een goede website moet niet alleen mooi zijn. Ook snelheid,
            techniek en vindbaarheid spelen een belangrijke rol. Ik bekijk
            uw website persoonlijk en laat u zien waar verbeterkansen liggen.
          </p>

          <p className="max-w-2xl font-sans text-base leading-relaxed text-foreground-muted">
            U ontvangt een persoonlijke terugkoppeling met drie tot vijf
            concrete verbeterpunten. Zo krijgt u inzicht in de sterke punten
            van uw website en in wat eventueel beter kan.
          </p>

          <Link
            href="/contact?intent=analyse"
            className="group mt-9 inline-flex min-h-14 items-center justify-center gap-3 rounded-sm bg-brand px-7 py-4 font-sans text-sm font-semibold text-white transition-colors duration-300 hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
          >
            Vraag mijn gratis websitecheck aan
            <ArrowRight
              size={18}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>

          <p className="mt-5 font-sans text-sm leading-relaxed text-foreground-muted">
            Persoonlijk contact, zonder verplichtingen.
          </p>
        </div>

        <div className="lg:col-span-5 lg:pl-4">
          <div className="border-y border-border-subtle py-8 sm:py-10">
            <div className="mb-8 flex items-center justify-between gap-4">
              <h3 className="font-serif text-2xl text-foreground sm:text-3xl">
                Wat bekijk ik voor u?
              </h3>

              <span className="shrink-0 font-sans text-xs font-medium uppercase tracking-[0.16em] text-brand">
                De analyse
              </span>
            </div>

            <ul className="divide-y divide-border-subtle">
              {benefits.map((benefit, index) => (
                <li
                  key={benefit}
                  className="flex items-start gap-4 py-5 first:pt-0 last:pb-0"
                >
                  <span className="mt-0.5 font-sans text-xs font-medium tabular-nums tracking-wider text-brand">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="flex flex-1 items-start gap-3">
                    <Check
                      size={18}
                      className="mt-0.5 shrink-0 text-brand"
                      aria-hidden="true"
                    />

                    <span className="font-sans text-sm leading-relaxed text-foreground-muted sm:text-base">
                      {benefit}
                    </span>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-8 border-t border-border-subtle pt-6">
              <p className="font-sans text-sm leading-relaxed text-foreground-muted">
                U ontvangt binnen één tot twee werkdagen een persoonlijke
                reactie.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
