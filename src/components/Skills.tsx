"use client";
import { motion } from "framer-motion";
import FadeInSection from "./FadeInSection";

interface Props {
  darkMode: boolean;
}

const skills = {
  frontend: ["React.js", "Next.js", "TypeScript", "Tailwind CSS"],
  backend: ["Node.js", "Python", "Firebase", "SQL", "Docker"],
  tools: ["Git", "AWS", "Figma"],
};

export default function Skills({ darkMode }: Props) {
  return (
    <section className="py-20 px-6 relative z-10">
      <div className="max-w-6xl mx-auto">
        <FadeInSection>
          <h2 className="text-4xl font-bold mb-12 text-center">Tech Stack</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {Object.entries(skills).map(([category, items], idx) => (
              <FadeInSection key={category} delay={idx * 0.1}>
                <motion.div
                  whileHover={{ y: -5 }}
                  className={`p-6 rounded-2xl backdrop-blur border ${darkMode ? "bg-gray-900/50 border-gray-800" : "bg-white/80 border-gray-200"}`}
                >
                  <h3 className="text-xl font-semibold mb-4 capitalize text-cyan-400">
                    {category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {items.map((skill) => (
                      <span
                        key={skill}
                        className={`px-3 py-1 rounded-lg text-sm ${darkMode ? "bg-gray-800" : "bg-gray-100"}`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </FadeInSection>
            ))}
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}
