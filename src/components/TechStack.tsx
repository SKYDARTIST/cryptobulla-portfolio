import { useEffect, useRef, useState } from "react";
import "./styles/TechStack.css";

const rowOne = [
  "n8n",
  "Workflow Automation",
  "AI Agents",
  "Claude API",
  "Gemini API",
  "LLM Evaluation",
  "REST APIs",
  "Webhooks",
];

const rowTwo = [
  "Structured Outputs",
  "Lead Scoring",
  "Outbound Automation",
  "Data Enrichment",
  "AEO",
  "SEO",
  "Google Sheets API",
  "Gmail API",
  "Playwright",
];

const rowThree = [
  "TypeScript",
  "JavaScript",
  "Python",
  "React",
  "Next.js",
  "Node.js",
  "Supabase",
  "Vercel",
];

const TechStack = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { rootMargin: "120px 0px" }
    );
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="tech-section"
      id="tech"
      ref={sectionRef}
      data-paused={!inView}
    >
      <div className="tech-intro">
        <div>
          <h2>
            Technical <span>Arsenal</span>
          </h2>
          <p>The stack running behind my production apps.</p>
        </div>
        <img
          src="https://streak-stats.demolab.com/?user=SKYDARTIST&theme=dark&background=0b080c&border=ffffff15&ring=7f40ff&fire=b464ff&currStreakLabel=b464ff&sideLabels=a1a1aa&dates=71717a&hide_border=false"
          alt="GitHub Streak"
          loading="lazy"
          decoding="async"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
          className="tech-streak"
        />
      </div>

      <div className="tech-marquee" aria-hidden="true">
        <div className="tech-marquee__track tech-marquee__track--ltr">
          {[...rowOne, ...rowOne].map((item, i) => (
            <span key={`r1-${i}`} className="tech-chip">
              {item}
            </span>
          ))}
        </div>

        <div className="tech-marquee__track tech-marquee__track--rtl">
          {[...rowTwo, ...rowTwo].map((item, i) => (
            <span key={`r2-${i}`} className="tech-chip tech-chip--alt">
              {item}
            </span>
          ))}
        </div>

        <div className="tech-marquee__track tech-marquee__track--ltr2">
          {[...rowThree, ...rowThree].map((item, i) => (
            <span key={`r3-${i}`} className="tech-chip tech-chip--prod">
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
