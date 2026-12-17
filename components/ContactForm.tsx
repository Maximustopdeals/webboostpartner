"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import type { FormEvent } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Globe,
  Loader2,
  MessageSquare,
  Send,
  UserRound,
} from "lucide-react";

const CONSENT_STORAGE_KEY = "cookie-consent";

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

interface FieldProps {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  testid: string;
  placeholder?: string;
  autoComplete?: string;
  helperText?: string;
}

interface ContactFormFieldsProps {
  intent: string | null;
}

type FormStatus = "idle" | "loading" | "success" | "error";

function Field({
  label,
  name,
  type = "text",
  required = false,
  testid,
  placeholder,
  autoComplete,
  helperText,
}: FieldProps) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-2 block font-sans text-sm font-medium text-foreground"
      >
        {label}
        {required && <span className="ml-1 text-brand">*</span>}
      </label>

      <input
        id={name}
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        autoComplete={autoComplete}
        data-testid={testid}
        className="w-full rounded-sm border border-border-subtle bg-background px-4 py-3.5 text-sm text-foreground outline-none transition-all placeholder:text-foreground-muted/50 focus:border-brand focus:ring-2 focus:ring-brand/20 focus-visible:ring-offset-2"
      />

      {helperText && (
        <p className="mt-2 font-sans text-xs leading-relaxed text-foreground-muted">
          {helperText}
        </p>
      )}
    </div>
  );
}

const isAnalyseIntent = (value: string | null): boolean =>
  value === "analyse" ||
  value === "quickscan" ||
  value === "quickscan_analyse" ||
  value === "migratie_analyse" ||
  value === "website_analyse";

const isOfferteIntent = (value: string | null): boolean =>
  value === "offerte" || (value ? value.startsWith("pakket_") : false);

const isAdviesIntent = (value: string | null): boolean =>
  value === "advies" || value === "gesprek" || value === "adviesgesprek";

function trackSuccessfulLead(
  leadType: "contact" | "website_check"
): void {
  if (typeof window === "undefined") return;

  try {
    if (localStorage.getItem(CONSENT_STORAGE_KEY) !== "all") {
      return;
    }

    if (!Array.isArray(window.dataLayer)) {
      return;
    }

    window.dataLayer.push({
      event: "generate_lead",
      lead_type: leadType,
    });
  } catch (error) {
    console.error(
      "GA4 conversiemeting kon niet worden uitgevoerd:",
      error
    );
  }
}

export default function ContactForm() {
  const searchParams = useSearchParams();
  const intent = searchParams.get("intent");

  return <ContactFormFields key={intent ?? ""} intent={intent} />;
}

function ContactFormFields({ intent }: ContactFormFieldsProps) {
  const isWebsiteCheck = isAnalyseIntent(intent);

  const [analyseAanvraag, setAnalyseAanvraag] = useState(() =>
    isAnalyseIntent(intent)
  );

  const [offerteAanvraag, setOfferteAanvraag] = useState(() =>
    isOfferteIntent(intent)
  );

  const [adviesAanvraag, setAdviesAanvraag] = useState(() =>
    isAdviesIntent(intent)
  );

  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [confirmationSent, setConfirmationSent] = useState<boolean | null>(
    null
  );

  const websiteCheckSelected = isWebsiteCheck || analyseAanvraag;

  const getTitle = (): string => {
    if (isWebsiteCheck) return "Vraag een gratis websitecheck aan";
    if (isOfferteIntent(intent)) return "Vraag een voorstel op maat aan";
    if (isAdviesIntent(intent)) return "Plan een vrijblijvend adviesgesprek";
    return "Vertel mij over uw plannen";
  };

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ): Promise<void> {
    event.preventDefault();

    setStatus("loading");
    setErrorMsg("");

    const form = event.currentTarget;
    const data = new FormData(form);

    if (isWebsiteCheck) {
      data.set("intentie_analyse", "JA");
      data.set("intentie_offerte", "NEE");
      data.set("intentie_advies", "NEE");
    } else {
      data.set("intentie_analyse", analyseAanvraag ? "JA" : "NEE");
      data.set("intentie_offerte", offerteAanvraag ? "JA" : "NEE");
      data.set("intentie_advies", adviesAanvraag ? "JA" : "NEE");
    }

    if (intent) {
      data.set("cta_bron", intent);
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        body: data,
        headers: {
          Accept: "application/json",
        },
      });

      const result = await response.json().catch(() => null);

      const isSuccessfulResponse =
        response.ok && result?.success === true;

      if (!isSuccessfulResponse) {
        setErrorMsg(
          result?.error ||
            "Uw aanvraag kon niet worden verzonden. Probeer het later opnieuw."
        );
        setStatus("error");
        return;
      }

      if (result?.spam !== true) {
        trackSuccessfulLead(
          isWebsiteCheck || analyseAanvraag
            ? "website_check"
            : "contact"
        );
      }

      setConfirmationSent(
        result?.spam === true
          ? null
          : result?.confirmationSent === true
      );

      setStatus("success");
      form.reset();

      setAnalyseAanvraag(false);
      setOfferteAanvraag(false);
      setAdviesAanvraag(false);
    } catch {
      setErrorMsg(
        "Er kon geen verbinding worden gemaakt. Controleer uw internetverbinding en probeer het opnieuw."
      );
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        className="rounded-sm border border-border-subtle bg-background p-8 shadow-soft sm:p-12"
        data-testid="contact-form-success"
        role="status"
        aria-live="polite"
      >
        <CheckCircle2
          size={44}
          className="mb-6 text-brand"
          strokeWidth={1.5}
        />

        <h2 className="mb-4 font-serif text-3xl text-foreground">
          Bedankt voor uw bericht.
        </h2>

        <p className="max-w-prose font-sans text-base leading-relaxed text-foreground-muted">
          {confirmationSent === true
            ? "Uw aanvraag is goed ontvangen. U ontvangt een bevestiging per e-mail. Ik lees uw bericht persoonlijk en reageer binnen 1 tot 2 werkdagen."
            : confirmationSent === false
              ? "Uw aanvraag is goed ontvangen. De automatische bevestigingsmail kon helaas niet worden verzonden. Ik lees uw bericht persoonlijk en reageer binnen 1 tot 2 werkdagen."
              : "Uw bericht is goed ontvangen. Ik lees uw aanvraag persoonlijk en reageer binnen 1 tot 2 werkdagen."}
        </p>

        {confirmationSent === false && (
          <p className="mt-4 font-sans text-sm leading-relaxed text-foreground-muted">
            Wilt u zeker weten dat u mij kunt bereiken? U kunt ook mailen
            naar{" "}
            <a
              href="mailto:info@webboostpartner.nl"
              className="font-medium text-brand underline underline-offset-4 hover:text-brand-hover"
            >
              info@webboostpartner.nl
            </a>
            .
          </p>
        )}
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-8 rounded-sm border border-border-subtle bg-background p-6 shadow-soft sm:p-9 lg:p-10"
      data-testid="contact-form"
    >
      {/* Verborgen spamcontrole (honeypot) */}
      <div
        aria-hidden="true"
        className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden"
      >
        <label htmlFor="company_website">Laat dit veld leeg</label>

        <input
          id="company_website"
          name="company_website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="border-b border-border-subtle pb-7">
        <p className="mb-3 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-brand">
          Persoonlijk contact
        </p>

        <h2 className="font-serif text-3xl leading-tight text-foreground sm:text-4xl">
          {getTitle()}
        </h2>

        <p className="mt-4 max-w-2xl font-sans text-sm leading-relaxed text-foreground-muted sm:text-base">
          {isWebsiteCheck
            ? "Ik bekijk uw website persoonlijk en geef u inzicht in mogelijke verbeteringen op het gebied van snelheid, techniek en vindbaarheid. U ontvangt mijn reactie binnen 1 tot 2 werkdagen."
            : "Vertel kort waar u naar op zoek bent. Ik lees uw bericht persoonlijk en reageer binnen 1 tot 2 werkdagen. Vrijblijvend en zonder verplichtingen."}
        </p>

        <p className="mt-4 font-sans text-xs text-foreground-muted">
          Velden met een <span className="font-semibold text-brand">*</span>{" "}
          zijn verplicht.
        </p>
      </div>

      {/* Contactgegevens */}
      <section
        aria-labelledby="contactgegevens-heading"
        className="space-y-5"
      >
        <div className="flex items-center gap-3">
          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand/10 text-brand">
            <UserRound size={17} />
          </div>

          <h3
            id="contactgegevens-heading"
            className="font-serif text-xl text-foreground"
          >
            Uw contactgegevens
          </h3>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            label="Naam"
            name="naam"
            required
            testid="field-naam"
            placeholder="Uw naam"
            autoComplete="name"
          />

          <Field
            label="Bedrijfsnaam"
            name="bedrijf"
            testid="field-bedrijf"
            placeholder="Naam van uw bedrijf"
            autoComplete="organization"
          />

          <Field
            label="E-mailadres"
            name="email"
            type="email"
            required
            testid="field-email"
            placeholder="naam@bedrijf.nl"
            autoComplete="email"
          />

          <Field
            label="Telefoonnummer"
            name="telefoon"
            type="tel"
            testid="field-telefoon"
            placeholder="06 12345678"
            autoComplete="tel"
          />
        </div>
      </section>

      <div className="border-t border-border-subtle" />

      {/* Websitegegevens */}
      <section
        aria-labelledby="website-heading"
        className="space-y-5"
      >
        <div className="flex items-center gap-3">
          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand/10 text-brand">
            <Globe size={17} />
          </div>

          <div>
            <h3
              id="website-heading"
              className="font-serif text-xl text-foreground"
            >
              Uw website
            </h3>

            <p className="mt-1 font-sans text-xs text-foreground-muted">
              {websiteCheckSelected
                ? "Vul het adres in van de website die u wilt laten controleren."
                : "Alleen invullen als u al een website heeft."}
            </p>
          </div>
        </div>

        <Field
          label="Websiteadres"
          name="website_url"
          type="url"
          required={websiteCheckSelected}
          testid="field-website"
          placeholder="https://www.uwbedrijf.nl"
          helperText={
            websiteCheckSelected
              ? "Voor een websitecheck is een volledig websiteadres nodig, inclusief https://."
              : undefined
          }
        />
      </section>

      <div className="border-t border-border-subtle" />

      {/* Bericht */}
      <section
        aria-labelledby="bericht-heading"
        className="space-y-5"
      >
        <div className="flex items-center gap-3">
          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand/10 text-brand">
            <MessageSquare size={17} />
          </div>

          <h3
            id="bericht-heading"
            className="font-serif text-xl text-foreground"
          >
            Waarmee kan ik u helpen?
          </h3>
        </div>

        <div>
          <label
            htmlFor="bericht"
            className="mb-2 block font-sans text-sm font-medium text-foreground"
          >
            Uw bericht <span className="text-brand">*</span>
          </label>

          <textarea
            id="bericht"
            name="bericht"
            required
            minLength={10}
            maxLength={5000}
            rows={5}
            placeholder="Een paar zinnen zijn genoeg. Vertel bijvoorbeeld wat uw bedrijf doet, wat u wilt verbeteren of welke website u voor ogen heeft."
            className="w-full resize-y rounded-sm border border-border-subtle bg-background px-4 py-3.5 text-sm leading-relaxed text-foreground outline-none transition-all placeholder:text-foreground-muted/50 focus:border-brand focus:ring-2 focus:ring-brand/20 focus-visible:ring-offset-2"
            data-testid="field-bericht"
          />

          <p className="mt-2 font-sans text-xs leading-relaxed text-foreground-muted">
            Een korte toelichting is voldoende om uw aanvraag goed te kunnen
            beoordelen.
          </p>
        </div>
      </section>

      {/* Gewenste vervolgstap */}
      {!isWebsiteCheck && (
        <>
          <div className="border-t border-border-subtle" />

          <section
            aria-labelledby="startmethode-heading"
            className="space-y-5 rounded-sm border border-border-subtle bg-background-secondary p-5 sm:p-6"
          >
            <div>
              <h3
                id="startmethode-heading"
                className="font-sans text-sm font-semibold text-foreground"
              >
                Waar bent u naar op zoek?
              </h3>

              <p className="mt-1 font-sans text-xs leading-relaxed text-foreground-muted">
                Selecteer wat op dit moment bij uw vraag past. Meerdere
                keuzes zijn mogelijk.
              </p>
            </div>

            <label className="group flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                checked={analyseAanvraag}
                onChange={(event) =>
                  setAnalyseAanvraag(event.target.checked)
                }
                className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-brand"
                data-testid="intent-analyse"
              />

              <span className="font-sans text-sm text-foreground transition-colors group-hover:text-brand">
                <strong className="font-semibold">Gratis websitecheck</strong>

                <span className="mt-1 block text-xs leading-relaxed text-foreground-muted">
                  Ik bekijk uw huidige website en vertel u waar kansen liggen.
                </span>
              </span>
            </label>

            <label className="group flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                checked={offerteAanvraag}
                onChange={(event) =>
                  setOfferteAanvraag(event.target.checked)
                }
                className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-brand"
                data-testid="intent-offerte"
              />

              <span className="font-sans text-sm text-foreground transition-colors group-hover:text-brand">
                <strong className="font-semibold">Voorstel op maat</strong>

                <span className="mt-1 block text-xs leading-relaxed text-foreground-muted">
                  U ontvangt een duidelijk voorstel met vooraf inzicht in de
                  kosten.
                </span>
              </span>
            </label>

            <label className="group flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                checked={adviesAanvraag}
                onChange={(event) =>
                  setAdviesAanvraag(event.target.checked)
                }
                className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-brand"
                data-testid="intent-advies"
              />

              <span className="font-sans text-sm text-foreground transition-colors group-hover:text-brand">
                <strong className="font-semibold">
                  Vrijblijvend adviesgesprek
                </strong>

                <span className="mt-1 block text-xs leading-relaxed text-foreground-muted">
                  We bespreken uw plannen telefonisch, online of op locatie
                  in de regio.
                </span>
              </span>
            </label>
          </section>
        </>
      )}

      {/* Herkomst */}
      <div>
        <label
          htmlFor="bron"
          className="mb-2 block font-sans text-sm font-medium text-foreground"
        >
          Hoe heeft u WebBoost Partner gevonden?
          <span className="ml-2 text-xs font-normal text-foreground-muted">
            (optioneel)
          </span>
        </label>

        <select
          id="bron"
          name="bron"
          defaultValue=""
          data-testid="field-bron"
          className="w-full rounded-sm border border-border-subtle bg-background px-4 py-3.5 text-sm text-foreground outline-none transition-all focus:border-brand focus:ring-2 focus:ring-brand/20 focus-visible:ring-offset-2"
        >
          <option value="">Maak een keuze</option>
          <option value="Google">Google</option>
          <option value="Vrienden/kennissen">Via vrienden of kennissen</option>
          <option value="Eigen netwerk">Via mijn eigen netwerk</option>
          <option value="Social media">Social media</option>
          <option value="Anders">Anders</option>
        </select>
      </div>

      {status === "error" && (
        <div
          className="flex items-start gap-3 rounded-sm border border-red-200 bg-red-50 p-4"
          data-testid="contact-form-error"
          role="alert"
          aria-live="assertive"
        >
          <AlertCircle
            size={20}
            className="mt-0.5 shrink-0 text-red-600"
          />

          <p className="text-sm font-medium leading-relaxed text-red-800">
            {errorMsg}
          </p>
        </div>
      )}

      <div className="space-y-5 border-t border-border-subtle pt-6">
        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-brand px-8 py-4 font-sans text-sm font-semibold text-white transition-colors duration-300 hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 sm:text-base"
        >
          {status === "loading" ? (
            <>
              <Loader2 className="animate-spin" size={19} />
              Bezig met verzenden...
            </>
          ) : (
            <>
              {isWebsiteCheck
                ? "Vraag mijn gratis websitecheck aan"
                : "Verstuur mijn bericht"}
              <Send size={17} />
            </>
          )}
        </button>

        <p className="text-center font-sans text-xs leading-relaxed text-foreground-muted">
          Uw gegevens gebruik ik om uw aanvraag te behandelen en contact met
          u op te nemen. Lees meer in de{" "}
          <a
            href="/privacy"
            className="font-medium text-brand underline decoration-brand/30 underline-offset-4 transition-colors hover:text-brand-hover"
          >
            privacyverklaring
          </a>
          .
        </p>
      </div>
    </form>
  );
}
