import { useEffect } from "react";
import { MdArrowOutward, MdClose } from "react-icons/md";
import "./styles/VideoModal.css";

export type VideoModalSource = {
  title: string;
  embedUrl: string;
  externalUrl?: string;
};

type VideoModalProps = {
  video: VideoModalSource | null;
  onClose: () => void;
};

const VideoModal = ({ video, onClose }: VideoModalProps) => {
  useEffect(() => {
    if (!video) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [video, onClose]);

  if (!video) return null;

  return (
    <div
      className="video-modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={`${video.title} demo video`}
      onClick={onClose}
    >
      <div
        className="video-modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="video-modal-bar">
          <span className="video-modal-title">{video.title} — Demo</span>
          <div className="video-modal-actions">
            {video.externalUrl && (
              <a
                href={video.externalUrl}
                target="_blank"
                rel="noreferrer"
                className="video-modal-ext"
              >
                Open <MdArrowOutward />
              </a>
            )}
            <button
              type="button"
              className="video-modal-close"
              onClick={onClose}
              aria-label="Close video modal"
            >
              <MdClose />
            </button>
          </div>
        </div>
        <div className="video-modal-frame-wrap">
          <iframe
            src={video.embedUrl}
            title={`${video.title} demo`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="video-modal-iframe"
          />
        </div>
      </div>
    </div>
  );
};

export default VideoModal;
