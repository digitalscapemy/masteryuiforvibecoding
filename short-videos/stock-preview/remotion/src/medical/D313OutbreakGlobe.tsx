import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Glob titik (canvas): benua prosedural, pusat wabak berdenyut, lengkung penularan melompat antara pusat. */
const r = mulberry32(313), CX = 1290, CY = 560, R = 430, TL = 0.36;
const bl = Array.from({length: 17}, () => { const a = r() * TAU, y = (r() - 0.45) * 1.5, q = Math.sqrt(Math.max(0, 1 - y * y)); return {p: [Math.cos(a) * q, y, Math.sin(a) * q], s: 0.16 + r() * 0.34}; });
const land = (p: number[]) => bl.reduce((m, b) => { const d = Math.hypot(p[0] - b.p[0], p[1] - b.p[1], p[2] - b.p[2]); return m + Math.exp(-((d / b.s) ** 2)); }, 0) + 0.13 * Math.sin(p[0] * 13) * Math.sin(p[1] * 17 + 1) + 0.1 * Math.sin(p[2] * 21) > 0.5;
const PTS = Array.from({length: 9000}, (_, i) => { const y = 1 - (2 * (i + 0.5)) / 9000, a = i * 2.39996323, q = Math.sqrt(1 - y * y); return [Math.cos(a) * q, y, Math.sin(a) * q]; }).map((p) => ({p, l: land(p)})).filter((o, i) => o.l || i % 5 === 0);
const LP = PTS.filter((o) => o.l), HUB: {p: number[]; f: number}[] = [];
for (let i = 0; i < 4000 && HUB.length < 13; i++) { const c = LP[Math.floor(r() * LP.length)].p; if (Math.abs(c[1]) < 0.72 && !HUB.some((h) => Math.hypot(h.p[0] - c[0], h.p[1] - c[1], h.p[2] - c[2]) < 0.52)) HUB.push({p: c, f: r()}); }
const ARC = HUB.flatMap((h, i) => HUB.map((g, j) => ({i, j, d: Math.hypot(h.p[0] - g.p[0], h.p[1] - g.p[1], h.p[2] - g.p[2])})).filter((o) => o.j !== i && o.d < 1.35).sort((a, b) => a.d - b.d).slice(1, 3)).map((o) => ({...o, f: r()}));
const c1 = Math.cos(TL), s1 = Math.sin(TL);
const STAR = Array.from({length: 240}, () => [r() * W, r() * H, 0.6 + r() * 1.9, r()]);

export const D313OutbreakGlobe: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0);
    const ca = Math.cos(t * TAU), sa = Math.sin(t * TAU), pr = (p: number[], k = 1) => { const x = p[0] * ca + p[2] * sa, z = -p[0] * sa + p[2] * ca; return [CX + x * R * k, CY + (p[1] * c1 - z * s1) * R * k, p[1] * s1 + z * c1]; };
    let b: CanvasGradient = g.createRadialGradient(CX, CY, 0, CX, CY, 1300); b.addColorStop(0, '#2a1608'); b.addColorStop(0.5, '#100b10'); b.addColorStop(1, '#050409'); g.fillStyle = b; g.fillRect(0, 0, W, H);
    STAR.forEach(([x, y, s, p]) => { g.globalAlpha = 0.35 + 0.3 * wave(t, 2, p); g.fillStyle = '#ffe9c9'; g.beginPath(); g.arc(x, y, s, 0, TAU); g.fill(); }); g.globalAlpha = 1;
    b = g.createRadialGradient(CX, CY, R * 0.9, CX, CY, R * 1.32); b.addColorStop(0, 'rgba(255,150,50,.38)'); b.addColorStop(1, 'rgba(255,150,50,0)'); g.fillStyle = b; g.fillRect(CX - 700, CY - 700, 1400, 1400);
    b = g.createRadialGradient(CX - 150, CY - 170, 20, CX, CY, R); b.addColorStop(0, '#4a2a12'); b.addColorStop(0.7, '#1d1110'); b.addColorStop(1, '#0c080b'); g.fillStyle = b; g.beginPath(); g.arc(CX, CY, R, 0, TAU); g.fill();
    const HP = HUB.map((h) => pr(h.p));
    for (const o of PTS) {
      const q = pr(o.p); if (q[2] < 0) { if (o.l) { g.fillStyle = 'rgba(255,170,80,.07)'; g.fillRect(q[0] - 1.5, q[1] - 1.5, 3, 3); } continue; }
      let heat = 0; if (o.l) for (let i = 0; i < HUB.length; i++) { const h = HUB[i], d = Math.hypot(o.p[0] - h.p[0], o.p[1] - h.p[1], o.p[2] - h.p[2]), rad = 0.12 + 0.2 * (0.5 - 0.5 * Math.cos(TAU * (t + h.f))); heat = Math.max(heat, 1 - d / rad); }
      const l = 0.25 + 0.75 * q[2]; g.fillStyle = o.l ? (heat > 0 ? `rgba(255,${Math.round(150 - 110 * heat)},${Math.round(60 - 20 * heat)},${l})` : `rgba(255,196,112,${l * 0.8})`) : `rgba(255,190,120,${l * 0.13})`;
      g.beginPath(); g.arc(q[0], q[1], (o.l ? 3.1 + 1.8 * Math.max(0, heat) : 1.6) * (0.55 + 0.45 * q[2]), 0, TAU); g.fill();
    }
    ARC.forEach((a) => {
      const A = HUB[a.i].p, B = HUB[a.j].p, q = (t * 2 + a.f) % 1, n = 34, P = Array.from({length: n + 1}, (_, k) => { const u = k / n, v = [0, 1, 2].map((m) => A[m] * (1 - u) + B[m] * u), l = Math.hypot(v[0], v[1], v[2]); return pr(v.map((m) => m / l), 1 + 0.26 * a.d * Math.sin(Math.PI * u)); });
      for (let k = 0; k < n; k++) { const m = P[k]; if (m[2] < -0.12) continue; const u = k / n, e = q * 1.6 - u, al = e > 0 && e < 0.6 ? 1 - e / 0.6 : 0; g.strokeStyle = `rgba(255,${120 + 90 * al},${70 + 60 * al},${0.14 + 0.86 * al})`; g.lineWidth = 1.6 + 3.4 * al; g.lineCap = 'round'; g.beginPath(); g.moveTo(m[0], m[1]); g.lineTo(P[k + 1][0], P[k + 1][1]); g.stroke(); }
    });
    HP.forEach((q, i) => { if (q[2] < 0.05) return; for (let k = 0; k < 2; k++) { const u = (t * 3 + HUB[i].f + k / 2) % 1; g.strokeStyle = `rgba(255,86,60,${(1 - u) * q[2]})`; g.lineWidth = 3; g.beginPath(); g.ellipse(q[0], q[1], 8 + 44 * u, (8 + 44 * u) * (0.4 + 0.6 * q[2]), Math.atan2(q[1] - CY, q[0] - CX) + Math.PI / 2, 0, TAU); g.stroke(); } g.fillStyle = '#fff1dc'; g.beginPath(); g.arc(q[0], q[1], 6, 0, TAU); g.fill(); });
    g.strokeStyle = 'rgba(255,190,110,.45)'; g.lineWidth = 2; g.beginPath(); g.arc(CX, CY, R, 0, TAU); g.stroke();
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
