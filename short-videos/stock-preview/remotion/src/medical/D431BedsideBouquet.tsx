import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Lukisan minyak impresionis: jambangan bunga matahari dan iris di meja tepi katil, sapuan berus hidup, cahaya tingkap. Ruang teks kiri. */
type C = [number, number, number];
const FL = [[1260, 330, 112, 0], [1440, 250, 120, 0], [1610, 370, 108, 0], [1350, 470, 96, 1], [1520, 480, 104, 0], [1190, 470, 72, 1], [1680, 510, 74, 1], [1330, 190, 70, 1], [1560, 170, 66, 1], [1430, 400, 80, 2]] as const;
const mix = (a: C, b: C, u: number): C => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
/** warna + arah sapuan di setiap titik */
const pick = (x: number, y: number, n: number): [C, number, number] => {
  for (let i = FL.length - 1; i >= 0; i--) { const [fx, fy, r, k] = FL[i], d = Math.hypot(x - fx, y - fy) / r, a = Math.atan2(y - fy, x - fx); if (d < 1) { if (k === 0) return d < 0.36 ? [n > 0.5 ? [92, 46, 24] : [140, 74, 30], a + 1.57, 0.5] : [d > 0.8 ? [236, 150, 28] : n > 0.45 ? [255, 204, 48] : [250, 176, 32], a, 0.9]; if (k === 1) return [d < 0.25 ? [255, 214, 90] : n > 0.6 ? [150, 110, 216] : n > 0.25 ? [104, 72, 184] : [196, 164, 240], a + 0.3, 0.8]; return [d < 0.3 ? [255, 220, 120] : n > 0.5 ? [255, 246, 236] : [244, 214, 214], a, 0.8]; } }
  const vx = Math.abs(x - 1440), vy = (y - 610) / 240; if (vy > 0 && vy < 1 && vx < 82 + 44 * Math.sin(vy * 2.9)) { const s = (x - 1440) / 130; return [mix(mix([92, 150, 206], [220, 240, 252], Math.max(0, 0.75 - Math.abs(s + 0.4) * 1.2)), [30, 62, 120], Math.max(0, s)), 1.5 - s * 0.4, 0.7]; }
  if (y > 420 && y < 640 && Math.abs(x - 1440) < 330 - (y - 420) * 0.7 && n > 0.2) return [n > 0.6 ? [70, 132, 70] : [40, 92, 62], Math.atan2(y - 660, x - 1440) + (n - 0.5), 0.9];
  for (const [ax, ay, r, c] of [[1130, 806, 58, [214, 58, 40]], [1244, 824, 52, [222, 140, 40]]] as [number, number, number, C][]) { const d = Math.hypot(x - ax, y - ay) / r; if (d < 1) return [mix(mix(c, [255, 226, 170], Math.max(0, 0.7 - Math.hypot(x - ax + r * 0.35, y - ay + r * 0.4) / r)), [90, 20, 40], Math.max(0, d - 0.65)), Math.atan2(y - ay, x - ax) + 1.57, 0.5]; }
  if (y > 850) { const sh = Math.hypot((x - 1500) / 330, (y - 880) / 40) < 1 || Math.hypot((x - 1210) / 170, (y - 872) / 20) < 1; return [sh ? [98, 62, 110] : mix(n > 0.5 ? [206, 140, 86] : [184, 112, 72], [240, 190, 120], Math.max(0, 0.6 - Math.abs(x - 760) / 900)), 0.04, 1.3]; }
  const g = Math.max(0, 1 - Math.hypot((x - 420) / 820, (y - 330) / 620)); return [mix(mix(n > 0.5 ? [124, 134, 196] : [150, 126, 186], [96, 84, 156], Math.max(0, (x - 1100) / 900)), n > 0.4 ? [255, 236, 180] : [255, 214, 160], g * 0.95), 0.7 + Math.sin(x / 260) * 0.5 + Math.cos(y / 200) * 0.5, 1.2];
};
const ST = (() => { const r = mulberry32(77), o: {x: number; y: number; c: string; hi: string; a: number; l: number; w: number; p: number; f: boolean}[] = []; const add = (x: number, y: number, s: number) => { const n = r(), [c, a, l] = pick(x, y, n), j = (r() - 0.5) * 26, f = l < 1, rgb = (k: number) => `rgb(${c.map((v) => Math.max(0, Math.min(255, Math.round(v + j + k)))).join(',')})`; o.push({x, y, c: rgb(0), hi: rgb(38), a: a + (r() - 0.5) * 0.35, l: s * l * (0.8 + r() * 0.5), w: s * (f ? 0.32 : 0.3), p: r(), f}); }; for (let i = 0; i < 2300; i++) add(r() * W, r() * H, 78); for (let i = 0; i < 1500; i++) add(1040 + r() * 760, 80 + r() * 820, 44); for (let i = 0; i < 1300; i++) { const f = FL[Math.floor(r() * FL.length)], a = r() * TAU, q = Math.sqrt(r()) * f[2]; add(f[0] + Math.cos(a) * q, f[1] + Math.sin(a) * q, 34); } return o; })();
export const D431BedsideBouquet: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.fillStyle = '#8f86c0'; g.fillRect(0, 0, W, H); g.lineCap = 'round';
    for (const s of ST) { const sway = s.y < 640 && s.x > 1040 ? wave(t, 1, s.y / 1600) * (660 - s.y) * 0.03 : 0, k = s.f ? 0.1 : 0.16, a = s.a + wave(t, 2, s.p) * k, L = s.l * (0.94 + 0.12 * wave(t, 1, s.p)) / 2, x = s.x + sway, y = s.y, cx = Math.cos(a) * L, sy = Math.sin(a) * L, bx = -Math.sin(a) * L * 0.18, by = Math.cos(a) * L * 0.18; g.strokeStyle = s.c; g.lineWidth = s.w; g.beginPath(); g.moveTo(x - cx, y - sy); g.quadraticCurveTo(x + bx, y + by, x + cx, y + sy); g.stroke(); g.strokeStyle = s.hi; g.globalAlpha = 0.5; g.lineWidth = s.w * 0.16; g.beginPath(); g.moveTo(x - cx + bx * 0.8, y - sy - s.w * 0.26); g.lineTo(x + cx * 0.8, y + sy * 0.8 - s.w * 0.26); g.stroke(); g.globalAlpha = 1; }
    // sapuan cahaya tingkap
    const lx = 200 + wave(t, 1) * 120; for (let i = 0; i < 3; i++) { const q = g.createLinearGradient(lx + i * 230, 0, lx + 170 + i * 230, 90); q.addColorStop(0, 'rgba(255,240,190,0)'); q.addColorStop(0.5, `rgba(255,240,190,${0.2 + 0.05 * wave(t, 1, i / 3)})`); q.addColorStop(1, 'rgba(255,240,190,0)'); g.fillStyle = q; g.beginPath(); g.moveTo(lx - 60 + i * 230, 0); g.lineTo(lx + 200 + i * 230, 0); g.lineTo(lx + 740 + i * 230, H); g.lineTo(lx + 420 + i * 230, H); g.fill(); }
  }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
