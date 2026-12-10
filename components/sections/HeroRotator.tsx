"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const WORDS = ["custom software", "AI agents", "SaaS platforms", "enterprise ERP", "cloud infrastructure"];

// Cycles the highlighted phrase in the hero lede (same word list as tekvers.com).
export function HeroRotator() {
  const [index, setIndex] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const first = useRef(true);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % WORDS.length), 2600);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const el = ref.current;
    if (!el) return;
    const tween = gsap.fromTo(el, { yPercent: 100, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.6, ease: "power3.out" });
    return () => { tween.kill(); };
  }, [index]);

  return (
    <span className="tv-hero__rotator" aria-live="off">
      <span ref={ref} className="tv-hero__rotator-word">{WORDS[index]}</span>
    </span>
  );
}
