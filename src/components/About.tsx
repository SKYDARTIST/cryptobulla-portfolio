import "./styles/About.css";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">About Me</h3>
        <p className="para">
          Self-taught AI product and automation engineer. I build automation
          systems, AI agents, and production apps using n8n, APIs, webhooks, AI
          models, React, Next.js, and Supabase.
          <br />
          <br />
          My primary app,{" "}
          <a
            href="https://play.google.com/store/apps/details?id=com.cryptobulla.antigravity"
            target="_blank"
            rel="noreferrer"
            style={{
              color: "var(--accentColor)",
              fontWeight: 600,
              textDecoration: "underline",
              textUnderlineOffset: "3px",
            }}
          >
            PDF Editor & AI: Anti-Gravity
          </a>
          , is live on the Play Store with 2300+ installs, 26 paid lifetime
          sales across 11 countries, and a 5★ rating. I built it solo with React,
          Capacitor, Supabase, Gemini API, Google Play Billing, HMAC validation,
          and Play Integrity.
          <br />
          <br />
          I also build automation systems around real workflows: job discovery
          agents, inbox workflows, LinkedIn outreach pipelines, API
          orchestration, Google Sheets-based operations, webhook handling, and
          AI-assisted reporting. My focus is practical shipping: secure flows,
          clear metrics, fast iteration, and products that solve real user
          problems.
        </p>
      </div>
    </div>
  );
};

export default About;
