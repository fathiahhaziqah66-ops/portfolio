import { BrowserRouter, Routes, Route } from "react-router-dom";
import React, { useState, lazy, Suspense } from "react";
import { HelmetProvider } from "react-helmet-async";
import "./index.css";
import Navbar from "./components/Navbar";
import Home from "./Pages/Home";
import About from "./Pages/About";
import AnimatedBackground from "./components/Background";
import { AnimatePresence } from "framer-motion";
import Footer from "./components/Footer";

const Projects       = lazy(() => import("./Pages/Projects"));
const Certifications = lazy(() => import("./Pages/Certifications"));
const Awards = lazy(() => import("./Pages/Awards"));
const Contact        = lazy(() => import("./Pages/Contact"));
const WelcomeScreen  = lazy(() => import("./Pages/WelcomeScreen"));

const LandingPage = ({ showWelcome, setShowWelcome }) => (
  <>
    <AnimatePresence mode="wait">
      {showWelcome && (
        <Suspense fallback={null}>
          <WelcomeScreen onLoadingComplete={() => setShowWelcome(false)} />
        </Suspense>
      )}
    </AnimatePresence>

    {!showWelcome && (
      <>
        <Navbar />
        <Home />
        <About />
        <Suspense fallback={<div className="h-40"/>}>
          <Projects />
          <Certifications />
          <Awards />
          <Contact />
        </Suspense>
        <Footer />
      </>
    )}
  </>
);

function App() {
  const [showWelcome, setShowWelcome] = useState(true);
  return (
    <HelmetProvider>
      <div className="pointer-events-none fixed inset-0 z-0"><AnimatedBackground /></div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={
            <LandingPage showWelcome={showWelcome} setShowWelcome={setShowWelcome} />
          }/>
          <Route path="*" element={
            <div className="min-h-screen flex items-center justify-center text-pink-300 font-display text-3xl">
              404 — Page not found
            </div>
          }/>
        </Routes>
      </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;
