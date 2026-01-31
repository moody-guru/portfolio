"use client";
import { motion } from "framer-motion";
import { Github, ExternalLink, Smartphone } from "lucide-react";
import FadeInSection from "./FadeInSection";

interface Props {
  darkMode: boolean;
}

const projects = [
  {
    title: "BranchBoost",
    desc: "AI-powered task manager.",
    tech: ["Next.js", "Gemini API"],
    github: "https://github.com/moody-guru",
    live: "https://main.djkqpkb08aep4.amplifyapp.com/",
    isMobile: false,
  },
  {
    title: "Nakama",
    desc: "Gamified marketplace mobile app for anime collectors.",
    tech: ["React Native", "Expo", "Firebase", "TypeScript"],
    github: "https://github.com/moody-guru/nakama",
    live: "https://expo.dev/accounts/pushkarss/projects/nakama",
    isMobile: true,
  },
  {
    title: "AI PR Reviewer",
    desc: "Autonomous code review agent that analyzes GitHub PRs using LLMs.",
    tech: ["FastAPI", "LangChain", "Gemini 2.0", "Streamlit"],
    github: "https://github.com/moody-guru/review-agent",
    live: null,
    isMobile: false,
  },
  {
    title: "AI Event Finder",
    desc: "Intelligent web app that recommends local events based on user preferences and location.",
    tech: ["Node.js", "Express.js", "Ticketmaster API", "Gemini API"],
    github: "https://github.com/moody-guru/Event-Finder",
    live: null,
    isMobile: false,
  },
  {
    title: "GramIQ Farm Finance",
    desc: "Full-stack reporting system that generates financial PDF summaries with charts for farmers.",
    tech: ["FastAPI", "ReportLab", "Matplotlib", "SQLite", "Tailwind CSS"],
    github: "https://github.com/moody-guru/GramIQ-Farm-Finance",
    live: null,
    isMobile: false,
  },
];

export default function Projects({ darkMode }: Props) {
  return (
    <section id="projects" className="py-20 px-6 relative z-10">
      <div className="max-w-6xl mx-auto">
        <FadeInSection>
          <h2 className="text-4xl font-bold mb-12 text-center">Projects</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((p, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -10 }}
                className={`p-6 rounded-2xl backdrop-blur border h-full flex flex-col ${
                  darkMode
                    ? "bg-gray-900/50 border-gray-800"
                    : "bg-white/80 border-gray-200"
                }`}
              >
                {/* Fixed 'flex-grow' warning */}
                <div className="grow">
                  <h3 className="text-xl font-bold mb-2">{p.title}</h3>
                  <p className="text-gray-400 text-sm mb-4">{p.desc}</p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {p.tech.map((t) => (
                      <span
                        key={t}
                        className={`text-[10px] px-2 py-1 rounded ${
                          darkMode
                            ? "bg-gray-800 text-gray-300"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3 mt-auto">
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex-1 py-2 rounded-lg text-sm font-medium flex items-center justify-center gap-2 transition-colors ${
                      darkMode
                        ? "bg-gray-800 hover:bg-gray-700 text-white"
                        : "bg-gray-200 hover:bg-gray-300 text-gray-900"
                    }`}
                  >
                    <Github size={16} /> Code
                  </a>

                  {p.live && (
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      // Fixed 'bg-gradient-to-r' warning
                      className="flex-1 py-2 rounded-lg text-sm font-medium flex items-center justify-center gap-2 text-white bg-linear-to-r from-cyan-500 to-purple-600 hover:opacity-90 transition-opacity"
                    >
                      {p.isMobile ? (
                        <Smartphone size={16} />
                      ) : (
                        <ExternalLink size={16} />
                      )}
                      {p.isMobile ? "App" : "Live"}
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}
