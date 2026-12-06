import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import {
  CaseHeader,
  ClosingCta,
  Decisions,
  Flow,
  Section,
} from "@/components/CaseStudy";

export const metadata: Metadata = {
  title: "Site Doctor AI case study",
  description:
    "Web performance fixes drafted by Claude, with a statistical answer on whether they worked.",
};

const decisions = [
  {
    title: "Never subtract two scores",
    body: "Mann–Whitney U test and bootstrap interval against the page’s own noise.",
  },
  {
    title: "Anchor to the deploy",
    body: "No deploy marked, no claim that the fix caused anything.",
  },
  {
    title: "Fail closed",
    body: "A fix must pass a real build, a render check and a pixel diff. Diffs that remove analytics are rejected.",
  },
  {
    title: "Say “not sure” honestly",
    body: "Results inside the noise are labeled as such, never rounded up into a win.",
  },
];

export default function SiteDoctorCaseStudy() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <article className="mx-auto max-w-6xl px-4 sm:px-6">
          <CaseHeader
            title="Site Doctor AI"
            summary="Performance fixes drafted by Claude, and an honest answer on whether they worked."
            meta="Solo project · May to Aug 2026"
          />

          <Section id="problem" title="Problem">
            <p>
              One unchanged page scored 51, 57 and 63 across eight runs, so “the
              score went up 4 points” proves nothing. And an AI fix once deleted
              the analytics tag to make a page faster.
            </p>
          </Section>

          <Section id="built" title="How it works">
            <Flow
              steps={[
                { who: "scan", text: "PageSpeed runs, plain-language issues" },
                { who: "fix", text: "Claude edits code on a new branch" },
                { who: "gates", text: "Build, render check, pixel diff" },
                { who: "human", text: "Review the diff and merge", human: true },
                { who: "verify", text: "Statistical verdict after deploy" },
              ]}
            />
          </Section>

          <Section id="decisions" title="Key decisions">
            <Decisions items={decisions} />
          </Section>

          <Section id="quality" title="Quality">
            <p>
              676 tests. One flaky failure turned out to be native modules
              crashing in parallel worker threads; moving tests to separate
              processes fixed it.
            </p>
          </Section>

          <ClosingCta />
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
