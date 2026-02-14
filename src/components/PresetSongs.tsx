"use client";

import { motion } from "framer-motion";

export interface Song {
  title: string;
  artist: string;
  likes: string;
  emoji?: string;
}

const premadeSongs: Song[] = [
  {
    title: "Night Changes",
    artist: "One Direction",
    likes: "1,284,391",
    emoji: "🌙",
  },
  {
    title: "Blinding Lights",
    artist: "The Weeknd",
    likes: "4,234,921",
    emoji: "💡",
  },
  {
    title: "Shape of You",
    artist: "Ed Sheeran",
    likes: "3,821,213",
    emoji: "💙",
  },
  {
    title: "As It Was",
    artist: "Harry Styles",
    likes: "2,145,678",
    emoji: "✨",
  },
];

interface PresetSongsProps {
  onSelect: (song: Song) => void;
}

export function PresetSongs({ onSelect }: PresetSongsProps) {
  return (
    <div className="space-y-2">
      {premadeSongs.map((song, idx) => (
        <motion.button
          key={idx}
          onClick={() => onSelect(song)}
          whileHover={{ scale: 1.02, x: 4 }}
          whileTap={{ scale: 0.98 }}
          className="w-full p-3 rounded-lg text-left text-sm transition flex items-start gap-3 group"
          style={{
            background: "var(--bg-input)",
            border: "1px solid var(--border-card)",
            color: "var(--text-main)",
          }}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: idx * 0.05 }}
        >
          <span className="text-lg flex-shrink-0">{song.emoji}</span>
          <div className="flex-1 min-w-0">
            <p className="font-semibold truncate group-hover:text-purple-500 transition">
              {song.title}
            </p>
            <p className="text-xs opacity-60 truncate" style={{ color: "var(--text-muted)" }}>
              {song.artist}
            </p>
          </div>
          <span className="text-xs font-medium whitespace-nowrap opacity-70">
            {song.likes} ▶️
          </span>
        </motion.button>
      ))}
    </div>
  );
}
