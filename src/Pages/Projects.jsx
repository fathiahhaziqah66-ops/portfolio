import React, { useState, useEffect } from "react";
import { ExternalLink, Play, X, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";
import { PROJECTS } from "../data/portfolioData";

const CATEGORIES = ["All", ...Array.from(new Set(PROJECTS.map(p => p.category)))];

// Detect media type
const getMediaType = (url) => {
  if (!url) return "unknown";
  if (url.match(/youtu\.be|youtube\.com/)) return "youtube";
  if (url.match(/drive\.google\.com/)) return "gdrive";
  if (url.match(/\.(gif)$/i)) return "gif";
  if (url.match(/\.(mp4|webm|ogg)$/i)) return "video";
  return "img";
};

// Convert YouTube URL to embed URL
const toYoutubeEmbed = url => {
  const m = url.match(/(?:youtu\.be\/|watch\?v=)([^&\s]+)/);
  return m ? `https://www.youtube.com/embed/${m[1]}` : url;
};

// Convert Google Drive URL to embed URL
const toDriveEmbed = url => {
  const m = url.match(/\/file\/d\/([^/]+)/);
  return m ? `https://drive.google.com/file/d/${m[1]}/preview` : url;
};

// Render media based on type
const MediaRenderer = ({ item, title }) => {
  const type = getMediaType(item.src);

  if (type === "youtube") {
    return (
      <iframe
        src={toYoutubeEmbed(item.src)}
        title={title}
        className="w-full h-full"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    );
  }

  if (type === "gdrive") {
    return (
      <iframe
        src={toDriveEmbed(item.src)}
        title={title}
        className="w-full h-full"
        allow="autoplay"
        allowFullScreen
      />
    );
  }

  if (type === "gif") {
    return (
      <img
        src={item.src}
        alt={title}
        className="w-full h-full object-contain"
        style={{ background: "#000" }}
      />
    );
  }

  if (type === "video") {
    return (
      <video
        src={item.src}
        controls
        className="w-full h-full object-contain"
        style={{ background: "#000" }}
      />
    );
  }

  // default: img
  return (
    <img
      src={item.src}
      alt={title}
      className="w-full h-full object-cover"
      onError={e => { e.target.style.display = "none"; }}
    />
  );
};

const ProjectModal = ({ project, onClose }) => {
  const [mediaIdx, setMediaIdx] = useState(0);

  // Build media list — thumbnail first, then demoVideos
  const allMedia = [
    ...(project.image ? [{ src: project.image }] : []),
    ...(project.demoVideos || []).map(v => ({ src: v })),
  ];

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const onKey = e => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const currentType = allMedia[mediaIdx] ? getMediaType(allMedia[mediaIdx].src) : "unknown";
  const isGif = currentType === "gif";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(15,0,8,0.85)", backdropFilter: "blur(12px)" }}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl glass-card border border-pink-500/20 p-6"
        onClick={e => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full glass-card border border-pink-500/20 text-gray-400 hover:text-pink-300 transition-colors z-10"
        >
          <X size={18} />
        </button>

        {/* Media area */}
        <div
          className="relative rounded-xl overflow-hidden mb-6 bg-black"
          style={{
            // GIFs use auto height to preserve ratio; others use fixed aspect
            aspectRatio: isGif ? "unset" : "16/9",
            maxHeight: isGif ? "70vh" : "unset",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {allMedia.length > 0 ? (
            <div className={`w-full ${isGif ? "flex items-center justify-center" : "h-full"}`}>
              <MediaRenderer item={allMedia[mediaIdx]} title={project.title} />
            </div>
          ) : (
            <div className="w-full aspect-video flex items-center justify-center text-gray-500 text-sm">
              No preview available
            </div>
          )}

          {/* Prev / Next arrows */}
          {allMedia.length > 1 && (
            <>
              <button
                onClick={() => setMediaIdx(p => (p - 1 + allMedia.length) % allMedia.length)}
                className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 text-white hover:text-pink-300 z-10"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={() => setMediaIdx(p => (p + 1) % allMedia.length)}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 text-white hover:text-pink-300 z-10"
              >
                <ChevronRight size={20} />
              </button>
              {/* Dot indicators */}
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
                {allMedia.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setMediaIdx(i)}
                    className={`h-2 rounded-full transition-all ${
                      i === mediaIdx ? "bg-pink-400 w-4" : "bg-white/40 w-2"
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          <span
            className="px-3 py-1 rounded-full text-xs font-medium text-pink-300"
            style={{ background: "rgba(236,72,153,0.15)", border: "1px solid rgba(236,72,153,0.3)" }}
          >
            {project.category}
          </span>
          {project.tags.map(t => (
            <span key={t} className="px-3 py-1 rounded-full text-xs text-gray-400 glass-card border border-white/10">
              {t}
            </span>
          ))}
        </div>

        <h2 className="font-display text-2xl font-bold text-white mb-6">{project.title}</h2>

        {/* Description blocks */}
        {[
          { label: "📌 Context",  text: project.context  },
          { label: "⚠️ Problem",  text: project.problem  },
          { label: "🎯 Mission",  text: project.mission  },
          { label: "🛠 Approach", text: project.approach },
        ].map(({ label, text }) => (
          <div key={label} className="mb-4">
            <h4 className="text-sm font-semibold text-pink-300 mb-1">{label}</h4>
            <p className="text-gray-400 text-sm leading-relaxed">{text}</p>
          </div>
        ))}

        {/* Live demo link */}
{project.liveLink && (
  <a
    href={project.liveLink}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center gap-2 mt-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white pink-gradient hover:opacity-90 transition-opacity"
  >
    <ExternalLink size={16} />
    View Demo
  </a>
)}

{/* Extra links (Canva presentation etc) */}
{project.extraLinks && project.extraLinks.length > 0 && (
  <div className="flex flex-wrap gap-3 mt-3">
    {project.extraLinks.map((link) => (
      <a
        key={link.label}
        href={link.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold glass-card border border-pink-500/30 text-pink-300 hover:border-pink-400/60 hover:text-pink-200 transition-all"
      >
        <ExternalLink size={14} />
        {link.label}
      </a>
    ))}
  </div>
)}
      </div>
    </div>
  );
};

const ProjectCard = ({ project, onClick }) => (
  <div
    data-aos="fade-up"
    className="group relative rounded-2xl glass-card border border-pink-500/10 overflow-hidden cursor-pointer
               hover:border-pink-500/30 hover:shadow-[0_0_30px_rgba(236,72,153,0.1)] transition-all duration-400"
    onClick={onClick}
  >
    {/* Thumbnail */}
    <div className="relative overflow-hidden aspect-video bg-black/40">
      <img
        src={project.image}
        alt={project.title}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        style={project.image?.endsWith(".gif") ? { objectFit: "contain" } : {}}
        onError={e => {
          e.target.style.display = "none";
          e.target.parentElement.style.background = "linear-gradient(135deg,#3b0764,#9d174d)";
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0f0008]/80 via-transparent to-transparent" />

      {/* Play overlay */}
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div
          className="w-14 h-14 rounded-full flex items-center justify-center"
          style={{ background: "rgba(236,72,153,0.7)", backdropFilter: "blur(8px)" }}
        >
          <Play className="w-6 h-6 text-white ml-1" fill="white" />
        </div>
      </div>

      {/* Category badge */}
      <span
        className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-medium text-pink-200"
        style={{ background: "rgba(157,23,77,0.7)", backdropFilter: "blur(8px)" }}
      >
        {project.category}
      </span>

      {/* Media count badge */}
      {project.demoVideos.length > 0 && (
        <span
          className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-medium text-white flex items-center gap-1"
          style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(8px)" }}
        >
          <Play size={10} fill="white" />
          {project.demoVideos.length} demo{project.demoVideos.length > 1 ? "s" : ""}
        </span>
      )}
    </div>

    {/* Card content */}
    <div className="p-5">
      <h3 className="font-display text-lg font-bold text-white mb-2 group-hover:text-pink-200 transition-colors">
        {project.title}
      </h3>
      <p className="text-gray-500 text-sm leading-relaxed line-clamp-2 mb-3">{project.context}</p>
      <div className="flex flex-wrap gap-1.5">
        {project.tags.slice(0, 3).map(t => (
          <span
            key={t}
            className="px-2 py-0.5 rounded text-[11px] text-gray-400"
            style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}
          >
            {t}
          </span>
        ))}
        {project.tags.length > 3 && (
          <span
            className="px-2 py-0.5 rounded text-[11px] text-pink-400"
            style={{ background: "rgba(236,72,153,0.1)" }}
          >
            +{project.tags.length - 3}
          </span>
        )}
      </div>
    </div>
  </div>
);

const Projects = () => {
  const [active, setActive] = useState("All");
  const [modal, setModal]   = useState(null);

  useEffect(() => { AOS.init({ once: true, offset: 10 }); }, []);

  const filtered = active === "All" ? PROJECTS : PROJECTS.filter(p => p.category === active);

  return (
    <div className="min-h-screen px-[5%] lg:px-[10%] py-24" id="Projects">
      {/* Header */}
      <div className="text-center mb-12" data-aos="zoom-in-up">
        <p className="text-sm uppercase tracking-widest text-pink-400 mb-3 flex items-center justify-center gap-2">
          <Sparkles className="w-4 h-4" /> What I've Built
        </p>
        <h2 className="section-title shimmer-text">Projects</h2>
        <div
          className="w-16 h-1 rounded-full mx-auto mt-4"
          style={{ background: "linear-gradient(135deg,#ec4899,#9d174d)" }}
        />
      </div>

      {/* Category filter */}
      <div className="flex flex-wrap gap-2 justify-center mb-10" data-aos="fade-up">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
              active === cat
                ? "text-white shadow-[0_0_20px_rgba(236,72,153,0.3)]"
                : "text-gray-400 glass-card border border-pink-500/15 hover:text-pink-300 hover:border-pink-400/30"
            }`}
            style={active === cat ? { background: "linear-gradient(135deg,#ec4899,#9d174d)" } : {}}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(p => (
          <ProjectCard key={p.id} project={p} onClick={() => setModal(p)} />
        ))}
      </div>

      {modal && <ProjectModal project={modal} onClose={() => setModal(null)} />}
    </div>
  );
};

export default Projects;