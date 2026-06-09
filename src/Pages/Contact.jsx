import React, { useEffect } from "react";
import { Mail, Github, Linkedin, MapPin, GraduationCap, Sparkles } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";
import { PERSONAL_INFO } from "../data/portfolioData";

const Contact = () => {
  useEffect(() => { AOS.init({ once: true, offset: 10 }); }, []);

  const links = [
    {
      icon: Mail,
      label: "Email",
      value: PERSONAL_INFO.email,
      href: `mailto:${PERSONAL_INFO.email}`,
    },
    {
      icon: Github,
      label: "GitHub",
      value: "github.com/fathiahhaziqah66-ops",
      href: PERSONAL_INFO.github,
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "linkedin.com/in/fathiahhaziqah",
      href: PERSONAL_INFO.linkedin,
    },
  ];

  return (
    <div className="min-h-screen px-[5%] lg:px-[10%] py-24" id="Contact">
      {/* Header */}
      <div className="text-center mb-16" data-aos="zoom-in-up">
        <p className="text-sm uppercase tracking-widest text-pink-400 mb-3 flex items-center justify-center gap-2">
          <Sparkles className="w-4 h-4" /> Let's Connect
        </p>
        <h2 className="section-title shimmer-text">Get In Touch</h2>
        <div
          className="w-16 h-1 rounded-full mx-auto mt-4"
          style={{ background: "linear-gradient(135deg,#ec4899,#9d174d)" }}
        />
      </div>

      <div className="max-w-2xl mx-auto text-center space-y-10">

        {/* Description */}
        <p className="text-gray-400 leading-relaxed" data-aos="fade-up">
          I'm currently open to internship opportunities starting{" "}
          <span className="text-pink-300 font-semibold">August 2026 (20 weeks)</span> in a{" "}
          <span className="text-pink-300 font-semibold">Computer Science (Software Technology)</span> — software/mobile/web
          development or backend systems. Whether you have an opportunity,
          want to collaborate, or just want to say hi — my inbox is always open!
        </p>

        {/* Info pills */}
        <div
          className="flex flex-wrap justify-center gap-3"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {[
            { icon: MapPin,        text: "Selangor / Dungun, Terengganu" },
            { icon: GraduationCap, text: "Final Year, UKM"               },
          ].map(({ icon: Icon, text }) => (
            <div
              key={text}
              className="flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-pink-500/20 text-sm text-gray-400"
            >
              <Icon className="w-4 h-4 text-pink-400" />
              {text}
            </div>
          ))}
        </div>

        {/* Contact cards */}
        <div className="grid gap-4" data-aos="fade-up" data-aos-delay="200">
          {links.map(({ icon: Icon, label, value, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 p-5 rounded-2xl glass-card border border-pink-500/15
                         hover:border-pink-500/40 hover:shadow-[0_0_20px_rgba(236,72,153,0.1)] transition-all duration-300"
            >
              <div
                className="p-3 rounded-xl text-pink-400 flex-shrink-0"
                style={{
                  background: "rgba(236,72,153,0.1)",
                  border: "1px solid rgba(236,72,153,0.2)",
                }}
              >
                <Icon className="w-5 h-5" />
              </div>
              <div className="text-left min-w-0">
                <p className="text-xs text-gray-500 uppercase tracking-wider">{label}</p>
                <p className="text-white text-sm group-hover:text-pink-200 transition-colors truncate">
                  {value}
                </p>
              </div>
              <div className="ml-auto text-pink-400/40 group-hover:text-pink-300 transition-colors text-lg flex-shrink-0">
                →
              </div>
            </a>
          ))}
        </div>

        {/* CTA button */}
        <div data-aos="fade-up" data-aos-delay="300">
          <a href={`mailto:${PERSONAL_INFO.email}`}>
            <button className="relative px-8 py-4 rounded-xl text-sm font-semibold overflow-hidden group">
              <div className="absolute inset-0 pink-gradient" />
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: "linear-gradient(135deg,#9d174d,#ec4899)" }}
              />
              <span className="relative z-10 text-white flex items-center gap-2">
                <Mail className="w-4 h-4" /> Say Hello ✨
              </span>
            </button>
          </a>
        </div>

      </div>
    </div>
  );
};

export default Contact;