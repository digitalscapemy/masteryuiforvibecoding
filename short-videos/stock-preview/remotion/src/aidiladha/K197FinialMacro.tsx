import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

type C = CanvasRenderingContext2D;
const Cv: React.FC<{draw: (c: C) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = r.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; draw(c); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
const lin = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: [number, string][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const rad = (c: C, x: number, y: number, r: number, ...s: [number, string][]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const poly = (c: C, f: string | CanvasGradient, ...p: number[][]) => { c.fillStyle = f; c.beginPath(); p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fill(); };
const fr = (x: number) => ((x % 1) + 1) % 1;

/** Makro: hiasan puncak bulan sabit emas dilarik, berputar perlahan memantulkan awan. */
/** Profil jejari hiasan puncak mengikut tinggi (y ke bawah). */
const PR: [number, number][] = [[-150, 0], [-146, 20], [-120, 26], [-96, 18], [-84, 34], [-72, 34], [-60, 20], [-46, 22], [-20, 74], [20, 96], [64, 74], [92, 26], [100, 24], [112, 50], [122, 50], [132, 26], [146, 30], [176, 118], [226, 158], [280, 124], [322, 40], [332, 36], [346, 72], [360, 72], [374, 44], [420, 58], [500, 118], [580, 236], [650, 420], [700, 640]];
const rad0 = (y: number) => { for (let i = 1; i < PR.length; i++) if (y <= PR[i][0]) { const [a, r] = PR[i - 1], [b, s] = PR[i], u = (y - a) / (b - a), k = (1 - Math.cos(u * Math.PI)) / 2; return r + (s - r) * k; } return 640; };
const CL = (() => { const r = mulberry32(19); return Array.from({length: 26}, () => [r(), r(), r()]); })();
const FX = 1300, FY = 420;

export const K197FinialMacro: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv draw={(c) => {
    // langit dalam dan awan kabur besar
    c.fillStyle = lin(c, 0, 0, 0, H, [0, '#1f5fae'], [0.6, '#6fb0e2'], [1, '#ffd9b4']); c.fillRect(0, 0, W, H); for (const [q, r, s] of CL) { const x = fr(q + t) * (W + 1100) - 550, y = 560 + r * 520, R = 130 + s * 260; c.save(); c.translate(x, y); c.scale(1, 0.46); c.fillStyle = rad(c, 0, -R * 0.2, R, [0, 'rgba(255,250,244,0.62)'], [0.55, 'rgba(255,238,226,0.34)'], [1, 'rgba(255,232,216,0)']); c.beginPath(); c.arc(0, 0, R, 0, TAU); c.fill(); c.restore(); }
    // bintik cahaya bokeh jauh
    for (let i = 0; i < 12; i++) { const [q, r, s] = CL[i]; c.fillStyle = `rgba(255,240,200,${0.1 + 0.08 * wave(t, 1, q)})`; c.beginPath(); c.arc(fr(q + t) * (W + 200) - 100, 90 + r * 480, 20 + s * 44, 0, TAU); c.fill(); }
    // badan emas dilukis jalur mendatar; setiap jalur ada gradasi pantulan
    c.save(); c.translate(FX, FY); const DYY = 3; for (let y = -150; y < 664; y += DYY) { const r = rad0(y), r2 = rad0(y + DYY * 2), n = Math.max(-1, Math.min(1, (r2 - r) / (DYY * 2))); if (r < 1) continue; const g = c.createLinearGradient(-r, 0, r, 0); const sky = 0.5 - n * 0.5; // muka ke atas memantul langit
      const st = 18; for (let i = 0; i <= st; i++) { const u = (i / st) * 2 - 1, a = Math.asin(u * 0.999); // sudut pantulan
        const env = 0.5 + 0.22 * Math.sin(2 * a + 0.7 + n * 2.2) + 0.17 * Math.sin(TAU * t + a * 2.6 + y * 0.011) + 0.10 * Math.sin(TAU * 2 * t - a * 4.4 + y * 0.022); const rim = Math.pow(Math.abs(u), 5); let L = env * (0.62 + 0.5 * sky) + (u < 0 ? 0.16 : -0.12) - rim * 0.34; const hot = Math.exp(-(((a + 0.62) / 0.11) ** 2)) * 0.72; L = Math.max(0, Math.min(1.2, L + hot)); const R = Math.round(74 + 190 * Math.min(1, L * 1.12)), G = Math.round(34 + 186 * Math.min(1, L * L * 1.1 + L * 0.12)), B = Math.round(14 + 150 * Math.max(0, L - 0.55) * 1.7 + 14 * L); g.addColorStop(i / st, `rgb(${Math.min(255, R)},${Math.min(250, G)},${Math.min(225, B)})`); } c.fillStyle = g; c.fillRect(-r, y, r * 2, DYY + 1); }
    // alur larik menegak yang berputar pada dua bebola
    for (const [y0, y1, N] of [[-18, 66, 18], [150, 304, 26], [430, 664, 40]]) for (let k = 0; k < N; k++) { const a = ((k + t * 2) / N) * TAU, s = Math.sin(a); if (Math.cos(a) <= 0.04) continue; const w = Math.cos(a); for (const [dx, col] of [[0, `rgba(70,28,6,${0.5 * w})`], [3.4, `rgba(255,240,180,${0.5 * w})`]] as [number, string][]) { c.strokeStyle = col; c.lineWidth = 3.4 * w + 0.6; c.beginPath(); for (let y = y0; y <= y1; y += 6) c.lineTo(rad0(y) * s + dx * w, y); c.stroke(); } }
    // manik pada gelang
    for (const [y, R, N, q] of [[117, 50, 22, 6], [353, 72, 30, 7], [-78, 34, 16, 5]]) for (let k = 0; k < N; k++) { const a = ((k + t * 2) / N) * TAU; if (Math.cos(a) <= 0) continue; const x = Math.sin(a) * R; c.fillStyle = rad(c, x - 2, y - 2, q * 1.3, [0, '#fff6c8'], [0.5, '#e9a93a'], [1, '#6e3510']); c.beginPath(); c.ellipse(x, y, q * Math.max(0.25, Math.cos(a)), q, 0, 0, TAU); c.fill(); }
    // bulan sabit tebal yang berpusing sedikit
    c.save(); c.translate(0, -262); const tw = 0.86 + 0.14 * Math.cos(TAU * t), sd = Math.sin(TAU * t) * 20; c.scale(tw, 1); const cr = (dx: number) => { c.beginPath(); c.arc(dx, 0, 116, -Math.PI / 2 + 0.52, Math.PI * 1.5 - 0.52); c.arc(dx, -30, 88, Math.PI * 1.5 - 0.62, -Math.PI / 2 + 0.62, true); c.closePath(); }; for (let i = 7; i > 0; i--) { cr((sd * i) / 7); c.fillStyle = '#7a3c10'; c.fill(); } cr(0); const cg = c.createLinearGradient(-120, -110, 120, 120), sh = 0.5 + 0.38 * Math.sin(TAU * t); cg.addColorStop(0, '#ffe08a'); cg.addColorStop(Math.max(0.02, sh - 0.14), '#d98f28'); cg.addColorStop(sh, '#fffbe2'); cg.addColorStop(Math.min(0.98, sh + 0.14), '#c67a1c'); cg.addColorStop(1, '#8a4812'); c.fillStyle = cg; c.fill(); cr(0); c.strokeStyle = 'rgba(255,246,200,0.85)'; c.lineWidth = 3.4; c.stroke(); c.restore();
    c.restore();
    // kilau bintang pada tempat panas
    for (const [x, y, p, s] of [[FX - 64, FY + 4, 0.1, 1], [FX - 104, FY + 214, 0.45, 1.3], [FX + 58, FY - 330, 0.75, 1]]) { const k = pulse(t, p, 0.09) * s; if (k < 0.02) continue; c.fillStyle = 'rgba(255,252,230,0.96)'; for (const a of [0, TAU / 4]) { c.save(); c.translate(x, y); c.rotate(a + 0.2); c.beginPath(); c.moveTo(-78 * k, 0); c.quadraticCurveTo(0, -5, 78 * k, 0); c.quadraticCurveTo(0, 5, -78 * k, 0); c.fill(); c.restore(); } c.fillStyle = rad(c, x, y, 46 * k + 1, [0, 'rgba(255,250,220,0.85)'], [1, 'rgba(255,240,190,0)']); c.beginPath(); c.arc(x, y, 46 * k + 1, 0, TAU); c.fill(); }
    c.fillStyle = rad(c, 1200, 480, 1400, [0, 'rgba(10,20,60,0)'], [0.6, 'rgba(10,20,60,0)'], [1, 'rgba(10,20,60,0.4)']); c.fillRect(0, 0, W, H);
  }} /></AbsoluteFill>;
};
