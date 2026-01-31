"use client";
import { motion } from "framer-motion";
import FadeInSection from "./FadeInSection";

interface Props {
  darkMode: boolean;
}

// ✅ Organized: Languages separated from Frameworks
const skills = {
  Languages: ["Java", "Python", "JavaScript", "TypeScript", "SQL"],
  "Frontend Frameworks": ["React.js", "Next.js", "Tailwind CSS"],
  "Backend & Cloud": ["Node.js", "Firebase", "Docker", "AWS"],
  Tools: ["Git", "GitHub", "Figma", "Postman"],
};

export default function Skills({ darkMode }: Props) {
  return (
    <section id="skills" className="py-20 px-6 relative z-10">
      <div className="max-w-6xl mx-auto">
        <FadeInSection>
          <h2 className="text-4xl font-bold mb-12 text-center">
            Technical Skills
          </h2>

          {/* Grid Layout: 2 Columns for a balanced look */}
          <div className="grid md:grid-cols-2 gap-6">
            {Object.entries(skills).map(([category, items], idx) => (
              <FadeInSection key={category} delay={idx * 0.1}>
                <motion.div
                  whileHover={{ y: -5 }}
                  className={`p-6 h-full rounded-2xl backdrop-blur border ${
                    darkMode
                      ? "bg-gray-900/50 border-gray-800"
                      : "bg-white/80 border-gray-200"
                  }`}
                >
                  <h3 className="text-xl font-bold mb-6 text-cyan-400 border-b border-gray-700 pb-2">
                    {category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {items.map((skill) => (
                      <span
                        key={skill}
                        className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                          darkMode
                            ? "bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200 hover:text-black"
                        }`}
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
