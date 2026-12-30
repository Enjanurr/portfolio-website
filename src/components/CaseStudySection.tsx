import Image from "next/image";
import { ArrowRight, Github, Video } from "lucide-react";
import { PICKLE_COURT_CASE_STUDY } from "@/data/caseStudy";

export default function CaseStudySection() {
  const study = PICKLE_COURT_CASE_STUDY;
  const hasGithubUrl = Boolean(study.githubUrl?.trim());

  return (
    <section id="case-study" className="border-t border-white/10">
      <div className="mx-auto max-w-5xl px-6 py-20">
        <h2 className="font-mono text-sm font-medium tracking-wider text-zinc-400">
          01 — Featured case study
        </h2>

        <div className="mt-6 overflow-hidden rounded-xl border border-zinc-800/80 bg-zinc-900/50">
          <div className="relative aspect-[16/8] w-full overflow-hidden border-b border-zinc-800/80 bg-zinc-950">
            <Image
              src={study.image}
              alt={study.imageAlt}
              fill
              priority
              sizes="(min-width: 1024px) 976px, 100vw"
              className="object-cover object-top"
            />
          </div>

          <div className="flex flex-col gap-8 p-6 md:p-8">
            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-2xl font-bold tracking-tight text-white md:text-3xl">
                  {study.title}
                </h3>
                <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs tracking-wider text-emerald-300">
                  Live demo on request
                </span>
              </div>

              <p className="max-w-3xl text-sm leading-relaxed text-zinc-300 md:text-base">
                {study.summary}
              </p>

              <p className="max-w-3xl text-sm leading-relaxed text-zinc-400">
                {study.roles}
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <h4 className="font-mono text-xs tracking-wider text-zinc-400">
                  WHAT I BUILT
                </h4>
                <ul className="mt-3 flex flex-col gap-2.5 text-sm leading-relaxed text-zinc-300">
                  {study.whatIBuilt.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-xs tracking-wider text-zinc-400">
                  THE HARD PARTS
                </h4>
                <ul className="mt-3 flex flex-col gap-2.5 text-sm leading-relaxed text-zinc-300">
                  {study.hardParts.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid gap-6 border-t border-zinc-800/80 pt-6 md:grid-cols-2">
              <div>
                <h4 className="font-mono text-xs tracking-wider text-zinc-400">
                  STACK
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {study.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-zinc-800 bg-zinc-950/70 px-2.5 py-1 font-mono text-xs tracking-wider text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-mono text-xs tracking-wider text-zinc-400">
                  STATUS
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                  {study.status}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2 rounded-lg border border-dashed border-zinc-700 bg-zinc-950/60 p-4 sm:flex-row sm:items-center sm:gap-3">
              <Video
                className="h-4 w-4 shrink-0 text-zinc-400"
                aria-hidden="true"
              />
              <p className="font-mono text-xs tracking-wider text-zinc-400">
                {study.recordingNote}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 rounded-md bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-950 transition-colors duration-200 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/80 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-900"
              >
                Request a walkthrough
                <ArrowRight className="h-4 w-4" />
              </a>

              {hasGithubUrl && (
                <a
                  href={study.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-zinc-700 px-4 py-2 text-sm font-medium text-zinc-300 transition-colors duration-200 hover:border-zinc-500 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/80 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-900"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
