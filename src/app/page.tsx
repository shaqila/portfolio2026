import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import OpsDemo from "@/components/OpsDemo";
import NoiseChart from "@/components/NoiseChart";
import PrdMock from "@/components/PrdMock";
import { contact, frontendProjects } from "@/content/site";

const principles = [
  "Label real cases before tuning a prompt.",
  "The model reads. The code decides.",
  "Ship behind a flag.",
  "The interface is part of the agent.",
];

function CaseLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-11 items-center font-medium underline decoration-signal decoration-[3px] underline-offset-[6px] hover:text-accent"
    >
      {children}
    </Link>
  );
}

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        {/* Hero: the claim on the left, the proof running on the right */}
        <section className="mx-auto grid max-w-6xl gap-12 px-4 pt-12 pb-20 sm:px-6 sm:pt-20 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-16 lg:pb-28">
          <div>
            <p className="font-mono text-sm text-muted">
              Shaqila Erbeliza · AI engineer ·{" "}
              <span className="text-accent">open to new roles</span>
            </p>
            <h1 className="mt-6 font-display text-[3.2rem] leading-[0.95] font-extrabold tracking-[-0.035em] sm:text-7xl lg:text-[5.4rem]">
              AI agents people trust with{" "}
              <span className="relative whitespace-nowrap">
                <span className="relative z-10">real money.</span>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-[0.08em] z-0 h-[0.22em] bg-signal"
                />
              </span>
            </h1>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-muted">
              I build agents for operations teams, where the model reads, code
              checks, and a person decides. Frontend engineer before that.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
              <Link
                href="#work"
                className="inline-flex min-h-12 items-center rounded-md bg-ink px-5 font-medium text-bg hover:opacity-85 active:opacity-70"
              >
                See the work
              </Link>
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex min-h-12 items-center font-medium underline decoration-line decoration-2 underline-offset-[6px] hover:decoration-ink"
              >
                Email me
              </a>
            </div>
          </div>
          <OpsDemo />
        </section>

        {/* Work */}
        <section id="work" aria-labelledby="work-title" className="border-t border-line">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 id="work-title" className="sr-only">
              Selected work
            </h2>

            {/* 01 Ops Assistant */}
            <article className="grid gap-8 py-16 sm:py-24 lg:grid-cols-[auto_1fr_1.1fr] lg:items-center lg:gap-16">
              <p aria-hidden="true" className="font-mono text-sm text-muted lg:self-start">01</p>
              <div>
                <h3 className="font-display text-5xl leading-none font-bold tracking-tight sm:text-6xl">
                  Ops Assistant
                </h3>
                <p className="mt-6 text-lg leading-relaxed">
                  A Slack agent that helps a fintech ops team verify customer
                  payments. The demo at the top of this page replays how it
                  handles one case.
                </p>
                <p className="mt-3 text-muted">One of two engineers · fintech</p>
                <div className="mt-6">
                  <CaseLink href="/work/ops-assistant">Read the case study</CaseLink>
                </div>
              </div>
              <ul className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
                {[
                  ["In production", "on live cases since late 2026"],
                  ["Human approval", "on every case, by design"],
                  ["Evaluated", "against cases labeled by the ops team"],
                ].map(([k, v]) => (
                  <li key={k} className="rounded-xl border border-line bg-surface p-4">
                    <p className="font-display text-xl font-bold tracking-tight">{k}</p>
                    <p className="text-muted">{v}</p>
                  </li>
                ))}
              </ul>
            </article>

            {/* 02 Site Doctor */}
            <article className="grid gap-8 border-t border-line py-16 sm:py-24 lg:grid-cols-[auto_1fr_1.1fr] lg:items-center lg:gap-16">
              <p aria-hidden="true" className="font-mono text-sm text-muted lg:self-start">
                02
              </p>
              <div>
                <h3 className="font-display text-5xl leading-none font-bold tracking-tight sm:text-6xl">
                  Site Doctor AI
                </h3>
                <p className="mt-6 text-lg leading-relaxed">
                  Drafts web performance fixes with Claude, then uses
                  statistics to tell you whether they actually worked.
                </p>
                <p className="mt-3 text-muted">Solo project · 676 tests</p>
                <div className="mt-6">
                  <CaseLink href="/work/site-doctor">Read the case study</CaseLink>
                </div>
              </div>
              <NoiseChart />
            </article>

            {/* 03 PRD to prototype */}
            <article className="grid gap-8 border-t border-line py-16 sm:py-24 lg:grid-cols-[auto_1fr_1.2fr] lg:items-center lg:gap-16">
              <p aria-hidden="true" className="font-mono text-sm text-muted lg:self-start">
                03
              </p>
              <div className="lg:order-last">
                <PrdMock />
              </div>
              <div>
                <h3 className="font-display text-5xl leading-none font-bold tracking-tight sm:text-6xl">
                  PRD to prototype
                </h3>
                <p className="mt-6 text-lg leading-relaxed">
                  Product managers share a spec in Claude and get a clickable
                  prototype from the company design system.
                </p>
                <p className="mt-3 text-muted">Main contributor · MCP server</p>
                <div className="mt-6">
                  <CaseLink href="/work/prd-prototype">Read the case study</CaseLink>
                </div>
              </div>
            </article>

            {/* 04 Campaign kit, compact */}
            <article className="grid gap-4 border-t border-line py-12 lg:grid-cols-[auto_1fr_1fr] lg:gap-16">
              <p aria-hidden="true" className="font-mono text-sm text-muted">04</p>
              <h3 className="font-display text-3xl leading-tight font-bold tracking-tight">
                Campaign kit builder
              </h3>
              <p className="leading-relaxed text-muted">
                Turns a campaign brief into a paste-ready popup with an AI
                poster. I built its deploy pipeline and admin monitoring.
              </p>
            </article>
          </div>
        </section>

        {/* Principles: the one dark band */}
        <section aria-labelledby="principles-title" className="bg-band text-band-ink">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
            <h2 id="principles-title" className="font-mono text-sm text-band-muted">
              How I work
            </h2>
            <ol className="mt-10 space-y-6">
              {principles.map((p, i) => (
                <li
                  key={p}
                  className="flex items-baseline gap-5 font-display text-3xl leading-tight font-bold tracking-tight sm:text-5xl"
                >
                  <span aria-hidden="true" className="font-mono text-base font-normal text-band-signal">
                    0{i + 1}
                  </span>
                  {p}
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Frontend */}
        <section aria-labelledby="frontend-title">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 id="frontend-title" className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Before AI: frontend
              </h2>
              <p className="text-muted">2021 to 2025</p>
            </div>
            <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
              {frontendProjects.map((p) => {
                const body = (
                  <>
                    <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-line bg-surface">
                      <Image
                        src={p.image}
                        alt={`Screenshot of ${p.title}`}
                        fill
                        sizes="(min-width: 1024px) 280px, 50vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                      />
                    </div>
                    <h3 className="mt-3 font-semibold group-hover:text-accent">
                      {p.title}
                      {p.link && <span className="sr-only"> (opens live site)</span>}
                    </h3>
                    <p className="text-sm text-muted">{p.kind}</p>
                  </>
                );
                return (
                  <li key={p.title}>
                    {p.link ? (
                      <a href={p.link} target="_blank" rel="noopener noreferrer" className="group block">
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

        {/* About + contact */}
        <section id="about" aria-labelledby="about-title" className="border-t border-line">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 py-20 sm:px-6 md:grid-cols-[1fr_1.5fr] md:gap-16">
            <h2 id="about-title" className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              About
            </h2>
            <div className="space-y-4 text-lg leading-relaxed">
              <p>
                Frontend engineer turned AI engineer. The hard part of AI in
                production isn’t calling the model. It’s deciding what the
                model is allowed to decide.
              </p>
              <p className="font-mono text-sm text-muted">
                TypeScript · Node · Next.js · React · Angular · Postgres ·
                Claude API · MCP · Playwright · Docker
              </p>
            </div>
          </div>
        </section>

        <section id="contact" aria-labelledby="contact-title" className="bg-signal text-on-signal">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
            <h2 id="contact-title" className="font-display text-5xl leading-[0.95] font-extrabold tracking-[-0.03em] sm:text-8xl">
              Hiring for AI engineering?
            </h2>
            <a
              href={`mailto:${contact.email}`}
              className="mt-10 inline-block font-display text-2xl font-bold break-all underline decoration-2 underline-offset-[6px] hover:opacity-75 sm:text-4xl"
            >
              {contact.email}
            </a>
            <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-2 font-medium">
              <li>
                <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center underline underline-offset-4 hover:opacity-75">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={contact.github} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center underline underline-offset-4 hover:opacity-75">
                  GitHub
                </a>
              </li>
            </ul>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
