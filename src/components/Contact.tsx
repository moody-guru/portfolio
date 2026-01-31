"use client";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";
import FadeInSection from "./FadeInSection";

interface Props {
  darkMode: boolean;
}

export default function Contact({ darkMode }: Props) {
  return (
    <section id="contact" className="py-20 px-6 relative z-10 text-center">
      <FadeInSection>
        <h2 className="text-4xl font-bold mb-6">Let's Connect</h2>
        <div className="flex justify-center gap-6">
          <a href="mailto:pushkar.sahu7890@gmail.com">
            <Mail className="w-8 h-8 hover:text-cyan-400 transition" />
          </a>
        </div>
      </FadeInSection>
    </section>
  );
}
