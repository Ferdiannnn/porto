"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useEffect } from "react";

export function ScrollEffects() {
  useEffect(() => {
    const main = document.getElementById("konten");
    if (!main) return;

    gsap.registerPlugin(ScrollTrigger);

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({ lerp: 0.16, stopInertiaOnNavigate: true });
      const unsubscribe = lenis.on("scroll", ScrollTrigger.update);
      const tick = () => lenis.raf(performance.now());
      gsap.ticker.add(tick);

      // Stop wheel inertia before the browser follows a fragment or opens a dialog.
      function resetForNavigation(event: MouseEvent) {
        if (event.target instanceof Element && event.target.closest('a[href^="#"], button[aria-haspopup="dialog"]')) {
          lenis.reset();
        }
      }

      document.addEventListener("click", resetForNavigation);

      for (const element of main.querySelectorAll("[data-scroll-reveal]")) {
        gsap.fromTo(element, { opacity: 0.55 }, {
          opacity: 1,
          duration: 0.32,
          ease: "power1.out",
          immediateRender: false,
          clearProps: "opacity",
          scrollTrigger: { trigger: element, start: "top 92%", once: true },
        });
      }

      // Filters and the contact brief can move sections after the page has loaded.
      const resizeObserver = new ResizeObserver(() => ScrollTrigger.refresh());
      resizeObserver.observe(main);

      return () => {
        resizeObserver.disconnect();
        document.removeEventListener("click", resetForNavigation);
        gsap.ticker.remove(tick);
        unsubscribe();
        lenis.destroy();
      };
    });

    return () => media.revert();
  }, []);

  return null;
}
