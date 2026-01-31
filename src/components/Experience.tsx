"use client";
import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import FadeInSection from "./FadeInSection";

interface Props {
  darkMode: boolean;
}

const experience = [
  {
    role: "Backend Developer Intern",
    company: "Blakspire Pvt. Ltd.",
    period: "Aug 2025 – Nov 2025",
    highlights: [
      "Architected backend systems",
      "Containerized apps & optimized deployment",
    ],
  },
];

export default function Experience({ darkMode }: Props) {
  return (
    <section id="experience" className="py-20 px-6 relative z-10">
      <div className="max-w-4xl mx-auto">
        <FadeInSection>
          <h2 className="text-4xl font-bold mb-12 flex items-center gap-3">
            <Briefcase className="text-cyan-400" /> Experience
          </h2>
          {experience.map((exp, idx) => (
            <div
              key={idx}
              className={`p-6 mb-6 rounded-2xl backdrop-blur border ${darkMode ? "bg-gray-900/50 border-gray-800" : "bg-white/80 border-gray-200"}`}
            >
              <h3 className="text-xl font-bold text-cyan-400">{exp.role}</h3>
              <p className="text-lg">{exp.company}</p>
            </div>
          ))}
        </FadeInSection>
      </div>
    </section>
  );
}
