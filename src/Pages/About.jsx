import React, { useEffect } from "react";
import { FileText, Award, BookOpen, Shield, Sparkles } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";
import { PERSONAL_INFO, STATS } from "../data/portfolioData";

const ICONS = [FileText, BookOpen, Award, Shield];
const COLORS = [
  "from-pink-600/20 to-rose-600/20",
  "from-fuchsia-600/20 to-pink-600/20",
  "from-rose-600/20 to-red-600/20",
  "from-purple-600/20 to-pink-600/20",
];

const About = () => {
  useEffect(() => { AOS.init({ once: true, offset: 10 }); }, []);

  return (
    <div className="min-h-screen px-[5%] lg:px-[10%] py-24" id="About">

      {/* Section header */}
      <div className="text-center mb-16" data-aos="zoom-in-up">
        <p className="text-sm uppercase tracking-widest text-pink-400 mb-3 flex items-center justify-center gap-2">
          <Sparkles className="w-4 h-4" /> Who I Am
        </p>
        <h2 className="section-title shimmer-text">About Me</h2>
        <div
          className="w-16 h-1 rounded-full mx-auto mt-4"
          style={{ background: "linear-gradient(135deg,#ec4899,#9d174d)" }}
        />
      </div>

      {/* ─── Main layout: photo left, text right ─── */}
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">

        {/* ─── Photo side ─── */}
        <div
          className="w-full lg:w-[380px] flex-shrink-0 flex justify-center lg:justify-start lg:sticky lg:top-28"
          data-aos="fade-right"
          data-aos-duration="1000"
        >
          <div className="relative group">
            {/* Glow blob */}
            <div
              className="absolute -inset-6 rounded-3xl opacity-20 animate-blob"
              style={{ background: "radial-gradient(circle,#ec4899,transparent 70%)" }}
            />

            {/* Photo frame */}
            <div
              className="relative rounded-3xl overflow-hidden
                          border-2 border-pink-500/30
                          shadow-[0_0_50px_rgba(236,72,153,0.2)]
                          group-hover:scale-105 transition-transform duration-700"
              style={{ width: "320px", height: "380px" }}
            >
              <img
                src={PERSONAL_INFO.profilePhoto}
                alt={PERSONAL_INFO.name}
                className="w-full h-full object-cover object-top"
                onError={e => {
                  e.target.style.display = "none";
                  e.target.parentElement.style.background =
                    "linear-gradient(135deg,#9d174d,#ec4899)";
                  e.target.parentElement.innerHTML +=
                    `<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-family:'Playfair Display',serif;font-size:6rem;color:white;opacity:0.9">H</div>`;
                }}
              />
              {/* Subtle bottom fade */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(to bottom, transparent 60%, rgba(15,0,8,0.35))",
                }}
              />
            </div>

            {/* Name tag below photo */}
            <div className="mt-4 text-center">
              <p className="text-white font-display font-bold text-lg">
                {PERSONAL_INFO.name}
              </p>
              <p className="text-pink-400 text-sm mt-0.5">
                Computer Science (Software Technology) · UKM
              </p>
            </div>
          </div>
        </div>

        {/* ─── Text side ─── */}
        <div
          className="flex-1 space-y-6"
          data-aos="fade-left"
          data-aos-duration="1000"
        >
          {/* Bio paragraphs */}
          <div className="space-y-4 text-gray-300 leading-relaxed">
            <p>
              I'm a{" "}
              <span className="text-pink-300 font-semibold">
                final-year Computer Science
              </span>{" "}
              student at{" "}
              <span className="text-pink-300 font-semibold">
                Universiti Kebangsaan Malaysia (UKM)
              </span>
              , specializing in{" "}
              <span className="text-pink-300 font-semibold">
                Computer Science (Software Technology).
              </span>
            </p>

            <p>
              I'm passionate about building accessible, real-world applications
              using{" "}
              <span className="text-pink-300 font-semibold">
                Kotlin, Firebase, Java, PHP, MySQL and more
              </span>
              , while also deepening my knowledge in Linux system administration,
              software/web development, mobile application, database systems and
              cybersecurity practices — backed by industry-recognised certifications
              from{" "}
              <span className="text-pink-300 font-semibold">
                Cisco Networking Academy, Red Hat Academy and EC-Council
              </span>
              .
            </p>

            <p>
              I bring hands-on experience from academic projects including a{" "}
              <span className="text-pink-300 font-semibold">
                Final Year Project (HealthyMeal)
              </span>{" "}
              — an Android food ordering app for senior citizens.
            </p>

            <p>
              Beyond code, I enjoy atmospheric horror writing, skincare and
              exploring how design can make technology feel more human. I'm
              actively seeking an{" "}
              <span className="text-pink-300 font-semibold">
                internship starting August 2026 (20 weeks)
              </span>{" "}
              in a technology industry to contribute, learn and develop
              professionally.
            </p>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-4 mt-8">
            {STATS.map((stat, i) => {
              const Icon = ICONS[i];
              return (
                <div
                  key={stat.label}
                  data-aos="fade-up"
                  data-aos-delay={i * 100 + 200}
                  className="relative group rounded-2xl p-5 glass-card border border-pink-500/15 overflow-hidden hover:scale-105 transition-transform duration-300"
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${COLORS[i]} opacity-50 group-hover:opacity-80 transition-opacity`}
                  />
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-2">
                      <Icon className="w-5 h-5 text-pink-400" />
                      <span className="text-3xl font-bold text-white font-display">
                        {stat.value}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-pink-200">
                      {stat.label}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {stat.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
};

export default About;