export const contact = {
  email: "shaqilaerbeliza@gmail.com",
  linkedin: "https://www.linkedin.com/in/shaqila-erbeliza/",
  github: "https://github.com/shaqila",
};

export type AiProject = {
  title: string;
  meta: string;
  summary: string;
  proof: string;
  caseStudy?: string;
  link?: { href: string; label: string };
};

export const aiProjects: AiProject[] = [
  {
    title: "Site Doctor AI",
    meta: "Solo, 2026",
    summary:
      "Drafts web performance fixes with Claude, then uses statistics to tell you if they actually worked.",
    proof: "Fail-closed fix gates · 676 tests",
    caseStudy: "/work/site-doctor",
  },
  {
    title: "PRD to prototype",
    meta: "Main contributor, 2026",
    summary:
      "An MCP server that turns a product spec into a clickable prototype from the company design system.",
    proof: "Render-checked output · test run 12.4 to 3.9 min",
    caseStudy: "/work/prd-prototype",
  },
  {
    title: "Campaign kit builder",
    meta: "Contributor, 2026",
    summary:
      "Turns a campaign brief into a paste-ready in-app popup with an AI poster. I built the deploy pipeline and admin monitoring.",
    proof: "Fixed a silent skipped-migration bug in deploys",
  },
];

export type FrontendProject = {
  title: string;
  kind: string;
  image: string;
  link?: string;
};

export const frontendProjects: FrontendProject[] = [
  {
    title: "Paper.id website",
    kind: "Next.js migration",
    image: "/assets/projects/project-paper.webp",
    link: "https://paper.id/",
  },
  {
    title: "Aurora design system",
    kind: "Angular components",
    image: "/assets/projects/project-designsystem.webp",
  },
  {
    title: "Pivot Payment",
    kind: "Product website",
    image: "/assets/projects/project-pivot.webp",
    link: "https://pivot-payment.com/",
  },
  {
    title: "Paper Unfold",
    kind: "Event website",
    image: "/assets/projects/project-paperunfold.webp",
    link: "https://paperunfold.id/",
  },
];
