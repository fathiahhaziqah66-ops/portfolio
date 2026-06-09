import React, { useState, useEffect, useCallback } from "react";
import { Github, Linkedin, Mail, ExternalLink, FileText, Sparkles } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";
import { PERSONAL_INFO } from "../data/portfolioData";

const TYPING_SPEED  = 90;
const ERASING_SPEED = 45;
const PAUSE_DURATION = 2200;

const Home = () => {
  const [text, setText]         = useState("");
  const [isTyping, setIsTyping] = useState(true);
  const [wordIdx, setWordIdx]   = useState(0);
  const [charIdx, setCharIdx]   = useState(0);
  const [loaded, setLoaded]     = useState(false);

  useEffect(() => { AOS.init({ once: true, offset: 10 }); setLoaded(true); }, []);

  const tick = useCallback(() => {
    const word = PERSONAL_INFO.typingWords[wordIdx];
    if (isTyping) {
      if (charIdx < word.length) {
        setText(p => p + word[charIdx]);
        setCharIdx(p => p + 1);
      } else {
        setTimeout(() => setIsTyping(false), PAUSE_DURATION);
      }
    } else {
      if (charIdx > 0) {
        setText(p => p.slice(0, -1));
        setCharIdx(p => p - 1);
      } else {
        setWordIdx(p => (p + 1) % PERSONAL_INFO.typingWords.length);
        setIsTyping(true);
      }
    }
  }, [charIdx, isTyping, wordIdx]);

  useEffect(() => {
    const t = setTimeout(tick, isTyping ? TYPING_SPEED : ERASING_SPEED);
    return () => clearTimeout(t);
  }, [tick]);

  const socials = [
    { icon: Github,   href: PERSONAL_INFO.github,              label: "GitHub"   },
    { icon: Linkedin, href: PERSONAL_INFO.linkedin,            label: "LinkedIn" },
    { icon: Mail,     href: `mailto:${PERSONAL_INFO.email}`,   label: "Email"    },
  ];

  return (
    <div className="min-h-screen overflow-hidden px-[5%] lg:px-[10%]" id="Home">
      <div className={`relative z-10 transition-opacity duration-1000 ${loaded ? "opacity-100" : "opacity-0"}`}>
        <div className="container mx-auto min-h-screen">
          <div className="flex flex-col lg:flex-row items-center justify-center min-h-screen gap-12 lg:gap-20 pt-24 pb-12 lg:pt-0 lg:pb-0">

            {/* ─── Left: Text ─── */}
            <div className="w-full lg:w-1/2 space-y-6 text-left order-2 lg:order-1" data-aos="fade-right">

              {/* Badge — full width row so it never clips */}
              <div className="flex" data-aos="zoom-in" data-aos-delay="200">
                <div className="relative group">
                  <div
                    className="absolute -inset-0.5 rounded-full blur opacity-40"
                    style={{ background: "linear-gradient(135deg,#ec4899,#9d174d)" }}
                  />
                  <div className="relative px-4 py-2 rounded-full glass-card whitespace-nowrap">
                    <span className="text-sm font-medium flex items-center gap-2 text-pink-300">
                      <Sparkles className="w-4 h-4 text-pink-400 flex-shrink-0" />
                      Open to Internship · Aug 2026
                    </span>
                  </div>
                </div>
              </div>

              {/* Name */}
              <div data-aos="fade-up" data-aos-delay="400">
                <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">
                  <span className="text-white">Hi, I'm </span>
                  <span className="shimmer-text">{PERSONAL_INFO.name}</span>
                </h1>
              </div>

              {/* Typing subtitle */}
              <div className="h-8 flex items-center" data-aos="fade-up" data-aos-delay="600">
                <span className="text-xl md:text-2xl text-pink-200/80 font-light">{text}</span>
                <span className="w-[2px] h-6 bg-pink-400 ml-1 animate-blink" />
              </div>

              {/* Description */}
              <p className="text-gray-400 max-w-xl leading-relaxed" data-aos="fade-up" data-aos-delay="800">
                {PERSONAL_INFO.description}
              </p>

              {/* Tech stack pills */}
              <div className="flex flex-wrap gap-2" data-aos="fade-up" data-aos-delay="900">
                {PERSONAL_INFO.techStack.map(t => (
                  <span
                    key={t}
                    className="px-3 py-1 rounded-full text-xs font-medium text-pink-300 glass-card border border-pink-500/20"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* CTA buttons */}
              <div className="flex gap-3 flex-wrap" data-aos="fade-up" data-aos-delay="1000">
                {/* View Projects */}
                <a href="#Projects">
                  <button className="group relative px-6 py-3 rounded-xl text-sm font-semibold overflow-hidden">
                    <div className="absolute inset-0 pink-gradient transition-opacity duration-300" />
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{ background: "linear-gradient(135deg,#9d174d,#ec4899)" }}
                    />
                    <span className="relative z-10 text-white flex items-center gap-2">
                      View Projects
                      <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </button>
                </a>

                {/* Resume button */}
                <a
                  href={PERSONAL_INFO.resumeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <button className="group px-6 py-3 rounded-xl text-sm font-semibold glass-card border border-pink-500/30 text-pink-300 hover:border-pink-400/60 hover:text-pink-200 transition-all flex items-center gap-2">
                    <FileText className="w-4 h-4 group-hover:scale-110 transition-transform" />
                    Resume
                  </button>
                </a>
              </div>

              {/* Social icons — always fully visible */}
              <div className="flex gap-3 flex-wrap" data-aos="fade-up" data-aos-delay="1100">
                {socials.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                  >
                    <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl glass-card border border-pink-500/20 text-gray-400 hover:text-pink-300 hover:border-pink-400/40 transition-all hover:scale-105">
                      <Icon className="w-5 h-5 flex-shrink-0" />
                      <span className="text-xs font-medium hidden sm:block">{label}</span>
                    </div>
                  </a>
                ))}
              </div>

            </div>

            {/* ─── Right: Profile Photo ─── */}
            <div
              className="w-full lg:w-1/2 flex items-center justify-center order-1 lg:order-2"
              data-aos="fade-left"
              data-aos-delay="300"
            >
              <div className="relative group">
                {/* Glow rings */}
                <div
                  className="absolute -inset-4 rounded-full opacity-30 animate-blob"
                  style={{ background: "radial-gradient(circle,#ec4899,#9d174d,transparent 70%)" }}
                />
                <div
                  className="absolute -inset-2 rounded-full opacity-20 animate-blob animation-delay-2000"
                  style={{ background: "radial-gradient(circle,#f9a8d4,transparent 70%)" }}
                />

                {/* Photo */}
                <div
                  className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden
                              border-4 border-pink-500/30 shadow-[0_0_60px_rgba(236,72,153,0.3)]
                              group-hover:scale-105 transition-transform duration-700"
                >
                  <img
                    src={PERSONAL_INFO.profilePhoto}
                    alt={PERSONAL_INFO.name}
                    className="w-full h-full object-cover"
                    onError={e => {
                      e.target.style.display = "none";
                      e.target.parentElement.style.background = "linear-gradient(135deg,#9d174d,#ec4899)";
                      e.target.parentElement.innerHTML +=
                        `<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-family:'Playfair Display',serif;font-size:5rem;color:white;opacity:0.8">H</div>`;
                    }}
                  />
                  <div
                    className="absolute inset-0"
                    style={{ background: "linear-gradient(to bottom,transparent 60%,rgba(15,0,8,0.4))" }}
                  />
                </div>

                {/* University badge */}
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap
                                px-4 py-1.5 rounded-full glass-card border border-pink-500/30 text-xs text-pink-300">
                  📍 {PERSONAL_INFO.university}
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;