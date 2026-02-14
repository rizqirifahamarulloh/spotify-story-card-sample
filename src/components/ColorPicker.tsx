"use client";

import { motion } from "framer-motion";
import { useState } from "react";

interface ColorPickerProps {
  colors: [string, string, string];
  onColorChange: (colors: [string, string, string]) => void;
}

export function ColorPicker({ colors, onColorChange }: ColorPickerProps) {
  const [isOpen, setIsOpen] = useState(false);

  const presets = [
    ["#fb7185", "#f472b6", "#facc15"],
    ["#1e40af", "#3b82f6", "#60a5fa"],
    ["#059669", "#10b981", "#34d399"],
    ["#dc2626", "#ef4444", "#f87171"],
    ["#7c3aed", "#a78bfa", "#c4b5fd"],
    ["#ea580c", "#f97316", "#fb923c"],
    ["#0891b2", "#06b6d4", "#22d3ee"],
    ["#db2777", "#ec4899", "#f472b6"],
  ];

  return (
    <div className="relative">
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-3 rounded-xl flex items-center gap-3 transition"
        style={{
          background: "var(--bg-input)",
          border: "1px solid var(--border-card)",
          color: "var(--text-main)",
        }}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.98 }}
      >
        <span>🎨 Pilih Warna</span>
        <div className="ml-auto flex gap-2">
          {colors.map((color, idx) => (
            <motion.div
              key={idx}
              className="w-5 h-5 rounded-full shadow-md"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </motion.button>

      {/* Color Grid */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{
          opacity: isOpen ? 1 : 0,
          y: isOpen ? 0 : -10,
          pointerEvents: isOpen ? "auto" : "none",
        }}
        className="absolute top-full mt-2 left-0 right-0 p-4 rounded-xl shadow-xl z-20"
        style={{
          background: "var(--bg-card)",
          border: "1px solid var(--border-card)",
        }}
      >
        <div className="grid grid-cols-4 gap-2">
          {presets.map((preset, idx) => (
            <motion.button
              key={idx}
              onClick={() => {
                onColorChange(preset as [string, string, string]);
                setIsOpen(false);
              }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="relative w-12 h-12 rounded-lg shadow-md group overflow-hidden"
            >
              <div
                className="absolute inset-0"
                style={{
                  background: `linear-gradient(135deg, ${preset[0]}, ${preset[1]}, ${preset[2]})`,
                }}
              />
              {/* Checkmark if selected */}
              {JSON.stringify(colors) === JSON.stringify(preset) && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                  <span className="text-white text-lg">✓</span>
                </div>
              )}
            </motion.button>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
