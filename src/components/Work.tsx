import { useRef, useState } from "react";
import "./styles/Work.css";
import { MdArrowOutward } from "react-icons/md";
import VideoModal, { VideoModalSource } from "./VideoModal";
import { useCardEffects } from "./utils/useCardEffects";

type Project = {
  number: string;
  name: string;
  category: string;
  tools: string;
  link: string;
  desc: string;
  size: "lg" | "md" | "sm";
  accent?: string;
  image?: string;
  framed?: boolean;
  gradient?: string;
  demoVideo?: string;
  videoId?: string;
  githubLink?: string;
  linkLabel?: string;
};

function toDrivePreviewUrl(url: string): string {
  const match = url.match(/\/file\/d\/([^/]+)/);
  if (match?.[1]) {
    return `https://drive.google.com/file/d/${match[1]}/preview`;
  }
  return url;
}

const projects: Project[] = [
  {
    number: "01",
    name: "Anti-Gravity",
    category: "Android App / AI",
    tools: "React · Capacitor · Supabase · Gemini · Play Billing",
    link: "https://play.google.com/store/apps/details?id=com.cryptobulla.antigravity",
    desc: "Private AI PDF on the Play Store.",
    size: "lg",
    accent: "2300+ installs · 29 paid sales · 11 countries · 5★",
    image: "/images/work-antigravity.webp",
    framed: true,
    demoVideo: "https://drive.google.com/file/d/1NRlvMLsLzVk7_dEa2TiDYkyF-QOhaakx/view?usp=drivesdk",
  },
  {
    number: "02",
    name: "Aum Explains",
    category: "Video Production Automation",
    tools: "JavaScript · Three.js · Playwright · FFmpeg · ElevenLabs",
    link: "https://www.instagram.com/aum.explains/",
    linkLabel: "Watch on Instagram",
    desc: "Built a repeatable pipeline for Hindi short-form explainers: render 3D scenes, sync voiceovers and subtitles, and export vertical video for Instagram Reels and YouTube Shorts.",
    size: "lg",
    accent: "1M+ views in 30 days",
    image: "/images/work-aum-explains.webp",
  },
  {
    number: "03",
    name: "AEO-Pixii",
    category: "AI Tool / 48hr Build",
    tools: "Next.js · Gemini 2.5 Flash · SerpAPI · Vercel",
    link: "https://aeo-pixii.vercel.app",
    desc: "AI Engine Optimization diagnostic for Amazon sellers. Type a buyer query — see which competitors AI recommends and exactly why. Get fix recommendations in 30 seconds.",
    size: "lg",
    accent: "Built in 48 hrs · Submitted as take-home assessment",
    image: "/images/aeo-pixii.webp",
    framed: true,
    videoId: "cJbJvRsrQLM",
    githubLink: "https://github.com/SKYDARTIST/AEO-Pixii",
  },
  {
    number: "04",
    name: "LinkedIn DM Automation",
    category: "Automation / n8n",
    tools: "n8n · Unipile · Google Sheets",
    link: "https://github.com/SKYDARTIST/Linkedin-DM",
    desc: "6-workflow LinkedIn outreach system. Sends connection requests, follows up with 3-stage messages at 48h intervals, detects replies via webhook, withdraws unaccepted invites after 7 days.",
    size: "md",
    accent: "Built in 1 day · n8n + Unipile + Google Sheets",
    image: "/images/linkedin-dm.webp",
    githubLink: "https://github.com/SKYDARTIST/Linkedin-DM",
  },
  {
    number: "05",
    name: "CareerPilot AI",
    category: "AI Agent / Automation",
    tools: "Next.js · n8n · Gemini · Claude API",
    link: "https://career-pilot-ai-psi.vercel.app/",
    desc: "Autonomous pipeline: scrapes jobs, filters noise, ranks matches.",
    size: "md",
    image: "/images/career-pilot.webp",
    framed: true,
  },
  {
    number: "06",
    name: "Nexus",
    category: "EdTech / Full Stack",
    tools: "Next.js · Supabase · JWT · Tailwind",
    link: "https://lwl-dashboard.vercel.app/",
    desc: "Two-sided learning platform built in 24 hours. Students submit work, mentors review and grade in real time.",
    size: "md",
    image: "/images/work-nexus.webp",
    framed: true,
  },
  {
    number: "07",
    name: "MindMint",
    category: "Web App / AI",
    tools: "Next.js · Firebase · Gemini · TypeScript",
    link: "https://mindmint.study",
    desc: "AI study tool — text → mindmaps, quizzes, flashcards.",
    size: "md",
    image: "/images/work-mindmint.webp",
  },
];

const Work = () => {
  const [activeVideo, setActiveVideo] = useState<VideoModalSource | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useCardEffects(gridRef, ".work-card");

  const openProjectVideo = (project: Project) => {
    if (project.videoId) {
      setActiveVideo({
        title: project.name,
        embedUrl: `https://www.youtube.com/embed/${project.videoId}?autoplay=1`,
        externalUrl: `https://www.youtube.com/watch?v=${project.videoId}`,
      });
    } else if (project.demoVideo) {
      setActiveVideo({
        title: project.name,
        embedUrl: toDrivePreviewUrl(project.demoVideo),
        externalUrl: project.demoVideo,
      });
    }
  };

  return (
    <section className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <p className="work-subtitle">
          Products, automations, and creative projects.
        </p>

        <div className="work-bento" ref={gridRef}>
          {projects.map((project) => (
            <article
              key={project.number}
              data-cursor="disable"
              className={`work-card work-card--${project.size}`}
              style={project.gradient ? { background: project.gradient } : undefined}
            >
              {project.image && (
                <div
                  className={`work-card__img-wrap${
                    project.framed ? " work-card__img-wrap--framed" : ""
                  }`}
                >
                  <img
                    src={project.image}
                    alt={`${project.name} preview`}
                    loading="lazy"
                    decoding="async"
                    className="work-card__img"
                  />
                </div>
              )}

              <div className="work-card__content">
                <div className="work-card__top">
                  <span className="work-card__num">{project.number}</span>
                  <MdArrowOutward className="work-card__arrow" aria-hidden="true" />
                </div>

                <div className="work-card__body">
                  <h3 className="work-card__name">
                    <a
                      href={project.link}
                      target={project.link === "#" ? undefined : "_blank"}
                      rel="noreferrer"
                      className="work-card__stretched-link"
                    >
                      {project.name}
                    </a>
                  </h3>
                  <p className="work-card__category">{project.category}</p>
                  <p className="work-card__desc">{project.desc}</p>
                  {project.accent && (
                    <p className="work-card__accent">{project.accent}</p>
                  )}
                  {project.linkLabel && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="work-card__github work-card__external"
                    >
                      {project.linkLabel}
                      <MdArrowOutward aria-hidden="true" />
                    </a>
                  )}
                </div>

                <div className="work-card__footer">
                  <p className="work-card__tools">{project.tools}</p>
                  <div className="work-card__footer-actions">
                    {project.githubLink && (
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noreferrer"
                        className="work-card__github"
                      >
                        GitHub
                      </a>
                    )}
                    {(project.demoVideo || project.videoId) && (
                      <button
                        type="button"
                        className="work-card__demo"
                        onClick={() => openProjectVideo(project)}
                      >
                        ▶ Watch Demo
                      </button>
                    )}
                  </div>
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

export default Work;
