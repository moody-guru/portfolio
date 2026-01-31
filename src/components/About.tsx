"use client";
import { Terminal } from "lucide-react";
import FadeInSection from "./FadeInSection";

interface Props {
  darkMode: boolean;
}

export default function About({ darkMode }: Props) {
  return (
    <section id="about" className="py-20 px-6 relative z-10">
      <div className="max-w-4xl mx-auto">
        <FadeInSection>
          <h2 className="text-4xl font-bold mb-8 flex items-center gap-3">
            <Terminal className="text-cyan-400" />
            About Me
          </h2>
          <div
            className={`p-8 rounded-2xl backdrop-blur border ${darkMode ? "bg-gray-900/50 border-gray-800" : "bg-white/80 border-gray-200"}`}
          >
            <p className="text-lg text-gray-400 leading-relaxed mb-4">
              Currently grinding through my B.E. in Information Science. Started
              coding because I wanted to understand how things actually work
              under the hood—turned into a full-on obsession.
            </p>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}
