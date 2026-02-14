export function randomSoftColor() {
  const palettes = [
    ["#fda4af", "#fbcfe8", "#fde68a", "#fecaca"],
    ["#c4b5fd", "#e9d5ff", "#fae8ff", "#ddd6fe"],
    ["#fdba74", "#fde68a", "#fecaca", "#fef3c7"],
  ];

  const palette =
    palettes[Math.floor(Math.random() * palettes.length)];

  return palette[Math.floor(Math.random() * palette.length)];
}
