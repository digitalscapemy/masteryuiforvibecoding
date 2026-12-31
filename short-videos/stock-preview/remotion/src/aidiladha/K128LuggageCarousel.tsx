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

/** Isometrik: karusel bagasi berbentuk gelung, beg berikat reben keluar melalui tirai getah. */
const I = (x: number, y: number, z = 0) => [980 + (x - y) * 0.866, 600 + (x + y) * 0.5 - z];
const box = (c: C, x: number, y: number, z: number, w: number, d: number, h: number, a: string, l: string, r: string) => { poly(c, l, I(x, y + d, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x, y + d, z + h)); poly(c, r, I(x + w, y, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x + w, y, z + h)); poly(c, a, I(x, y, z + h), I(x + w, y, z + h), I(x + w, y + d, z + h), I(x, y + d, z + h)); };
const LX = 380, RR = 190, PL = 4 * LX + TAU * RR, WD = 82;
/** Kedudukan pada gelung stadium: s dalam 0..1, o = jarak dari garis tengah. */
const trk = (s: number, o = 0) => { let d = fr(s) * PL; const R = RR + o; if (d < 2 * LX) return [LX - d, R, Math.PI]; d -= 2 * LX; if (d < Math.PI * RR) { const a = Math.PI / 2 + d / RR; return [-LX + Math.cos(a) * R, Math.sin(a) * R, a + Math.PI / 2]; } d -= Math.PI * RR; if (d < 2 * LX) return [-LX + d, -R, 0]; d -= 2 * LX; const a = -Math.PI / 2 + d / RR; return [LX + Math.cos(a) * R, Math.sin(a) * R, a + Math.PI / 2]; };
const COL = [['#e4604e', '#b8402f', '#93301f'], ['#f2b844', '#cf9327', '#a87316'], ['#3f7fb5', '#2c608f', '#1e486e'], ['#f3ead8', '#d3c5aa', '#b1a186'], ['#7d5aa6', '#5f4085', '#472c67'], ['#e98a5b', '#c4663a', '#9c4b25']];
const BAG = (() => { const r = mulberry32(23), d = Array.from({length: 7}, (_, i) => ({k: [0, 1, 2, 3, 4, 5, 2][i], l: 100 + r() * 34, w: 60 + r() * 12, h: 50 + r() * 56, up: i % 3 === 2})); return Array.from({length: 14}, (_, i) => ({...d[i % 7], s: i / 14})); })();

export const K128LuggageCarousel: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = lin(c, 0, 0, W, H, [0, '#d4f0ea'], [0.6, '#a5dcd3'], [1, '#6fbdb4']); c.fillRect(0, 0, W, H);
    for (let i = -10; i < 11; i++) for (let j = -10; j < 11; j++) if ((i + j) & 1) poly(c, 'rgba(255,255,255,0.2)', I(i * 160, j * 160), I(i * 160 + 160, j * 160), I(i * 160 + 160, j * 160 + 160), I(i * 160, j * 160 + 160));
    const loop = (o: number, z: number) => Array.from({length: 97}, (_, i) => { const [x, y] = trk(i / 96, o); return I(x, y, z); });
    poly(c, 'rgba(14,82,86,0.2)', ...loop(WD + 44, -26));
    // badan karusel
    for (let z = 0; z < 56; z += 4) poly(c, z < 8 ? '#1d5358' : '#2f7b7e', ...loop(WD + 12, z)); poly(c, '#dff3ee', ...loop(WD + 12, 56)); poly(c, '#39484f', ...loop(WD, 58));
    // plat bertindih bergerak
    const NP = 84; for (let i = 0; i < NP; i++) { const s = (i + fr(t * NP / 2)) / NP, a = trk(s, -WD), b = trk(s, WD), a2 = trk(s + 0.35 / NP, -WD), b2 = trk(s + 0.35 / NP, WD); poly(c, '#536670', I(a[0], a[1], 59), I(b[0], b[1], 59), I(b2[0], b2[1], 59), I(a2[0], a2[1], 59)); }
    poly(c, '#dff3ee', ...loop(-WD, 60)); for (let z = 60; z < 84; z += 4) poly(c, '#2f7b7e', ...loop(-WD - 12, z)); poly(c, '#f6fbf7', ...loop(-WD - 12, 84));
    // taman kecil di tengah
    for (let i = 0; i < 9; i++) { const x = -330 + i * 82, y = 12 * Math.sin(i * 2), p = I(x, y, 84), sw = 5 * wave(t, 2, i * 0.13); c.fillStyle = 'rgba(20,80,70,0.25)'; c.beginPath(); c.ellipse(p[0], p[1], 46, 22, 0, 0, TAU); c.fill(); for (let k = 0; k < 7; k++) { const a = -2.7 + k * 0.42; c.fillStyle = k % 2 ? '#3f9a62' : '#69bd74'; c.beginPath(); c.moveTo(p[0] - 5, p[1]); c.quadraticCurveTo(p[0] + Math.cos(a) * 34 - 8, p[1] + Math.sin(a) * 54, p[0] + Math.cos(a) * 62 + sw, p[1] + Math.sin(a) * 84); c.quadraticCurveTo(p[0] + Math.cos(a) * 34 + 8, p[1] + Math.sin(a) * 40, p[0] + 5, p[1]); c.fill(); } }
    // beg: susun ikut kedalaman
    const L = BAG.map((b) => { const s = b.s + t / 2, [x, y, a] = trk(s); return {...b, x, y, a, q: x + y}; }).sort((a, b) => a.q - b.q);
    for (const b of L) {
      const [ca, sa] = [Math.cos(b.a), Math.sin(b.a)], hl = b.l / 2, hw = (b.up ? b.w * 0.42 : b.w / 2), h = b.up ? b.h + 44 : b.h * 0.62, z = 62, cr = [[-hl, -hw], [hl, -hw], [hl, hw], [-hl, hw]].map(([u, v]) => [b.x + u * ca - v * sa, b.y + u * sa + v * ca]);
      const [A, L1, R1] = COL[b.k]; poly(c, 'rgba(10,30,36,0.4)', ...cr.map(([x, y]) => I(x + 16, y + 2, z)));
      const faces = cr.map((p, i) => { const q = cr[(i + 1) % 4], nx = q[1] - p[1], ny = -(q[0] - p[0]), n = Math.hypot(nx, ny); return {p, q, nx: nx / n, ny: ny / n, i}; }).filter((f) => f.nx + f.ny > 0.001);
      for (const f of faces) { const lr = f.nx > f.ny ? R1 : L1; poly(c, lr, I(f.p[0], f.p[1], z), I(f.q[0], f.q[1], z), I(f.q[0], f.q[1], z + h), I(f.p[0], f.p[1], z + h)); const m = (k: number) => [f.p[0] + (f.q[0] - f.p[0]) * k, f.p[1] + (f.q[1] - f.p[1]) * k]; if (f.i % 2 === 0) { for (const k of [0.16, 0.84]) { const a = m(k - 0.025), d = m(k + 0.025); poly(c, 'rgba(255,255,255,0.2)', I(a[0], a[1], z + 4), I(d[0], d[1], z + 4), I(d[0], d[1], z + h - 4), I(a[0], a[1], z + h - 4)); } const a = m(0.45), d = m(0.55); poly(c, b.k === 1 ? '#2f8f7f' : '#ffd75e', I(a[0], a[1], z), I(d[0], d[1], z), I(d[0], d[1], z + h), I(a[0], a[1], z + h)); } }
      poly(c, A, ...cr.map(([x, y]) => I(x, y, z + h))); const at = (u: number, v: number, zz = 0) => I(b.x + u * ca - v * sa, b.y + u * sa + v * ca, z + h + zz); poly(c, b.k === 1 ? '#3aa592' : '#ffe48c', at(-hl * 0.1, -hw), at(hl * 0.1, -hw), at(hl * 0.1, hw), at(-hl * 0.1, hw));
      // pemegang beg
      { const hh = b.up ? 30 : 15, a = at(-hl * 0.32, 0), d = at(-hl * 0.32, 0, hh), e = at(hl * 0.32, 0, hh), f = at(hl * 0.32, 0); c.strokeStyle = '#39484f'; c.lineWidth = 6; c.lineJoin = 'round'; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(d[0], d[1]); c.lineTo(e[0], e[1]); c.lineTo(f[0], f[1]); c.stroke(); }
    }
    // pintu dinding dengan tirai getah melindungi hujung kiri belakang
    box(c, -LX - 330, -330, 0, 190, 660, 300, '#fbfdfa', '#e3f2ee', '#c3e2dc'); { const X = -LX - 140; for (const [y0, w] of [[-230, 460]]) { poly(c, '#1e3a42', I(X + 1, y0, 56), I(X + 1, y0 + w, 56), I(X + 1, y0 + w, 210), I(X + 1, y0, 210)); for (let i = 0; i < 14; i++) { const y = y0 + (i * w) / 14, near = Math.max(...L.map((b) => Math.exp(-(((b.y - y) / 60) ** 2) - (((b.x - X) / 90) ** 2)))), sw = 60 * near + 5 * wave(t, 3, i * 0.1); poly(c, i % 2 ? '#55717a' : '#46606a', I(X + 3, y, 210), I(X + 3, y + w / 14 - 3, 210), I(X + 3 + sw, y + w / 14 - 3, 66), I(X + 3 + sw, y, 66)); } } for (let i = 0; i < 5; i++) { const p = I(X + 2, -240 + i * 120, 258); c.fillStyle = i % 2 ? '#ffd75e' : '#e4604e'; c.save(); c.translate(p[0], p[1]); c.transform(0.866, -0.5, 0, 1, 0, 0); c.rotate(TAU / 8); c.fillRect(-13, -13, 26, 26); c.restore(); } }
  }} /></AbsoluteFill>;
};
