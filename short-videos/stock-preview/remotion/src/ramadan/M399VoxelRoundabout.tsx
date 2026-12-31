import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bulatan jalan voxel isometrik: taman bintang lapan bucu dengan monumen bulan sabit di tengah, kereta mengelilingi. */
const r = mulberry32(399);
type V = {x: number; y: number; z: number; c: string; s?: number; g?: number; p?: number};
const S = 19, OX = 960, OY = 560;
const hex = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const cache: Record<string, string[]> = {};
const tone = (c: string) => (cache[c] ??= [1.12, 0.84, 0.64].map((k) => `rgb(${hex(c).map((v, i) => Math.min(255, Math.round(v * k + (k > 1 ? 8 : [4, 4, 16][i])))).join(',')})`));
const st: V[] = [];
const add = (x: number, y: number, z: number, c: string, e: Partial<V> = {}) => st.push({x, y, z, c, ...e});
const R0 = 9.6, R1 = 17.2; // taman, luar jalan
const inStar = (x: number, y: number, R: number) => { const a = Math.abs(x), b = Math.abs(y); return Math.max(a, b) < R * 0.71 || a + b < R; };
const G = 38;
for (let x = -G; x <= G; x++) for (let y = -G; y <= G; y++) {
  const d = Math.hypot(x, y), sx = (x - y) * S, sy = (x + y) * S * 0.5; if (Math.abs(sx) > 1010 || sy < -640 || sy > 580) continue;
  const road = (d >= R0 && d < R1) || (d >= R1 && (Math.abs(x) < 4.5 || Math.abs(y) < 4.5));
  if (d < R0) { const s = inStar(x, y, 9), s2 = inStar(x, y, 6.2); add(x, y, 0, s2 ? '#e8c98a' : s ? ((x + y) % 2 ? '#4fae72' : '#5cbc7e') : '#c98f5a'); if (d > R0 - 1) add(x, y, 0.35, (Math.round(Math.atan2(y, x) * 9) & 1) ? '#f5f1e6' : '#e0564a', {s: 1}); continue; }
  if (road) { const a = Math.atan2(y, x) / TAU * 36, dash = d < R1 ? Math.abs(d - 13.4) < 0.55 && (Math.floor(a + 100) % 2 === 0) : (Math.abs(x) < 0.6 || Math.abs(y) < 0.6) && Math.floor(d / 2) % 2 === 0; add(x, y, -0.25, dash ? '#f3e6bd' : (x * 7 + y * 3) % 5 ? '#4a4f72' : '#444968'); continue; }
  add(x, y, 0, d < R1 + 1.6 || Math.abs(Math.abs(x) - 5) < 0.6 || Math.abs(Math.abs(y) - 5) < 0.6 ? '#d9d2c4' : (x * 13 + y * 7) % 4 ? '#3f9a78' : '#4aa884');
}
const bld = (bx: number, by: number, w: number, d: number, h: number, c: string, roof: string, dome = false) => { for (let x = 0; x < w; x++) for (let y = 0; y < d; y++) for (let z = 1; z <= h; z++) { const e = x === w - 1 || y === d - 1; if (!e && z < h) continue; const win = e && z > 1 && z < h && z % 2 === 0 && ((x === w - 1 && y % 2 === 1 && y < d - 1) || (y === d - 1 && x % 2 === 1 && x < w - 1)); add(bx + x, by + y, z, win ? '#ffcf6a' : z === h ? roof : c, win ? {g: 1, p: r()} : {}); } if (dome) for (let z = 0; z < 5; z++) { const q = [2.6, 2.6, 2.1, 1.2, 0.4][z], cx = bx + (w - 1) / 2, cy = by + (d - 1) / 2; for (let x = -3; x <= 3; x++) for (let y = -3; y <= 3; y++) if (Math.hypot(x, y) <= q) add(cx + x, cy + y, h + 1 + z, '#39b0a4'); if (z === 4) { add(cx, cy, h + 6, '#ffd66e'); } } };
bld(-24, -22, 9, 7, 6, '#e8a07a', '#c9604a'); bld(-14, -25, 6, 6, 9, '#f0d29a', '#b8863f'); bld(8, -25, 7, 8, 7, '#fff1da', '#e0c69a', true); bld(18, -23, 3, 3, 14, '#fff1da', '#39b0a4'); bld(23, -20, 7, 6, 5, '#9a8ad0', '#6f5fae');
bld(-27, -10, 7, 5, 7, '#7fb8d8', '#4f8ab0'); bld(-27, 8, 7, 7, 4, '#f3b8a0', '#c9604a'); bld(-20, 20, 6, 5, 3, '#f0d29a', '#b8863f'); bld(21, 8, 6, 6, 3, '#e8a07a', '#8f4a3a'); bld(8, 21, 6, 5, 3, '#a8d0a0', '#5f9a68');
const tree = (x: number, y: number, k = 0) => { add(x, y, 1, '#8a5a3a'); add(x, y, 2, '#8a5a3a'); if (k) { for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1], [2, 0], [-2, 0], [0, 2], [0, -2]]) add(x + a, y + b, Math.abs(a + b) > 1 ? 3.6 : 4.2, '#46b07a'); add(x, y, 3, '#8a5a3a'); add(x, y, 4.4, '#5cc890'); } else for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (let c = 0; c < 2; c++) if (Math.abs(a) + Math.abs(b) < 2 + (c ? 0 : 1)) add(x + a, y + b, 3 + c, c ? '#7fd09a' : '#58b880'); };
[[-20, 12, 1], [-9, -19, 0], [-19, -9, 0], [19, -10, 1], [10, 18, 0], [18, 10, 0], [-10, 19, 0], [-13, 24, 1], [25, 19, 1], [19, 21, 0], [-19, 6.0, 0], [6.6, -17, 0]].forEach(([x, y, k]) => tree(Math.round(x), Math.round(y), k));
for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU + TAU / 16, x = Math.round(Math.cos(a) * 7), y = Math.round(Math.sin(a) * 7); add(x, y, 1, '#e0564a'); add(x, y, 2, '#ffe08a', {g: 1, p: i / 8, s: 0.72}); }
// monumen: bulan sabit voxel berdiri
const MOON: V[] = []; for (let a = -6; a <= 6; a++) for (let b = -6; b <= 6; b++) if (Math.hypot(a, b) < 6 && Math.hypot(a - 2.1, b - 1.1) > 4.7) MOON.push({x: a * 0.62, y: -a * 0.62, z: b * 0.88 + 9.6, c: b > 2 ? '#ffe9a0' : '#ffcf4f', s: 0.9});
for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) { add(a, b, 1, '#fff6e4'); if (Math.abs(a) < 2 && Math.abs(b) < 2) add(a, b, 2, '#f0dfc0'); } add(0, 0, 3, '#e8b84a');
const CAR = [['#ff6b5a', 13.0, 0], ['#4fc3e8', 12.6, 1], ['#ffd34f', 15.4, 0], ['#ffffff', 13.2, 2], ['#a884f0', 15.6, 1], ['#66d08a', 15.2, 2]] as const;

export const M399VoxelRoundabout: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d')!; g.setTransform(2, 0, 0, 2, 0, 0); const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#1d2350'); bg.addColorStop(1, '#2f6a66'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    const dyn: V[] = [], lights: number[][] = [];
    const bob = wave(t, 2) * 0.35, spin = Math.cos(TAU * t); for (const m of MOON) { const a = m.x / 0.62; dyn.push({...m, x: a * 0.62 * spin + 0, y: -a * 0.62 * spin, z: m.z + bob, p: 0, g: 0}); }
    CAR.forEach(([c, R, k], i) => { // jejari luar bergerak lebih perlahan: pusingan integer
      const lane = R > 14 ? 1 : 2, n = R > 14 ? [2, 4, 5].indexOf(i) / 3 : [0, 1, 3].indexOf(i) / 3, a = -TAU * (t * lane + n), q = 0.86; const ux = Math.sin(a), uy = -Math.cos(a), vx = Math.cos(a), vy = Math.sin(a), px = Math.cos(a) * R, py = Math.sin(a) * R;
      const L = k === 1 ? 3 : 2, put = (u: number, v: number, z: number, col: string, s = q) => dyn.push({x: px + ux * u * q + vx * v * q, y: py + uy * u * q + vy * v * q, z, c: col, s});
      for (let u = -L; u <= L; u++) for (let v = -1; v <= 1; v++) { put(u, v, 0.95, Math.abs(u) === L - 0 && v ? (u > 0 ? '#fff3b0' : '#ff5a4a') : c); if (k === 1 ? u < 2 : Math.abs(u) < 2) put(u, v, 1.8, (k === 1 ? u === 1 : true) ? '#bfe6f5' : c); if (k === 1 ? u < 2 : Math.abs(u) < 2) put(u, v, 2.5, k === 2 ? '#f3c93f' : c, q); }
      for (const u of [-L + 0.6, L - 0.6]) for (const v of [-1.15, 1.15]) put(u, v, 0.35, '#1c1c30', 0.7); lights.push([px + ux * (L + 1.6) * q, py + uy * (L + 1.6) * q]); });
    const all = [...st, ...dyn].sort((a, b) => a.x + a.y + a.z * 0.9 - (b.x + b.y + b.z * 0.9));
    const glow: number[][] = [];
    let lit = false; const drawLights = () => { for (const [x, y] of lights) { const X = OX + (x - y) * S, Y = OY + (x + y) * S * 0.5 - 4, q = g.createRadialGradient(X, Y, 0, X, Y, 64); q.addColorStop(0, 'rgba(255,226,140,0.3)'); q.addColorStop(1, 'rgba(255,240,170,0)'); g.fillStyle = q; g.save(); g.translate(X, Y); g.scale(1, 0.5); g.translate(-X, -Y); g.fillRect(X - 64, Y - 64, 128, 128); g.restore(); } };
    for (const v of all) {
      const s = S * (v.s ?? 1), X = OX + (v.x - v.y) * S, Y = OY + (v.x + v.y) * S * 0.5 - v.z * S * 1.08; if (X < -40 || X > W + 40 || Y < -60 || Y > H + 60) continue;
      const c = tone(v.c), h = s * 1.1, o = 0.7; void o; void lit;
      g.fillStyle = c[0]; g.beginPath(); g.moveTo(X, Y - s * 0.5); g.lineTo(X + s + 0.4, Y); g.lineTo(X, Y + s * 0.5 + 0.3); g.lineTo(X - s - 0.4, Y); g.fill(); g.fillStyle = c[1]; g.beginPath(); g.moveTo(X - s - 0.4, Y); g.lineTo(X, Y + s * 0.5); g.lineTo(X, Y + s * 0.5 + h + 0.5); g.lineTo(X - s - 0.4, Y + h + 0.4); g.fill(); g.fillStyle = c[2]; g.beginPath(); g.moveTo(X + s + 0.4, Y); g.lineTo(X, Y + s * 0.5); g.lineTo(X, Y + s * 0.5 + h + 0.5); g.lineTo(X + s + 0.4, Y + h + 0.4); g.fill();
      if (v.g) glow.push([X, Y + s * 0.5, v.p ?? 0]);
    } lit = true;
    g.globalCompositeOperation = 'lighter'; drawLights(); for (const [X, Y, p] of glow) { const k = 0.2 + 0.1 * wave(t, 2, p), q = g.createRadialGradient(X, Y, 0, X, Y, 34); q.addColorStop(0, `rgba(255,196,96,${k})`); q.addColorStop(1, 'rgba(255,180,80,0)'); g.fillStyle = q; g.fillRect(X - 34, Y - 34, 68, 68); }
    const mq = g.createRadialGradient(OX, OY - 200, 0, OX, OY - 200, 250); mq.addColorStop(0, `rgba(255,220,130,${0.13 + 0.03 * wave(t, 2)})`); mq.addColorStop(1, 'rgba(255,210,120,0)'); g.fillStyle = mq; g.fillRect(OX - 250, OY - 450, 500, 500); g.globalCompositeOperation = 'source-over';
    const vg = g.createRadialGradient(OX, OY, 480, OX, OY, 1150); vg.addColorStop(0, 'rgba(16,18,52,0)'); vg.addColorStop(1, 'rgba(16,18,52,0.72)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
  }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
