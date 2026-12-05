import { useEffect, useRef, useState } from "react";
import { MdArrowOutward, MdCheck, MdContentCopy, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const EMAIL = "aakashbuildss@gmail.com";

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/akash-g-4a5307304/" },
  { label: "GitHub", href: "https://github.com/SKYDARTIST" },
  {
    label: "Play Store",
    href: "https://play.google.com/store/apps/details?id=com.cryptobulla.antigravity",
  },
  { label: "Twitter / X", href: "https://x.com/AakashBuild" },
];

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-inner">

        <h2 className="contact-statement">
          Let's build <br />
          something <span>real.</span>
        </h2>

        <div className="contact-cta-row">
          <a
            href={`mailto:${EMAIL}`}
            className="contact-cta"
            data-cursor="disable"
          >
            {EMAIL}
            <MdArrowOutward />
          </a>

          <button
            type="button"
            className={`contact-copy-btn${copied ? " contact-copy-btn--copied" : ""}`}
            onClick={handleCopyEmail}
            data-cursor="disable"
            aria-label={copied ? "Email copied to clipboard" : "Copy email address"}
          >
            {copied ? <MdCheck /> : <MdContentCopy />}
            <span>{copied ? "Copied!" : "Copy email"}</span>
          </button>
        </div>

        <div className="contact-grid">
          <div className="contact-col">
            <h4>Building</h4>
            <p>Automation · AI agents · Growth systems · AI products</p>
          </div>

          <div className="contact-col">
            <h4>Find me on</h4>
            <div className="contact-socials">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="disable"
                  className="contact-social"
                >
                  {s.label} <MdArrowOutward />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="contact-footer">
          <span className="contact-sign">
            Designed and developed by <span>Aakash</span>
          </span>
          <span className="contact-copy">
            <MdCopyright /> 2026
          </span>
        </div>
      </div>
    </section>
  );
};

export default Contact;
