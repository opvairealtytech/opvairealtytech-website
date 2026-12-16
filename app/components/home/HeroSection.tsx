"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import CalendlyButton from "../contact/CalendlyButton";
import {
  ArrowUpRight,
  BrainCircuit,
  CheckCircle2,
  Globe2,
  Pause,
  Play,
  ShieldCheck,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";

// ==========================================
// VIDEO CONFIGURATION
// ==========================================

// File path: public/opv-ai-intro.mp4
const VIDEO_URL = "/opv-ai-intro.mp4";

// ==========================================
// HERO SECTION
// ==========================================

export default function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);

  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoError, setVideoError] = useState(false);

  // ==========================================
  // VIDEO SOUND CONTROL
  // ==========================================

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  // ==========================================
  // VIDEO PLAY / PAUSE CONTROL
  // ==========================================

  const togglePlay = async () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      try {
        await video.play();
        setIsPlaying(true);
      } catch (error) {
        console.error("Video playback failed:", error);
        setIsPlaying(false);
      }
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden bg-[#F8F6F0] text-[#263C50]"
    >
      {/* ======================================
          SUBTLE CORPORATE BACKGROUND
      ====================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-10 h-[450px] w-[450px] rounded-full bg-[#075B3B]/[0.035] blur-[140px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-20 h-[500px] w-[500px] rounded-full bg-[#C6A052]/[0.055] blur-[150px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            "linear-gradient(rgba(7,91,59,.035) 1px, transparent 1px), linear-gradient(90deg, rgba(7,91,59,.035) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage:
            "linear-gradient(to bottom, black, transparent 85%)",
        }}
      />

      {/* ======================================
          MAIN HERO
      ====================================== */}

      <div className="relative mx-auto grid max-w-[1440px] items-center gap-4 sm:gap-5 px-5 py-9 sm:px-8 lg:grid-cols-[1.03fr_0.97fr] lg:gap-8 lg:px-12 sm:py-8">

        {/* ======================================
            LEFT — CORPORATE CONTENT
        ====================================== */}

        <div className="relative z-10 max-w-2xl">

          {/* EYEBROW */}

          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#075B3B]/15 bg-white px-4 py-2.5 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#075B3B] opacity-20" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#075B3B]" />
            </span>

            <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#075B3B] sm:text-xs">
              AI · Technology · Business Growth
            </span>
          </div>

          {/* PRIMARY HEADING */}

          <h1
            id="hero-heading"
            className="text-4xl font-extrabold leading-[1.12] tracking-tight text-[#263C50] sm:text-5xl lg:text-[58px] xl:text-[64px]"
          >
            Build Smarter.

            <span className="mt-2 block text-[#075B3B]">
              Automate Better.
            </span>

            <span className="mt-2 block">
              Grow Faster.
            </span>
          </h1>

          {/* SEO POSITIONING */}

          <h2 className="mt-4 max-w-xl text-base font-bold leading-7 text-[#075B3B] sm:text-lg">
            Your End-to-End AI, Technology, Communication &amp; Business Growth
            Partner.
          </h2>

          {/* BUSINESS DESCRIPTION */}

          <p className="mt-4 max-w-xl text-sm leading-8 text-[#526577] sm:text-base">
            OPV AI Realty Tech builds intelligent digital products, connected
            business systems and scalable technology solutions that help
            organizations automate operations, enhance customer experiences and
            accelerate growth.
          </p>

          {/* CTA BUTTONS */}

          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href="#solutions"
              className="group inline-flex items-center justify-center gap-3 rounded-xl bg-[#075B3B] px-7 py-4 text-sm font-bold text-white shadow-[0_10px_30px_rgba(7,91,59,0.12)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#06472F]"
            >
              Explore Our Solutions

              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>

            <CalendlyButton
              label="Book a Consultation"
              variant="card-outline"
            />
          </div>

          {/* TRUST STATEMENT */}

          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#E3E5DE] pt-6">
            <div className="flex items-center gap-2 text-xs text-[#526577]">
              <Globe2 className="h-4 w-4 shrink-0 text-[#075B3B]" />
              Serving Hyderabad &amp; businesses across India
            </div>

            <div className="flex items-center gap-2 text-xs text-[#526577]">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#075B3B]" />
              Three Strategic Divisions &bull; Ten Core Capabilities
            </div>
          </div>
        </div>

        {/* ======================================
            RIGHT — VIDEO + ECOSYSTEM
        ====================================== */}

        <div className="relative mx-auto w-full max-w-[620px]">

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-8 rounded-full bg-[#075B3B]/[0.045] blur-[100px]"
          />

          {/* MAIN ECOSYSTEM PANEL */}

          <div className="relative overflow-hidden rounded-[28px] border border-[#E4E7DF] bg-white p-4 shadow-[0_25px_80px_rgba(38,60,80,0.10)] sm:p-5">

            {/* PANEL HEADER */}

            <div className="flex items-center justify-between gap-3 border-b border-[#E8EAE5] pb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#075B3B]/10 bg-[#F0F6F1]">
                  <BrainCircuit className="h-6 w-6 text-[#075B3B]" />
                </div>

                <div>
                  <p className="text-sm font-extrabold text-[#263C50]">
                    OPV Business Ecosystem
                  </p>

                  <p className="mt-1 text-[10px] text-[#647586]">
                    Intelligent, connected technology solutions
                  </p>
                </div>
              </div>

              <div className="shrink-0 rounded-full border border-[#075B3B]/15 bg-[#F0F6F1] px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider text-[#075B3B]">
                AI Powered
              </div>
            </div>

            {/* ==================================
                AUTOPLAY VIDEO
            ================================== */}

            <div className="relative mt-5 aspect-video overflow-hidden rounded-2xl bg-[#263C50]">

              {!videoError ? (
                <video
                  ref={videoRef}
                  src={VIDEO_URL}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onVolumeChange={(event) =>
                    setIsMuted(event.currentTarget.muted)
                  }
                  onError={() => setVideoError(true)}
                  aria-label="OPV AI Realty Tech business technology introduction video"
                  className="h-full w-full object-cover"
                >
                  Your browser does not support HTML5 video.
                </video>
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-3 bg-[#F0F6F1] px-6 text-center">
                  <BrainCircuit className="h-10 w-10 text-[#075B3B]" />

                  <p className="text-lg font-extrabold text-[#263C50]">
                    The Future of Business Technology
                  </p>

                  <p className="text-xs text-[#526577]">
                    AI · Software · SaaS · Automation
                  </p>
                </div>
              )}

              {/* VIDEO CONTROLS */}

              {!videoError && (
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#263C50]/90 via-[#263C50]/35 to-transparent px-3 pb-3 pt-12 sm:px-5 sm:pb-4">

                  <div className="flex items-end justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[9px] font-extrabold uppercase tracking-[0.14em] text-[#E6C783]">
                        OPV AI Realty Tech
                      </p>

                      <p className="mt-1 text-xs font-bold text-white sm:text-sm">
                        The Future of Business Technology
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">

                      {/* PLAY / PAUSE */}

                      <button
                        suppressHydrationWarning
                        type="button"
                        onClick={togglePlay}
                        aria-label={
                          isPlaying
                            ? "Pause introduction video"
                            : "Play introduction video"
                        }
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white backdrop-blur-md transition hover:bg-white/25"
                      >
                        {isPlaying ? (
                          <Pause className="h-4 w-4 fill-current" />
                        ) : (
                          <Play className="h-4 w-4 fill-current" />
                        )}
                      </button>

                      {/* MUTE / UNMUTE */}

                      <button
                        suppressHydrationWarning
                        type="button"
                        onClick={toggleMute}
                        aria-label={
                          isMuted
                            ? "Unmute introduction video"
                            : "Mute introduction video"
                        }
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white backdrop-blur-md transition hover:bg-white/25"
                      >
                        {isMuted ? (
                          <VolumeX className="h-4 w-4" />
                        ) : (
                          <Volume2 className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* VIDEO CAPTION */}

            <div className="mt-3 flex items-center gap-2 px-1 text-[10px] font-medium text-[#647586]">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#075B3B]" />
              Discover how technology connects business possibilities
            </div>

            {/* PANEL FOOTER */}

            <Link
              href="/solutions"
              className="group mt-4 flex items-center justify-between rounded-xl border border-[#E5E9E3] bg-[#F8F6F0] px-4 py-3 transition hover:border-[#075B3B]/30 hover:bg-[#F0F6F1]"
            >
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#075B3B]" />

                <span className="text-[10px] font-semibold text-[#526577] transition group-hover:text-[#075B3B]">
                  Connected Business Solutions
                </span>
              </div>

              <ArrowUpRight className="h-4 w-4 text-[#075B3B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
