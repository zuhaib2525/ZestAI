"use client";

import dynamic from "next/dynamic";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ButtonLink } from "@/components/ui";

const IntelligentScene = dynamic(() => import("@/components/intelligent-scene"), {
  ssr: false,
  loading: () => <div className="scene-fallback" aria-hidden="true"><span /></div>,
});

export function HeroExperience() {
  const stage = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const [mobileExperience, setMobileExperience] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(max-width: 700px)");
    const update = () => setMobileExperience(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  const staticExperience = Boolean(reducedMotion) || mobileExperience;
  const { scrollYProgress } = useScroll({ target: stage, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 70, damping: 24, mass: 0.7 });
  const networkOpacity = useTransform(progress, [0.2, 0.43, 0.75, 1], [0, 0.4, 1, 0.95]);
  const phaseOne = useTransform(progress, [0, 0.35, 0.48], [1, 0, 0]);
  const phaseTwo = useTransform(progress, [0.26, 0.48, 0.69], [0, 1, 0]);
  const phaseThree = useTransform(progress, [0.55, 0.78, 1], [0, 1, 1]);

  return (
    <section ref={stage} className={`hero${staticExperience ? " hero-low-motion" : ""}`} aria-label="Intelligence in motion">
      <div className="hero-sticky">
        {!staticExperience ? <IntelligentScene progress={progress} /> : <div className="scene-fallback" aria-hidden="true"><span /></div>}
        <div className="hero-copy">
          <div className="eyebrow eyebrow-light">ZestAI India · AI automation for businesses in Mumbai & across India</div>
          <h1>Stop asking people to be the glue. <em>Let systems move.</em></h1>
          <p>ZestAI designs AI automation and custom software that carry context across your tools, so your team can spend more attention on the work only people can do.</p>
          <div className="hero-actions">
            <ButtonLink href="/contact" variant="lime">Find the work to automate</ButtonLink>
            <ButtonLink href="/services" variant="outline">See what’s possible</ButtonLink>
          </div>
        </div>
        {!staticExperience ? (
          <div className="progress-copy" aria-hidden="true">
            <motion.div style={{ opacity: phaseOne }}><strong>01 / Understand</strong>Complex work, made visible</motion.div>
            <motion.div style={{ opacity: phaseTwo, position: "absolute", inset: 0 }}><strong>02 / Connect</strong>Systems in intelligent flow</motion.div>
            <motion.div style={{ opacity: phaseThree, position: "absolute", inset: 0 }}><strong>03 / Move forward</strong>One considered ecosystem</motion.div>
          </div>
        ) : null}
        {!staticExperience ? <div className="hero-scroll" aria-hidden="true">Scroll to explore</div> : null}
        {!staticExperience ? <motion.div className="network-glow" aria-hidden="true" style={{ opacity: networkOpacity }} /> : null}
      </div>
    </section>
  );
}
