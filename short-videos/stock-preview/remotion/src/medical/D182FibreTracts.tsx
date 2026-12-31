import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Gentian putih otak (traktografi): beratus gentian berwarna ikut arah melengkung dalam bentuk otak, cahaya mengalir di dalamnya. */
const R = mulberry32(182), CX = 840, CY = 500;
type F = {p: number[][]; c: number[]; w: number; o: number; k: number}; const FB: F[] = [];
const hsl = (h: number, s: number, l: number) => { const a = s * Math.min(l, 1 - l), f = (n: number) => { const k = (n + h * 12) % 12; return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))); }; return [f(0), f(8), f(4)]; };
const bez = (P: number[][], n = 26) => Array.from({length: n + 1}, (_, i) => { const u = i / n, v = 1 - u, k = [v * v * v, 3 * v * v * u, 3 * v * u * u, u * u * u]; return [0, 1].map((d) => P.reduce((s, p, j) => s + p[d] * k[j], 0)); });
const J = (s: number) => (R() - 0.5) * s, rim = (a: number, m = 1) => { const x = Math.cos(a) * 640 * m, y = Math.sin(a) * (Math.sin(a) > 0 ? 330 : 430) * m; return [x, y - 20]; };
const add = (P: number[][], c: number[], w = 2) => FB.push({p: bez(P), c, w, o: R(), k: 1 + Math.floor(R() * 2)});
for (let i = 0; i < 130; i++) { const a = -Math.PI * (0.08 + 0.84 * R()), e = rim(a, 0.9 + R() * 0.08); add([[60 + J(60), 430], [40 + J(50), 230 + J(40)], [e[0] * 0.3 + J(70), e[1] * 0.25], e], hsl(0.6 + 0.12 * R(), 0.85, 0.58)); } // corona radiata
for (let i = 0; i < 110; i++) { const h = 40 + R() * 210; add([[-480 + J(140), 40 + J(130)], [-430 + J(80), -h - 120], [330 + J(80), -h - 130], [450 + J(130), 60 + J(130)]], hsl(0.32 + 0.09 * R(), 0.78, 0.52)); } // cingulum
for (let i = 0; i < 90; i++) add([[-330 + J(200), 0 + J(90)], [40 + J(120), -170 + J(100)], [430 + J(60), -80 + J(80)], [250 + J(150), 190 + J(90)]], hsl(0.13 + 0.05 * R(), 0.95, 0.56)); // arcuate
for (let i = 0; i < 100; i++) { const s = R() * TAU, r = 90 + R() * 170; add([[Math.cos(s) * r + J(50), -30 + Math.sin(s) * r * 0.5], [Math.cos(s + 1) * r * 1.4, -40 + Math.sin(s + 1) * r * 0.9], [Math.cos(s + 2) * r * 1.4, -40 + Math.sin(s + 2) * r * 0.9], [Math.cos(s + 2.9) * r + J(50), -30 + Math.sin(s + 2.9) * r * 0.5]], hsl(0.96 + 0.05 * R(), 0.9, 0.58)); } // kalosum
for (let i = 0; i < 120; i++) { const a = -Math.PI + R() * TAU; if (Math.sin(a) > 0.86) continue; const d = 0.16 + R() * 0.24, p = rim(a, 0.97), q = rim(a + d, 0.97), m = 0.7 + R() * 0.12; add([p, rim(a + d * 0.2, m), rim(a + d * 0.8, m), q], hsl(0.75 + 0.14 * R(), 0.75, 0.62), 1.8); } // gentian U
for (let i = 0; i < 60; i++) { const x = 250 + R() * 190, y = 250 + R() * 100; add([[100 + J(30), 270 + J(40)], [190, 220 + J(60)], [x - 40, y - 40], [x, y + J(60)]], hsl(0.48 + 0.06 * R(), 0.8, 0.55)); } // serebelum
export const D182FibreTracts: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.lineCap = 'round'; g.lineJoin = 'round';
    let q: CanvasGradient = g.createRadialGradient(CX, CY, 60, CX, CY, 1150); q.addColorStop(0, '#171a2c'); q.addColorStop(0.5, '#0b0d18'); q.addColorStop(1, '#030408'); g.fillStyle = q; g.fillRect(0, 0, W, H);
    const s = 1 + 0.012 * Math.sin(TAU * t); g.save(); g.translate(CX, CY + 6 * Math.sin(TAU * t)); g.scale(s, s);
    for (const f of FB) { const sw = (i: number, d: number) => 4 * Math.sin(TAU * (t + f.o) + i * 0.24 + d); g.beginPath(); f.p.forEach(([x, y], i) => g.lineTo(x + sw(i, 0), y + sw(i, 1.6))); g.strokeStyle = `rgba(${f.c.map((v) => Math.round(v * 0.5)).join()},0.6)`; g.lineWidth = f.w + 2.2; g.stroke(); g.strokeStyle = `rgba(${f.c.join()},0.62)`; g.lineWidth = f.w; g.stroke(); }
    g.globalCompositeOperation = 'lighter'; for (const f of FB) { const u = ((t * 3 * f.k + f.o) % 1) * 1.4 - 0.2, n = f.p.length - 1; for (let k = 0; k < 6; k++) { const v = u - k * 0.03; if (v <= 0 || v >= 1) continue; const i = Math.floor(v * n), h = v * n - i, x = f.p[i][0] + (f.p[Math.min(n, i + 1)][0] - f.p[i][0]) * h + 4 * Math.sin(TAU * (t + f.o) + i * 0.24), y = f.p[i][1] + (f.p[Math.min(n, i + 1)][1] - f.p[i][1]) * h + 4 * Math.sin(TAU * (t + f.o) + i * 0.24 + 1.6), a = (1 - k / 6) * Math.sin(Math.PI * v); g.fillStyle = `rgba(${f.c.map((c) => Math.min(255, c + 60)).join()},${0.75 * a})`; g.beginPath(); g.arc(x, y, 3.6 - k * 0.4, 0, TAU); g.fill(); if (k === 0) { g.fillStyle = `rgba(${f.c.join()},${0.2 * a})`; g.beginPath(); g.arc(x, y, 12, 0, TAU); g.fill(); } } } g.globalCompositeOperation = 'source-over'; g.restore();
    for (let i = 0; i < 40; i++) { const o = 0.2 + 0.2 * Math.sin(TAU * (2 * t + i * 0.31)); g.fillStyle = `rgba(200,210,255,${o})`; g.beginPath(); g.arc((i * 367) % W, (i * 211) % H, 1.2 + (i % 3) * 0.6, 0, TAU); g.fill(); }
  }, [t]);
  return <AbsoluteFill style={{background: '#030408'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
