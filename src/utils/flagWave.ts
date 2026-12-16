export function getFlagWaveOffsets(x: number, width: number, height: number, timeSec: number) {
  const nx = x / Math.max(1, width);
  const ampPrimary = Math.min(44, height * 0.055);
  const ampSecondary = Math.min(18, height * 0.022);

  // Flowing multi-harmonic flag ripple traveling across the viewport
  const wave1 =
    Math.sin(nx * Math.PI * 2.4 - timeSec * 1.65) * ampPrimary +
    Math.sin(nx * Math.PI * 4.8 - timeSec * 2.4) * ampSecondary;

  const wave2 =
    Math.sin(nx * Math.PI * 2.4 - timeSec * 1.65 - 0.45) * ampPrimary +
    Math.cos(nx * Math.PI * 4.5 - timeSec * 2.2) * ampSecondary;

  return {
    yTopEdge: height * (1 / 3) + wave1,
    yBottomEdge: height * (2 / 3) + wave2,
    crestShade:
      0.5 + 0.5 * Math.cos(nx * Math.PI * 2.4 - timeSec * 1.65),
  };
}

export function getWavingBandColor(
  x: number,
  y: number,
  width: number,
  height: number,
  timeSec: number
): string {
  const { yTopEdge, yBottomEdge } = getFlagWaveOffsets(x, width, height, timeSec);
  if (y < yTopEdge) return '#4ade80'; // Green
  if (y < yBottomEdge) return '#facc15'; // Yellow
  return '#f87171'; // Red
}
