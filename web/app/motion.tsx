"use client";

import { useEffect } from "react";

/** Reveals [data-reveal] elements on scroll and feeds the hero its scroll position.
 *  Without JavaScript, or with reduced motion, everything is simply visible. */
export default function Motion() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.remove("waiting");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => {
      if (el.getBoundingClientRect().top < innerHeight) return;
      el.classList.add("waiting");
      observer.observe(el);
    });

    const hero = document.querySelector<HTMLElement>(".hero");
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (hero && scrollY <= hero.offsetHeight) hero.style.setProperty("--s", String(scrollY / hero.offsetHeight));
      });
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      removeEventListener("scroll", onScroll);
    };
  }, []);
  return null;
}
