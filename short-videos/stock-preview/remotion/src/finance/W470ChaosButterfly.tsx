import React, {useEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Penarik Lorenz: ribuan zarah mengalir di sepanjang dua sayap kupu-kupu, tembaga dan biru. */
const N = 24000, DT = 0.0052;
const TR = (() => { const o = new Float32Array(N * 3); let x = 1, y = 1, z = 20; for (let i = -3000; i < N; i++) { const dx = 10 * (y - x), dy = x * (28 - z) - y, dz = x * y - 2.6667 * z; x += dx * DT; y += dy * DT; z += dz * DT; if (i >= 0) { o[i * 3] = x; o[i * 3 + 1] = y; o[i * 3 + 2] = z - 25; } } return o; })();
export const W470ChaosButterfly: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current; if (!cv) return; const c = cv.getContext('2d', {willReadFrequently: true}); if (!c) return; const K = cv.width / W; c.setTransform(K, 0, 0, K, 0, 0);
    const g = c.createRadialGradient(960, 470, 60, 960, 500, 1200); g.addColorStop(0, '#1a1622'); g.addColorStop(0.5, '#0a0a12'); g.addColorStop(1, '#020205'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    const a = 0.32 * wave(t, 1) + 0.15, ca = Math.cos(a), sa = Math.sin(a), S = 19.5;
    const pj = (i: number) => { const x = TR[i * 3], y = TR[i * 3 + 1], z = TR[i * 3 + 2], X = x * ca - y * sa, Y = x * sa + y * ca, k = 1 / (1 - Y * 0.0085); return [960 + X * S * 1.5 * k, 455 - z * S * 0.86 * k, Y, x]; };
    // garis asas nipis
    const ST = 2; for (let b = 0; b < 80; b++) { const i0 = Math.floor((b / 80) * N), i1 = Math.min(N - 1, Math.floor(((b + 1) / 80) * N)), m = pj((i0 + i1) >> 1); c.beginPath(); for (let i = i0; i <= i1; i += ST) { const p = pj(i); c.lineTo(p[0], p[1]); } c.strokeStyle = m[3] > 0 ? 'rgba(236,140,72,.17)' : 'rgba(92,160,240,.17)'; c.lineWidth = 1.5; c.stroke(); }
    // zarah: tiap satu bergerak tepat satu selang sepanjang kitar (gelung bersambung)
    const M = 150, GAP = N / M, TL = 74; c.lineCap = 'round';
    for (let j = 0; j < M; j++) { const h = (j + t) * GAP, e = Math.min(1, (h / GAP) * 1.0, (N - h) / GAP); if (e <= 0) continue; for (let s = 0; s < 5; s++) { const u0 = h - (s / 5) * TL, u1 = h - ((s + 1) / 5) * TL; if (u1 < 1) break; c.beginPath(); let red = 0; for (let q = 0; q <= 9; q++) { const v = u0 + ((u1 - u0) * q) / 9, i = Math.min(N - 2, Math.floor(v)), f = v - i, A = pj(i), B = pj(i + 1); c.lineTo(A[0] + (B[0] - A[0]) * f, A[1] + (B[1] - A[1]) * f); red = A[3]; } const al = (1 - s / 5) * 0.9 * e, w = 5.2 * (1 - s / 5.6), mix = Math.max(0, Math.min(1, red / 12 + 0.5)); c.strokeStyle = `rgba(${(110 + 145 * mix) | 0},${(190 - 14 * mix) | 0},${(255 - 150 * mix) | 0},${al * 0.24})`; c.lineWidth = w * 3; c.stroke(); c.strokeStyle = `rgba(${(140 + 115 * mix) | 0},${(208 - 10 * mix) | 0},${(255 - 120 * mix) | 0},${al})`; c.lineWidth = w; c.stroke(); } const i = Math.min(N - 2, Math.floor(h)), p = pj(i), p2 = pj(i + 1), f = h - i; c.fillStyle = `rgba(255,250,238,${e})`; c.beginPath(); c.arc(p[0] + (p2[0] - p[0]) * f, p[1] + (p2[1] - p[1]) * f, 3.6, 0, TAU); c.fill(); }
  }, [t]);
  return <AbsoluteFill style={{background: '#0a0a12'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
