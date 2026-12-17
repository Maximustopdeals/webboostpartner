import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  priority?: boolean;
  featured?: boolean;
  reverse?: boolean;
}

export default function ProjectCard({
  project,
  priority = false,
}: ProjectCardProps) {
  const quote = project.testimonial?.quote;
  const shortQuote =
    quote && quote.length > 155
      ? `${quote.slice(0, 155).trimEnd()}…`
      : quote;

  return (
    <article
      id={project.slug}
      className="group flex h-full flex-col overflow-hidden border border-border-subtle bg-background transition-all duration-500 hover:-translate-y-1 hover:border-brand/30 hover:shadow-[0_18px_50px_rgba(36,43,40,0.08)]"
    >
      {/* Projectafbeelding */}
      <Link
        href={`/portfolio/${project.slug}`}
        aria-label={`Bekijk het project ${project.name}`}
        className="relative block aspect-[16/10] overflow-hidden bg-background-secondary"
      >
        <Image
          src={project.image}
          alt={`Websiteontwerp voor ${project.name}`}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
          className="object-contain p-3 transition-transform duration-700 ease-out group-hover:scale-[1.025] sm:p-5"
        />

        <span className="absolute left-4 top-4 z-10 bg-background/95 px-3 py-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-brand">
          {project.categoryLabel}
        </span>

        {project.isDemo && (
          <span className="absolute bottom-4 right-4 z-10 border border-border-subtle bg-background/95 px-3 py-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-foreground">
            Conceptontwerp
          </span>
        )}
      </Link>

      {/* Compacte projectinformatie */}
      <div className="flex flex-1 flex-col p-5 sm:p-7 lg:p-8">
        <div className="mb-3 flex items-center gap-2">
          <span className="h-px w-6 bg-brand" />
          <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-foreground-muted">
            {project.isDemo ? "Eigen concept" : "Gerealiseerd project"}
          </span>
        </div>

        <h2 className="font-serif text-2xl leading-tight tracking-tight text-foreground transition-colors duration-300 group-hover:text-brand sm:text-[1.7rem]">
          {project.headline}
        </h2>

        <p className="mt-3 line-clamp-2 font-sans text-sm leading-relaxed text-foreground-muted sm:text-[15px]">
          {project.tagline}
        </p>

        {/* Resultaat / bijdrage */}
        <div className="mt-5 border-t border-border-subtle pt-4">
          <p className="mb-1 font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-brand">
            Mijn bijdrage
          </p>
          <p className="line-clamp-2 font-sans text-sm leading-relaxed text-foreground">
            {project.resultMetric}
          </p>
        </div>

        {/* Korte klantreactie */}
        {shortQuote && project.testimonial && (
          <figure className="mt-5 border-t border-border-subtle pt-4">
            <blockquote className="line-clamp-2 font-serif text-base italic leading-relaxed text-foreground">
              “{shortQuote}”
            </blockquote>
            <figcaption className="mt-2 font-sans text-xs font-semibold text-foreground-muted">
              {project.testimonial.author}
              <span className="font-normal"> · {project.testimonial.role}</span>
            </figcaption>
          </figure>
        )}

        {/* Compacte PageSpeed-vermelding */}
        {project.pageSpeed && (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle pt-4">
            <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-foreground-muted">
              PageSpeed prestaties
            </span>
            <span className="font-sans text-sm font-semibold tabular-nums text-brand">
              {project.pageSpeed.mobile.performance} mobiel
              <span className="mx-1.5 text-border-subtle">/</span>
              {project.pageSpeed.desktop.performance} desktop
            </span>
          </div>
        )}

        {/* Acties */}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-5 mt-6">
          <Link
            href={`/portfolio/${project.slug}`}
            className="inline-flex min-h-10 items-center gap-2 font-sans text-sm font-semibold text-brand transition-colors hover:text-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accessible focus-visible:ring-offset-2"
          >
            Bekijk project
            <ArrowRight
              size={16}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>

          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Bezoek de website van ${project.name} (opent in nieuw tabblad)`}
            className="inline-flex min-h-10 items-center gap-2 font-sans text-xs font-medium text-foreground-muted transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accessible focus-visible:ring-offset-2"
          >
            {project.isDemo ? "Bekijk concept" : "Live website"}
            <ExternalLink size={13} aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
