import Image from "next/image";
import { ExternalLink, Github } from "lucide-react";
import type { Project } from "@/data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  const isContain = project.imageFit === "contain";
  const hasGithubUrl = Boolean(project.githubUrl?.trim());
  const hasLiveUrl = Boolean(project.liveUrl?.trim());
  const isLiveDemo = project.availabilityLabel === "Live demo";

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-zinc-800/80 bg-zinc-900/50 transition-all duration-200 hover:border-zinc-700 hover:shadow-[0_0_28px_-8px_rgba(16,185,129,0.35)]">
      <div
        className={`relative aspect-video w-full overflow-hidden border-b border-zinc-800/80 ${
          isContain ? "bg-zinc-950 p-2" : ""
        }`}
      >
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className={
            isContain
              ? "object-contain p-2"
              : "object-cover object-top transition-transform duration-200 group-hover:scale-[1.03]"
          }
        />
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6">
        <h3 className="text-lg font-semibold tracking-tight text-zinc-100">
          {project.title}
        </h3>

        <p className="text-sm font-normal leading-relaxed text-zinc-400">
          {project.description}
        </p>

        <div className="mt-1 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-zinc-800/80 px-2.5 py-0.5 font-mono text-xs font-medium tracking-wider text-zinc-300"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-col gap-2 pt-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span
              className={`font-mono text-xs tracking-wider ${
                isLiveDemo ? "text-emerald-400" : "text-zinc-500"
              }`}
            >
              {project.availabilityLabel}
            </span>

            <div className="flex flex-wrap items-center gap-2">
              {hasLiveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md bg-zinc-100 px-3 py-1.5 text-sm font-medium text-zinc-950 transition-colors duration-200 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/80 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-900"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  Live demo
                </a>
              )}

              {hasGithubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-zinc-700 px-3 py-1.5 text-sm font-medium text-zinc-300 transition-colors duration-200 hover:border-zinc-500 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/80 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-900"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  GitHub
                </a>
              )}
            </div>
          </div>

          {project.liveNote && (
            <p className="text-xs leading-relaxed text-zinc-500">
              {project.liveNote}
            </p>
          )}
        </div>
      </div>
    </article>
  );
}
