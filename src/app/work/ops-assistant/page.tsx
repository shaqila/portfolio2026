import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Pipeline from "@/components/Pipeline";
import {
  CaseHeader,
  ClosingCta,
  Decisions,
  Section,
} from "@/components/CaseStudy";

export const metadata: Metadata = {
  title: "Ops Assistant case study",
  description:
    "An AI agent that helps an operations team verify customer payments, with a person making every decision.",
};

const decisions = [
  {
    title: "The model reads, the code decides",
    body: "Model output is an input to deterministic checks, never the final answer.",
  },
  {
    title: "A person makes every call",
    body: "The agent prepares evidence. It never moves money or changes a status.",
  },
  {
    title: "Measure against people who know the job",
    body: "Every change is checked against cases labeled by the ops team.",
  },
  {
    title: "Ship behind a flag",
    body: "Staging first, off by default. Rollback is a config change.",
  },
];

export default function OpsAssistantCaseStudy() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <article className="mx-auto max-w-6xl px-4 sm:px-6">
          <CaseHeader
            title="Ops Assistant"
            summary="A Slack agent that helps an operations team verify customer payments, so they spend less time on manual checks."
            meta="One of two engineers · 2026 · Fintech (anonymized)"
          />

          <Section id="problem" title="Problem">
            <p>
              Payment questions from customers meant slow, manual cross-checks
              across several internal systems, where a small mistake has real
              financial cost.
            </p>
          </Section>

          <Section id="built" title="How it works">
            <Pipeline />
            <p className="text-muted">
              The agent prepares the evidence. A person decides.
            </p>
          </Section>

          <Section id="decisions" title="Key decisions">
            <Decisions items={decisions} />
          </Section>

          <Section id="eval" title="Evaluation">
            <p>
              I hand-labeled real cases and compared each one with the agent’s
              output, tracing every mismatch to a root cause before changing
              code. The ops team then graded live answers, and their grades
              became the next set of rules.
            </p>
          </Section>

          <Section id="results" title="Results">
            <p>Running on live cases since late 2026.</p>
            <p className="text-muted">
              Implementation details are available to discuss in an interview.
            </p>
          </Section>

          <ClosingCta />
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
