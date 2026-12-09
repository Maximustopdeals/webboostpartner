"use client";

import { useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import { Cookie, X } from "lucide-react";

const STORAGE_KEY = "cookie-consent";
const GTM_ID = "GTM-PSM987PS";

type Consent = "all" | "functional";
type ConsentSnapshot = "unknown" | "unset" | "all" | "functional" | "open";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/*
 * Kleine externe store voor de cookiestatus.
 * Hierdoor hoeft de component geen state synchronisch vanuit een effect
 * bij te werken.
 */
let sessionConsent: Consent | null = null;
let preferencesOpen = false;

const listeners = new Set<() => void>();

function notifyListeners() {
  listeners.forEach((listener) => listener());
}

function getConsentSnapshot(): ConsentSnapshot {
  if (preferencesOpen) {
    return "open";
  }

  if (sessionConsent) {
    return sessionConsent;
  }

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);

    if (stored === "all" || stored === "functional") {
      return stored;
    }

    return "unset";
  } catch {
    return "unset";
  }
}

function getServerConsentSnapshot(): ConsentSnapshot {
  return "unknown";
}

function subscribeToConsent(listener: () => void) {
  listeners.add(listener);

  const handleOpenPreferences = () => {
    preferencesOpen = true;
    notifyListeners();
  };

  const handleStorageChange = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === null) {
      sessionConsent = null;
      preferencesOpen = false;
      notifyListeners();
    }
  };

  window.addEventListener(
    "open-cookie-preferences",
    handleOpenPreferences
  );

  window.addEventListener("storage", handleStorageChange);

  return () => {
    listeners.delete(listener);

    window.removeEventListener(
      "open-cookie-preferences",
      handleOpenPreferences
    );

    window.removeEventListener("storage", handleStorageChange);
  };
}

function publishConsent(consent: Consent) {
  sessionConsent = consent;
  preferencesOpen = false;
  notifyListeners();
}

function initializeGoogleTagManager(consent: Consent) {
  if (typeof window === "undefined") return;

  if (document.getElementById("google-tag-manager")) return;

  window.dataLayer = window.dataLayer || [];

  window.gtag =
    window.gtag ||
    function (...args: unknown[]) {
      window.dataLayer?.push(args);
    };

  // Eerst de standaardtoestemming instellen.
  window.gtag("consent", "default", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    functionality_storage: "granted",
    personalization_storage: "denied",
    security_storage: "granted",
  });

  // Een eerder gegeven keuze verwerken voordat GTM wordt gestart.
  if (consent === "all") {
    window.gtag("consent", "update", {
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
  }

  window.dataLayer.push({
    "gtm.start": new Date().getTime(),
    event: "gtm.js",
  });

  const script = document.createElement("script");
  script.id = "google-tag-manager";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;

  document.head.appendChild(script);
}

function updateAnalyticsConsent(consent: Consent) {
  if (typeof window === "undefined") return;

  if (consent === "all") {
    initializeGoogleTagManager("all");

    window.gtag?.("consent", "update", {
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });

    return;
  }

  // Bij intrekken van toestemming wordt analytics direct geweigerd.
  // Als GTM nog niet geladen is, blijft de standaardtoestemming denied.
  window.gtag?.("consent", "update", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
}

export default function CookieBanner() {
  const snapshot = useSyncExternalStore(
    subscribeToConsent,
    getConsentSnapshot,
    getServerConsentSnapshot
  );

  useEffect(() => {
    if (snapshot === "all") {
      updateAnalyticsConsent("all");
    } else if (snapshot === "functional") {
      updateAnalyticsConsent("functional");
    }
  }, [snapshot]);

  const handleConsent = (consent: Consent) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, consent);
    } catch {
      // De keuze wordt ook in de huidige sessie toegepast.
    }

    publishConsent(consent);
  };

  const initialized = snapshot !== "unknown";
  const visible = snapshot === "unset" || snapshot === "open";

  if (!initialized || !visible) return null;

  return (
    <div
      className="fixed bottom-6 left-6 right-6 z-[60] rounded-md border border-border-subtle bg-background/95 shadow-xl backdrop-blur-md sm:right-auto sm:max-w-md"
      role="region"
      aria-labelledby="cookie-banner-title"
      aria-describedby="cookie-banner-desc"
    >
      <div className="p-6">
        <div className="mb-5 flex items-start gap-4">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand/10 text-brand">
            <Cookie size={20} strokeWidth={2} />
          </div>

          <div className="flex-1">
            <h2
              id="cookie-banner-title"
              className="mb-2 font-serif text-lg text-foreground"
            >
              Cookievoorkeuren
            </h2>

            <p
              id="cookie-banner-desc"
              className="font-sans text-sm leading-relaxed text-foreground-muted"
            >
              Ik gebruik functionele cookies om mijn website goed te laten
              werken. Met uw toestemming gebruik ik daarnaast analytische
              cookies om het gebruik van mijn website te begrijpen. Lees meer
              in mijn{" "}
              <Link
                href="/cookiebeleid"
                className="font-medium text-brand underline decoration-brand/30 underline-offset-4 transition-colors hover:decoration-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
              >
                cookiebeleid
              </Link>.
            </p>
          </div>

          <button
            type="button"
            onClick={() => handleConsent("functional")}
            aria-label="Alleen functionele cookies gebruiken"
            className="shrink-0 rounded-sm p-1 text-foreground-muted transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => handleConsent("all")}
            className="flex-1 rounded-sm bg-brand px-4 py-3 font-sans text-sm font-medium text-white transition-colors hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
          >
            Alles accepteren
          </button>

          <button
            type="button"
            onClick={() => handleConsent("functional")}
            className="flex-1 rounded-sm bg-background-secondary px-4 py-3 font-sans text-sm font-medium text-foreground transition-colors hover:bg-border-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
          >
            Alleen functioneel
          </button>
        </div>
      </div>
    </div>
  );
}
