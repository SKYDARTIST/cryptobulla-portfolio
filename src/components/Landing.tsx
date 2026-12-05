import { PropsWithChildren, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import "./styles/Landing.css";
import HeroParticles from "./HeroParticles";
import { smoother } from "./Navbar";

const Landing = ({ children }: PropsWithChildren) => {
  const [roleOpen, setRoleOpen] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (
      !section ||
      window.innerWidth <= 1024 ||
      window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const avatarEl = section.querySelector(".character-parallax");
    const introEl = section.querySelector(".landing-intro");
    const infoEl = section.querySelector(".landing-info");
    if (!avatarEl || !introEl || !infoEl) return;

    const avatarX = gsap.quickTo(avatarEl, "x", { duration: 0.6, ease: "power3.out" });
    const avatarY = gsap.quickTo(avatarEl, "y", { duration: 0.6, ease: "power3.out" });
    const introX = gsap.quickTo(introEl, "x", { duration: 0.7, ease: "power3.out" });
    const infoX = gsap.quickTo(infoEl, "x", { duration: 0.7, ease: "power3.out" });

    const onMouseMove = (e: MouseEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      avatarX(nx * 24);
      avatarY(ny * 14);
      introX(nx * -10);
      infoX(nx * -10);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  const handleScrollDown = () => {
    if (window.innerWidth > 1024 && smoother) {
      smoother.scrollTo("#about", true, "top top");
    } else {
      document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <div className="landing-section" id="landingDiv" ref={sectionRef}>
        <HeroParticles />
        <div className="landing-container">
          <div className="landing-intro">
            <button
              type="button"
              className={`status-badge ${roleOpen ? "status-badge-open" : ""}`}
              onClick={() => setRoleOpen((open) => !open)}
              aria-expanded={roleOpen}
              aria-label="AI Product and Automation Engineer. Click for details."
            >
              <span className="status-badge-row">
                <span className="status-dot"></span>
                <span className="status-badge-role">
                  AI Product &amp; Automation
                </span>
                <span className="status-badge-caret">{roleOpen ? "−" : "+"}</span>
              </span>
              <span className="status-badge-message">
                Aakash — building AI apps, business automations and API integrations.
              </span>
            </button>
            <h2>Hello! I'm</h2>
            <h1>AAKASH</h1>
          </div>
          <div className="landing-info">
            <h3>AI-Native</h3>
            <h2 className="landing-title-clean">
              Product &amp; Automation Engineer
            </h2>
          </div>
        </div>
        {children}
        <button
          type="button"
          className="hero-scroll-cue"
          onClick={handleScrollDown}
          aria-label="Scroll to About section"
          data-cursor="disable"
        >
          <span className="hero-scroll-cue__mouse">
            <span className="hero-scroll-cue__dot" />
          </span>
          <span className="hero-scroll-cue__label">Scroll</span>
        </button>
      </div>
    </>
  );
};

export default Landing;
