import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const WelcomeScreen = ({ onLoadingComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(interval); setTimeout(onLoadingComplete, 400); return 100; }
        return p + 2;
      });
    }, 30);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div initial={{ opacity:1 }} exit={{ opacity:0, transition:{ duration:0.6 } }}
                className="fixed inset-0 z-[100] flex flex-col items-center justify-center"
                style={{ background:"#0f0008" }}>
      <motion.div initial={{ scale:0.8, opacity:0 }} animate={{ scale:1, opacity:1 }}
                  transition={{ duration:0.6, ease:"easeOut" }}
                  className="text-center">
        <h1 className="font-display text-6xl font-bold shimmer-text mb-2">Haz.</h1>
        <p className="text-gray-500 text-sm">Portfolio</p>
      </motion.div>

      <div className="mt-12 w-64">
        <div className="h-[2px] rounded-full overflow-hidden" style={{ background:"rgba(255,255,255,0.08)" }}>
          <motion.div className="h-full rounded-full"
                      style={{ width:`${progress}%`, background:"linear-gradient(90deg,#ec4899,#9d174d)" }}
                      transition={{ ease:"linear" }} />
        </div>
        <p className="text-center text-xs text-gray-600 mt-3">{progress}%</p>
      </div>
    </motion.div>
  );
};

export default WelcomeScreen;
