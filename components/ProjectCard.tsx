import Link from "next/link";
import Image from "next/image";
import { ExternalLink, ArrowRight } from "lucide-react";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  priority?: boolean;
}

export default function ProjectCard({
  project,
  priority = false,
}: ProjectCardProps) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-sm border border-border-subtle bg-background shadow-sm transition-shadow duration-300 hover:shadow-soft">
      <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-border-subtle bg-background-secondary">
        {project.isDemo && (
          <span className="absolute right-4 top-4 z-10 rounded-full bg-background px-3 py-1 font-sans text-xs font-medium text-foreground shadow-sm">
            Concept
          </span>
        )}

        <Image
          src={project.image}
          alt={`Website van ${project.name}`}
          fill
          className="object-contain object-center"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          priority={priority}
        />
      </div>

      <div className="flex flex-grow flex-col p-6 sm:p-8">
        <div className="mb-4">
          <h2 className="font-serif text-2xl leading-snug text-foreground">
            {project.name}
          </h2>

          <p className="mt-3 font-sans text-sm font-medium leading-relaxed text-brand-accessible">
            {project.resultMetric}
          </p>
        </div>

        <p className="mb-6 flex-grow font-sans text-sm leading-relaxed text-foreground-muted">
          {project.tagline}
        </p>

        {project.testimonial && (
          <blockquote className="mb-6 border-l-2 border-border-subtle pl-4">
            <p className="mb-3 font-sans text-sm italic leading-relaxed text-foreground-muted">
              &ldquo;{project.testimonial.quote}&rdquo;
            </p>

            <footer className="font-sans text-xs font-medium leading-relaxed text-foreground">
              {project.testimonial.author},{" "}
              {project.testimonial.role}
            </footer>
          </blockquote>
        )}

        {project.pageSpeed && (
          <div className="mb-6 border-y border-border-subtle py-3">
            <p className="font-sans text-xs font-medium text-foreground">
              Aanvullende technische meting
            </p>

            <p className="mt-1 font-sans text-xs leading-relaxed text-foreground-muted">
              PageSpeed Insights, {project.pageSpeed.measuredAt}. Mobiel:{" "}
              {project.pageSpeed.mobile.performance}/100. Desktop:{" "}
              {project.pageSpeed.desktop.performance}/100.
            </p>

            <p className="mt-1 font-sans text-xs leading-relaxed text-foreground-muted">
              Een momentopname. Bekijk de projectpagina voor alle scores.
            </p>
          </div>
        )}

        <div className="mt-auto flex flex-col gap-3">
          <Link
            href={`/portfolio/${project.slug}`}
            className="group/btn inline-flex w-full items-center justify-center gap-2 rounded-sm bg-background-secondary px-4 py-3 font-sans text-sm font-medium text-foreground transition-colors hover:bg-border-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accessible focus-visible:ring-offset-2"
          >
            Bekijk project
            <ArrowRight
              size={16}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover/btn:translate-x-1"
            />
          </Link>

          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Bezoek de website van ${project.name} (opent in nieuw tabblad)`}
            className="inline-flex items-center justify-center gap-2 py-2 font-sans text-xs font-medium text-foreground-muted transition-colors hover:text-brand-accessible focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accessible focus-visible:ring-offset-2"
          >
            {project.isDemo ? "Bekijk het concept" : "Bezoek website"}
            <ExternalLink size={13} aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}