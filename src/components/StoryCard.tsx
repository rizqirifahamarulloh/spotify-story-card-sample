"use client";

import { motion } from "framer-motion";
import { cardThemes } from "@/lib/cardThemes";
import { useEffect, useState } from "react";

export function StoryCard({ data }: { data: any }) {
  const [themeIndex, setThemeIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setThemeIndex((i) => (i + 1) % cardThemes.length);
    }, 12000); // Slower rotation untuk smooth transitions
    return () => clearInterval(id);
  }, []);

  const colors = cardThemes[themeIndex];
  const nextColors = cardThemes[(themeIndex + 1) % cardThemes.length];

  return (
    <motion.div
      layout
      whileHover={{ scale: 1.02, y: -8 }}
      transition={{ type: "spring", stiffness: 180, damping: 18 }}
      className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl cursor-pointer group"
    >
      {/* Smooth Animated Gradient Background - Apple Music Style */}
      <motion.div
        className="absolute inset-0"
        animate={{
          background: [
            `linear-gradient(135deg, ${colors[0]}, ${colors[1]}, ${colors[2]})`,
            `linear-gradient(180deg, ${colors[1]}, ${colors[2]}, ${colors[0]})`,
            `linear-gradient(225deg, ${colors[2]}, ${colors[0]}, ${colors[1]})`,
            `linear-gradient(270deg, ${colors[0]}, ${colors[2]}, ${colors[1]})`,
            `linear-gradient(315deg, ${colors[1]}, ${colors[0]}, ${colors[2]})`,
            `linear-gradient(360deg, ${colors[2]}, ${colors[1]}, ${colors[0]})`,
          ],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          repeatType: "mirror",
          ease: "easeInOut",
        }}
      />

      {/* Animated Glow Blobs */}
      <motion.div
        className="absolute -top-40 -left-40 w-96 h-96 rounded-full"
        animate={{
          backgroundColor: [colors[0], colors[1], colors[2], colors[0]],
          x: [0, 40, -30, 0],
          y: [0, -30, 40, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          repeatType: "mirror",
        }}
        style={{ filter: "blur(120px)", opacity: 0.35 }}
      />

      <motion.div
        className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full"
        animate={{
          backgroundColor: [colors[2], colors[0], colors[1], colors[2]],
          x: [0, -40, 30, 0],
          y: [0, 30, -40, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          repeatType: "mirror",
        }}
        style={{ filter: "blur(120px)", opacity: 0.3 }}
      />

      {/* Content */}
      <div className="relative z-10 h-full px-6 py-8 sm:px-8 flex flex-col justify-between text-white">
        {/* Top Section - Song Info */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-4"
        >
          <div>
            <motion.p
              className="text-xs sm:text-sm font-bold opacity-90 tracking-widest uppercase"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              ✨ Top Track
            </motion.p>
            <motion.h1
              key={data.title}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-5xl sm:text-6xl font-black mt-3 leading-tight"
              style={{
                textShadow: "0 4px 12px rgba(0, 0, 0, 0.3)",
              }}
            >
              {data.emoji && <span className="inline-block mr-2">{data.emoji}</span>}
              {data.title}
            </motion.h1>
            <motion.p
              key={data.artist}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="text-xl opacity-95 mt-3 font-semibold tracking-wide"
            >
              {data.artist}
            </motion.p>
          </div>
        </motion.div>

        {/* Middle Section - Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-3"
        >
          {/* Plays Card */}
          <motion.div
            className="bg-white/15 backdrop-blur-md rounded-2xl p-5 border border-white/25 shadow-xl"
            whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.2)" }}
          >
            <p className="text-xs opacity-80 font-bold tracking-wider uppercase">
              ▶️ Total Played
            </p>
            <motion.p
              key={data.played}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="text-3xl sm:text-4xl font-black mt-2"
            >
              {data.played || data.likes}
            </motion.p>
          </motion.div>

          {/* Instagram Card */}
          {data.instagram && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20"
            >
              <p className="text-xs opacity-75 font-bold tracking-wider uppercase">
                📱 Instagram
              </p>
              <p className="text-lg font-bold mt-1 truncate">
                {data.instagram}
              </p>
            </motion.div>
          )}
        </motion.div>

        {/* Bottom Section - Watermark */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-center space-y-2"
        >
          {data.watermark && (
            <motion.p
              className="text-sm sm:text-base font-semibold opacity-90"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              {data.watermark}
            </motion.p>
          )}
        </motion.div>
      </div>

      {/* macOS Window Controls - Top Right */}
      <div className="absolute top-6 right-6 flex gap-2 z-20">
        <motion.div
          className="w-3 h-3 rounded-full hover:scale-110 transition cursor-pointer"
          style={{ backgroundColor: "#ff5f57" }}
          whileHover={{ scale: 1.2 }}
        />
        <motion.div
          className="w-3 h-3 rounded-full hover:scale-110 transition cursor-pointer"
          style={{ backgroundColor: "#ffbd2e" }}
          whileHover={{ scale: 1.2 }}
        />
        <motion.div
          className="w-3 h-3 rounded-full hover:scale-110 transition cursor-pointer"
          style={{ backgroundColor: "#28c940" }}
          whileHover={{ scale: 1.2 }}
        />
      </div>
    </motion.div>
  );
}
