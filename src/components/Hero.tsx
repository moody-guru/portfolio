"use client";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Rocket, Sparkles } from "lucide-react";

interface HeroProps {
  darkMode: boolean;
}

export default function Hero({ darkMode }: HeroProps) {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-6 pt-20"
    >
      <div className="max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="inline-block mb-4"
          >
            <Sparkles className="w-8 h-8 text-cyan-400" />
          </motion.div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Hey, I'm{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Pushkar Sahu
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-400 mb-8 font-light">
            I build stuff that actually works 🚀
          </p>

          <motion.a
            href="#projects"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-lg font-semibold text-white hover:shadow-lg transition-shadow"
          >
            <Rocket className="w-5 h-5" />
            View Projects
          </motion.a>

          {/* Social Icons */}
          <div className="flex gap-4 justify-center mt-8">
            {[
              { icon: Github, href: "https://github.com/moody-guru" },
              { icon: Linkedin, href: "https://linkedin.com/in/pushkar" },
              { icon: Mail, href: "mailto:pushkar.sahu7890@gmail.com" },
            ].map(({ icon: Icon, href }, i) => (
              <motion.a
                key={i}
                href={href}
                target="_blank"
                whileHover={{ y: -5 }}
                className={`p-3 rounded-lg transition-colors ${
                  darkMode
                    ? "bg-gray-800 hover:bg-gray-700"
                    : "bg-gray-200 hover:bg-gray-300"
                }`}
              >
                <Icon
                  className={`w-6 h-6 ${
                    darkMode ? "text-white" : "text-gray-900"
                  }`}
                />
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
