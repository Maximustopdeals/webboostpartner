"use client";

import Link from "next/link";
import { Mail, Phone, MapPin, Zap, ArrowUpRight } from "lucide-react";

const serviceLinks = [
  {
    href: "/website-laten-maken-rotterdam",
    label: "Website laten maken",
  },
  {
    href: "/seo-rotterdam",
    label: "SEO Rotterdam",
  },
  {
    href: "/wordpress-naar-nextjs",
    label: "WordPress naar Next.js",
  },
  {
    href: "/pakketten",
    label: "Pakketten en tarieven",
  },
];

const legalLinks = [
  { href: "/privacy", label: "Privacy" },
  { href: "/voorwaarden", label: "Voorwaarden" },
  { href: "/cookiebeleid", label: "Cookies" },
];

const focusStyles =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8E8E3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#173F35]";

export default function Footer() {
  const openCookiePreferences = () => {
    window.dispatchEvent(new Event("open-cookie-preferences"));
  };

  return (
    <footer
      className="relative overflow-hidden bg-[#173F35] text-[#F7F5F0]"
      data-testid="site-footer"
    >
      {/* Subtiele achtergrondaccenten */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-48 h-[440px] w-[440px] rounded-full border border-white/[0.06]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-32 h-[320px] w-[320px] rounded-full border border-white/[0.06]"
      />

      {/* Hoofdinhoud */}
      <div className="relative mx-auto w-full max-w-[1600px] px-6 pb-14 pt-20 sm:px-8 lg:px-10 lg:pb-20 lg:pt-28 2xl:px-12">
        {/* Merkintroductie */}
        <div className="grid gap-12 border-b border-white/15 pb-14 lg:grid-cols-12 lg:gap-10 lg:pb-16">
          <div className="lg:col-span-7">
            <Link
              href="/"
              aria-label="WebBoost Partner - Home"
              className={`group inline-flex items-center gap-3 ${focusStyles}`}
            >
              <span className="grid h-11 w-11 place-items-center rounded-sm border border-white/15 bg-white/[0.08] text-[#D8E8E3] transition-colors duration-300 group-hover:bg-white/[0.14]">
                <Zap
                  size={21}
                  className="fill-current"
                  aria-hidden="true"
                />
              </span>

              <span className="font-serif text-2xl tracking-tight text-[#F7F5F0] sm:text-[1.7rem]">
                WebBoost Partner
              </span>
            </Link>

            <h2 className="mt-9 max-w-2xl font-serif text-3xl leading-[1.2] tracking-tight text-[#F7F5F0] sm:text-4xl lg:mt-12 lg:text-5xl">
              Websites voor ondernemers met ambitie.
            </h2>

            <p className="mt-6 max-w-xl text-sm leading-7 text-[#D8E8E3]/85 sm:text-base sm:leading-8">
              Ik ontwerp en bouw professionele Next.js-websites voor
              zzp&apos;ers en mkb-bedrijven in Rotterdam en omgeving. Met
              persoonlijke begeleiding, aandacht voor detail en een
              technisch sterk fundament.
            </p>

            <Link
              href="/over-mij"
              className={`mt-7 inline-flex items-center gap-2 border-b border-[#D8E8E3]/40 pb-1.5 text-sm font-semibold text-[#F7F5F0] transition-colors duration-200 hover:border-[#D8E8E3] hover:text-[#D8E8E3] ${focusStyles}`}
            >
              Meer over mijn werkwijze
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>

          {/* Diensten en contact */}
          <div className="grid gap-12 sm:grid-cols-2 lg:col-span-5 lg:gap-10">
            <div>
              <h3 className="font-sans text-[0.7rem] font-bold uppercase tracking-[0.18em] text-[#D8E8E3]">
                Mijn diensten
              </h3>

              <ul className="mt-6 space-y-4">
                {serviceLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`inline-flex items-center text-sm text-[#F7F5F0]/80 transition-colors duration-200 hover:text-white ${focusStyles}`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-sans text-[0.7rem] font-bold uppercase tracking-[0.18em] text-[#D8E8E3]">
                Contact
              </h3>

              <ul className="mt-6 space-y-5 text-sm text-[#F7F5F0]/80">
                <li className="flex items-start gap-3">
                  <MapPin
                    size={17}
                    className="mt-1 shrink-0 text-[#D8E8E3]"
                    aria-hidden="true"
                  />

                  <div>
                    <span className="block font-semibold text-[#F7F5F0]">
                      WebBoost Partner
                    </span>

                    <span className="mt-2 block leading-6">
                      Rotterdam en omgeving
                    </span>
                  </div>
                </li>

                <li className="flex items-center gap-3">
                  <Phone
                    size={17}
                    className="shrink-0 text-[#D8E8E3]"
                    aria-hidden="true"
                  />

                  <a
                    href="tel:+31642628242"
                    className={`transition-colors hover:text-white ${focusStyles}`}
                    data-testid="footer-phone"
                  >
                    06-42628242
                  </a>
                </li>

                <li className="flex items-center gap-3">
                  <Mail
                    size={17}
                    className="shrink-0 text-[#D8E8E3]"
                    aria-hidden="true"
                  />

                  <a
                    href="mailto:info@webboostpartner.nl"
                    className={`break-all transition-colors hover:text-white ${focusStyles}`}
                    data-testid="footer-email"
                  >
                    info@webboostpartner.nl
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Compacte copyrightsectie */}
        <div className="flex flex-col gap-3 pt-5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between lg:gap-6">
          <p className="text-xs leading-5 text-[#D8E8E3]/75">
            &copy; {new Date().getFullYear()} WebBoost Partner. Alle rechten
            voorbehouden.
          </p>

          <p className="text-xs leading-5 text-[#D8E8E3]/65">
            Ontworpen en gebouwd met Next.js
          </p>

          <nav
            aria-label="Juridische informatie en cookievoorkeuren"
            className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs leading-5 text-[#D8E8E3]/75"
          >
            {legalLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`transition-colors hover:text-white ${focusStyles}`}
              >
                {item.label}
              </Link>
            ))}

            <button
              type="button"
              onClick={openCookiePreferences}
              className={`transition-colors hover:text-white ${focusStyles}`}
            >
              Cookievoorkeuren
            </button>
          </nav>
        </div>
      </div>
    </footer>
  );
}
