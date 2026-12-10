"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "next/navigation";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function GsapEffects() {
  const pathname = usePathname();

  useGSAP(
    () => {
      const main = document.querySelector("main");
      if (!main) return;

      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const select = (selector: string) => gsap.utils.toArray<HTMLElement>(selector, main);

        const hero = main.querySelector(".tv-hero");
        if (hero) {
          const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
          const eyebrow = hero.querySelector(".tv-hero__eyebrow");
          const titleLines = hero.querySelectorAll(".tv-hero__line");
          const lead = hero.querySelector(".tv-hero__lead");
          const actions = hero.querySelector(".tv-hero__actions");

          if (eyebrow) intro.from(eyebrow, { autoAlpha: 0, y: 18, duration: 0.55 });
          if (titleLines.length) intro.from(titleLines, { autoAlpha: 0, y: 34, duration: 0.8, stagger: 0.12 }, "-=0.2");
          if (lead) intro.from(lead, { autoAlpha: 0, y: 18, duration: 0.6 }, "-=0.35");
          if (actions) intro.from(actions, { autoAlpha: 0, y: 14, duration: 0.5 }, "-=0.3");
        }

        select(".tv-page-hero, .tv-page__head").forEach((section) => {
          const intro = section.querySelectorAll(".tv-eyebrow, .tv-page__title, .tv-page__lede");
          if (intro.length) {
            gsap.from(intro, { autoAlpha: 0, y: 24, duration: 0.7, stagger: 0.1, ease: "power3.out" });
          }
        });

        select(".tv-heading").forEach((heading) => {
          const columns = Array.from(heading.children);
          if (!columns.length) return;
          gsap.from(columns, {
            autoAlpha: 0,
            y: 28,
            duration: 0.7,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: { trigger: heading, start: "top 88%", once: true },
          });
        });

        select(".tv-stats__grid, .tv-services-list, .tv-products-grid, .tv-projects-grid, .tv-insights__grid, .tv-testimonials__grid, .tv-faq__list, .tv-grid-2, .tv-grid-3, .tv-grid-4").forEach((group) => {
          const items = Array.from(group.children);
          if (!items.length) return;
          gsap.from(items, {
            autoAlpha: 0,
            y: 26,
            duration: 0.65,
            stagger: 0.08,
            ease: "power2.out",
            scrollTrigger: { trigger: group, start: "top 88%", once: true },
          });
        });

        select(".tv-about-intro__grid > *, .tv-page__closing, .tv-contact-cta__grid > *").forEach((block) => {
          gsap.from(block, {
            autoAlpha: 0,
            y: 30,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: { trigger: block, start: "top 88%", once: true },
          });
        });

        // Case-study pages: staged intro, hero parallax, scroll reveals.
        const caseIntro = main.querySelector(".tv-case__intro");
        if (caseIntro) {
          const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
          tl.from(".tv-case__pills", { autoAlpha: 0, y: 12, duration: 0.5 })
            .from(".tv-case__title", { autoAlpha: 0, y: 34, duration: 0.8 }, "-=0.25")
            .from(".tv-case__type", { autoAlpha: 0, y: 28, duration: 0.7 }, "-=0.45")
            .from(".tv-case__hero-media", { autoAlpha: 0, y: 40, duration: 0.9 }, "-=0.4");
          const heroInner = main.querySelector(".tv-case__hero-inner");
          if (heroInner) {
            gsap.fromTo(heroInner, { yPercent: -4, scale: 1.14 }, {
              yPercent: 4, scale: 1.14, ease: "none",
              scrollTrigger: { trigger: ".tv-case__hero-media", start: "top bottom", end: "bottom top", scrub: true },
            });
          }
        }
        select(".tv-case__lead-wrap, .tv-case__card, .tv-case__panel, .tv-case__band, .tv-case__reading").forEach((el) => {
          gsap.from(el, { autoAlpha: 0, y: 28, duration: 0.75, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
        });
        select(".tv-case__steps-grid").forEach((grid) => {
          gsap.from(Array.from(grid.children), { autoAlpha: 0, y: 26, duration: 0.7, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: grid, start: "top 88%", once: true } });
        });
        select(".tv-works").forEach((grid) => {
          gsap.from(Array.from(grid.children).slice(0, 8), { autoAlpha: 0, y: 28, duration: 0.7, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: grid, start: "top 90%", once: true } });
        });
        select(".tv-filters").forEach((f) => gsap.from(f, { autoAlpha: 0, y: 14, duration: 0.5, ease: "power2.out" }));

        const orb = main.querySelector(".tv-hero__orb--a");
        if (orb) {
          gsap.to(orb, { y: 22, x: -12, duration: 8, repeat: -1, yoyo: true, ease: "sine.inOut" });
        }
      });

      return () => media.revert();
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return null;
}
