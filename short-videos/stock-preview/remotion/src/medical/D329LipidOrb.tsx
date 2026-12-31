import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Stipple (canvas): nanopartikel lipid dibelah, kulit dwilapis membuka seperti bunga, untaian mRNA emas di dalam. */
const r = mulberry32(329), CX = 680, CY = 545, R = 340;
const S = Array.from({length: 5200}, (_, i) => { const y = 1 - (2 * (i + 0.5)) / 5200, a = i * 2.39996, q = Math.sqrt(1 - y * y); return {x: Math.cos(a) * q, y, z: Math.sin(a) * q, k: r(), l: r() < 0.5 ? 1 : 0.9}; });
const ST = Array.from({length: 7}, (_, s) => { const o = Array.from({length: 6}, () => r() * TAU); return Array.from({length: 240}, (_, i) => { const u = (i / 240) * TAU; return [0.5 * Math.sin(u * 2 + o[0]) + 0.24 * Math.sin(u * 5 + o[1]), 0.5 * Math.sin(u * 3 + o[2]) + 0.22 * Math.cos(u * 4 + o[3]), 0.5 * Math.cos(u * 2 + o[4]) + 0.24 * Math.sin(u * 5 + o[5])]; }).map((p) => ({p, s})); }).flat();
const BG = Array.from({length: 2600}, () => { const x = r() * W, y = r() * H; return {x, y, s: 0.8 + r() * 1.6, p: r()}; });
const SM = (u: number) => { const c = Math.max(0, Math.min(1, u)); return c * c * (3 - 2 * c); };

export const D329LipidOrb: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0);
    g.fillStyle = '#f4efe3'; g.fillRect(0, 0, W, H);
    const op = 0.28 + 0.72 * SM(0.5 - 0.5 * Math.cos(TAU * t)), an = t * TAU, ca = Math.cos(an), sa = Math.sin(an);
    g.fillStyle = '#28306b'; BG.forEach((b) => { const d = Math.hypot(b.x - CX - 60, (b.y - CY - 90) * 1.1), v = Math.exp(-(((d - 400) / 150) ** 2)); g.globalAlpha = 0.1 + 0.5 * v * (b.x + b.y > CX + CY ? 1 : 0.25); g.beginPath(); g.arc(b.x + 3 * Math.sin(TAU * (t + b.p)), b.y + 3 * Math.cos(TAU * (t + b.p)), b.s, 0, TAU); g.fill(); });
    type D = [number, number, number, number, string, number]; const A: D[] = [];
    S.forEach((p) => { // kulit: kelopak terbuka di hadapan kanan
      const x = p.x * ca + p.z * sa, z = -p.x * sa + p.z * ca, dx = 0.55, dz = 0.8, dot = x * dx + z * dz - p.y * 0.15, th = Math.acos(Math.max(-1, Math.min(1, dot))), lim = op * 1.15; if (th < lim) return;
      const near = Math.exp(-(((th - lim) / 0.16) ** 2)), k = p.l * (1 + 0.1 * near * op), lit = 0.5 - 0.35 * x - 0.45 * p.y + 0.25 * z, inn = z < 0 || false; // sisi dalam kelihatan melalui bukaan
      if (p.k < lit * 0.62 && !inn) return; A.push([x * R * k, p.y * R * k, z, 1.6 + 3 * (1 - lit) * (0.6 + 0.4 * z) + 2.6 * near, near > 0.35 ? '#c23b6b' : inn ? '#6a78c9' : '#28306b', inn ? 0.55 : 0.95]);
    });
    ST.forEach(({p, s}, i) => { const x = p[0] * ca + p[2] * sa, z = -p[0] * sa + p[2] * ca, tw = 1 + 0.05 * Math.sin(TAU * (t * 3 + i / 60)); A.push([x * R * 0.86 * tw, p[1] * R * 0.86 * tw, z * 0.86, 5.6 + 2.4 * z + (i % 8 === Math.floor(((t * 24) % 1) * 8) ? 2.4 : 0), s % 3 === 0 ? '#e09a1f' : s % 3 === 1 ? '#f0b93a' : '#b8720f', 1]); });
    A.sort((a, b) => a[2] - b[2]); A.forEach(([x, y, z, s, c, o]) => { g.globalAlpha = o * (z < 0 ? 0.65 : 1); g.fillStyle = c; g.beginPath(); g.arc(CX + x * (1 + z * 0.1), CY + y * (1 + z * 0.1), Math.max(0.6, s), 0, TAU); g.fill(); });
    // molekul lipid terapung di kanan
    for (let i = 0; i < 16; i++) { const q = (t + i * 0.0625) % 1, x = 1120 + ((i * 173) % 700), y = 80 + ((i * 331) % 920) - 60 * q, a = i + 0.5 * Math.sin(TAU * (t + i / 16)), o = Math.sin(Math.PI * q) * 0.75; g.globalAlpha = o; g.fillStyle = '#c23b6b'; for (let k = 0; k < 16; k++) { const v = k * 2.4, d = 3.1 * Math.sqrt(k); g.beginPath(); g.arc(x + Math.cos(v) * d, y + Math.sin(v) * d, 2.2, 0, TAU); g.fill(); } g.fillStyle = '#28306b'; for (const m of [-1, 1]) for (let k = 0; k < 11; k++) { const d = 18 + k * 6, wv = m * 6 + 3 * Math.sin(k * 0.8 + TAU * t * 3 + i); g.beginPath(); g.arc(x + Math.cos(a) * d - Math.sin(a) * wv, y + Math.sin(a) * d + Math.cos(a) * wv, 2, 0, TAU); g.fill(); } }
    g.globalAlpha = 1;
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
