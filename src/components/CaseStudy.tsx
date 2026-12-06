import Link from "next/link";
import { contact } from "@/content/site";

export function CaseHeader({
  title,
  summary,
  meta,
  children,
}: {
  title: string;
  summary: string;
  meta: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="pt-12 pb-12 sm:pt-20 sm:pb-16">
      <Link
        href="/#work"
        className="inline-flex min-h-11 items-center text-sm text-muted underline-offset-4 hover:text-ink hover:underline"
      >
        Back to all work
      </Link>
      <h1 className="mt-6 font-display text-6xl leading-[0.95] font-extrabold tracking-[-0.035em] sm:text-8xl">
        {title}
      </h1>
      <p className="mt-6 max-w-2xl text-xl leading-relaxed">{summary}</p>
      <p className="mt-4 text-muted">{meta}</p>
      {children}
    </header>
  );
}

export function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="border-t border-line py-10 sm:py-14">
      <div className="grid gap-5 md:grid-cols-[12rem_1fr] md:gap-12">
        <h2 id={id} className="font-display text-2xl leading-tight font-bold tracking-tight sm:text-3xl">
          {title}
        </h2>
        <div className="min-w-0 space-y-4 text-lg leading-relaxed">
          {children}
        </div>
      </div>
    </section>
  );
}

export function Decisions({
  items,
}: {
  items: { title: string; body: string }[];
}) {
  return (
    <ol className="space-y-5">
      {items.map((d, i) => (
        <li key={d.title} className="grid grid-cols-[2rem_1fr] gap-2">
          <span
            aria-hidden="true"
            className="font-mono text-sm leading-7 text-accent"
          >
            0{i + 1}
          </span>
          <p>
            <strong className="font-semibold">{d.title}.</strong>{" "}
            <span className="text-muted">{d.body}</span>
          </p>
        </li>
      ))}
    </ol>
  );
}

export function Flow({
  steps,
}: {
  steps: { who: string; text: string; human?: boolean }[];
}) {
  return (
    <div className="rounded-md border border-line bg-surface p-5 text-base sm:p-6">
      <ol className="border-l border-line">
        {steps.map((s, i) => (
          <li
            key={i}
            className="relative grid gap-1 py-3 pl-5 sm:grid-cols-[8rem_1fr] sm:gap-4"
          >
            <span
              aria-hidden="true"
              className={`absolute top-[1.15rem] -left-[5px] h-[9px] w-[9px] rounded-full ${
                s.human ? "bg-signal" : "border border-line bg-bg"
              }`}
            />
            <span
              className={`font-mono text-xs leading-6 ${
                s.human ? "font-medium text-accent" : "text-muted"
              }`}
            >
              {s.who}
            </span>
            <span className={s.human ? "font-medium" : ""}>{s.text}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function ClosingCta() {
  return (
    <section className="border-t border-line py-14 sm:py-20">
      <p className="font-display text-3xl leading-tight font-bold tracking-tight sm:text-5xl">
        Want the longer version?
      </p>
      <a
        href={`mailto:${contact.email}`}
        className="mt-6 inline-flex min-h-12 items-center justify-center rounded-md bg-ink px-5 font-medium text-bg hover:opacity-85 active:opacity-70"
      >
        Email me
      </a>
    </section>
  );
}
