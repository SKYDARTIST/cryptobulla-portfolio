import { RefObject, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Adds a one-shot staggered ScrollTrigger entrance and scoped cursor spotlight
 * CSS coordinates (--spot-x / --spot-y) to a grid of cards.
 */
export function useCardEffects(
  containerRef: RefObject<HTMLElement | null>,
  cardSelector: string
) {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let ctx: gsap.Context | undefined;
    if (!reducedMotion) {
      ctx = gsap.context(() => {
        const cards = container.querySelectorAll(cardSelector);
        if (!cards.length) return;
        gsap.fromTo(
          cards,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: container,
              start: "top 80%",
              once: true,
            },
          }
        );
      }, container);
    }

    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    if (isCoarse) {
      return () => ctx?.revert();
    }

    const onMouseMove = (e: MouseEvent) => {
      const card = (e.target as HTMLElement | null)?.closest(
        cardSelector
      ) as HTMLElement | null;
      if (!card || !container.contains(card)) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
    };

    container.addEventListener("mousemove", onMouseMove, { passive: true });
    return () => {
      ctx?.revert();
      container.removeEventListener("mousemove", onMouseMove);
    };
  }, [containerRef, cardSelector]);
}
