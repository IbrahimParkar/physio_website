"use client";

import { useEffect } from "react";

const REVEAL_SELECTOR = [
  ".trust-section > div",
  ".about-intro",
  ".about-panel",
  ".about-foundation",
  ".about-closing",
  ".specialties-intro",
  ".specialty-group",
  ".journey-heading",
  ".journey-feature",
  ".recovery-stepper",
  ".case-heading",
  ".case-scroll article",
  ".portal-cta",
  ".booking-split article",
  ".site-footer",
].join(", ");

export default function HomeMotion() {
  useEffect(() => {
    const page = document.querySelector<HTMLElement>(".home-page");
    if (!page) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      page.classList.add("motion-reduced");
      return;
    }

    page.classList.add("motion-ready");

    const targets = Array.from(page.querySelectorAll<HTMLElement>(REVEAL_SELECTOR));
    targets.forEach((element, index) => {
      element.dataset.reveal = "";
      element.style.setProperty("--reveal-delay", `${Math.min(index % 6, 5) * 70}ms`);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -8% 0px" },
    );

    targets.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return null;
}
