"use client";

import { useState, type FormEvent } from "react";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Gauge,
  Loader2,
  ShieldCheck,
} from "lucide-react";

type FormStatus = "idle" | "loading" | "success" | "error";

export default function PageSpeedTool() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (status === "loading") return;

    const form = event.currentTarget;
    const data = new FormData(form);

    const websiteUrl = String(data.get("website_url") ?? "").trim();

    data.set(
      "bericht",
      `Ik ontvang graag een gratis website-analyse van mijn website: ${websiteUrl}. Graag ontvang ik uw bevindingen over de snelheid, mobiele gebruikservaring en SEO.`
    );

    data.set("bron", "Homepage website-analyse");
    data.set("cta_bron", "quickscan");
    data.set("intentie_analyse", "JA");
    data.set("company_website", "");

    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        body: data,
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.error ||
            "Uw aanvraag kon niet worden verzonden. Probeer het later opnieuw."
        );
      }

      setStatus("success");
      form.reset();
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Er is iets misgegaan. Probeer het later opnieuw."
      );
    }
  }

  return (
    <section
      className="relative overflow-hidden bg-background py-20 sm:py-28 lg:py-32"
      aria-labelledby="website-analyse-title"
      data-testid="pagespeed-tool"
    >
      <div className="mx-auto grid w-full max-w-[1600px] gap-12 px-6 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-16 lg:px-12 xl:gap-24">
        {/* Introductie */}
        <div className="lg:col-span-5">
          <div className="mb-7 inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-soft text-brand">
            <Gauge size={23} strokeWidth={1.7} aria-hidden="true" />
          </div>

          <p className="mb-5 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            Gratis website-analyse
          </p>

          <h2
            id="website-analyse-title"
            className="mb-7 max-w-xl font-serif text-4xl leading-[1.12] tracking-tight text-foreground text-balance sm:text-5xl lg:text-6xl"
          >
            Ontdek waar uw website beter kan.
          </h2>

          <p className="mb-8 max-w-xl font-sans text-base leading-relaxed text-foreground-muted sm:text-lg">
            Een goede website moet niet alleen mooi zijn. Bezoekers moeten
            prettig kunnen navigeren en snel vinden wat ze zoeken. Ook de
            technische prestaties en vindbaarheid spelen een belangrijke rol.
          </p>

          <p className="mb-8 max-w-xl font-sans text-base leading-relaxed text-foreground-muted">
            Ik bekijk uw website op snelheid, mobiele gebruikservaring en
            belangrijke SEO-aandachtspunten. U ontvangt mijn bevindingen in
            een persoonlijke terugkoppeling, met concrete verbeterpunten.
          </p>

          <ul className="space-y-4 font-sans text-sm text-foreground">
            <li className="flex items-start gap-3">
              <CheckCircle2
                size={19}
                className="mt-0.5 shrink-0 text-brand"
                aria-hidden="true"
              />
              <span>Inzicht in snelheid en technische prestaties</span>
            </li>

            <li className="flex items-start gap-3">
              <CheckCircle2
                size={19}
                className="mt-0.5 shrink-0 text-brand"
                aria-hidden="true"
              />
              <span>Controle van de mobiele gebruikservaring</span>
            </li>

            <li className="flex items-start gap-3">
              <CheckCircle2
                size={19}
                className="mt-0.5 shrink-0 text-brand"
                aria-hidden="true"
              />
              <span>Belangrijke aandachtspunten voor SEO</span>
            </li>

            <li className="flex items-start gap-3">
              <CheckCircle2
                size={19}
                className="mt-0.5 shrink-0 text-brand"
                aria-hidden="true"
              />
              <span>Concrete verbeterpunten en persoonlijk advies</span>
            </li>
          </ul>
        </div>

        {/* Formulier */}
        <div className="lg:col-span-7">
          <div className="relative rounded-sm border border-border-subtle bg-white p-6 shadow-soft sm:p-9 lg:p-11">
            <div className="mb-8">
              <p className="mb-3 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-brand">
                Vraag uw analyse aan
              </p>

              <h3 className="mb-3 font-serif text-2xl leading-tight text-foreground sm:text-3xl">
                Laat uw website bekijken.
              </h3>

              <p className="font-sans text-sm leading-relaxed text-foreground-muted">
                Vul uw gegevens in. Ik neem uw website vervolgens onder de
                loep.
              </p>
            </div>

            {status === "success" ? (
              <div
                className="rounded-sm border border-brand/15 bg-brand-soft/40 p-6 sm:p-8"
                role="status"
                aria-live="polite"
              >
                <CheckCircle2
                  size={30}
                  className="mb-5 text-brand"
                  aria-hidden="true"
                />

                <h4 className="mb-3 font-serif text-2xl text-foreground">
                  Uw aanvraag is ontvangen.
                </h4>

                <p className="font-sans text-sm leading-relaxed text-foreground-muted">
                  Hartelijk dank voor uw aanvraag. Ik bekijk uw website en
                  neem contact met u op met mijn bevindingen.
                </p>

                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-6 inline-flex items-center gap-2 font-sans text-sm font-semibold text-brand transition-colors hover:text-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-4"
                >
                  Nog een website aanmelden
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="space-y-5"
                noValidate={false}
              >
                {/* Honeypot voor spamcontrole */}
                <div
                  className="absolute -left-[9999px] h-px w-px overflow-hidden"
                  aria-hidden="true"
                >
                  <label htmlFor="company_website">
                    Laat dit veld leeg
                  </label>
                  <input
                    id="company_website"
                    name="company_website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                <div>
                  <label
                    htmlFor="quickscan-naam"
                    className="mb-2 block font-sans text-sm font-semibold text-foreground"
                  >
                    Uw naam
                  </label>

                  <input
                    id="quickscan-naam"
                    name="naam"
                    type="text"
                    autoComplete="name"
                    maxLength={150}
                    required
                    placeholder="Uw volledige naam"
                    className="min-h-12 w-full rounded-sm border border-border-subtle bg-background px-4 py-3 font-sans text-sm text-foreground outline-none transition-colors placeholder:text-foreground-muted/70 focus:border-brand focus:ring-2 focus:ring-brand/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="quickscan-email"
                    className="mb-2 block font-sans text-sm font-semibold text-foreground"
                  >
                    E-mailadres
                  </label>

                  <input
                    id="quickscan-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    maxLength={254}
                    required
                    placeholder="naam@bedrijf.nl"
                    className="min-h-12 w-full rounded-sm border border-border-subtle bg-background px-4 py-3 font-sans text-sm text-foreground outline-none transition-colors placeholder:text-foreground-muted/70 focus:border-brand focus:ring-2 focus:ring-brand/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="quickscan-website"
                    className="mb-2 block font-sans text-sm font-semibold text-foreground"
                  >
                    Websiteadres
                  </label>

                  <input
                    id="quickscan-website"
                    name="website_url"
                    type="url"
                    autoComplete="url"
                    maxLength={500}
                    required
                    placeholder="https://www.uwwebsite.nl"
                    pattern="https?://.+"
                    title="Vul een websiteadres in dat begint met https:// of http://."
                    className="min-h-12 w-full rounded-sm border border-border-subtle bg-background px-4 py-3 font-sans text-sm text-foreground outline-none transition-colors placeholder:text-foreground-muted/70 focus:border-brand focus:ring-2 focus:ring-brand/15"
                  />

                  <p className="mt-2 font-sans text-xs leading-relaxed text-foreground-muted">
                    Vul het volledige websiteadres in, inclusief https://.
                  </p>
                </div>

                <input
                  type="hidden"
                  name="bron"
                  value="Homepage website-analyse"
                />

                <input
                  type="hidden"
                  name="cta_bron"
                  value="quickscan"
                />

                <input
                  type="hidden"
                  name="intentie_analyse"
                  value="JA"
                />

                {status === "error" && (
                  <div
                    className="flex items-start gap-3 rounded-sm border border-red-200 bg-red-50 p-4 text-sm text-red-800"
                    role="alert"
                  >
                    <AlertCircle
                      size={19}
                      className="mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <p>{errorMessage}</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="group inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-sm bg-brand px-6 py-4 font-sans text-sm font-semibold text-white transition-colors duration-300 hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2
                        size={18}
                        className="animate-spin"
                        aria-hidden="true"
                      />
                      Aanvraag wordt verzonden...
                    </>
                  ) : (
                    <>
                      Vraag gratis analyse aan
                      <ArrowRight
                        size={18}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </>
                  )}
                </button>

                <div className="flex items-start justify-center gap-2 pt-1">
                  <ShieldCheck
                    size={16}
                    className="mt-0.5 shrink-0 text-brand"
                    aria-hidden="true"
                  />
                  <p className="max-w-md text-center font-sans text-xs leading-relaxed text-foreground-muted">
                    Uw gegevens worden uitsluitend gebruikt om contact met
                    u op te nemen over deze website-analyse.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
