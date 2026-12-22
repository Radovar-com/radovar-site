"use client";

import { useRef, useState } from "react";

type Step = "ask" | "ran" | "denied" | "kept" | "undone";
type Choice = { label: string; next: Step; primary?: boolean };

const steps: Record<Step, { title: string; copy: string; choices: Choice[] }> = {
  ask: {
    title: "The agent wants to run a command.",
    copy: "Choose one and see what happens next.",
    choices: [{ label: "Allow once", next: "ran", primary: true }, { label: "Deny", next: "denied" }],
  },
  ran: {
    title: "It ran. Now read what changed.",
    copy: "The agent says the work is done. You decide if it stays.",
    choices: [{ label: "Keep the change", next: "kept", primary: true }, { label: "Undo it", next: "undone" }],
  },
  denied: {
    title: "The command did not run.",
    copy: "The agent gets your answer and has to continue without it.",
    choices: [{ label: "Start again", next: "ask" }],
  },
  kept: {
    title: "The change stays, because you said so.",
    copy: "That is what we mean by people in charge.",
    choices: [{ label: "Start again", next: "ask" }],
  },
  undone: {
    title: "The file is back as it was.",
    copy: "That is what we mean by people in charge.",
    choices: [{ label: "Start again", next: "ask" }],
  },
};

/** A small, clearly labelled example of the decision our software is built around. Nothing here runs or is sent. */
export function HeroDecision() {
  const [step, setStep] = useState<Step>("ask");
  const heading = useRef<HTMLHeadingElement>(null);
  const { title, copy, choices } = steps[step];
  const choose = (next: Step) => {
    setStep(next);
    // The pressed button is replaced, so keyboard and screen-reader users continue from the new text.
    heading.current?.focus({ preventScroll: true });
  };
  return (
    <section className="decision" aria-label="Example: you decide what an agent may do">
      <p className="decision__label">Example · You decide</p>
      <h2 ref={heading} tabIndex={-1} aria-live="polite">{title}</h2>
      {step === "ran" || step === "kept" ? (
        <div className="decision__code" role="img" aria-label="Changed line in src/format.ts: minutes are now shown as hours and minutes.">
          <span className="decision__file">src/format.ts</span>
          <span className="decision__line decision__line--old">- return `$&#123;min&#125; min`</span>
          <span className="decision__line decision__line--new">+ return hoursAndMinutes(min)</span>
        </div>
      ) : (
        <div className="decision__code">
          <span className="decision__file">{step === "undone" ? "src/format.ts" : "Terminal command"}</span>
          <span className="decision__line">{step === "undone" ? "  return `${min} min`" : "npm test"}</span>
        </div>
      )}
      <p className="decision__copy">{copy}</p>
      <div className="decision__choices">
        {choices.map((choice) => (
          <button key={choice.label} type="button" className={choice.primary ? "decision__button decision__button--primary" : "decision__button"} onClick={() => choose(choice.next)}>{choice.label}</button>
        ))}
      </div>
    </section>
  );
}
