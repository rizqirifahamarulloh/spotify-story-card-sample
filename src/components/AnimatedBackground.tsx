"use client";

import { motion } from "framer-motion";
import { useMounted } from "@/lib/useMounted";

export function AnimatedBackground() {
  const isMounted = useMounted();

  const vibrantColors = [
    "#ff006e", // Pink
    "#fb5607", // Orange
    "#ffbe0b", // Yellow
    "#8338ec", // Purple
    "#3a86ff", // Blue
    "#06ffa5", // Mint
  ];

  if (!isMounted) return null;

  return (
    <div className="fixed inset-0 overflow-hidden -z-10">
      {/* Animated Gradient Background - Apple Music Style */}
      <motion.div
        className="absolute inset-0"
        animate={{
          background: [
            `radial-gradient(circle at 20% 50%, ${vibrantColors[0]}, transparent 50%)`,
            `radial-gradient(circle at 30% 60%, ${vibrantColors[1]}, transparent 50%)`,
            `radial-gradient(circle at 40% 70%, ${vibrantColors[2]}, transparent 50%)`,
            `radial-gradient(circle at 50% 80%, ${vibrantColors[3]}, transparent 50%)`,
            `radial-gradient(circle at 60% 70%, ${vibrantColors[4]}, transparent 50%)`,
            `radial-gradient(circle at 70% 60%, ${vibrantColors[5]}, transparent 50%)`,
            `radial-gradient(circle at 60% 40%, ${vibrantColors[0]}, transparent 50%)`,
            `radial-gradient(circle at 50% 30%, ${vibrantColors[1]}, transparent 50%)`,
          ],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          repeatType: "mirror",
          ease: "easeInOut",
        }}
        style={{
          mixBlendMode: "screen",
        }}
      />

      {/* Primary Animated Blobs */}
      <motion.div
        className="absolute top-0 -left-96 w-96 h-96 rounded-full"
        animate={{
          backgroundColor: [
            vibrantColors[0],
            vibrantColors[1],
            vibrantColors[2],
            vibrantColors[3],
          ],
          x: [0, 100, -50, 0],
          y: [0, 50, 100, 0],
        }}
        transition={{ duration: 24, repeat: Infinity, repeatType: "mirror" }}
        style={{ filter: "blur(120px)", opacity: 0.2 }}
      />

      <motion.div
        className="absolute top-1/2 -right-96 w-96 h-96 rounded-full"
        animate={{
          backgroundColor: [
            vibrantColors[3],
            vibrantColors[4],
            vibrantColors[5],
            vibrantColors[0],
          ],
          x: [0, -100, 50, 0],
          y: [0, -50, -100, 0],
        }}
        transition={{ duration: 20, repeat: Infinity, repeatType: "mirror" }}
        style={{ filter: "blur(120px)", opacity: 0.18 }}
      />

      {/* Secondary Blobs */}
      <motion.div
        className="absolute -bottom-96 left-1/3 w-80 h-80 rounded-full"
        animate={{
          backgroundColor: [
            vibrantColors[2],
            vibrantColors[0],
            vibrantColors[4],
            vibrantColors[1],
          ],
          x: [0, -80, 60, 0],
          y: [0, 80, -60, 0],
        }}
        transition={{ duration: 22, repeat: Infinity, repeatType: "mirror" }}
        style={{ filter: "blur(100px)", opacity: 0.15 }}
      />

      <motion.div
        className="absolute bottom-1/4 -right-80 w-80 h-80 rounded-full"
        animate={{
          backgroundColor: [
            vibrantColors[5],
            vibrantColors[1],
            vibrantColors[3],
            vibrantColors[2],
          ],
          x: [0, 80, -60, 0],
          y: [0, -80, 60, 0],
        }}
        transition={{ duration: 18, repeat: Infinity, repeatType: "mirror" }}
        style={{ filter: "blur(100px)", opacity: 0.12 }}
      />

      {/* Accent Blob */}
      <motion.div
        className="absolute top-1/3 left-1/2 w-72 h-72 rounded-full"
        animate={{
          backgroundColor: [
            vibrantColors[4],
            vibrantColors[2],
            vibrantColors[5],
            vibrantColors[3],
          ],
          x: [0, 60, -40, 0],
          y: [0, -60, 40, 0],
        }}
        transition={{ duration: 20, repeat: Infinity, repeatType: "mirror" }}
        style={{ filter: "blur(100px)", opacity: 0.1 }}
      />
    </div>
  );
}

