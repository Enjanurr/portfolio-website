import { AlertTriangle, FileText, Github, Linkedin, Mail } from "lucide-react";
import Navbar from "@/components/Navbar";
import FeaturedProjectSection from "@/components/FeaturedProjectSection";
import ProjectCard from "@/components/ProjectCard";
import ContactForm from "@/components/ContactForm";
import { PROJECTS } from "@/data/projects";
import { SITE_CONFIG, getContactEmail } from "@/config/site";

const SERVICES = [
  "Booking systems",
  "Small business websites",
  "Dashboards & admin tools",
  "Bug fixes",
];

const HOW_I_WORK = [
  {
    step: "01",
    title: "Scope",
    description:
      "We clarify the problem, users, and features first, then put the deliverables and timeline in writing before work starts.",
  },
  {
    step: "02",
    title: "Deposit",
    description:
      "Once the scope is agreed, an upfront deposit secures the build schedule. Terms and payment schedule are defined per project.",
  },
  {
    step: "03",
    title: "Milestones",
    description:
      "Work moves in reviewable checkpoints so you can test progress, give feedback early, and avoid surprises near launch.",
  },
  {
    step: "04",
    title: "Handover & ownership",
    description:
      "You receive documentation and a clean handover. You own your accounts, hosting, database, and source code.",
  },
];

const STACK = [
  "TypeScript",
  "React",
  "Next.js",
  "Vite",
  "Node.js",
  "Express",
  "PostgreSQL",
  "Supabase",
  "MongoDB",
  "Tailwind CSS",
  "Python",
  "Django",
];

const SOCIALS = [
  { label: "github", href: SITE_CONFIG.socials[0].href, icon: Github },
  { label: "linkedin", href: SITE_CONFIG.socials[1].href, icon: Linkedin },
];

export default function Home() {
  const contactEmail = getContactEmail();

  return (
    <div className="bg-zinc-950">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-zinc-100 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-zinc-950"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="bg-zinc-950">
        {/* Hero */}
        <section className="mx-auto flex max-w-5xl flex-col gap-6 px-6 pb-20 pt-20 md:pt-28">
          <p className="font-mono text-xs tracking-wider text-emerald-400">
            {SITE_CONFIG.name} · {SITE_CONFIG.handle}
          </p>

          <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.1] tracking-tight text-white md:text-6xl">
            I build booking systems, business websites, and internal tools.
          </h1>

          <p className="max-w-2xl text-base font-normal leading-relaxed text-zinc-400">
            I&apos;m {SITE_CONFIG.name}, a BSIT student and full-stack web
            developer helping small businesses and teams build booking systems,
            small business websites, dashboards and admin tools, and reliable
            bug fixes using React, Next.js, TypeScript, Express, and PostgreSQL
            or MongoDB.
          </p>

          <div className="flex flex-wrap items-center gap-5">
            {SOCIALS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-sm font-mono text-sm text-zinc-400 transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/80"
              >
                <social.icon className="h-4 w-4" aria-hidden="true" />
                {social.label}
                <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#contact"
              className="inline-flex items-center rounded-md bg-zinc-100 px-5 py-2.5 text-sm font-medium text-zinc-950 transition-colors duration-200 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/80 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
            >
              Request a project
            </a>

            <a
              href="#featured-project"
              className="inline-flex items-center rounded-md border border-zinc-700 px-5 py-2.5 text-sm font-medium text-zinc-300 transition-colors duration-200 hover:border-zinc-500 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/80 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
            >
              View Featured Project
            </a>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-zinc-800 px-5 py-2.5 text-sm font-medium text-zinc-400 transition-colors duration-200 hover:border-zinc-600 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/80 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              Resume
            </a>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            {SERVICES.map((service) => (
              <span
                key={service}
                className="rounded-full border border-zinc-800 px-3 py-1 font-mono text-xs tracking-wider text-zinc-400"
              >
                {service}
              </span>
            ))}
          </div>
        </section>

        {/* Featured Project */}
        <FeaturedProjectSection />

        {/* Projects */}
        <section id="projects" className="border-t border-white/10">
          <div className="mx-auto max-w-5xl px-6 py-20">
            <h2 className="font-mono text-sm font-medium tracking-wider text-zinc-400">
              02 — Projects
            </h2>

            <p className="mt-3 max-w-xl text-sm font-normal leading-relaxed text-zinc-400">
              Selected full-stack, backend, and mobile projects. Most run
              locally, with walkthroughs or live demos available on request.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {PROJECTS.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        </section>

        {/* How I Work */}
        <section id="how-i-work" className="border-t border-white/10">
          <div className="mx-auto max-w-5xl px-6 py-20">
            <h2 className="font-mono text-sm font-medium tracking-wider text-zinc-400">
              03 — How I work
            </h2>

            <p className="mt-3 max-w-xl text-sm font-normal leading-relaxed text-zinc-400">
              A straightforward process from first conversation to handover, so
              you always know what&apos;s being built and what you own.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {HOW_I_WORK.map((item) => (
                <div
                  key={item.step}
                  className="rounded-xl border border-zinc-800/80 bg-zinc-900/50 p-6"
                >
                  <p className="font-mono text-xs tracking-wider text-emerald-400">
                    {item.step}
                  </p>
                  <h3 className="mt-2 text-base font-semibold text-zinc-100">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="border-t border-white/10">
          <div className="mx-auto grid max-w-5xl gap-10 px-6 py-20 md:grid-cols-2">
            <div>
              <h2 className="font-mono text-sm font-medium tracking-wider text-zinc-400">
                04 — About
              </h2>

              <p className="mt-3 max-w-md text-sm font-normal leading-relaxed text-zinc-400">
                I&apos;m a BSIT student who likes shipping complete things, not
                just the UI, but the API, database, and the systems behind it.
                Most of my recent work involves React, Next.js, Express,
                PostgreSQL, and MongoDB, with Django for several backend
                projects. I&apos;m also building my cybersecurity fundamentals
                through hands-on practice, because understanding how systems
                break helps me build ones that are more secure and reliable.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-zinc-100">Stack</h3>

              <div className="mt-4 flex flex-wrap gap-2">
                {STACK.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-zinc-800 bg-zinc-900/60 px-2.5 py-1 font-mono text-xs tracking-wider text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Resume */}
        <section id="resume" className="border-t border-white/10">
          <div className="mx-auto max-w-5xl px-6 py-20">
            <h2 className="font-mono text-sm font-medium tracking-wider text-zinc-400">
              05 — Resume
            </h2>

            <div className="mt-3 flex flex-col gap-5 rounded-xl border border-zinc-800/80 bg-zinc-900/50 p-6 md:flex-row md:items-center md:justify-between">
              <div>
                <h3 className="text-lg font-semibold text-zinc-100">
                  View my resume
                </h3>

                <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-400">
                  Learn more about my education, technical skills, projects, and
                  experience.
                </p>
              </div>

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-1.5 rounded-md bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-950 transition-colors duration-200 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/80 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-900"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                View Resume
              </a>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="border-t border-white/10">
          <div className="mx-auto max-w-5xl px-6 py-20">
            <h2 className="font-mono text-sm font-medium tracking-wider text-zinc-400">
              06 — Contact
            </h2>

            <p className="mt-3 max-w-xl text-sm font-normal leading-relaxed text-zinc-400">
              Need a booking system, small business website, dashboard or admin
              tool, or a bug fixed? Tell me what you&apos;re working on and
              I&apos;ll reply with next steps.
            </p>

            <div className="mt-10 grid gap-8 md:grid-cols-2">
              <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/50 p-6">
                <p className="font-mono text-xs tracking-wider text-zinc-500">
                  EMAIL
                </p>

                {contactEmail.isConfigured ? (
                  <a
                    href={`mailto:${contactEmail.email}`}
                    className="mt-1.5 flex items-center gap-2 break-all rounded-sm text-base font-medium text-zinc-100 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/80"
                  >
                    <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{contactEmail.email}</span>
                  </a>
                ) : (
                  <div className="mt-2 rounded-md border border-dashed border-amber-500/50 bg-amber-500/10 p-3">
                    <p className="flex items-center gap-2 break-all font-mono text-xs text-amber-300">
                      <AlertTriangle
                        className="h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{contactEmail.email}</span>
                    </p>
                    <p className="mt-1 text-xs text-zinc-400">
                      Set CONTACT_EMAIL to enable direct email.
                    </p>
                  </div>
                )}

                <div className="mt-6 flex flex-col gap-3 border-t border-zinc-800/80 pt-6">
                  {SOCIALS.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-fit items-center gap-1.5 rounded-sm font-mono text-sm text-zinc-400 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/80"
                    >
                      <social.icon className="h-4 w-4" aria-hidden="true" />
                      {social.label}
                      <span aria-hidden="true">↗</span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/50 p-6">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 py-8 font-mono text-xs text-zinc-500 md:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {SITE_CONFIG.name} (
            {SITE_CONFIG.handle}). All rights reserved.
          </p>

          <div className="flex gap-4">
            {SOCIALS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-sm hover:text-zinc-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/80"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
