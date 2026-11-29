"use client";

import { useState, useEffect, useId, useRef } from "react";
import { ArrowUp, X } from "lucide-react";

const PHONE = "31642628242";
const PREFILL = "WebBoostPartner";

const focusStyles =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2";

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);
  const [waOpen, setWaOpen] = useState(false);

  const waButtonRef = useRef<HTMLButtonElement>(null);
  const chatId = useId();

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!waOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setWaOpen(false);
        waButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => window.removeEventListener("keydown", handleEscape);
  }, [waOpen]);

  const waLink = `https://wa.me/${PHONE}?text=${encodeURIComponent(PREFILL)}`;

  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  const closeWhatsApp = () => {
    setWaOpen(false);
    waButtonRef.current?.focus();
  };

  return (
    <>
      {/* Back to top */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Terug naar boven"
        aria-hidden={!showTop}
        tabIndex={showTop ? 0 : -1}
        disabled={!showTop}
        className={`fixed bottom-6 left-6 z-[9999] flex h-12 w-12 items-center justify-center rounded-full shadow-lg transition-all duration-300 ${focusStyles} ${
          showTop
            ? "pointer-events-auto translate-y-0 bg-foreground text-white opacity-100 hover:bg-brand"
            : "pointer-events-none translate-y-4 bg-foreground text-white opacity-0"
        }`}
      >
        <ArrowUp size={20} aria-hidden="true" />
      </button>

      {/* WhatsApp */}
      <div className="fixed bottom-6 right-6 z-[9999] flex flex-col-reverse items-end">
        {/* WhatsApp Floating Button */}
        <button
          ref={waButtonRef}
          type="button"
          onClick={() => setWaOpen((current) => !current)}
          aria-label={waOpen ? "Sluit WhatsApp chat" : "Open WhatsApp chat"}
          aria-expanded={waOpen}
          aria-controls={chatId}
          className={`flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${focusStyles}`}
        >
          {waOpen ? (
            <X size={24} aria-hidden="true" />
          ) : (
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              width="28"
              height="28"
              aria-hidden="true"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
          )}
        </button>

        {/* Chatvenster */}
        {waOpen && (
          <div
            id={chatId}
            role="region"
            aria-label="WhatsApp-chat met WebBoost Partner"
            className="mb-4 w-[320px] overflow-hidden rounded-lg border border-border-subtle bg-background shadow-xl animate-in fade-in slide-in-from-bottom-4 duration-300"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border-subtle bg-background-secondary p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white">
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    width="20"
                    height="20"
                    aria-hidden="true"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </div>

                <div>
                  <p className="font-sans text-sm font-semibold text-foreground">
                    WebBoost Partner
                  </p>
                  <p className="flex items-center gap-1.5 text-xs text-foreground-muted">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-[#25D366]"
                      aria-hidden="true"
                    />
                    Bereikbaar via WhatsApp
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeWhatsApp}
                aria-label="Sluit chatvenster"
                className={`p-1 text-foreground-muted transition-colors hover:text-foreground ${focusStyles}`}
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            {/* Chat Body */}
            <div className="bg-background p-4">
              <div className="mb-4 rounded-lg bg-background-secondary p-3 text-sm leading-relaxed text-foreground">
                Hallo! Hoe kan ik u helpen met een snelle, moderne website?
              </div>

              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className={`block w-full rounded-md bg-[#25D366] py-3 text-center font-sans text-sm font-medium text-white transition-colors hover:bg-[#20bd5a] ${focusStyles}`}
              >
                Start Chat
              </a>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
