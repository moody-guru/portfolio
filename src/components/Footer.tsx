"use client";

interface Props {
  darkMode: boolean;
}

export default function Footer({ darkMode }: Props) {
  return (
    <footer
      className={`py-8 text-center text-sm border-t ${darkMode ? "border-gray-800 text-gray-500" : "border-gray-200 text-gray-600"} relative z-10`}
    >
      <p>© 2026 Pushkar Sahu. Engineered for performance. 🚀</p>
    </footer>
  );
}
