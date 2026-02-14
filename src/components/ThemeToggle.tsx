"use client";

import { motion, AnimatePresence } from "framer-motion";

export function ThemeToggle({
  dark,
  toggle,
}: {
  dark: boolean;
  toggle: () => void;
}) {
  return (
    <motion.button
      onClick={toggle}
      aria-label="Toggle theme"
      className="relative w-14 h-14 rounded-full
                 backdrop-blur shadow-lg
                 flex items-center justify-center
                 hover:shadow-xl transition-shadow"
      style={{
        background: dark
          ? "linear-gradient(135deg, rgba(120, 60, 237, 0.2), rgba(244, 114, 182, 0.2))"
          : "linear-gradient(135deg, rgba(251, 113, 133, 0.1), rgba(253, 186, 116, 0.1))",
        border: dark
          ? "1px solid rgba(168, 139, 250, 0.3)"
          : "1px solid rgba(251, 113, 133, 0.3)",
      }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      <AnimatePresence mode="wait">
        <motion.span
          key={dark ? "moon" : "sun"}
          initial={{ scale: 0.5, rotate: -90, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          exit={{ scale: 0.5, rotate: 90, opacity: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="text-2xl"
        >
          {dark ? "🌙" : "☀️"}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}
