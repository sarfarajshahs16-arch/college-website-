export type IntroSceneId = 1 | 2 | 3 | 4 | 5;

export interface IntroSceneSpec {
  id: IntroSceneId;
  label: string;
  shortLabel: string;
  start: number;
  end: number;
}

export const INTRO_SCENES: readonly IntroSceneSpec[] = [
  { id: 1, label: 'Digital Universe', shortLabel: '1. Universe', start: 0, end: 4.0 },
  { id: 2, label: 'Image Reconstruction', shortLabel: '2. Reconstruct', start: 4.0, end: 9.8 },
  { id: 3, label: 'Image Dissolution', shortLabel: '3. Dissolve', start: 9.8, end: 13.4 },
  { id: 4, label: 'College Reveal', shortLabel: '4. Reveal', start: 13.4, end: 18.2 },
] as const;

export const TOTAL_INTRO_DURATION = 18.2;

export function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

export function easeOutCubic(t: number): number {
  const x = clamp01(t);
  return 1 - Math.pow(1 - x, 3);
}

export function easeInOutCubic(t: number): number {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

export function easeInCubic(t: number): number {
  const x = clamp01(t);
  return x * x * x;
}

export function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0 || 1));
  return t * t * (3 - 2 * t);
}

export function getSceneAtTime(timeSec: number): IntroSceneId {
  if (timeSec >= TOTAL_INTRO_DURATION) return 5;
  if (timeSec < 4.0) return 1;
  if (timeSec < 9.8) return 2;
  if (timeSec < 13.4) return 3;
  return 4;
}

export interface TimelineWeights {
  scene: IntroSceneId;
  /** 0..1 overall timeline progress */
  overall: number;
  /** 0..1 convergence of particles from universe onto campus image plane */
  reconstruct: number;
  /** 0..1 crisp full photo overlay opacity */
  photoSharpness: number;
  /** 0..1 sweep position of cyan holographic scanline across the image plane */
  scanProgress: number;
  /** 0..1 explosion / dispersion progress away from image plane */
  dissolve: number;
  /** 0..1 central light bloom for scene 4 */
  revealBloom: number;
  /** 0..1 formation of title particles / title typography */
  revealTitle: number;
  /** 0..1 final zoom handoff fade into homepage */
  exitZoom: number;
  /** 0..1 brightness of floating background code universe */
  universeAlpha: number;
}

export function computeTimelineWeights(timeSec: number): TimelineWeights {
  const t = Math.max(0, timeSec);
  const scene = getSceneAtTime(t);
  const overall = clamp01(t / TOTAL_INTRO_DURATION);

  // Scene 2: particles converge from 4.0s to 6.8s, hold crystal photo 6.8s to 9.8s
  const reconstructRaw = smoothstep(4.0, 6.75, t);
  const reconstruct = easeInOutCubic(reconstructRaw);

  // Scanline glides bottom->top as photo locks in
  const scanProgress = clamp01((t - 4.35) / 2.6);

  // Sharp photograph cross-fades in cleanly once particles lock, fades out at dissolve start
  const photoIn = smoothstep(6.2, 7.3, t);
  const photoOut = 1 - smoothstep(9.75, 10.7, t);
  const photoSharpness = photoIn * photoOut;

  // Scene 3: particles blast outward 9.8s -> 13.2s
  const dissolve = easeInCubic(smoothstep(9.8, 13.2, t));

  // Scene 4: central white-cyan light emerges 13.4 -> 14.8, cools as title locks
  const bloomIn = smoothstep(13.3, 14.55, t);
  const bloomFade = 1 - smoothstep(15.2, 17.5, t) * 0.55;
  const revealBloom = bloomIn * bloomFade;

  const revealTitle = easeOutCubic(smoothstep(13.9, 15.65, t));

  // Final zoom transition into homepage during 16.9s -> 18.2s
  const exitZoom = easeInOutCubic(smoothstep(16.9, 18.2, t));

  // Universe ambient alpha dips during pure black break between Scene 3 & 4
  const dipOut = 1 - smoothstep(11.9, 13.2, t);
  const revealParticlesIn = smoothstep(13.5, 14.8, t) * 0.85;
  const universeAlpha = Math.max(dipOut, revealParticlesIn);

  return {
    scene,
    overall,
    reconstruct,
    photoSharpness,
    scanProgress,
    dissolve,
    revealBloom,
    revealTitle,
    exitZoom,
    universeAlpha,
  };
}

/** Deterministic seeded PRNG (Mulberry32) so particle layouts are reproducible */
export function createSeededRandom(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function getSceneStartTime(sceneId: Exclude<IntroSceneId, 5>): number {
  const found = INTRO_SCENES.find((s) => s.id === sceneId);
  return found ? found.start : 0;
}

export function shouldAutostart(search: string): boolean {
  try {
    const params = new URLSearchParams(search);
    return params.get('autostart') === '1' || params.get('skipIntro') === '1';
  } catch {
    return false;
  }
}
