import { SplitText } from "gsap/SplitText";
import gsap from "gsap";
import { smoother } from "../Navbar";

export function initialFX() {
  document.body.style.overflowY = "auto";
  if (smoother) {
    smoother.paused(false);
  }

  const mainEl = document.getElementsByTagName("main")[0];
  if (!mainEl) return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReducedMotion) {
    document.body.style.backgroundColor = "#0b080c";
    mainEl.classList.add("main-active");
    gsap.set([".header", ".icons-section", ".nav-fade", ".status-badge"], {
      opacity: 1,
    });
    return;
  }

  gsap.to("body", {
    backgroundColor: "#0b080c",
    duration: 0.5,
    delay: 0.2,
  });

  // Split text FIRST — before main is visible
  const landingText = new SplitText(
    [
      ".landing-info h3",
      ".landing-title-clean",
      ".landing-intro h2",
      ".landing-intro h1",
    ],
    { type: "chars,lines", linesClass: "split-line" }
  );

  // Set initial invisible states BEFORE revealing main — no flash
  gsap.set(landingText.chars, { opacity: 0, y: 60, filter: "blur(5px)" });
  gsap.set([".header", ".icons-section", ".nav-fade"], { opacity: 0 });
  gsap.set(".status-badge", { opacity: 0, y: 12 });

  // NOW reveal main — all animated elements already invisible
  mainEl.classList.add("main-active");

  // Animate in
  gsap.to(landingText.chars, {
    opacity: 1,
    duration: 0.9,
    filter: "blur(0px)",
    ease: "power3.out",
    y: 0,
    stagger: 0.02,
    delay: 0.15,
  });

  gsap.to(".status-badge", {
    opacity: 1,
    y: 0,
    duration: 0.7,
    ease: "power2.out",
    delay: 0.2,
  });

  gsap.to([".header", ".icons-section", ".nav-fade"], {
    opacity: 1,
    duration: 0.8,
    ease: "power1.inOut",
    delay: 0.1,
  });
}
