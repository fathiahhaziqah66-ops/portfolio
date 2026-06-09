import React, { useState, useEffect } from "react";
import { Award, X, ExternalLink, Sparkles } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";
import { CERTIFICATIONS } from "../data/portfolioData";

const CertModal = ({ cert, onClose }) => {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const onKey = e => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = "unset"; window.removeEventListener("keydown", onKey); };
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
         style={{ background:"rgba(15,0,8,0.9)", backdropFilter:"blur(16px)" }}
         onClick={onClose}>
      <div className="relative w-full max-w-2xl rounded-2xl glass-card border border-pink-500/20 p-6"
           onClick={e => e.stopPropagation()}>
        <button onClick={onClose}
                className="absolute top-4 right-4 p-2 rounded-full glass-card border border-pink-500/20 text-gray-400 hover:text-pink-300">
          <X size={18}/>
        </button>

        <h3 className="font-display text-xl font-bold text-white mb-1">{cert.title}</h3>
        <p className="text-pink-300 text-sm mb-1">{cert.issuer}</p>
        <p className="text-gray-500 text-xs mb-4">{cert.date}</p>

        {cert.file ? (
          <div className="rounded-xl overflow-hidden border border-pink-500/15 bg-black/30">
            {cert.file.endsWith(".pdf") ? (
              <iframe src={cert.file} className="w-full h-[60vh]" title={cert.title} />
            ) : (
              <img src={cert.file} alt={cert.title} className="w-full object-contain max-h-[60vh]" />
            )}
          </div>
        ) : (
          <div className="h-40 flex items-center justify-center text-gray-500 text-sm rounded-xl"
               style={{ background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.06)" }}>
            Certificate file not uploaded yet
          </div>
        )}

        {cert.file && (
          <a href={cert.file} target="_blank" rel="noopener noreferrer"
             className="inline-flex items-center gap-2 mt-4 px-5 py-2.5 rounded-xl text-sm font-semibold text-white pink-gradient hover:opacity-90 transition-opacity">
            <ExternalLink size={15}/> Open Full Certificate
          </a>
        )}
      </div>
    </div>
  );
};

const CertCard = ({ cert, onClick, index }) => (
  <div data-aos="fade-up" data-aos-delay={index * 80}
       className="group relative rounded-2xl glass-card border border-pink-500/10 p-5 cursor-pointer
                  hover:border-pink-500/30 hover:shadow-[0_0_30px_rgba(236,72,153,0.1)] transition-all duration-300 hover:scale-[1.02]"
       onClick={onClick}>
    {/* Color accent bar */}
    <div className="absolute top-0 left-0 w-full h-1 rounded-t-2xl"
         style={{ background:`linear-gradient(90deg,${cert.color},transparent)` }}/>

    <div className="flex items-start gap-4">
      <div className="p-3 rounded-xl flex-shrink-0"
           style={{ background:`${cert.color}20`, border:`1px solid ${cert.color}30` }}>
        <Award className="w-5 h-5" style={{ color: cert.color }}/>
      </div>
      <div className="min-w-0">
        <h3 className="font-semibold text-white text-sm leading-snug group-hover:text-pink-200 transition-colors line-clamp-2">
          {cert.title}
        </h3>
        <p className="text-xs text-pink-400 mt-1">{cert.issuer}</p>
        <p className="text-xs text-gray-500 mt-0.5">{cert.date}</p>
        {cert.certNumber && (
          <p className="text-[11px] text-gray-600 mt-1">No: {cert.certNumber}</p>
        )}
      </div>
    </div>

    <div className="mt-3 flex items-center gap-1.5 text-xs text-pink-400 opacity-60 group-hover:opacity-100 transition-opacity">
      <ExternalLink size={12}/> Click to preview
    </div>
  </div>
);

const Certifications = () => {
  const [modal, setModal] = useState(null);
  useEffect(() => { AOS.init({ once: true, offset: 10 }); }, []);

  return (
    <div className="min-h-screen px-[5%] lg:px-[10%] py-24" id="Certifications">
      <div className="text-center mb-12" data-aos="zoom-in-up">
        <p className="text-sm uppercase tracking-widest text-pink-400 mb-3 flex items-center justify-center gap-2">
          <Sparkles className="w-4 h-4"/> Credentials
        </p>
        <h2 className="section-title shimmer-text">Certifications</h2>
        <div className="w-16 h-1 rounded-full mx-auto mt-4"
             style={{ background:"linear-gradient(135deg,#ec4899,#9d174d)" }}/>
        <p className="mt-4 text-gray-500 text-sm">Click any card to preview the certificate</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {CERTIFICATIONS.map((cert, i) => (
          <CertCard key={cert.id} cert={cert} index={i} onClick={() => setModal(cert)}/>
        ))}
      </div>

      {modal && <CertModal cert={modal} onClose={() => setModal(null)}/>}
    </div>
  );
};

export default Certifications;
