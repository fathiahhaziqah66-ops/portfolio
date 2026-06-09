import React from "react";

const AnimatedBackground = () => (
  <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
    {/* Deep dark pink base */}
    <div className="absolute inset-0" style={{ background:"#0f0008" }} />
    {/* Floating blobs */}
    <div className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full animate-blob"
         style={{ background:"radial-gradient(circle,rgba(219,39,119,0.15),transparent 70%)" }} />
    <div className="absolute top-[40%] right-[-10%] w-[400px] h-[400px] rounded-full animate-blob animation-delay-2000"
         style={{ background:"radial-gradient(circle,rgba(157,23,77,0.12),transparent 70%)" }} />
    <div className="absolute bottom-[-10%] left-[30%] w-[450px] h-[450px] rounded-full animate-blob animation-delay-4000"
         style={{ background:"radial-gradient(circle,rgba(236,72,153,0.1),transparent 70%)" }} />
    {/* Subtle grid */}
    <div className="absolute inset-0 opacity-[0.03]"
         style={{ backgroundImage:"linear-gradient(rgba(249,168,212,1) 1px,transparent 1px),linear-gradient(90deg,rgba(249,168,212,1) 1px,transparent 1px)", backgroundSize:"60px 60px" }} />
  </div>
);

export default AnimatedBackground;
