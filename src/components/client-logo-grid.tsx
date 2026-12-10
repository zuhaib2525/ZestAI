"use client";

import Image from "next/image";
import type { CSSProperties, PointerEvent } from "react";
import { clientOrganizations } from "@/lib/client-organizations";

export function ClientLogoGrid() {
  function tiltScene(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    event.currentTarget.style.setProperty("--pointer-x", `${((x + 0.5) * 100).toFixed(1)}%`);
    event.currentTarget.style.setProperty("--pointer-y", `${((y + 0.5) * 100).toFixed(1)}%`);
    event.currentTarget.style.setProperty("--pointer-tilt-x", `${(-y * 5).toFixed(2)}deg`);
    event.currentTarget.style.setProperty("--pointer-tilt-y", `${(x * 7).toFixed(2)}deg`);
  }

  function resetScene(event: PointerEvent<HTMLDivElement>) {
    event.currentTarget.style.setProperty("--pointer-tilt-x", "0deg");
    event.currentTarget.style.setProperty("--pointer-tilt-y", "0deg");
    event.currentTarget.style.setProperty("--pointer-x", "50%");
    event.currentTarget.style.setProperty("--pointer-y", "50%");
  }

  return <div className="client-constellation" onPointerMove={tiltScene} onPointerLeave={resetScene}>
    <div className="client-stage-header"><span><i aria-hidden="true" />SELECTED CLIENTS</span><span>01 — {String(clientOrganizations.length).padStart(2, "0")} <b>·</b> PAST ENGAGEMENTS</span></div>
    <span className="client-orbit client-orbit-wide" aria-hidden="true" />
    <span className="client-orbit client-orbit-tall" aria-hidden="true" />
    <ul className="client-logo-grid" aria-label="Organizations served">
      {clientOrganizations.map((organization, index) => <li className="client-logo-card" key={organization.name} style={{ "--card-index": index } as CSSProperties}>
        <div className="client-card-head"><span>0{index + 1}</span><span>FIELD RECORD</span></div>
        <div className="client-logo-face"><span className="client-face-glint" aria-hidden="true" />{"src" in organization ? <Image src={organization.src} alt={`${organization.name} logo`} width={organization.width} height={organization.height} sizes="(max-width: 700px) 40vw, (max-width: 1000px) 28vw, 17vw" /> : <strong className="client-wordmark">{organization.wordmark}</strong>}</div>
        <div className="client-card-foot"><strong>{organization.name}</strong><span>PAST ENGAGEMENT</span></div>
      </li>)}
    </ul>
    <div className="client-stage-foot"><span>SELECTED CLIENTS</span><span>IDENTIFICATION ONLY · NO ENDORSEMENT IMPLIED</span></div>
  </div>;
}
