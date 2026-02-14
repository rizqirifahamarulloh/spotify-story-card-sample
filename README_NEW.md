# 🎵 Spotify Story Card Creator

> Buat kartu cerita lagu Spotify yang menakjubkan dengan UI/UX yang memukau!

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![React](https://img.shields.io/badge/React-19.2.3-61dafb.svg)
![Next.js](https://img.shields.io/badge/Next.js-16.1.6-000000.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178c6.svg)

## ✨ Fitur Utama

### 🎨 Desain Modern
- **12+ Preset Tema Profesional** - Gradien warna yang indah dan eye-catching
- **Animasi Smooth** - Gunakan Framer Motion untuk transisi yang memukau
- **Dark Mode** - Support tema gelap untuk kenyamanan pengguna
- **Responsive Design** - Sempurna di mobile, tablet, dan desktop

### 🎯 Fungsionalitas
- **Editor Real-Time** - Ubah judul, artis, dan jumlah like secara langsung
- **Live Preview** - Lihat perubahan langsung di kartu
- **Preset Lagu** - 4+ lagu populer siap pakai dengan template
- **Export ke Gambar** - Simpan kartu sebagai PNG dengan kualitas tinggi (2x pixel ratio)
- **Tema Otomatis** - Kartu berubah warna setiap 5 detik dengan animasi smooth

### 🚀 Teknologi Stack
- **Next.js 16** - React framework modern dengan SSR
- **TypeScript** - Type safety untuk development yang aman
- **Tailwind CSS 4** - Styling utility-first yang powerful
- **Framer Motion 12** - Animasi dan gesture yang smooth
- **html-to-image** - Konversi DOM ke gambar dengan kualitas tinggi

---

## 🎨 Preset Tema (12+)

Aplikasi dilengkapi dengan tema gradien profesional yang dapat di-customize:

- **Rose** (#fb7185 → #f472b6 → #facc15) - Original rose gradient
- **Purple** (#a78bfa → #e879f9 → #f9a8d4) - Elegant purple
- **Blue** (#1e40af → #3b82f6 → #60a5fa) - Professional blue
- **Green** (#059669 → #10b981 → #34d399) - Fresh green
- **Red** (#dc2626 → #ef4444 → #f87171) - Vibrant red
- **Orange** (#ea580c → #f97316 → #fb923c) - Warm orange
- **Cyan** (#0891b2 → #06b6d4 → #22d3ee) - Cool cyan
- **Pink** (#db2777 → #ec4899 → #f472b6) - Modern pink
- **Dark** (#1f2937 → #4b5563 → #6b7280) - Subtle dark
- **Deep** (#374151 → #6366f1 → #8b5cf6) - Deep mix
- **Teal-Purple** (#006b6b → #10b981 → #a78bfa) - Trendy mix
- **Sunset** (#dc2626 → #f97316 → #eab308) - Warm sunset

---

## 🚀 Cara Memulai

### Prasyarat
- Node.js 18+
- npm atau bun package manager

### Instalasi

```bash
# Clone repository
git clone <repository-url>
cd spotify-story-card

# Install dependencies
npm install
# atau
bun install
```

### Development

```bash
# Jalankan dev server
npm run dev
# atau
bun run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

### Build untuk Production

```bash
# Build aplikasi
npm run build

# Start production server
npm start
```

---

## 📱 Panduan Penggunaan

### 1. Edit Data Lagu
- Masukkan **Judul Lagu** di field pertama
- Masukkan **Nama Artis** di field kedua
- Masukkan **Jumlah Like** di field ketiga (contoh: 1,284,391)

### 2. Pilih Preset Lagu
Klik salah satu lagu populer di bagian **Lagu Populer** untuk auto-fill data:
- Night Changes - One Direction
- Blinding Lights - The Weeknd
- Shape of You - Ed Sheeran
- As It Was - Harry Styles

### 3. Lihat Preview Real-Time
Kartu di sebelah kanan akan update secara real-time dengan:
- Animasi gradien yang cycling setiap 5 detik
- Efek glow dan blur yang smooth
- Stats card dengan animasi loading bar

### 4. Export Kartu
- Klik tombol **"💾 Simpan sebagai Gambar"** untuk download PNG
- Kualitas tinggi (2x pixel ratio untuk retina displays)
- Siap share di social media

### 5. Toggle Dark Mode
- Klik tombol **☀️/🌙** di kanan atas
- Switch antara Light Mode (hangat) dan Dark Mode (ungu-pink)

---

## 📁 Struktur Komponen

```
src/
├── app/
│   ├── page.tsx              # Halaman utama dengan editor
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styling & theme variables
├── components/
│   ├── StoryCard.tsx         # Kartu preview dengan animasi
│   ├── ThemeToggle.tsx       # Tombol dark mode toggle
│   ├── AnimatedBackground.tsx# Background dengan blob animasi
│   ├── PresetSongs.tsx       # Komponen preset lagu
│   └── ColorPicker.tsx       # Color picker (ready to use)
└── lib/
    ├── cardThemes.ts         # 12+ preset tema gradien
    ├── exportImage.ts        # Fungsi export ke gambar
    ├── randomColor.ts        # Generator warna random
    └── useMounted.ts         # Hook untuk hydration safety
```

---

## 🎯 TypeScript Types

```typescript
interface Song {
  title: string;
  artist: string;
  likes: string;
  emoji?: string;
}

type ThemeColor = [string, string, string];
```

---

## 🔧 Kustomisasi

### Menambah Tema Baru

Edit `src/lib/cardThemes.ts`:

```typescript
export const cardThemes = [
  // ... existing themes
  ["#color1", "#color2", "#color3"], // Your new theme
];
```

### Menambah Lagu Preset

Edit `src/components/PresetSongs.tsx`:

```typescript
const premadeSongs: Song[] = [
  // ... existing songs
  {
    title: "Judul Lagu",
    artist: "Nama Artis",
    likes: "999,999",
    emoji: "🎵",
  },
];
```

### Mengubah Warna Tema

Edit `src/app/globals.css`:

```css
:root {
  --bg-page: #f8fafc;
  --btn-primary-from: #fb7185;
}

.dark {
  --bg-page: #0f172a;
  --btn-primary-from: #a78bfa;
}
```

---

## 🎬 Animasi Detail

### Gradien Animasi
- Auto rotation setiap 5 detik
- Gradient flow dengan duration 8 detik
- Glow effect dengan opacity 0.4

### Efek Interaktif
- Hover card: Scale 1.02 with shadow
- Focus input: Scale 1.02 with ring
- Button press: Smooth tap animation

### Background
- 3 blob animations dengan random movement
- Smooth color transitions
- Blur effect untuk soft aesthetic

---

## 📊 Performance

- Bundle size: ~150KB (optimized)
- Image export: 2x pixel ratio untuk retina
- Animation FPS: 60fps (Framer Motion)
- Client-side rendering untuk AnimatedBackground

---

## 🐛 Troubleshooting

**Gambar tidak bisa di-export**
- Pastikan file sudah tersimpan
- Refresh halaman jika ada issue
- Check browser console

**Animasi terlihat stuttering**
- Enable hardware acceleration
- Check device performance
- Check system motion preferences

**Dark mode tidak active**
- Clear browser cache
- Pastikan JavaScript enabled
- Check localStorage

---

## 📝 Lisensi

MIT License - Bebas digunakan dan dikembangkan

---

## 🤝 Kontribusi

Silakan fork dan submit pull request untuk improvements!

1. Fork repository
2. Buat branch feature
3. Commit changes
4. Push ke branch
5. Open Pull Request

---

**Selamat membuat! 🎨✨**
