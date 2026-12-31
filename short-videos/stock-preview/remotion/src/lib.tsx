import {useCurrentFrame, useVideoConfig} from 'remotion';

export const W = 1920;
export const H = 1080;
export const TAU = Math.PI * 2;
export const DUR = 300;
/** Frame dalam unit 30fps, supaya komposisi 60fps bergerak sama laju. */
export const useFrame = () => (useCurrentFrame() * 30) / useVideoConfig().fps;
/** Fasa loop 0..1 (frame 300 == frame 0). */
export const useT = () => useFrame() / DUR;
export const mulberry32 = (a: number) => () => {
  a |= 0; a = (a + 0x6d2b79f5) | 0;
  let t = Math.imul(a ^ (a >>> 15), 1 | a);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
/** Denyut licin berkala: puncak 1 di fasa c, lebar w. */
export const pulse = (t: number, c: number, w: number) => {
  const d = ((((t - c) % 1) + 1.5) % 1) - 0.5;
  return Math.exp(-((d / w) ** 2));
};
export const wave = (t: number, k: number, ph = 0) => Math.sin(TAU * (k * t + ph));
