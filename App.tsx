import React, { useState, useEffect, useRef, useMemo } from "react";
import {
  personalInfo,
  interests,
  experiences,
  education,
  developmentTools,
  programmingLanguage,
  languages,
  portfolioLinks,
  details,
  playArounds,
  services,
} from "./constants";
import profile_img from "@/assets/photo_2025-07-14_14-15-15.jpg";
import music from "./assets/background.mp3";
import email from "./assets/mail.png";
import telegram from "./assets/telephone.png";
import christmas from "./assets/mr-christmas.webp";
import "./App.css";

interface CardProps {
  id?: string;
  children: React.ReactNode;
  className?: string;
  accent?: boolean;
}

const Card: React.FC<CardProps> = ({
  id,
  children,
  className = "",
  accent = false,
}) => (
  <div
    id={id}
    className={`rounded-2xl p-6 festive-card ${
      accent ? "holiday-accent-top" : ""
    } ${className}`}
  >
    {children}
  </div>
);

const Tag: React.FC<{ children: React.ReactNode; variant?: "gold" | "pine" | "crimson" }> = ({
  children,
  variant = "gold",
}) => {
  const styles = {
    gold: "bg-amber-400/10 text-amber-200 border-amber-400/25",
    pine: "bg-emerald-400/10 text-emerald-200 border-emerald-400/25",
    crimson: "bg-rose-500/15 text-rose-200 border-rose-400/25",
  };
  return (
    <span
      className={`inline-flex items-center text-xs font-medium px-3 py-1 rounded-full border whitespace-nowrap ${styles[variant]}`}
    >
      {children}
    </span>
  );
};

interface Snowflake {
  id: number;
  left: string;
  size: string;
  duration: string;
  delay: string;
  opacity: number;
  drift: string;
  symbol: string;
}

const FAIRY_LIGHTS = [
  { color: "#f5d061", glow: "rgba(245, 208, 97, 0.85)", cls: "bulb-twinkle-a" },
  { color: "#fb7185", glow: "rgba(251, 113, 133, 0.85)", cls: "bulb-twinkle-b" },
  { color: "#34d399", glow: "rgba(52, 211, 153, 0.85)", cls: "bulb-twinkle-c" },
  { color: "#f5d061", glow: "rgba(245, 208, 97, 0.85)", cls: "bulb-twinkle-b" },
  { color: "#60a5fa", glow: "rgba(96, 165, 250, 0.85)", cls: "bulb-twinkle-a" },
  { color: "#fb7185", glow: "rgba(251, 113, 133, 0.85)", cls: "bulb-twinkle-c" },
  { color: "#34d399", glow: "rgba(52, 211, 153, 0.85)", cls: "bulb-twinkle-a" },
  { color: "#f5d061", glow: "rgba(245, 208, 97, 0.85)", cls: "bulb-twinkle-c" },
  { color: "#fb7185", glow: "rgba(251, 113, 133, 0.85)", cls: "bulb-twinkle-b" },
  { color: "#34d399", glow: "rgba(52, 211, 153, 0.85)", cls: "bulb-twinkle-a" },
  { color: "#f5d061", glow: "rgba(245, 208, 97, 0.85)", cls: "bulb-twinkle-b" },
  { color: "#60a5fa", glow: "rgba(96, 165, 250, 0.85)", cls: "bulb-twinkle-c" },
  { color: "#fb7185", glow: "rgba(251, 113, 133, 0.85)", cls: "bulb-twinkle-a" },
  { color: "#34d399", glow: "rgba(52, 211, 153, 0.85)", cls: "bulb-twinkle-b" },
  { color: "#f5d061", glow: "rgba(245, 208, 97, 0.85)", cls: "bulb-twinkle-c" },
  { color: "#fb7185", glow: "rgba(251, 113, 133, 0.85)", cls: "bulb-twinkle-a" },
];

const PROGRAMMING_LABELS = [
  "JavaScript",
  "CSS3",
  "HTML5",
  "MySQL",
  "PHP",
  "Flutter",
  "Tailwind CSS",
  "More",
];

const TOOL_LABELS = [
  "GitHub",
  "MySQL",
  "Figma",
  "Docker",
  "Linux",
  "VS Code",
  "Android Studio",
  "Canva",
  "cPanel",
  "More",
];

const LANGUAGE_LABELS = ["English", "Khmer"];

const App: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [snowEnabled, setSnowEnabled] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const snowflakes = useMemo<Snowflake[]>(() => {
    const symbols = ["❄", "❅", "❆", "•"];
    return Array.from({ length: 34 }, (_, i) => {
      // Deterministic pseudo-random spread so flakes never jump on re-render
      const seedA = ((i * 37 + 13) % 97) / 97;
      const seedB = ((i * 53 + 7) % 89) / 89;
      const seedC = ((i * 71 + 29) % 83) / 83;
      const isDot = i % 3 === 0;
      return {
        id: i,
        left: `${(seedA * 98 + 1).toFixed(2)}vw`,
        size: isDot ? `${(5 + seedB * 5).toFixed(0)}px` : `${(10 + seedB * 10).toFixed(0)}px`,
        duration: `${(7 + seedC * 8).toFixed(2)}s`,
        delay: `${(-seedB * 12).toFixed(2)}s`,
        opacity: Number((0.35 + seedC * 0.5).toFixed(2)),
        drift: `${((seedA - 0.5) * 60).toFixed(0)}px`,
        symbol: isDot ? "•" : symbols[i % 3],
      };
    });
  }, []);

  useEffect(() => {
    const audio = new Audio(music);
    audio.loop = true;
    audio.volume = 0.4;
    audioRef.current = audio;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);

    // Attempt autoplay gracefully without throwing unhandled rejection if blocked
    audio.play().catch(() => {
      setIsPlaying(false);
    });

    return () => {
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
      audio.pause();
    };
  }, []);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play().catch(() => setIsPlaying(false));
    } else {
      audio.pause();
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#060d10] text-slate-100 font-sans">
      {/* Ambient Winter / Evergreen / Hearth Glows */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-40 -left-32 w-[34rem] h-[34rem] rounded-full bg-emerald-900/25 blur-[130px]" />
        <div className="absolute -top-32 -right-32 w-[32rem] h-[32rem] rounded-full bg-rose-900/20 blur-[130px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-[40rem] h-[24rem] rounded-full bg-amber-900/10 blur-[140px]" />
        <div className="absolute bottom-0 right-1/4 w-[28rem] h-[28rem] rounded-full bg-emerald-950/35 blur-[120px]" />
      </div>

      {/* Gentle Snowfall */}
      {snowEnabled &&
        snowflakes.map((flake) => (
          <div
            key={flake.id}
            aria-hidden="true"
            className="snowflake"
            style={
              {
                left: flake.left,
                fontSize: flake.size,
                animationDuration: flake.duration,
                animationDelay: flake.delay,
                "--flake-opacity": flake.opacity,
                "--drift": flake.drift,
              } as React.CSSProperties
            }
          >
            {flake.symbol}
          </div>
        ))}

      {/* Top Sticky Festive Navigation + Fairy Lights */}
      <div className="sticky top-0 z-40 bg-gradient-to-b from-[#060d10]/95 via-[#060d10]/75 to-transparent pb-2">
        {/* Twinkling Christmas Fairy Lights Strand */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none overflow-hidden"
        >
          <div className="max-w-7xl mx-auto px-4 flex justify-between items-start">
            {FAIRY_LIGHTS.map((bulb, idx) => (
              <div
                key={idx}
                className={`flex flex-col items-center ${
                  idx > 9 ? "hidden sm:flex" : "flex"
                }`}
              >
                <div className="w-[1px] h-2 bg-slate-600/70" />
                <div className="w-2 h-1 rounded-t-sm bg-slate-700" />
                <div
                  className={`w-2 h-3 rounded-full ${bulb.cls}`}
                  style={{
                    backgroundColor: bulb.color,
                    boxShadow: `0 0 12px ${bulb.glow}, 0 4px 16px ${bulb.glow}`,
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        <header className="px-4 sm:px-6 lg:px-8 pt-1.5">
          <div className="max-w-6xl mx-auto rounded-2xl border border-white/10 bg-[#0a1419]/85 backdrop-blur-xl px-4 sm:px-6 py-3 flex items-center justify-between gap-3 shadow-xl">
            <div className="flex items-center gap-3 min-w-0">
              <span className="inline-flex items-center justify-center w-9 h-9 shrink-0 rounded-xl bg-gradient-to-br from-rose-600/30 to-emerald-600/30 border border-amber-400/30 text-lg">
                🎄
              </span>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-bold tracking-tight text-white whitespace-nowrap">
                    KONG
                  </span>
                  <span className="hidden sm:inline-flex items-center gap-1.5 whitespace-nowrap text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/25">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Holiday Edition {currentYear}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 truncate">
                  Web Developer &amp; IT Officer
                </p>
              </div>
            </div>

            <nav className="hidden lg:flex items-center gap-6 text-sm text-slate-300">
              <a
                href="#services"
                className="hover:text-amber-300 transition-colors whitespace-nowrap"
              >
                Services
              </a>
              <a
                href="#experience"
                className="hover:text-amber-300 transition-colors whitespace-nowrap"
              >
                Experience
              </a>
              <a
                href="#projects"
                className="hover:text-amber-300 transition-colors whitespace-nowrap"
              >
                Projects
              </a>
              <a
                href="#contact"
                className="hover:text-amber-300 transition-colors whitespace-nowrap"
              >
                Contact
              </a>
            </nav>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setSnowEnabled((prev) => !prev)}
                title={snowEnabled ? "Pause snowfall" : "Enable snowfall"}
                className={`inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-medium px-3 py-1.5 rounded-xl border transition-all ${
                  snowEnabled
                    ? "bg-sky-400/15 text-sky-200 border-sky-400/30 hover:bg-sky-400/25"
                    : "bg-white/5 text-slate-400 border-white/10 hover:text-white"
                }`}
              >
                <span>❄</span>
                <span className="hidden sm:inline">
                  {snowEnabled ? "Snow On" : "Snow Off"}
                </span>
              </button>

              <a
                href="https://t.me/kong41"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-semibold px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-rose-600 to-rose-500 hover:from-rose-500 hover:to-amber-500 text-white shadow-md shadow-rose-950/50 transition-all"
              >
                <span>Hire Me</span>
                <span>↗</span>
              </a>
            </div>
          </div>
        </header>
      </div>

      {/* Floating Christmas Vinyl Music Ornament */}
      <div className="fixed bottom-4 right-4 z-50">
        <div className="flex items-center gap-3 rounded-full border border-amber-400/25 bg-[#0c181e]/90 backdrop-blur-xl p-1.5 pr-4 shadow-2xl shadow-black/70">
          <button
            type="button"
            onClick={toggleMusic}
            aria-label={isPlaying ? "Pause Christmas music" : "Play Christmas music"}
            className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-amber-400/50 flex items-center justify-center group focus:outline-none focus:ring-2 focus:ring-amber-400/60"
          >
            <img
              src={christmas}
              alt="Christmas music disc"
              className={`absolute inset-0 w-full h-full object-cover opacity-65 group-hover:opacity-85 transition-opacity ${
                isPlaying ? "animate-spin-slow" : ""
              }`}
            />
            <span className="relative z-10 w-6 h-6 rounded-full bg-black/70 text-amber-200 flex items-center justify-center text-[10px] shadow">
              {isPlaying ? "❚❚" : "▶"}
            </span>
          </button>

          <button
            type="button"
            onClick={toggleMusic}
            className="text-left focus:outline-none"
          >
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-semibold text-white">
                Jingle Bells
              </span>
              {isPlaying && (
                <span className="inline-flex items-end gap-0.5 h-3">
                  <span className="w-0.5 h-full bg-emerald-400 rounded-full eq-bar-1 origin-bottom" />
                  <span className="w-0.5 h-full bg-amber-300 rounded-full eq-bar-2 origin-bottom" />
                  <span className="w-0.5 h-full bg-rose-400 rounded-full eq-bar-3 origin-bottom" />
                </span>
              )}
            </div>
            <p className="text-[11px] text-slate-400">
              {isPlaying ? "Now playing • Tap to pause" : "Tap to play holiday vibe"}
            </p>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-24 space-y-6">
        {/* Hero Bento Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Portrait Card */}
          <div className="lg:col-span-4 flex flex-col">
            <Card accent className="h-full flex flex-col justify-between p-4">
              <div className="relative rounded-xl overflow-hidden bg-slate-900 flex-1 min-h-[290px] w-full group">
                <img
                  src={profile_img}
                  alt={personalInfo.name}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060d10] via-transparent to-transparent opacity-85" />

                {/* Minimal Festive Holly & Star Corner Badge */}
                <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md border border-amber-400/30 text-xs text-amber-200 flex items-center gap-1.5">
                  <span>🎅</span>
                  <span className="font-medium">Season {currentYear}</span>
                </div>

                <div className="absolute bottom-3 left-3 right-3">
                  <p className="text-xs uppercase tracking-widest text-amber-300/90 font-semibold">
                    {personalInfo.name}
                  </p>
                  <h1 className="text-xl font-bold text-white mt-0.5">
                    KONG — Freelancer
                  </h1>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-slate-300">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  Phnom Penh, Cambodia
                </span>
                <span className="text-amber-300 font-medium">4+ yrs exp</span>
              </div>
            </Card>
          </div>

          {/* Greeting, Bio & Interests */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            <Card accent className="flex-1 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/15 border border-rose-400/25 text-rose-200 text-xs font-medium mb-4">
                  <span>✨</span>
                  <span>Season&apos;s Greetings &amp; Warm Wishes</span>
                </div>

                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white leading-snug mb-3">
                  Building thoughtful web experiences &amp; reliable{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-rose-300 to-emerald-300">
                    IT solutions
                  </span>{" "}
                  this winter.
                </h2>

                <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
                  {personalInfo.bio}
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-3">
                  <a
                    href="https://t.me/kong41"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 bg-gradient-to-r from-rose-600 to-rose-500 hover:from-rose-500 hover:to-rose-400 text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow-lg shadow-rose-950/50 transition-all"
                  >
                    <img src={telegram} alt="Telegram" className="w-4 h-4" />
                    <span>Chat on Telegram</span>
                  </a>
                  <a
                    href="mailto:sokkongchan@gmail.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 bg-white/5 hover:bg-white/10 text-slate-100 border border-amber-400/30 text-sm font-medium px-4 py-2.5 rounded-xl transition-all"
                  >
                    <img src={email} alt="Email" className="w-4 h-4" />
                    <span>Email Me</span>
                  </a>
                </div>

                <span className="text-xs text-slate-400 italic font-serif">
                  🎁 Wishing you joy &amp; smooth deployments
                </span>
              </div>
            </Card>

            <Card>
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="sm:border-r sm:border-white/10 sm:pr-6 shrink-0">
                  <p className="text-xs uppercase tracking-widest text-emerald-300 font-semibold">
                    Beyond Code
                  </p>
                  <h3 className="text-white font-bold text-base">Interests</h3>
                </div>
                <div className="flex flex-wrap gap-3">
                  {interests.map((interest) => (
                    <div
                      key={interest.name}
                      className="inline-flex items-center gap-2.5 bg-emerald-950/60 hover:bg-rose-950/60 border border-emerald-400/20 hover:border-rose-400/35 text-slate-100 py-2 px-4 rounded-xl transition-all"
                    >
                      <img
                        src={interest.icon}
                        alt={interest.name}
                        className="w-5 h-5 object-contain"
                      />
                      <span className="text-sm font-medium">
                        {interest.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* Service Offerings */}
        <section id="services" className="scroll-mt-24">
          <Card accent>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
              <div>
                <p className="text-xs uppercase tracking-widest text-rose-300 font-semibold mb-1">
                  🎄 What I Can Wrap Up For You
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white">
                  Service Offerings
                </h2>
              </div>
              <p className="text-sm text-slate-400 max-w-md">
                Dependable web engineering, office infrastructure, and ongoing IT
                support tailored for growing teams.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {services.map((ser, index) => (
                <div
                  key={`${index}_${ser.title}`}
                  className="group rounded-xl p-5 bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-amber-400/30 transition-all flex flex-col gap-3"
                >
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-500/20 to-amber-500/15 border border-emerald-400/20 flex items-center justify-center">
                    <img
                      alt={ser.title}
                      src={ser.icon}
                      className="w-6 h-6 object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-white group-hover:text-amber-200 transition-colors">
                      {ser.title}
                    </h3>
                    <p className="text-sm text-slate-400 mt-1.5 leading-relaxed">
                      {ser.desc}
                    </p>
                  </div>
                </div>
              ))}

              {/* 6th Card: Festive Talk to Me CTA to complete 3x2 grid */}
              <div className="rounded-xl p-5 bg-gradient-to-br from-rose-950/60 via-[#151d24] to-emerald-950/60 border border-amber-400/25 flex flex-col justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-amber-300">
                    🎁 Ready to start?
                  </span>
                  <h3 className="text-lg font-bold text-white mt-1">
                    Talk to me about your project
                  </h3>
                  <p className="text-sm text-slate-300 mt-1">
                    Need a website refresh, Synology NAS setup, or reliable IT
                    helpdesk? Let&apos;s chat.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href="https://t.me/kong41"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold px-3.5 py-2 rounded-lg transition-colors"
                  >
                    <img src={telegram} alt="Telegram" className="w-4 h-4" />
                    <span>Telegram</span>
                  </a>
                  <a
                    href="mailto:sokkongchan@gmail.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 text-white border border-white/15 text-xs font-semibold px-3.5 py-2 rounded-lg transition-colors"
                  >
                    <img src={email} alt="Email" className="w-4 h-4" />
                    <span>Email</span>
                  </a>
                </div>
              </div>
            </div>
          </Card>
        </section>

        {/* Experience Bento */}
        <section id="experience" className="scroll-mt-24 space-y-4">
          <div className="flex items-center justify-between px-1">
            <div>
              <p className="text-xs uppercase tracking-widest text-emerald-300 font-semibold">
                🎁 Career Milestones
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white">
                Work Experience
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
            {experiences.map((exp, index) => {
              // First 2 cards span 3/6 cols each; remaining 3 cards span 2/6 cols each -> balanced 2 + 3 layout on lg, balanced 2-col on md
              const isLast = index === experiences.length - 1;
              const colSpan =
                index < 2
                  ? "lg:col-span-3"
                  : isLast
                  ? "md:col-span-2 lg:col-span-2"
                  : "lg:col-span-2";
              const tagVariant =
                index === 0 ? "crimson" : index === 1 ? "pine" : "gold";

              return (
                <Card
                  key={`${exp.title}-${exp.dates}`}
                  className={`${colSpan} flex flex-col justify-between`}
                >
                  <div>
                    <div className="flex justify-between items-start gap-3 mb-3">
                      <div>
                        <h3 className="text-lg font-bold text-white flex items-start gap-2">
                          <span className="text-base leading-6 shrink-0">
                            {index % 2 === 0 ? "🎁" : "🎄"}
                          </span>
                          <span>{exp.title}</span>
                        </h3>
                        <p className="text-sm text-amber-200/80 font-medium mt-0.5">
                          {exp.role}
                        </p>
                      </div>
                      <Tag variant={tagVariant}>{exp.dates}</Tag>
                    </div>

                    <ul className="space-y-2 text-sm text-slate-300 mt-4">
                      {exp.points.map((point, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="text-emerald-400 mt-1 text-xs">
                            ✦
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Skills, Education & Quick Details */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Skills Column */}
          <div className="lg:col-span-5 space-y-5">
            <Card>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-emerald-300 mb-4 flex items-center gap-2">
                <span>❄️</span> Programming &amp; Frameworks
              </h3>
              <div className="flex flex-wrap gap-3">
                {programmingLanguage.map((item, index) => (
                  <div
                    key={`programming_${index}`}
                    title={PROGRAMMING_LABELS[index] ?? "Tech"}
                    className="w-12 h-12 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 hover:border-amber-400/35 flex items-center justify-center p-2 transition-all hover:-translate-y-0.5"
                  >
                    <img
                      src={item}
                      alt={PROGRAMMING_LABELS[index] ?? "Technology"}
                      className="w-7 h-7 object-contain"
                    />
                  </div>
                ))}
              </div>
            </Card>

            <Card>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-amber-300 mb-4 flex items-center gap-2">
                <span>🛠️</span> Development Tools
              </h3>
              <div className="flex flex-wrap gap-3">
                {developmentTools.map((item, index) => (
                  <div
                    key={`dev_${index}`}
                    title={TOOL_LABELS[index] ?? "Tool"}
                    className="w-12 h-12 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 hover:border-emerald-400/35 flex items-center justify-center p-2 transition-all hover:-translate-y-0.5"
                  >
                    <img
                      src={item}
                      alt={TOOL_LABELS[index] ?? "Tool"}
                      className="w-7 h-7 object-contain"
                    />
                  </div>
                ))}
              </div>
            </Card>

            <Card>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-rose-300 mb-4 flex items-center gap-2">
                <span>🌍</span> Spoken Languages
              </h3>
              <div className="flex flex-wrap gap-3">
                {languages.map((item, index) => (
                  <div
                    key={`lang_${index}`}
                    className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-white/[0.04] border border-white/10"
                  >
                    <img
                      src={item}
                      alt={LANGUAGE_LABELS[index] ?? "Language"}
                      className="w-6 h-6 rounded object-cover"
                    />
                    <span className="text-sm text-slate-200 font-medium">
                      {LANGUAGE_LABELS[index] ?? "Language"}
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Education & Details Column */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <Card accent className="flex-1">
              <div className="mb-5">
                <p className="text-xs uppercase tracking-widest text-amber-300 font-semibold">
                  🎓 Academic Background
                </p>
                <h3 className="font-serif text-2xl font-semibold text-white mt-0.5">
                  Education
                </h3>
              </div>

              <div className="relative pl-6 space-y-6 before:content-[''] before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-amber-400/70 before:via-emerald-400/50 before:to-transparent">
                {education.map((edu, index) => (
                  <div
                    key={`${edu.school}-${edu.year}`}
                    className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 border-b border-white/10 last:border-b-0 last:pb-0"
                  >
                    <span
                      className={`absolute -left-6 top-1.5 w-3.5 h-3.5 rounded-full border-2 border-[#0c161c] ${
                        index === 0
                          ? "bg-amber-400 shadow-[0_0_10px_rgba(245,208,97,0.8)]"
                          : "bg-emerald-400"
                      }`}
                    />
                    <div>
                      <h4 className="text-lg font-bold text-white">
                        {edu.degree}
                      </h4>
                      <p className="text-sm text-slate-400">{edu.school}</p>
                    </div>
                    <Tag variant={index === 0 ? "gold" : "pine"}>
                      {edu.year}
                    </Tag>
                  </div>
                ))}
              </div>
            </Card>

            <Card id="contact" className="scroll-mt-24">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-300 mb-4">
                📇 Personal Details
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {details.map((detail) => (
                  <div
                    key={detail.value}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-slate-200 text-sm"
                  >
                    <img
                      src={detail.icon}
                      alt={detail.value}
                      className="w-5 h-5 object-contain shrink-0"
                    />
                    <span className="truncate">{detail.value}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </section>

        {/* Career Journey (Client & Production Projects) */}
        <section id="projects" className="scroll-mt-24 space-y-6">
          <Card accent>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
              <div>
                <p className="text-xs uppercase tracking-widest text-emerald-300 font-semibold">
                  ❄️ Production Websites
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white">
                  Career Journey
                </h2>
              </div>
              <span className="text-xs text-slate-400">
                {portfolioLinks.length} live websites &amp; client launches
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {portfolioLinks.map((item) => (
                <a
                  href={item.url}
                  key={item.name}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-xl p-4 bg-white/[0.03] hover:bg-gradient-to-br hover:from-rose-950/45 hover:to-emerald-950/45 border border-white/10 hover:border-amber-400/40 transition-all flex items-start justify-between gap-3"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-white/10 border border-white/10 flex items-center justify-center shrink-0 p-1.5">
                      <img
                        src={item.icon}
                        alt={item.name}
                        className="w-6 h-6 object-contain"
                      />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white group-hover:text-amber-200 transition-colors text-sm">
                        {item.name}
                      </h3>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                  <span className="text-slate-500 group-hover:text-amber-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-sm">
                    ↗
                  </span>
                </a>
              ))}
            </div>
          </Card>

          {/* Play Around (Side Experiments) */}
          <Card>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
              <div>
                <p className="text-xs uppercase tracking-widest text-rose-300 font-semibold">
                  ☃️ Side Experiments
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white">
                  Play Around
                </h2>
              </div>
              <span className="text-xs text-slate-400">
                {playArounds.length} fun web apps &amp; UI builds
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {playArounds.map((item) => (
                <a
                  href={item.url}
                  key={item.name}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-xl p-4 bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 hover:border-rose-400/40 transition-all flex flex-col justify-between gap-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-8 h-8 rounded-lg bg-rose-500/15 border border-rose-400/25 flex items-center justify-center p-1.5">
                      <img
                        src={item.icon}
                        alt={item.name}
                        className="w-4 h-4 object-contain"
                      />
                    </div>
                    <span className="text-slate-500 group-hover:text-rose-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-xs">
                      ↗
                    </span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-white group-hover:text-rose-200 transition-colors text-sm">
                      {item.name}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1 line-clamp-2">
                      {item.desc}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </Card>
        </section>

        {/* Festive Footer */}
        <footer className="pt-4">
          <div className="rounded-2xl border border-white/10 bg-[#0a1419]/75 backdrop-blur-md px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <span>
              © {currentYear} {personalInfo.name} • Software Development
              Freelancer
            </span>

            <span className="text-center font-serif text-sm text-amber-200">
              🎅 Merry Christmas &amp; Happy New Year {currentYear} 🎄
            </span>

            <div className="flex items-center gap-4">
              <a
                href="https://github.com/kong44"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-amber-300 transition-colors"
              >
                GitHub
              </a>
              <a
                href="https://khmercoder.com/@kong41"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-amber-300 transition-colors"
              >
                KhmerCoder
              </a>
              <a
                href="https://www.khmer24.com/chansokkong"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-amber-300 transition-colors"
              >
                Khmer24
              </a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default App;
