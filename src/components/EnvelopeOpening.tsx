import React, { useState, useEffect, useRef } from 'react';
import { WEDDING, COUPLE_NAMES } from '../config/wedding';

interface EnvelopeOpeningProps {
  key?: React.Key;
  onComplete: () => void;
  onMusicStart?: () => void;
  event?: string | null;
  readyToTransition?: boolean;
}

const INTRO_VIDEO = '/gemini_generated_video_a462a0c6.mp4';
const ENVELOPE_IMAGE = '/Gemini_Generated_Image_17nkk917nkk917nk-removebg-preview.png';

export function EnvelopeOpening({ onComplete, onMusicStart, readyToTransition = true }: EnvelopeOpeningProps) {
  const [opened, setOpened] = useState(false);
  const [exiting, setExiting] = useState(false);
  const completedRef = useRef(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Some mobile browsers ignore the autoplay attribute until play() is called.
  useEffect(() => {
    videoRef.current?.play().catch(() => {});
  }, []);

  useEffect(() => {
    if (!opened || !readyToTransition || completedRef.current) return;

    const timer = window.setTimeout(() => {
      completedRef.current = true;
      setExiting(true);
      window.setTimeout(() => onComplete(), 700);
    }, 1200);

    return () => window.clearTimeout(timer);
  }, [opened, readyToTransition, onComplete]);

  const open = () => {
    if (opened) return;
    setOpened(true);
    onMusicStart?.();
  };

  return (
    <>
      <style>{`
        .intro-scene {
          position: fixed;
          inset: 0;
          z-index: 100;
          overflow: hidden;
          background: #ece4f7;
          transition: opacity 0.7s ease;
        }
        .intro-scene.is-exiting {
          opacity: 0;
          pointer-events: none;
        }

        .intro-video {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        /* Soft white-lavender veil so the envelope stands out */
        .intro-veil {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(ellipse 70% 55% at 50% 50%, rgba(253,252,255,0.35) 0%, rgba(253,252,255,0) 70%),
            linear-gradient(180deg, rgba(126,95,174,0.10) 0%, rgba(253,252,255,0) 40%, rgba(126,95,174,0.18) 100%);
          pointer-events: none;
        }

        .intro-content {
          position: relative;
          z-index: 2;
          min-height: 100vh;
          min-height: 100dvh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 24px;
          text-align: center;
        }

        .intro-envelope {
          width: min(440px, 86vw);
          cursor: pointer;
          background: none;
          border: 0;
          padding: 0;
          -webkit-tap-highlight-color: transparent;
          animation: env-float 4.5s ease-in-out infinite;
          transition: transform 1s cubic-bezier(.2,.8,.2,1), opacity 0.9s ease;
        }
        .intro-envelope img {
          width: 100%;
          height: auto;
          display: block;
          filter: drop-shadow(0 24px 36px rgba(58,29,75,0.35));
          transition: transform 0.4s ease;
        }
        .intro-envelope:hover img { transform: scale(1.03); }
        .intro-envelope:focus-visible { outline: 2px solid #fff; outline-offset: 8px; border-radius: 12px; }

        .intro-scene.is-open .intro-envelope {
          animation: none;
          transform: scale(1.35);
          opacity: 0;
        }

        .intro-title {
          font-family: "Cinzel", serif;
          font-weight: 400;
          font-size: clamp(20px, 5vw, 28px);
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #ffffff;
          line-height: 1.2;
          margin: 0 0 8px;
          text-shadow: 0 2px 12px rgba(58,29,75,0.6);
          transition: opacity 0.6s ease;
        }
        .intro-date {
          font-family: "Cormorant Garamond", serif;
          font-style: italic;
          font-size: 15px;
          letter-spacing: 0.3em;
          margin: 0 0 22px;
          color: #ffffff;
          text-shadow: 0 1px 8px rgba(58,29,75,0.6);
          transition: opacity 0.6s ease;
        }
        .intro-hint {
          margin-top: 26px;
          font-family: "Montserrat", sans-serif;
          font-size: 11px;
          letter-spacing: 0.4em;
          text-transform: uppercase;
          color: #ffffff;
          background: rgba(126,95,174,0.55);
          border: 1px solid rgba(255,255,255,0.55);
          backdrop-filter: blur(6px);
          -webkit-backdrop-filter: blur(6px);
          padding: 10px 22px;
          border-radius: 999px;
          cursor: pointer;
          animation: hint-pulse 2.2s ease-in-out infinite;
          transition: opacity 0.4s ease;
        }
        .intro-scene.is-open .intro-title,
        .intro-scene.is-open .intro-date,
        .intro-scene.is-open .intro-hint {
          opacity: 0;
        }

        @keyframes env-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes hint-pulse {
          0%, 100% { opacity: 0.75; }
          50% { opacity: 1; }
        }
      `}</style>

      <div className={`intro-scene ${opened ? 'is-open' : ''} ${exiting ? 'is-exiting' : ''}`}>
        <video
          ref={videoRef}
          className="intro-video"
          src={INTRO_VIDEO}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        />
        <div className="intro-veil" />

        <div className="intro-content">
          <h1 className="intro-title">{COUPLE_NAMES}</h1>
          <p className="intro-date">{WEDDING.dateText.dotted}</p>

          <button type="button" className="intro-envelope" onClick={open} aria-label="Open the invitation">
            <img src={ENVELOPE_IMAGE} alt="Lavender wax-sealed envelope" loading="eager" />
          </button>

          <p className="intro-hint" onClick={open}>
            Tap to open
          </p>
        </div>
      </div>
    </>
  );
}
