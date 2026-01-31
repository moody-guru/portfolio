"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon, Menu, X } from "lucide-react";

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
}

export default function Navbar({ darkMode, setDarkMode }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  // ⚡️ FINAL FIX: Timeout + Manual Calculation
  const handleScroll = (id: string) => {
    // 1. Close the mobile menu first
    setIsOpen(false);

    // 2. Wait 200ms for the menu to close, THEN scroll
    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        const headerOffset = 85; // Height of your fixed header
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    }, 200);
  };

  const scrollToTop = () => {
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 backdrop-blur-lg border-b transition-colors duration-300 ${
        darkMode
          ? "bg-gray-900/90 border-gray-800"
          : "bg-white/90 border-gray-200"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* LOGO */}
        <button
          onClick={scrollToTop}
          className="font-bold text-xl bg-linear-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent shrink-0"
        >
          PS
        </button>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center gap-6">
          {["About", "Experience", "Projects", "Contact"].map((item) => (
            <button
              key={item}
              onClick={() => handleScroll(item.toLowerCase())}
              className={`text-sm font-medium transition-colors cursor-pointer ${
                darkMode
                  ? "text-gray-300 hover:text-cyan-400"
                  : "text-gray-600 hover:text-purple-600"
              }`}
            >
              {item}
            </button>
          ))}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-lg transition-colors ${
              darkMode
                ? "bg-gray-800 hover:bg-gray-700"
                : "bg-gray-200 hover:bg-gray-300"
            }`}
          >
            {darkMode ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* MOBILE ACTIONS */}
        <div className="flex items-center gap-4 md:hidden">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-lg ${darkMode ? "bg-gray-800" : "bg-gray-200"}`}
          >
            {darkMode ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`p-2 rounded-lg ${darkMode ? "text-white hover:bg-gray-800" : "text-black hover:bg-gray-200"}`}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU DROPDOWN */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className={`md:hidden border-t overflow-hidden ${
              darkMode
                ? "border-gray-800 bg-gray-900"
                : "border-gray-200 bg-white"
            }`}
          >
            <div className="flex flex-col p-4 space-y-2">
              {["About", "Experience", "Projects", "Contact"].map((item) => (
                <button
                  key={item}
                  onClick={() => handleScroll(item.toLowerCase())}
                  className={`block w-full text-left py-3 px-4 rounded-lg transition-colors text-lg font-medium cursor-pointer ${
                    darkMode
                      ? "text-gray-300 hover:bg-gray-800 hover:text-cyan-400"
                      : "text-gray-600 hover:bg-gray-100 hover:text-purple-600"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
