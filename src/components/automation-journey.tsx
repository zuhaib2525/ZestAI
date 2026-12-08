"use client";

import { useState } from "react";
import { Eyebrow } from "@/components/ui";

const journeys = [
  {
    name: "A new enquiry",
    manual: ["Copy details from the message", "Search for the right context", "Forward it to an owner", "Chase the next update"],
    designed: ["Capture the request once", "Bring approved context forward", "Route by clear rules", "Keep the response with a person"],
    note: "A better flow carries context between systems and leaves the relationship, judgement and final answer with your team.",
  },
  {
    name: "A document to review",
    manual: ["Open each file and find key fields", "Re-enter details into a system", "Check for missing information", "Ask for help on exceptions"],
    designed: ["Extract likely fields", "Validate against business rules", "Flag uncertainty for review", "Record the approved result"],
    note: "AI can help interpret varied information; validation and human review keep the result accountable.",
  },
  {
    name: "A recurring operation",
    manual: ["Notice a task is ready", "Collect status from several tools", "Coordinate the next hand-off", "Reconcile what happened"],
    designed: ["Detect the agreed trigger", "Assemble current status", "Move routine steps forward", "Surface exceptions to an owner"],
    note: "Rules move predictable steps. People stay in the loop where context, approval or an exception matters.",
  },
];

export function AutomationJourney() {
  const [activeIndex, setActiveIndex] = useState(0);
  const journey = journeys[activeIndex];

  return (
    <section className="section automation-experience" aria-labelledby="automation-experience-title">
      <div className="container">
        <div className="automation-experience-heading">
          <div>
            <Eyebrow>Feel the friction. Rethink the flow.</Eyebrow>
            <h2 id="automation-experience-title">Your people weren’t hired to be the glue.</h2>
          </div>
          <p>Across a business, valuable attention gets spent carrying information from one step to the next. Choose a familiar moment and see how a considered workflow could change it.</p>
        </div>

        <div className="journey-controls" role="group" aria-label="Choose a workflow to explore">
          {journeys.map((item, index) => (
            <button
              key={item.name}
              className="journey-choice"
              type="button"
              aria-pressed={activeIndex === index}
              onClick={() => setActiveIndex(index)}
            >
              <span>0{index + 1}</span>{item.name}
            </button>
          ))}
        </div>

        <div className="journey-board" aria-live="polite" aria-atomic="true">
          <div className="journey-lane journey-lane-manual">
            <div className="journey-lane-heading"><span className="journey-pulse" aria-hidden="true" /><div><small>THE FRICTION</small><h3>{journey.name}</h3></div></div>
            <ol>{journey.manual.map((step, index) => <li key={step}><span>{String(index + 1).padStart(2, "0")}</span>{step}</li>)}</ol>
          </div>

          <div className="journey-transfer" aria-hidden="true"><span>DESIGN THE HAND-OFF</span><i>→</i></div>

          <div className="journey-lane journey-lane-designed">
            <div className="journey-lane-heading"><span className="journey-pulse" aria-hidden="true" /><div><small>THE OPPORTUNITY</small><h3>A flow with intent</h3></div></div>
            <ol>{journey.designed.map((step, index) => <li key={step}><span>{String(index + 1).padStart(2, "0")}</span>{step}</li>)}</ol>
          </div>
        </div>

        <div className="journey-principle"><span>People keep the judgement.</span><p>{journey.note}</p></div>
      </div>
    </section>
  );
}
