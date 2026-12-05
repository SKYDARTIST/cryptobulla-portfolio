import { useRef, useState } from "react";
import { MdArrowOutward, MdTimer } from "react-icons/md";
import "./styles/Sprints.css";
import VideoModal, { VideoModalSource } from "./VideoModal";
import { useCardEffects } from "./utils/useCardEffects";

type Sprint = {
  time: string;
  name: string;
  desc: string;
  tools: string;
  link: string;
  live?: boolean;
  image?: string;
  framed?: boolean;
  demoVideo?: string;
};

function toDrivePreviewUrl(url: string): string {
  const match = url.match(/\/file\/d\/([^/]+)/);
  if (match?.[1]) {
    return `https://drive.google.com/file/d/${match[1]}/preview`;
  }
  return url;
}

const sprints: Sprint[] = [
  {
    time: "24 hrs",
    name: "AI Mail — Universal Email Client",
    desc: "Gmail OAuth live — real inbox, send, reply, archive with conversation threading. Office 365 and IMAP adapters behind the same provider interface. AI triage + Gemini summaries. Built with multi-agent Claude Code workflow for a Senior AI Agentic Systems Engineer take-home.",
    tools: "Next.js · NextAuth · Gmail API · Gemini AI · Supabase · TypeScript",
    link: "https://ai-email-client-aakash.vercel.app",
    live: true,
    image: "/images/work-ai-mail.webp",
    framed: true,
  },
  {
    time: "48 hrs",
    name: "Drone Management Dashboard",
    desc: "Fleet tracking, mission control, and real-time telemetry dashboard. Built as a timed technical assessment.",
    tools: "React · TypeScript · Supabase",
    link: "https://flytbase-drone-survey-three.vercel.app/",
    live: true,
    image: "/images/work-drone.webp",
    demoVideo: "https://drive.google.com/file/d/145JI2xWvi7Wdmp6khHZjV2Bi1_sH53LZ/view?usp=drivesdk",
  },
  {
    time: "48 hrs",
    name: "CarMatch AI",
    desc: "AI car advisor for CarDekho Group take-home. 4 lifestyle questions → Gemini shortlists 3 cars with match score, EMI estimate, and a head-to-head verdict. No spec questions — the AI maps lifestyle to specs silently.",
    tools: "Next.js · Gemini 2.5 Flash · TypeScript · Tailwind v4",
    link: "https://cardekho-ai-advisor.vercel.app",
    live: true,
    image: "/images/work-carmatch.webp",
  },
  {
    time: "2 hrs",
    name: "LLM Comparator",
    desc: "Compare outputs across multiple LLMs side-by-side in real time. Built during a live timed technical trial.",
    tools: "React · Vite · Vercel",
    link: "https://llm-comparator.vercel.app",
    live: true,
    image: "/images/work-llm.webp",
  },
];

const Sprints = () => {
  const [activeVideo, setActiveVideo] = useState<VideoModalSource | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useCardEffects(gridRef, ".sprint-card");

  return (
    <section className="sprints-section" id="sprints">
      <div className="sprints-inner section-container">
        <div className="sprints-header">
          <div>
            <h2>
              Built Under <span>Pressure</span>
            </h2>
            <p className="sprints-subtitle">
              Timed builds. No hints. Live under 48 hours.
            </p>
          </div>
          <div className="sprints-badge">
            <MdTimer />
            Clock was running
          </div>
        </div>

        <div className="sprints-grid" ref={gridRef}>
          {sprints.map((sprint) => (
            <article
              key={sprint.name}
              data-cursor="disable"
              className="sprint-card"
            >
              {sprint.image && (
                <div
                  className={`sprint-card__img-wrap${
                    sprint.framed ? " sprint-card__img-wrap--framed" : ""
                  }`}
                >
                  <img
                    src={sprint.image}
                    alt={`${sprint.name} preview`}
                    loading="lazy"
                    decoding="async"
                    className="sprint-card__img"
                  />
                </div>
              )}
              <div className="sprint-card__top">
                <span className="sprint-card__time">
                  <MdTimer /> {sprint.time}
                </span>
                <MdArrowOutward className="sprint-card__arrow" aria-hidden="true" />
              </div>

              <div className="sprint-card__body">
                <h3 className="sprint-card__name">
                  <a
                    href={sprint.link}
                    target={sprint.link === "#" ? undefined : "_blank"}
                    rel="noreferrer"
                    className="sprint-card__stretched-link"
                  >
                    {sprint.name}
                  </a>
                </h3>
                <p className="sprint-card__desc">{sprint.desc}</p>
              </div>

              <div className="sprint-card__footer">
                <span className="sprint-card__tools">{sprint.tools}</span>
                <div className="sprint-card__footer-right">
                  {sprint.live && (
                    <span className="sprint-card__live">
                      <span className="sprint-card__live-dot" />
                      Live
                    </span>
                  )}
                  {sprint.demoVideo && (
                    <button
                      type="button"
                      className="sprint-card__demo"
                      onClick={() =>
                        setActiveVideo({
                          title: sprint.name,
                          embedUrl: toDrivePreviewUrl(sprint.demoVideo!),
                          externalUrl: sprint.demoVideo,
                        })
                      }
                    >
                      ▶ Demo
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </section>
  );
};

export default Sprints;
