import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const Cv: React.FC<{t: number; draw: (c: CanvasRenderingContext2D, t: number) => void}> = ({t, draw}) => {
  const ref = useRef<HTMLCanvasElement>(null), d = typeof window === 'undefined' ? 1 : window.devicePixelRatio || 1;
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, W, H); draw(c, t);
  });
  return <canvas ref={ref} width={W * d} height={H * d} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};

const TRK = (() => { const r = mulberry32(31), o: {x: number; y: number; z: number; c: number; k: number; s: number}[][] = []; for (let v = 0; v < 3; v++) { const q: {x: number; y: number; z: number; c: number; k: number; s: number}[] = []; const br = (x: number, y: number, z: number, a: number, e: number, L: number, d: number) => { const n = Math.round(L / (d ? 0.06 : 0.05)); for (let i = 0; i < n; i++) { const u = i / n, b = 0.12 * Math.sin(u * 5 + a * 3); q.push({x: x + Math.cos(a) * Math.cos(e) * L * u + b * 0.3, y: y + Math.sin(e) * L * u, z: z + Math.sin(a) * Math.cos(e) * L * u, c: r(), k: 1 + Math.floor(r() * 4), s: d ? 1 : 1.25}); } if (d < 3) for (let i = 0; i < (d ? 4 : 7); i++) { const u = d ? 0.45 + r() * 0.55 : 0.55 + (i / 6) * 0.45; br(x + Math.cos(a) * Math.cos(e) * L * u, y + Math.sin(e) * L * u, z + Math.sin(a) * Math.cos(e) * L * u, d ? a + (r() - 0.5) * 1.7 : (i / 6) * TAU + r() * 0.6, d ? e - 0.1 + (r() - 0.4) * 0.6 : 0.5 + r() * 0.5, L * (d ? 0.56 : 0.5), d + 1); } }; br(0, 0, 0, 0, Math.PI / 2, 2.6, 0); o.push(q); } return o; })();
const draw = (c: CanvasRenderingContext2D, t: number) => {
  let g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#050a22'); g.addColorStop(0.5, '#14265a'); g.addColorStop(0.58, '#3a4a86'); g.addColorStop(0.6, '#1c2a55'); g.addColorStop(1, '#0a1230'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const VY = 620, F = 900; g = c.createRadialGradient(960, VY - 20, 0, 960, VY - 20, 620); g.addColorStop(0, 'rgba(255,226,160,.75)'); g.addColorStop(0.3, 'rgba(230,180,130,.28)'); g.addColorStop(1, 'rgba(120,140,220,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const SP = 3, N = 11, off = mod(t * 3) * SP; const L: {z: number; s: number; i: number}[] = []; for (let i = 0; i < N; i++) for (const s of [-1, 1]) L.push({z: i * SP - off + 2.2, s, i}); L.sort((a, b) => b.z - a.z);
  c.fillStyle = 'rgba(255,214,140,.12)'; c.beginPath(); c.moveTo(930, VY); c.lineTo(990, VY); c.lineTo(1700, H); c.lineTo(220, H); c.fill();
  for (let i = 0; i < 22; i++) { const z = (i + 1 - mod(t * 6)) * 1.5 + 0.6, y = VY + (1.5 * F) / z; if (y > H + 20) continue; c.fillStyle = `rgba(200,214,255,${0.24 * cl(2 / z + 0.15)})`; c.fillRect(960 - (1.9 * F) / z, y, (3.8 * F) / z, Math.max(1, 26 / z)); }
  c.globalCompositeOperation = 'lighter';
  for (const q of L) { if (q.z < 0.9) continue; const fog = cl((33 - q.z) / 9) * ss(0.9, 2, q.z), T = TRK[mod((q.s > 0 ? 1 : 2) / 3) * 3 | 0], X0 = q.s * 2.75, st = q.z > 20 ? 4 : q.z > 12 ? 2 : 1; for (let i = 0; i < T.length; i += st) { const p = T[i], z = q.z + p.z * 1; if (z < 0.5) continue; const x = 960 + ((X0 + p.x * q.s) * F) / z, y = VY + ((1.5 - p.y) * F) / z; if (x < -20 || x > W + 20 || y < -20) continue; const b = 0.45 + 0.55 * (0.5 + 0.5 * wave(t, p.k, p.c)), r = Math.max(0.9, ((p.s * 9.5) / z) * (0.8 + 0.4 * b)) * (st > 1 ? 1.3 : 1); c.fillStyle = p.c > 0.86 ? `rgba(160,205,255,${b * fog})` : `rgba(255,${190 + Math.round(40 * p.c)},${110 + Math.round(70 * p.c)},${b * fog})`; if (r < 2.2) c.fillRect(x - r, y - r, r * 2, r * 2); else { c.globalAlpha = 0.22; c.beginPath(); c.arc(x, y, r * 2.6, 0, TAU); c.fill(); c.globalAlpha = 1; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
      if (i % 9 === 0) { const yr = VY + ((1.5 + p.y * 0.9) * F) / z; if (yr < H) { c.globalAlpha = 0.22; c.fillRect(x - r * 2.2, yr - r * 0.5, r * 4.4, r); c.globalAlpha = 1; } } } }
  rg(8, 120, (r, i) => { const p = mod(r() + t * (1 + (i % 2))), x = r() * W + 30 * wave(t, 1, r()); c.fillStyle = `rgba(255,250,240,${0.25 + 0.4 * r()})`; c.beginPath(); c.arc(x, p * 1120 - 20, 1.6 + r() * 4, 0, TAU); c.fill(); return 0; }); c.globalCompositeOperation = 'source-over';
};
export const X0166IlluminatedAvenue: React.FC = () => {
  const t = useT();

  return <AbsoluteFill style={{background: '#0a1230'}}><Cv t={t} draw={draw} /></AbsoluteFill>;
};
