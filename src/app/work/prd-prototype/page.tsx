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
  title: "PRD to prototype case study",
  description:
    "An MCP server that turns product specs into clickable prototypes from a company design system.",
};

const decisions = [
  {
    title: "Work on the server",
    body: "PMs connect Claude once with an access code and install nothing.",
  },
  {
    title: "Look at the render",
    body: "Value checks missed cut-off buttons and dark-on-dark icons, so every prototype is rendered and audited.",
  },
  {
    title: "Break a gate before trusting it",
    body: "A new check counts only after it catches a deliberately broken input.",
  },
  {
    title: "Measure tokens",
    body: "Found where sessions spent tokens, including screenshots, and cut them.",
  },
];

export default function PrdPrototypeCaseStudy() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <article className="mx-auto max-w-5xl px-4 sm:px-6">
          <CaseHeader
            title="PRD to prototype"
            summary="Product managers share a spec in Claude and get a clickable prototype built from the company design system."
            meta="Main contributor, team of three · Aug to Oct 2026 · B2B fintech (anonymized)"
          />

          <Section id="built" title="How it works">
            <Flow
              steps={[
                { who: "input", text: "PRD, sketch, screenshot or Figma link" },
                { who: "Claude + MCP", text: "Reads it, asks about scope, picks components" },
                { who: "server", text: "Renders, screenshots, audits layout" },
                { who: "human", text: "PM and designer review the shared link", human: true },
              ]}
            />
          </Section>

          <Section id="decisions" title="Key decisions">
            <Decisions items={decisions} />
          </Section>

          <Section id="results" title="Results">
            <p>
              Deployed on the company’s design tools server. Test run cut from
              12.4 to 3.9 minutes.
            </p>
          </Section>

          <ClosingCta />
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
