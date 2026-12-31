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

/** Peta kontur lembah: garis ketinggian merebak keluar dari kubus kecil bercahaya di dasar lembah. */
const GX = 193, GY = 109, ST = 10, CX = 1190, CY = 560, NL = 17;
const FLD = (() => { const r = mulberry32(64), B = Array.from({length: 26}, () => { const a = r() * TAU, d = 260 + r() * 820; return {x: CX + Math.cos(a) * d * 1.25, y: CY + Math.sin(a) * d * 0.8, s: 90 + r() * 190, h: 0.35 + r() * 0.95}; }); const f = new Float32Array(GX * GY); for (let j = 0; j < GY; j++) for (let i = 0; i < GX; i++) { const x = i * ST, y = j * ST; let v = Math.min(1.5, Math.hypot((x - CX) / 1.15, y - CY) / 620); for (const b of B) v += b.h * Math.exp(-((x - b.x) ** 2 + (y - b.y) ** 2) / (2 * b.s * b.s)); const wad = Math.abs(y - (CY + 150 * Math.sin((x - CX) / 330) + (x - CX) * 0.12)); v -= 0.62 * Math.exp(-((wad / 90) ** 2)) * Math.min(1, Math.hypot(x - CX, y - CY) / 300); f[j * GX + i] = v; } return f; })();
const FMAX = 2.6;

export const K133TopoValley: React.FC = () => {
  const t = fr(useT() + 0.45);
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = rad(c, CX, CY, 1350, [0, '#1f5a4c'], [0.5, '#12403a'], [1, '#08231f']); c.fillRect(0, 0, W, H);
    // isian tona mengikut ketinggian
    for (let j = 0; j < GY - 1; j += 2) for (let i = 0; i < GX - 1; i += 2) { const v = FLD[j * GX + i], w = pulse(t * 3, fr(v / FMAX * 2), 0.16); c.fillStyle = `rgba(236,214,150,${Math.max(0, 0.02 + v * 0.045) + 0.05 * w})`; c.fillRect(i * ST - 10, j * ST - 10, 20.4, 20.4); }
    c.strokeStyle = 'rgba(240,226,180,0.07)'; c.lineWidth = 1.5; for (let i = 0; i < 16; i++) { c.beginPath(); c.moveTo(i * 120 + 30, 0); c.lineTo(i * 120 + 30, H); c.moveTo(0, i * 120 + 30); c.lineTo(W, i * 120 + 30); c.stroke(); }
    // marching squares; aras bergerak satu selang sekitaran
    c.lineCap = 'round';
    for (let l = -2; l < NL * 2; l++) {
      const q = (l + 2 * t) / (NL * 2); if (q <= 0) continue; const L = q * FMAX - 0.12, major = false, o = Math.min(1, q * 9) * (1 - Math.max(0, q - 0.8) * 5.4); if (o <= 0) continue; const hot = pulse(q * 1 - t * 1, 0.02, 0.09), bold = (l % 2) === 0; void major;
      c.beginPath(); for (let j = 0; j < GY - 1; j++) for (let i = 0; i < GX - 1; i++) { const a = FLD[j * GX + i], b = FLD[j * GX + i + 1], d = FLD[(j + 1) * GX + i + 1], e = FLD[(j + 1) * GX + i], k = (a > L ? 1 : 0) | (b > L ? 2 : 0) | (d > L ? 4 : 0) | (e > L ? 8 : 0); if (k === 0 || k === 15) continue; const x = i * ST, y = j * ST, T = [x + (ST * (L - a)) / (b - a), y], R = [x + ST, y + (ST * (L - b)) / (d - b)], Bt = [x + (ST * (L - e)) / (d - e), y + ST], Lf = [x, y + (ST * (L - a)) / (e - a)]; const s = (p: number[], n: number[]) => { c.moveTo(p[0], p[1]); c.lineTo(n[0], n[1]); }; if (k === 1 || k === 14) s(Lf, T); else if (k === 2 || k === 13) s(T, R); else if (k === 3 || k === 12) s(Lf, R); else if (k === 4 || k === 11) s(R, Bt); else if (k === 6 || k === 9) s(T, Bt); else if (k === 7 || k === 8) s(Lf, Bt); else if (k === 5) { s(Lf, T); s(R, Bt); } else { s(T, R); s(Lf, Bt); } }
      const g = Math.min(1, hot); c.strokeStyle = `rgba(${Math.round(214 + 41 * g)},${Math.round(204 + 20 * g)},${Math.round(164 - 40 * g)},${(0.42 + 0.55 * g) * o})`; void bold; c.lineWidth = 1.8 + 1.8 * g; c.stroke();
    }
    // laluan bercahaya sepanjang lembah
    c.setLineDash([12, 16]); c.lineDashOffset = -28 * 5 * t; c.strokeStyle = 'rgba(255,214,120,0.9)'; c.lineWidth = 5; for (const s of [-1, 1]) { c.beginPath(); for (let d = 70; d < 1250; d += 14) { const x = CX + s * d, y = CY + 150 * Math.sin((x - CX) / 330) + (x - CX) * 0.12; d === 70 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke(); } c.setLineDash([]);
    for (const [dx, k] of [[350, 0.1], [-360, 0.4], [610, 0.7]]) { const x = CX + dx, y = CY + 150 * Math.sin(dx / 330) + dx * 0.12, u = fr(2 * t + k); c.strokeStyle = `rgba(255,214,120,${0.8 * (1 - u)})`; c.lineWidth = 4; c.beginPath(); c.arc(x, y, 12 + 44 * u, 0, TAU); c.stroke(); c.fillStyle = '#ffe9ad'; c.beginPath(); c.arc(x, y, 11, 0, TAU); c.fill(); c.fillStyle = '#12403a'; c.beginPath(); c.arc(x, y, 5, 0, TAU); c.fill(); }
    // kubus di dasar lembah
    c.fillStyle = rad(c, CX, CY, 250, [0, `rgba(255,220,140,${0.62 + 0.14 * wave(t, 2)})`], [1, 'rgba(255,214,120,0)']); c.fillRect(CX - 260, CY - 260, 520, 520);
    c.save(); c.translate(CX, CY); poly(c, 'rgba(0,0,0,0.4)', [-50, 32], [6, 62], [110, 22], [54, -4]); poly(c, '#0f0e12', [-50, -30], [0, -6], [0, 54], [-50, 28]); poly(c, '#25222a', [0, -6], [50, -30], [50, 28], [0, 54]); poly(c, '#3a3640', [-50, -30], [0, -54], [50, -30], [0, -6]); poly(c, '#f0c25e', [-50, -16], [0, 8], [0, 18], [-50, -6]); poly(c, '#ffdf92', [0, 8], [50, -16], [50, -6], [0, 18]); poly(c, '#e2b04e', [14, 24], [26, 18], [26, 40], [14, 46]); c.restore();
    // kompas ringkas
    c.save(); c.translate(190, 880); c.strokeStyle = 'rgba(240,226,180,0.8)'; c.lineWidth = 3; c.beginPath(); c.arc(0, 0, 74, 0, TAU); c.stroke(); c.beginPath(); c.arc(0, 0, 62, 0, TAU); c.stroke(); for (let i = 0; i < 24; i++) { c.save(); c.rotate((i / 24) * TAU); c.beginPath(); c.moveTo(0, -74); c.lineTo(0, i % 6 ? -66 : -84); c.stroke(); c.restore(); } c.rotate(0.12 * wave(t, 1) + 0.06 * wave(t, 3)); poly(c, '#ffd678', [0, -56], [13, 0], [-13, 0]); poly(c, '#d8cfa6', [0, 56], [13, 0], [-13, 0]); c.fillStyle = '#12403a'; c.beginPath(); c.arc(0, 0, 6, 0, TAU); c.fill(); c.restore();
    c.fillStyle = lin(c, 0, 0, 760, 0, [0, 'rgba(6,28,25,0.72)'], [1, 'rgba(6,28,25,0)']); c.fillRect(0, 0, 760, H);
  }} /></AbsoluteFill>;
};
