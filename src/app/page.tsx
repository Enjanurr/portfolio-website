import { Github, Linkedin, Mail, FileText } from "lucide-react";
import Navbar from "@/components/Navbar";
import ProjectCard, { Project } from "@/components/ProjectCard";
import ContactForm from "@/components/ContactForm";
import projects from "@/data/projects.json";

const STACK = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Express",
  "MongoDB",
  "Tailwind CSS",
  "Python",
  "Django",
];

const HIGHLIGHTS = ["full-stack", "MERN + Next.js", "security fundamentals"];

const SOCIALS = [
  { label: "github", href: "https://github.com/Enjanurr", icon: Github },
  {
    label: "linkedin",
    href: "https://www.linkedin.com/in/johnru-bajenting-57880a342/",
    icon: Linkedin,
  },
];

const CONTACT_EMAIL = process.env.CONTACT_EMAIL;

export default function Home() {
  const projectList = projects as Project[];

  return (
    <main className="bg-zinc-950">
      <Navbar />

      {/* Hero */}
      <section className="mx-auto flex max-w-5xl flex-col gap-6 px-6 pb-20 pt-24 md:pt-32">
        <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.1] tracking-tight text-white md:text-6xl">
          I build full-stack products that feel obvious to use.
        </h1>

        <p className="max-w-xl text-base font-normal leading-relaxed text-zinc-400">
          I&apos;m a BSIT student focused on full-stack web development,
          building applications with React, Next.js, Node.js, and modern
          backend technologies. I&apos;m also developing a strong foundation
          in system design, cybersecurity, and AI integrations, with a focus
          on building practical and reliable software.
        </p>

        <div className="flex flex-wrap items-center gap-5">
          {SOCIALS.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-sm text-zinc-400 transition-colors duration-200 hover:text-white"
            >
              <social.icon className="h-4 w-4" />
              {social.label}
              <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href="#projects"
            className="inline-flex items-center rounded-md bg-zinc-100 px-5 py-2.5 text-sm font-medium text-zinc-950 transition-colors duration-200 hover:bg-white"
          >
            View Projects
          </a>

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border border-zinc-700 px-5 py-2.5 text-sm font-medium text-zinc-300 transition-colors duration-200 hover:border-zinc-500 hover:text-white"
          >
            <FileText className="h-4 w-4" />
            Resume
          </a>

          {HIGHLIGHTS.map((item) => (
            <span
              key={item}
              className="rounded-full border border-zinc-800 px-3 py-1 font-mono text-xs tracking-wider text-zinc-500"
            >
              {item}
            </span>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="mx-auto max-w-5xl px-6 py-20">
        <h2 className="font-mono text-sm tracking-wider text-zinc-500">
          01 — projects
        </h2>

        <p className="mt-3 max-w-xl text-sm font-normal leading-relaxed text-zinc-400">
          A few things I&apos;ve built recently, spanning full-stack apps and
          smaller frontend exercises.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projectList.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" className="border-t border-white/10">
        <div className="mx-auto grid max-w-5xl gap-10 px-6 py-20 md:grid-cols-2">
          <div>
            <h2 className="font-mono text-sm tracking-wider text-zinc-500">
              02 — about
            </h2>

            <p className="mt-3 max-w-md text-sm font-normal leading-relaxed text-zinc-400">
              I&apos;m a BSIT student who likes shipping complete things, not
              just the UI, but the API, database, and the systems behind it.
              Most of my recent work involves the MERN stack and Next.js, with
              Django for a few backend projects. I&apos;m also building my
              cybersecurity fundamentals through hands-on practice, because I
              believe understanding how systems break helps me build ones that
              are more secure and reliable.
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
          <h2 className="font-mono text-sm tracking-wider text-zinc-500">
            03 — resume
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
              className="inline-flex w-fit items-center gap-1.5 rounded-md bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-950 transition-colors duration-200 hover:bg-white"
            >
              <FileText className="h-4 w-4" />
              View Resume
            </a>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="border-t border-white/10">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <h2 className="font-mono text-sm tracking-wider text-zinc-500">
            04 — contact
          </h2>

          <p className="mt-3 max-w-xl text-sm font-normal leading-relaxed text-zinc-400">
            Open to internships, freelance work, and anything interesting.
          </p>

          <div className="mt-10 grid gap-8 md:grid-cols-2">
            <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/50 p-6">
              <p className="font-mono text-xs tracking-wider text-zinc-500">
                EMAIL
              </p>

              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="mt-1.5 flex items-center gap-2 text-base font-medium text-zinc-100 hover:text-white"
              >
                <Mail className="h-4 w-4" />
                {CONTACT_EMAIL}
              </a>

              <div className="mt-6 flex flex-col gap-3 border-t border-zinc-800/80 pt-6">
                {SOCIALS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-sm text-zinc-400 hover:text-white"
                  >
                    <social.icon className="h-4 w-4" />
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

      {/* Footer */}
      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 py-8 font-mono text-xs text-zinc-500 md:flex-row">
          <p>&copy; {new Date().getFullYear()} Enjanurr. All rights reserved.</p>

          <div className="flex gap-4">
            {SOCIALS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-zinc-300"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </main>
  );
}