"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { StoryCard } from "@/components/StoryCard";
import { exportAsImage } from "@/lib/exportImage";
import { ThemeToggle } from "@/components/ThemeToggle";
import { PresetSongs, Song } from "@/components/PresetSongs";

export interface StoryData extends Song {
  played?: string;
  instagram?: string;
  watermark?: string;
}

export default function Page() {
  const cardRef = useRef<HTMLDivElement>(null);

  const [data, setData] = useState<StoryData>({
    title: "Night Changes",
    artist: "One Direction",
    likes: "1,284,391",
    played: "1,284,391",
    instagram: "@spotify",
    watermark: "Made with ❤️",
    emoji: "🌙",
  });

  const [dark, setDark] = useState(false);
  const [exported, setExported] = useState(false);

  // 🔑 APPLY THEME CLASS PROPERLY
  useEffect(() => {
    const html = document.documentElement;
    if (dark) html.classList.add("dark");
    else html.classList.remove("dark");
  }, [dark]);

  const handleSelectSong = (song: Song) => {
    setData({
      ...song,
      played: song.likes,
      instagram: data.instagram,
      watermark: data.watermark,
    });
  };

  const handleExport = async () => {
    if (cardRef.current) {
      await exportAsImage(cardRef.current);
      setExported(true);
      setTimeout(() => setExported(false), 2000);
    }
  };

  return (
    <main className="min-h-screen px-4 py-8 sm:px-6 lg:px-8">
      {/* Header with Toggle */}
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-2"
          >
            <h1 className="text-4xl sm:text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-rose-400 via-purple-400 to-cyan-400">
              Story Card Creator
            </h1>
            <p className="text-neutral-600 dark:text-neutral-400">
              Buat kartu cerita lagu yang menakjubkan untuk story Spotify mu
            </p>
          </motion.div>
          <div className="flex items-center gap-4">
            <ThemeToggle dark={dark} toggle={() => setDark((v) => !v)} />
          </div>
        </div>

        {/* Main Layout - Responsive */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-stretch"
        >
          {/* Left Column - Form (5 cols on large) */}
          <motion.div
            initial={{ x: -30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-5 space-y-6 flex flex-col"
          >
            {/* Form Card */}
            <div
              className="rounded-2xl p-6 sm:p-8 space-y-6 backdrop-blur-xl shadow-xl flex-1"
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border-card)",
              }}
            >
              <div>
                <h2 className="text-2xl font-bold">Editor</h2>
                <p className="text-sm opacity-60 mt-1">Atur detail lagu kamu</p>
              </div>

              {/* Input Fields */}
              <div className="space-y-4">
                {[
                  { label: "Judul Lagu", key: "title", icon: "🎵" },
                  { label: "Artis", key: "artist", icon: "🎤" },
                  { label: "Total Played", key: "played", icon: "▶️" },
                  { label: "Instagram Username", key: "instagram", icon: "📱" },
                  { label: "Watermark", key: "watermark", icon: "✨" },
                ].map(({ label, key, icon }) => (
                  <motion.div
                    key={key}
                    whileHover={{ scale: 1.01 }}
                    className="space-y-2"
                  >
                    <label
                      className="flex items-center gap-2 text-sm font-semibold"
                      style={{ color: "var(--text-muted)" }}
                    >
                      <span className="text-base">{icon}</span>
                      {label}
                    </label>
                    <motion.input
                      value={(data as any)[key] || ""}
                      onChange={(e) =>
                        setData({ ...data, [key]: e.target.value })
                      }
                      whileFocus={{ scale: 1.02 }}
                      className="w-full px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 transition placeholder-gray-400 font-medium"
                      style={{
                        background: "var(--bg-input)",
                        border: "1px solid var(--border-card)",
                        color: "var(--text-main)",
                      }}
                      placeholder={`Masukkan ${label.toLowerCase()}`}
                    />
                  </motion.div>
                ))}
              </div>

              {/* Save Button */}
              <motion.button
                whileTap={{ scale: 0.96 }}
                whileHover={{ scale: 1.02 }}
                onClick={handleExport}
                className="w-full py-3 rounded-full text-white font-bold shadow-lg text-lg transition"
                style={{
                  background: `linear-gradient(90deg, var(--btn-primary-from), var(--btn-primary-to))`,
                }}
              >
                <motion.div
                  initial={false}
                  animate={{
                    opacity: exported ? [1, 0.5, 1] : 1,
                  }}
                  transition={{ duration: 0.6 }}
                >
                  {exported ? "✓ Berhasil Disimpan!" : "💾 Simpan sebagai Gambar"}
                </motion.div>
              </motion.button>
            </div>

            {/* Quick Templates */}
            <div
              className="rounded-2xl p-6 backdrop-blur-xl shadow-xl"
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border-card)",
              }}
            >
              <h3 className="text-lg font-bold mb-4">Lagu Populer</h3>
              <PresetSongs onSelect={handleSelectSong} />
            </div>
          </motion.div>

          {/* Right Column - Card Preview (7 cols on large) */}
          <motion.div
            initial={{ x: 30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-7 flex items-center justify-center py-8 lg:py-0"
          >
            {/* Fixed 9:16 aspect ratio container */}
            <div ref={cardRef} className="w-full h-auto flex items-center justify-center" style={{ aspectRatio: "9/16" }}>
              <div style={{ width: "100%", height: "100%" }}>
                <StoryCard data={data} />
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Footer Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-16 text-center text-sm opacity-60"
        >
          <p>
            ✨ Buat kartu cerita yang unik dan bagikan ke fans mu di Instagram Stories
          </p>
        </motion.div>
      </div>
    </main>
  );
}
