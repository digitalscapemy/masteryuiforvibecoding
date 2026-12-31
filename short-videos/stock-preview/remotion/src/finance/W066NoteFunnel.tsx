import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Corong angin gelap menyedut wang kertas generik; setiap helai diunjur 3D dengan bengkokan. Canvas deterministik. */
const r = mulberry32(166), CX = 960, N = 250;
const NT = Array.from({length: N}, () => ({a: r() * TAU, h: r(), k: 2 + Math.floor(r() * 3), n: 1, tx: r() * TAU, ty: r() * TAU, tk: 2 + Math.floor(r() * 4), s: 0.7 + r() * 0.6, c: Math.floor(r() * 3), j: 0.8 + r() * 0.5}));
const DU = Array.from({length: 900}, () => ({a: r() * TAU, h: r(), k: 3 + Math.floor(r() * 4), j: 0.7 + r() * 0.7, s: 0.8 + r() * 2.4}));
const COL = [[126, 168, 122], [160, 192, 140], [98, 140, 108]];
const rad = (h: number) => 60 + 640 * h ** 1.7 + 40 * h, axis = (h: number, t: number) => CX + 90 * Math.sin(TAU * (t + h * 0.55)) * (0.35 + h) - 40;
export const W066NoteFunnel: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0);
    const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#20282e'); bg.addColorStop(0.55, '#4c5c60'); bg.addColorStop(0.83, '#8d9a90'); bg.addColorStop(0.84, '#39423c'); bg.addColorStop(1, '#1a201d'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 16; i++) { const x = ((i * 173 + t * 2080 * (1 + (i % 2))) % 2080) - 80, y = 40 + (i * 71) % 170, R = 190 + (i * 37) % 130, G = g.createRadialGradient(x, y, 0, x, y, R); G.addColorStop(0, 'rgba(24,30,35,.62)'); G.addColorStop(1, 'rgba(24,30,35,0)'); g.fillStyle = G; g.fillRect(x - R, y - R, R * 2, R * 2); }
    g.fillStyle = '#2a322d'; for (let i = 0; i < 26; i++) { const x = i * 78, h = 24 + (i * 53) % 60; g.fillRect(x, 906 - h, 52, h); }
    const Y = (h: number) => 950 - h * 900;
    for (let i = 0; i < 44; i++) { const h = i / 43, x = axis(h, t), R = rad(h); g.beginPath(); g.ellipse(x, Y(h), R, R * 0.2, 0, 0, TAU); g.fillStyle = `rgba(52,62,66,${0.11 + 0.05 * (1 - h)})`; g.fill(); }
    for (let i = 0; i < 26; i++) { const h = 0.03 + i / 27, x = axis(h, t), R = rad(h), a = t * TAU * 5 + i * 1.7; g.beginPath(); g.ellipse(x, Y(h), R, R * 0.2, 0, a, a + 1.6 + (i % 3) * 0.5); g.strokeStyle = `rgba(214,226,222,${0.1 + 0.1 * (i % 3)})`; g.lineWidth = 3 + (i % 4) * 2; g.stroke(); }
    const D = (front: boolean) => { g.fillStyle = front ? 'rgba(226,234,226,.6)' : 'rgba(40,48,50,.5)'; for (const d of DU) { const h = (d.h + t) % 1, a = d.a + t * TAU * d.k; if (Math.sin(a) > 0 !== front) continue; const R = rad(h) * d.j; g.fillRect(axis(h, t) + Math.cos(a) * R, Y(h) + Math.sin(a) * R * 0.2, d.s, d.s); } };
    const S = (front: boolean) => NT.map((n) => { const h = (n.h + t * n.n) % 1, a = n.a + t * TAU * n.k, R = rad(h) * n.j; return {n, h, z: Math.sin(a), x: axis(h, t) + Math.cos(a) * R, y: Y(h) + Math.sin(a) * R * 0.2}; }).filter((q) => q.z > 0 === front).sort((a, b) => a.z - b.z).forEach((q) => {
      const n = q.n, A = n.tx + t * TAU * n.tk, B = n.ty + t * TAU * (n.tk + 1), s = (0.62 + 0.38 * q.z) * n.s * (0.55 + 0.75 * q.h) * Math.min(1, q.h * 9, (1 - q.h) * 9), w = 62 * s, hh = 29 * s;
      const P = (u: number, v: number) => { const X = u * w, Yy = v * hh, Z = 16 * s * Math.sin(u * 2.4 + A), x1 = X * Math.cos(A) + Z * Math.sin(A), z1 = -X * Math.sin(A) + Z * Math.cos(A), y1 = Yy * Math.cos(B) - z1 * Math.sin(B), z2 = Yy * Math.sin(B) + z1 * Math.cos(B), k = 1 + z2 / 700; return [q.x + x1 * k, q.y + y1 * k]; };
      const li = 0.55 + 0.45 * Math.abs(Math.cos(A) * Math.cos(B)), dk = q.z > 0 ? 1 : 0.6, c = COL[n.c].map((v) => Math.round(v * li * dk * 1.12)), U = [-1, -0.5, 0, 0.5, 1];
      const quad = (m: number, col: string) => { g.beginPath(); U.forEach((u, i) => { const p = P(u * m, -m); i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); }); [...U].reverse().forEach((u) => { const p = P(u * m, m); g.lineTo(p[0], p[1]); }); g.closePath(); g.fillStyle = col; g.fill(); };
      quad(1, `rgb(${c})`); quad(0.8, `rgb(${c.map((v) => Math.round(v * 0.8))})`); quad(0.7, `rgb(${c})`); const o = P(0, 0); g.beginPath(); g.ellipse(o[0], o[1], hh * 0.42 * Math.abs(Math.cos(A)) + 1, hh * 0.42 * Math.abs(Math.cos(B)) + 1, 0, 0, TAU); g.fillStyle = `rgb(${c.map((v) => Math.round(v * 0.72))})`; g.fill();
    });
    D(false); S(false); for (let i = 0; i < 30; i++) { const h = i / 29, x = axis(h, t), R = rad(h) * 0.72; g.beginPath(); g.ellipse(x, Y(h), R, R * 0.17, 0, 0, TAU); g.fillStyle = 'rgba(66,78,80,.13)'; g.fill(); } S(true); D(true);
    for (let i = 0; i < 15; i++) { const u = (t * 2 + i / 15) % 1, a = i * 2.4, x = axis(0, t) + Math.cos(a) * (60 + 330 * u), y = 960 - 40 * u, R = 40 + 90 * u, G = g.createRadialGradient(x, y, 0, x, y, R); G.addColorStop(0, `rgba(150,158,144,${0.4 * (1 - u)})`); G.addColorStop(1, 'rgba(150,158,144,0)'); g.fillStyle = G; g.fillRect(x - R, y - R, R * 2, R * 2); }
  }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
