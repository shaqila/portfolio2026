import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Pipeline from "@/components/Pipeline";
import { aiProjects, contact, frontendProjects } from "@/content/site";

const principles = [
  "Label real cases before tuning prompts",
  "The model reads, the code decides",
  "Ship behind a flag",
  "The interface is part of the agent",
];

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        {/* Hero */}
        <section className="mx-auto max-w-5xl px-4 pt-16 pb-20 sm:px-6 sm:pt-24 sm:pb-28">
          <p className="mb-6 text-muted">
            Shaqila Erbeliza, AI engineer.{" "}
            <span className="text-accent">Open to new roles.</span>
          </p>
          <h1 className="max-w-4xl font-serif text-[2.6rem] leading-[1.05] font-normal tracking-tight text-balance sm:text-7xl">
            I build AI agents that ops teams trust with{" "}
            <em className="text-accent">real money</em>.
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">
            The model reads, code checks, a person decides. Three years of
            frontend before that.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
            <Link
              href="/work/ops-assistant"
              className="inline-flex min-h-12 items-center justify-center rounded-md bg-accent px-5 font-medium text-accent-ink transition-opacity hover:opacity-90 active:opacity-80"
            >
              See the main case study
            </Link>
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex min-h-12 items-center justify-center px-1 font-medium underline decoration-line underline-offset-4 hover:decoration-ink"
            >
              Email me
            </a>
          </div>
        </section>

        {/* Featured AI work */}
        <section
          id="work"
          aria-labelledby="work-title"
          className="border-y border-line bg-surface"
        >
          <div className="mx-auto grid max-w-5xl gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            <div>
              <h2 id="work-title" className="mb-2 text-sm text-muted">
                Featured
              </h2>
              <h3 className="font-serif text-4xl leading-tight sm:text-5xl">
                Ops Assistant
              </h3>
              <p className="mt-4 text-lg leading-relaxed">
                A Slack agent that helps a fintech ops team verify customer
                payments.
              </p>
              <p className="mt-6 border-t border-line pt-6 text-muted">
                In production since late 2026 · human approval on every case
              </p>
              <Link
                href="/work/ops-assistant"
                className="mt-6 inline-flex min-h-11 items-center font-medium underline decoration-accent decoration-2 underline-offset-4 hover:text-accent"
              >
                Read the case study
              </Link>
            </div>
            <figure>
              <Pipeline />
            </figure>
          </div>
        </section>

        {/* More AI work */}
        <section
          aria-labelledby="more-ai-title"
          className="mx-auto max-w-5xl px-4 pt-16 sm:px-6 sm:pt-24"
        >
          <h2 id="more-ai-title" className="text-sm text-muted">
            More AI work
          </h2>
          <ul className="mt-6 grid gap-10 border-t border-line pt-10 md:grid-cols-3 md:gap-8">
            {aiProjects.map((p) => (
              <li key={p.title} className="flex flex-col">
                <h3 className="font-serif text-2xl leading-tight">{p.title}</h3>
                <p className="mt-1 text-sm text-muted">{p.meta}</p>
                <p className="mt-4 leading-relaxed">{p.summary}</p>
                <p className="mt-3 text-sm text-muted">{p.proof}</p>
                <div className="mt-auto flex flex-wrap gap-x-5 pt-4">
                  {p.caseStudy && (
                    <Link
                      href={p.caseStudy}
                      className="inline-flex min-h-11 items-center font-medium underline decoration-accent decoration-2 underline-offset-4 hover:text-accent"
                    >
                      Case study
                      <span className="sr-only">: {p.title}</span>
                    </Link>
                  )}
                  {p.link && (
                    <a
                      href={p.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center underline decoration-line underline-offset-4 hover:decoration-ink"
                    >
                      {p.link.label}
                      <span className="sr-only"> for {p.title}</span>
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Principles */}
        <section
          aria-labelledby="principles-title"
          className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24"
        >
          <h2
            id="principles-title"
            className="font-serif text-3xl leading-tight sm:text-4xl"
          >
            How I work
          </h2>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2">
            {principles.map((p, i) => (
              <li key={p} className="flex items-baseline gap-4 text-lg">
                <span
                  aria-hidden="true"
                  className="font-serif text-2xl text-accent italic"
                >
                  {i + 1}
                </span>
                {p}
              </li>
            ))}
          </ol>
        </section>

        {/* Frontend work */}
        <section
          aria-labelledby="frontend-title"
          className="border-t border-line"
        >
          <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24">
            <h2
              id="frontend-title"
              className="font-serif text-3xl leading-tight sm:text-4xl"
            >
              Frontend, 2021 to 2025
            </h2>
            <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-8 lg:grid-cols-4">
              {frontendProjects.map((p) => {
                const body = (
                  <>
                    <div className="relative aspect-video overflow-hidden rounded-md border border-line bg-surface">
                      <Image
                        src={p.image}
                        alt={`Screenshot of ${p.title}`}
                        fill
                        sizes="(min-width: 1024px) 240px, 50vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                    <h3 className="mt-3 font-semibold group-hover:text-accent">
                      {p.title}
                      {p.link && (
                        <span className="sr-only"> (opens live site)</span>
                      )}
                    </h3>
                    <p className="text-sm text-muted">{p.kind}</p>
                  </>
                );
                return (
                  <li key={p.title}>
                    {p.link ? (
                      <a
                        href={p.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group block"
                      >
                        {body}
                      </a>
                    ) : (
                      <div className="group">{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* About */}
        <section
          id="about"
          aria-labelledby="about-title"
          className="border-t border-line bg-surface"
        >
          <div className="mx-auto grid max-w-5xl gap-6 px-4 py-16 sm:px-6 sm:py-20 md:grid-cols-[1fr_2fr]">
            <h2
              id="about-title"
              className="font-serif text-3xl leading-tight sm:text-4xl"
            >
              About
            </h2>
            <div className="space-y-4 text-lg leading-relaxed">
              <p>
                Frontend engineer turned AI engineer. The hard part of AI in
                production isn’t calling the model. It’s deciding what the
                model may decide.
              </p>
              <p className="text-base text-muted">
                TypeScript · Node · Next.js · React · Angular · Postgres ·
                Claude API · MCP · Playwright · Docker
              </p>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          aria-labelledby="contact-title"
          className="mx-auto max-w-5xl px-4 py-20 sm:px-6 sm:py-28"
        >
          <h2
            id="contact-title"
            className="max-w-3xl font-serif text-4xl leading-tight sm:text-6xl"
          >
            Hiring for AI engineering?
          </h2>
          <a
            href={`mailto:${contact.email}`}
            className="mt-8 inline-block font-serif text-2xl break-all text-accent underline decoration-2 underline-offset-[6px] hover:opacity-80 sm:text-4xl"
          >
            {contact.email}
          </a>
          <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-2">
            <li>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center underline decoration-line underline-offset-4 hover:decoration-ink"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center underline decoration-line underline-offset-4 hover:decoration-ink"
              >
                GitHub
              </a>
            </li>
          </ul>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
