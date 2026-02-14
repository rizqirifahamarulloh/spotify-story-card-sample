# 🚀 QUICK START GUIDE

## Installation & Development

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev

# 3. Open browser
# http://localhost:3000

# 4. Build for production
npm run build

# 5. Start production server
npm start
```

---

## Project Structure

```
spotify-story-card/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Main page with editor
│   │   └── globals.css         # Global styles & themes
│   ├── components/
│   │   ├── StoryCard.tsx       # Main card viewer
│   │   ├── ThemeToggle.tsx     # Dark/light mode button
│   │   ├── AnimatedBackground.tsx # Animated blur blobs
│   │   ├── PresetSongs.tsx     # Preset song templates
│   │   └── ColorPicker.tsx     # Color customizer
│   └── lib/
│       ├── cardThemes.ts       # 12+ color gradients
│       ├── exportImage.ts      # Export to PNG
│       ├── randomColor.ts      # Random color generator
│       └── useMounted.ts       # Client-side hook
├── public/           # Static assets
├── package.json     # Dependencies
├── tsconfig.json    # TypeScript config
└── tailwind.config.js # Tailwind settings
```

---

## Features

### 🎵 Editor Features
- **Real-time Preview** - Changes reflect instantly
- **3 Input Fields** - Title, Artist, Likes
- **6 Preset Lagu** - Quick-load popular songs
- **Color Rotation** - Auto-change every 5 seconds
- **Dark Mode** - Toggle light/dark theme

### 📤 Export
- **PNG Download** - Save as image file
- **High Quality** - 2x pixel ratio (retina)
- **Ready to Share** - Perfect for social media

### 🎨 Customization
- **12+ Color Themes** - Profesional gradients
- **Dark Mode Colors** - Purple + Pink palette
- **Light Mode Colors** - Rose + Orange palette

---

## Customization Guide

### Add New Theme Color

**File**: `src/lib/cardThemes.ts`

```typescript
export const cardThemes = [
  // ... existing themes
  ["#your-color1", "#your-color2", "#your-color3"],
];
```

### Add Preset Song

**File**: `src/components/PresetSongs.tsx`

```typescript
const premadeSongs: Song[] = [
  // ... existing songs
  {
    title: "Song Title",
    artist: "Artist Name",
    likes: "999,999",
    emoji: "🎵",
  },
];
```

### Change Theme Colors

**File**: `src/app/globals.css`

```css
/* Light Mode */
:root {
  --bg-page: #f8fafc;
  --btn-primary-from: #fb7185;
  --btn-primary-to: #fdba74;
}

/* Dark Mode */
.dark {
  --bg-page: #0f172a;
  --btn-primary-from: #a78bfa;
  --btn-primary-to: #f472b6;
}
```

---

## Color Palette Reference

### Light Mode
- Background: #f8fafc (light blue gray)
- Card: rgba(255, 255, 255, 0.8)
- Text: #0f172a (dark blue)
- Button: Rose (#fb7185) → Orange (#fdba74)

### Dark Mode
- Background: #0f172a (dark blue)
- Card: rgba(15, 23, 42, 0.8)
- Text: #f1f5f9 (light)
- Button: Purple (#a78bfa) → Pink (#f472b6)

---

## Available Themes

| Name | Colors | Usage |
|------|--------|-------|
| Rose | #fb7185 → #f472b6 → #facc15 | Default |
| Purple | #a78bfa → #e879f9 → #f9a8d4 | Elegant |
| Blue | #1e40af → #3b82f6 → #60a5fa | Professional |
| Green | #059669 → #10b981 → #34d399 | Fresh |
| Red | #dc2626 → #ef4444 → #f87171 | Vibrant |
| Orange | #ea580c → #f97316 → #fb923c | Warm |
| Cyan | #0891b2 → #06b6d4 → #22d3ee | Cool |
| Pink | #db2777 → #ec4899 → #f472b6 | Modern |
| Dark | #1f2937 → #4b5563 → #6b7280 | Subtle |
| Deep | #374151 → #6366f1 → #8b5cf6 | Mix |
| Teal | #006b6b → #10b981 → #a78bfa | Trendy |
| Sunset | #dc2626 → #f97316 → #eab308 | Warm |

---

## Component API

### StoryCard

```typescript
<StoryCard data={{
  title: string;
  artist: string;
  likes: string;
  emoji?: string;
}} />
```

### PresetSongs

```typescript
<PresetSongs onSelect={(song: Song) => {}} />
```

### ThemeToggle

```typescript
<ThemeToggle 
  dark={boolean}
  toggle={() => void}
/>
```

### ColorPicker

```typescript
<ColorPicker 
  colors={[string, string, string]}
  onColorChange={(colors) => void}
/>
```

---

## Tailwind Classes Used

### Layout
- `grid`, `flex`, `absolute`, `relative`, `fixed`
- `max-w-7xl`, `mx-auto`, `gap-8`, `px-4`, `py-8`

### Colors
- `bg-white/80`, `bg-neutral-800/80`, `bg-gradient-to-r`
- `text-white`, `text-neutral-900`, `opacity-80`
- `border-white/20`, `rounded-full`, `rounded-2xl`

### Animations
- `scale-*`, `rotate-*`, `opacity-*`
- `hover:`, `focus:`, `transition-*`
- Framer Motion: `whileHover`, `whileTap`, `animate`

### Responsive
- `sm:`, `md:`, `lg:`, `xl:` prefixes
- `grid-cols-1`, `lg:grid-cols-2`
- `text-sm`, `sm:text-base`, `lg:text-lg`

---

## Performance Tips

1. **Lazy Load Images** - Use `next/image` for optimize
2. **Cache Busting** - Always use `cacheBust: true` in export
3. **Animation FPS** - Framer Motion = 60fps target
4. **Code Splitting** - Next.js handles automatically
5. **Hydration** - Use `useMounted()` hook for client-side

---

## Debugging

### Theme not applying
```
// Check in browser console
document.documentElement.classList.contains('dark')
localStorage.theme
```

### Export not working
```
// Check canvas size
element.offsetWidth, element.offsetHeight
// Check console for errors
```

### Animations stuttering
```
// Check GPU acceleration
// Chrome DevTools → Settings → Rendering → Paint flashing
```

---

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS 14+, Android 11+)

---

## Deployment

### Vercel (Recommended)

```bash
# 1. Push to GitHub
git push origin main

# 2. Connect repo on Vercel
# https://vercel.com/new

# 3. Deploy automatically
```

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN npm install
RUN npm run build
CMD ["npm", "start"]
```

### Self-hosted

```bash
npm run build
npm start
# Server runs on :3000
```

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Build fails | Clear `.next` folder, reinstall deps |
| Dark mode not working | Check localStorage, refresh page |
| Animations lag | Reduce motion in system prefs |
| Export not working | Check browser permissions |
| CSS not loading | Verify tailwind config, rebuild |

---

## Resources

- 📚 [Next.js Docs](https://nextjs.org/docs)
- 🎨 [Tailwind CSS](https://tailwindcss.com)
- ✨ [Framer Motion](https://www.framer.com/motion)
- 📦 [html-to-image](https://github.com/bubkoo/html-to-image)

---

## Support

- 📧 Email: support@example.com
- 🐛 Issues: GitHub Issues
- 💬 Discussions: GitHub Discussions

---

**Happy Coding! 🚀**

*Last Updated: February 15, 2026*
