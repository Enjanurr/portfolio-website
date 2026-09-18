import Image from "next/image";
import { Github } from "lucide-react";

export interface Project {
  id: string | number;
  title: string;
  description: string;
  tags: string[];
  image: string;
  githubUrl: string;
}

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-xl border border-zinc-800/80 bg-zinc-900/50 transition-all duration-200 hover:border-zinc-700 hover:shadow-[0_0_28px_-8px_rgba(16,185,129,0.35)]">
      <div className="relative aspect-video w-full overflow-hidden border-b border-zinc-800/80">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-200 group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6">
        <h3 className="text-lg font-semibold tracking-tight text-zinc-100">
          {project.title}
        </h3>

        <p className="line-clamp-3 text-sm font-normal leading-relaxed text-zinc-400">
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

        <div className="mt-auto pt-4">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border border-zinc-700 px-3 py-1.5 text-sm font-medium text-zinc-300 transition-colors duration-200 hover:border-zinc-500 hover:text-white"
          >
            <Github className="h-4 w-4" />
            GitHub
          </a>
        </div>
      </div>
    </div>
  );
}