"use client";
import { motion } from "framer-motion";
import FadeInSection from "./FadeInSection";
import { ArrowRight, Download } from "lucide-react";

interface Props {
  darkMode: boolean;
}

export default function Hero({ darkMode }: Props) {
  const scrollToProjects = () => {
    // Uses the same "Golden Hammer" scroll method
    const el = document.getElementById("projects");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-20 relative overflow-hidden"
    >
      <div className="text-center z-10 px-6 max-w-4xl mx-auto">
        <FadeInSection>
          <div className="mb-6 relative inline-block group">
            <div className="absolute inset-0 bg-cyan-500 blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-500 rounded-full"></div>
            <h1 className="text-6xl md:text-8xl font-bold tracking-tight mb-2 relative">
              Hey, I'm <br />
              <span className="bg-linear-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent animate-gradient-x">
                Pushkar Sahu
              </span>
            </h1>
          </div>

          <p className="text-xl md:text-2xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            I build stuff that actually works 🚀
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={scrollToProjects}
              className="px-8 py-4 bg-linear-to-r from-cyan-500 to-purple-600 text-white rounded-xl font-bold text-lg shadow-lg shadow-cyan-500/25 flex items-center gap-2"
            >
              <ArrowRight size={20} /> View Projects
            </motion.button>

            {/* ✅ WORKING DOWNLOAD BUTTON */}
            {/* Make sure you have a file named 'resume.pdf' in your public folder */}
            <motion.a
              href="/resume.pdf"
              download="Pushkar_Sahu_Resume.pdf"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-8 py-4 rounded-xl font-bold text-lg border-2 flex items-center gap-2 transition-colors cursor-pointer ${
                darkMode
                  ? "border-gray-700 hover:border-gray-500 text-white bg-gray-900/50"
                  : "border-gray-200 hover:border-gray-400 text-gray-900 bg-white/50"
              }`}
            >
              <Download size={20} /> Download CV
            </motion.a>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}
