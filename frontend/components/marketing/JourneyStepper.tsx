"use client";

import type { LucideIcon } from "lucide-react";
import { useState } from "react";

type JourneyStepperProps = {
  steps: readonly (readonly [string, string, string] | readonly [string, string])[];
  icons: LucideIcon[];
  label: string;
  tone?: "tele" | "personalized";
};

export default function JourneyStepper({ steps, icons, label, tone = "tele" }: JourneyStepperProps) {
  const [active, setActive] = useState(0);

  return (
    <div className={`recovery-stepper recovery-stepper-${tone}`} aria-label={label}>
      <ol className="recovery-stepper-rail">
        {steps.map((step, index) => {
          const number = step[0].length <= 2 ? step[0] : String(index + 1).padStart(2, "0");
          const title = step.length === 3 ? step[1] : step[0];
          return (
            <li key={title} className={index === active ? "is-active" : index < active ? "is-complete" : undefined}>
              <button type="button" onClick={() => setActive(index)} aria-current={index === active ? "step" : undefined}>
                <span>{number}</span>
                <small>{title}</small>
              </button>
            </li>
          );
        })}
      </ol>
      <div className="recovery-stepper-cards">
        {steps.map((step, index) => {
          const Icon = icons[index];
          const number = step.length === 3 ? step[0] : String(index + 1).padStart(2, "0");
          const title = step.length === 3 ? step[1] : step[0];
          const text = step.length === 3 ? step[2] : null;
          return (
            <article key={title} className={index === active ? "is-active" : undefined}>
              <div className="journey-step-marker">
                <span>{number}</span>
                <Icon size={18} />
              </div>
              <h4>{title}</h4>
              {text ? <p>{text}</p> : null}
            </article>
          );
        })}
      </div>
    </div>
  );
}
