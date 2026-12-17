import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface CTASectionProps {
  wide?: boolean;
  title?: string;
  subtitle?: string;
  button?: string;
  href?: string;
}

export default function CTASection({
  wide = false,
  title = "Heeft u plannen voor een nieuwe website?",
  subtitle = "Vertel mij wat u met uw website wilt bereiken. Ik denk met u mee over de mogelijkheden en geef u een helder beeld van de aanpak, de investering en wat daarbij past.",
  button = "Bespreek uw website",
  href = "/contact?intent=advies",
}: CTASectionProps) {
  return (
    <section
      className="relative isolate overflow-hidden bg-[#F7F5F0] py-20 text-[#242B28] sm:py-28 lg:py-32"
      data-testid="cta-section"
    >
      {/* Subtiele decoratieve accenten */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-48 h-[34rem] w-[34rem] rounded-full border border-[#173F35]/[0.07]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-32 h-[26rem] w-[26rem] rounded-full border border-[#173F35]/[0.06]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 -left-40 h-[30rem] w-[30rem] rounded-full bg-[#D8E8E3]/50 blur-3xl"
      />

      <div
        className={`relative z-10 mx-auto flex w-full flex-col items-center px-6 text-center sm:px-8 lg:px-12 ${
          wide ? "max-w-[1600px]" : "max-w-5xl"
        }`}
      >
        <p className="mb-6 font-sans text-xs font-semibold uppercase tracking-[0.22em] text-[#173F35] sm:mb-8">
          Persoonlijk kennismaken
        </p>

        <h2 className="mb-7 max-w-4xl font-serif text-4xl leading-[1.12] tracking-tight text-[#242B28] text-balance sm:text-5xl lg:text-6xl">
          {title}
        </h2>

        <p className="mb-9 max-w-2xl font-sans text-base leading-relaxed text-[#626D68] sm:mb-10 sm:text-lg">
          {subtitle}
        </p>

        <Link
          href={href}
          className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-sm bg-[#173F35] px-8 py-4 font-sans text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#2B6B5B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#173F35] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F5F0]"
          data-testid="cta-button"
        >
          {button}
          <ArrowRight
            size={18}
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>

        <p className="mt-6 font-sans text-sm text-[#626D68]">
          Rechtstreeks contact, zonder verplichtingen.
        </p>
      </div>
    </section>
  );
}
