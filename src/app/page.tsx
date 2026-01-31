"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Code2 } from "lucide-react";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Portfolio() {
  const [darkMode, setDarkMode] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const { scrollYProgress } = useScroll();

  const backgroundRef = useRef<HTMLDivElement>(null);
  const mouseX = useSpring(0, { stiffness: 500, damping: 50 });
  const mouseY = useSpring(0, { stiffness: 500, damping: 50 });

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (backgroundRef.current) {
        const xPct = (e.clientX / window.innerWidth) * 100;
        const yPct = (e.clientY / window.innerHeight) * 100;
        backgroundRef.current.style.setProperty("--mouse-x", `${xPct}%`);
        backgroundRef.current.style.setProperty("--mouse-y", `${yPct}%`);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [mouseX, mouseY]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center relative z-10"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="inline-block mb-4"
          >
            <div className="relative">
              <div className="absolute inset-0 blur-xl bg-cyan-500/50 rounded-full"></div>
              <Code2 className="w-16 h-16 text-cyan-400 relative z-10" />
            </div>
          </motion.div>
          <p className="text-cyan-500/80 mt-4 font-mono tracking-widest text-sm uppercase">
            Initializing System...
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    // FIX: Removed 'overflow-hidden' from this line so scrolling works!
    <div
      // ✅ CHANGE IT TO THIS (GOOD)
      className={`min-h-screen transition-colors duration-500 ${
        darkMode ? "bg-black text-white" : "bg-white text-gray-900"
      } relative`}
    >
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          backgroundImage: `
            linear-gradient(${darkMode ? "rgba(255,255,255,0.03)" : "rgba(148, 163, 184, 0.1)"} 1px, transparent 1px), 
            linear-gradient(to right, ${darkMode ? "rgba(255,255,255,0.03)" : "rgba(148, 163, 184, 0.1)"} 1px, transparent 1px)
          `,
          backgroundSize: "4rem 4rem",
          maskImage:
            "radial-gradient(circle at center, black 40%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(circle at center, black 40%, transparent 100%)",
        }}
      />

      <div
        ref={backgroundRef}
        className="fixed inset-0 pointer-events-none transition-opacity duration-700 z-0"
        style={{
          background: darkMode
            ? `radial-gradient(800px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(29, 78, 216, 0.15), transparent 40%),
               radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(6, 182, 212, 0.25), transparent 40%)`
            : `radial-gradient(800px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(168, 85, 247, 0.1), transparent 40%),
               radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(6, 182, 212, 0.15), transparent 40%)`,
        }}
      />

      <div className="fixed top-0 left-0 w-125 h-125 bg-purple-600/20 blur-[120px] rounded-full mix-blend-screen pointer-events-none" />
      <div className="fixed bottom-0 right-0 w-125 h-125 bg-cyan-600/10 blur-[120px] rounded-full mix-blend-screen pointer-events-none" />

      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-linear-to-r from-cyan-400 via-blue-500 to-purple-600 origin-left z-50 shadow-[0_0_10px_rgba(34,211,238,0.8)]"
        style={{ scaleX: scrollYProgress }}
      />

      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      <main className="relative z-10">
        <Hero darkMode={darkMode} />
        <About darkMode={darkMode} />
        <Skills darkMode={darkMode} />
        <Experience darkMode={darkMode} />
        <Projects darkMode={darkMode} />
        <Contact darkMode={darkMode} />
      </main>

      <Footer darkMode={darkMode} />
    </div>
  );
}
