import { Flow } from "./CaseStudy";

// Ops Assistant flow, kept generic on purpose (no internal mechanics).
// The human step carries the accent.
export const opsSteps = [
  { who: "request", text: "A customer payment question arrives" },
  { who: "model", text: "Extracts the relevant details" },
  { who: "code", text: "Checks them against internal records" },
  { who: "human", text: "Ops reviews and decides", human: true },
];

export default function Pipeline() {
  return <Flow steps={opsSteps} />;
}
