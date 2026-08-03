import React, { useState, useEffect } from "react";
import { Trophy, X, ExternalLink, Sparkles } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";
import { AWARDS } from "../data/portfolioData";

const AwardModal = ({ award, onClose }) => {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(15,0,8,0.9)", backdropFilter: "blur(16px)" }}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl rounded-2xl glass-card border border-pink-500/20 p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full glass-card border border-pink-500/20 text-gray-400 hover:text-pink-300"
        >
          <X size={18} />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div
            className="p-3 rounded-xl"
            style={{
              background: "rgba(251,191,36,0.15)",
              border: "1px solid rgba(251,191,36,0.3)",
            }}
          >
            <Trophy className="w-6 h-6 text-yellow-400" />
          </div>

          <div>
            <h3 className="font-display text-xl font-bold text-white">
              {award.title}
            </h3>
            <p className="text-pink-300 text-sm">{award.semester}</p>
            <p className="text-gray-500 text-xs">{award.issuer}</p>
          </div>
        </div>

        {award.file ? (
          <div className="rounded-xl overflow-hidden border border-pink-500/15 bg-black/30">
            <iframe
              src={award.file}
              className="w-full h-[60vh]"
              title={award.title}
            />
          </div>
        ) : (
          <div
            className="h-40 flex items-center justify-center text-gray-500 text-sm rounded-xl"
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.06)",
            }}
          >
            Certificate file not uploaded yet
          </div>
        )}

        {award.file && (
          <a
            href={award.file}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-4 px-5 py-2.5 rounded-xl text-sm font-semibold text-white pink-gradient hover:opacity-90 transition-opacity"
          >
            <ExternalLink size={15} />
            Open Full Certificate
          </a>
        )}
      </div>
    </div>
  );
};

const Awards = () => {
  const [modal, setModal] = useState(null);

  useEffect(() => {
    AOS.init({ once: true, offset: 10 });
  }, []);

  return (
    <div className="px-[5%] lg:px-[10%] py-24" id="Awards">
      {/* Header */}
      <div className="text-center mb-12" data-aos="zoom-in-up">
        <p className="text-sm uppercase tracking-widest text-pink-400 mb-3 flex items-center justify-center gap-2">
          <Sparkles className="w-4 h-4" />
          Academic Excellence
        </p>

        <h2 className="section-title shimmer-text">Honours & Awards</h2>

        <div
          className="w-16 h-1 rounded-full mx-auto mt-4"
          style={{
            background: "linear-gradient(135deg,#ec4899,#9d174d)",
          }}
        />

        <p className="mt-4 text-gray-500 text-sm">
          Click any card to preview the certificate
        </p>
      </div>

      {/* Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-4xl mx-auto">
        {AWARDS.map((award, i) => (
          <div
            key={award.id}
            data-aos="fade-up"
            data-aos-delay={i * 100}
            className="group relative rounded-2xl glass-card border border-yellow-500/15 p-6 cursor-pointer hover:border-yellow-400/40 hover:shadow-[0_0_30px_rgba(251,191,36,0.1)] transition-all duration-300 hover:scale-[1.02]"
            onClick={() => setModal(award)}
          >
            {/* Gold top bar */}
            <div
              className="absolute top-0 left-0 w-full h-1 rounded-t-2xl"
              style={{
                background: "linear-gradient(90deg,#f59e0b,transparent)",
              }}
            />

            <div className="flex items-start gap-4">
              <div
                className="p-3 rounded-xl flex-shrink-0"
                style={{
                  background: "rgba(251,191,36,0.1)",
                  border: "1px solid rgba(251,191,36,0.25)",
                }}
              >
                <Trophy className="w-6 h-6 text-yellow-400" />
              </div>

              <div>
                <h3 className="font-display text-lg font-bold text-white group-hover:text-yellow-200 transition-colors">
                  {award.title}
                </h3>

                <p className="text-yellow-400 text-sm mt-1">
                  {award.semester}
                </p>

                <p className="text-gray-500 text-xs mt-0.5">
                  {award.issuer}
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-1.5 text-xs text-yellow-400/60 group-hover:text-yellow-400/90 transition-opacity">
              <ExternalLink size={12} />
              Click to preview
            </div>
          </div>
        ))}
      </div>

      {modal && (
        <AwardModal
          award={modal}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
};

export default Awards;