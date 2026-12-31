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

/** Lakaran pensel warna: dua helai kain ihram putih pada ampaian di bumbung, mengembang ditiup angin. */
const HT = (() => { const r = mulberry32(55); return Array.from({length: 2600}, () => [r(), r(), 14 + r() * 34, r(), r()]); })();
const jit = (n: number, f: number) => Math.sin(n * 12.9898 + f * 78.233) * 1.6;

export const K130IhramLine: React.FC = () => {
  const t = useT(), bo = Math.floor(t * 60 + 0.5) % 6; // garisan "hidup" 6 lukisan sesaat, berulang
  const shade = (c: C, x: number, y: number, w: number, h: number, k: string, n: number, sd: number, an = -0.9, lw = 2.6) => { c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.lineWidth = lw; c.lineCap = 'round'; for (let i = 0; i < n; i++) { const q = HT[(i + sd * 131) % 2600], px = x + q[0] * w, py = y + q[1] * h, l = q[2]; c.strokeStyle = k.replace('#', '#') ; c.globalAlpha = 0.16 + q[3] * 0.3; c.beginPath(); c.moveTo(px, py); c.lineTo(px + Math.cos(an) * l, py + Math.sin(an) * l); c.stroke(); } c.globalAlpha = 1; c.restore(); };
  const sk = (c: C, p: number[][], k = '#3d3a4c', w = 3.6) => { c.strokeStyle = k; c.lineCap = 'round'; c.lineJoin = 'round'; for (let q = 0; q < 2; q++) { c.lineWidth = w * (q ? 0.55 : 1); c.globalAlpha = q ? 0.5 : 0.9; c.beginPath(); p.forEach(([x, y], i) => { const X = x + jit(i + q * 9, bo), Y = y + jit(i * 1.7 + q * 5, bo + 3); i ? c.lineTo(X, Y) : c.moveTo(X, Y); }); c.stroke(); } c.globalAlpha = 1; };
  const cloth = (x0: number, w: number, h: number, ph: number, lineY: (x: number) => number) => { const NX = 44, NY = 30; return Array.from({length: NY + 1}, (_, j) => Array.from({length: NX + 1}, (_, i) => { const u = i / NX, v = j / NY, g = 0.65 + 0.35 * wave(t, 1, ph), b = Math.pow(v, 1.25), x = x0 + u * w + b * (70 * g + 34 * wave(t, 2, -v * 0.55 + u * 0.35 + ph)), y = lineY(x0 + u * w) + v * h * (0.985 - 0.09 * g * v) + b * 22 * wave(t, 3, u * 1.1 - v * 0.4 + ph), z = wave(t, 2, u * 1.35 - v * 0.8 + ph) * (0.25 + v) + 0.5 * wave(t, 3, u * 2.1 + ph) * v; return [x, y, z]; })); };
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = '#fbf8f0'; c.fillRect(0, 0, W, H);
    shade(c, 0, 0, W, 760, '#5ba3d0', 1500, 1, -0.7, 5); shade(c, 0, 0, W, 360, '#3b82b8', 700, 4, -0.7, 5); shade(c, 0, 480, W, 330, '#f6c777', 700, 7, -0.7, 5);
    // awan
    for (const [x, y, s, p] of [[330, 190, 1.2, 0], [1130, 130, 0.9, 0.4], [1640, 280, 1, 0.7]]) { const X = x + 40 * wave(t, 1, p); c.fillStyle = '#fefcf6'; const q: number[][] = []; for (let i = 0; i <= 30; i++) { const a = Math.PI + (i / 30) * Math.PI, r = 1 + 0.16 * Math.abs(Math.sin(i * 0.52)); q.push([X + Math.cos(a) * 170 * s * r, y + Math.sin(a) * 66 * s * r]); } q.push([X + 170 * s, y + 8], [X - 170 * s, y + 8]); poly(c, '#fefcf6', ...q); sk(c, [...q, q[0]], '#7ea9c4', 3); }
    // bukit dan rumah-rumah jauh
    const hill = Array.from({length: 40}, (_, i) => [i * 50 - 20, 730 - 70 * Math.abs(Math.sin(i * 0.31 + 0.6)) - 18 * Math.sin(i * 0.9)]); poly(c, '#ecd8bd', ...hill, [W + 40, 840], [-40, 840]); c.save(); c.beginPath(); hill.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.lineTo(W + 40, 840); c.lineTo(-40, 840); c.clip(); shade(c, 0, 600, W, 240, '#c98d62', 700, 11, -1.1, 4); c.restore(); sk(c, hill, '#94674e');
    const r = mulberry32(12); for (let i = 0; i < 25; i++) { const x = i * 78 - 10 + r() * 20, h = 44 + r() * 84, w = 54 + r() * 34, y = 812; c.fillStyle = ['#fdf1dc', '#f7dfc0', '#f3cfae', '#fbe8cf'][i % 4]; c.fillRect(x, y - h, w, h); shade(c, x + w * 0.62, y - h, w * 0.38, h, '#b5795a', 26, i + 20, -1.1, 3); sk(c, [[x, y], [x, y - h], [x + w, y - h], [x + w, y]], '#7a5547', 2.6); for (let k = 0; k < 2; k++) if (h > 60) { const wx = x + 12 + k * 22, wy = y - h + 20; sk(c, [[wx, wy + 18], [wx, wy], [wx + 10, wy], [wx + 10, wy + 18], [wx, wy + 18]], '#7a5547', 2); } if (i % 7 === 3) { const m = x + w / 2; c.fillStyle = '#7cb8a6'; c.beginPath(); c.arc(m, y - h, w * 0.36, Math.PI, 0); c.fill(); sk(c, Array.from({length: 11}, (_, q) => [m + Math.cos(Math.PI + (q / 10) * Math.PI) * w * 0.36, y - h + Math.sin(Math.PI + (q / 10) * Math.PI) * w * 0.36]), '#3f7f70', 2.6); sk(c, [[m, y - h - w * 0.36], [m, y - h - w * 0.36 - 20]], '#3f7f70', 2.6); } }
    // lantai bumbung
    c.fillStyle = '#eed6b4'; c.fillRect(0, 812, W, 280); shade(c, 0, 812, W, 268, '#d09b6c', 900, 5, -0.2, 4); sk(c, [[0, 812], [480, 814], [960, 811], [1440, 814], [W, 812]], '#7a5547', 4); for (let i = 0; i < 9; i++) sk(c, [[i * 250 - 60, 814], [i * 330 - 300, 1080]], '#c08f68', 2); for (const y of [870, 950, 1050]) sk(c, [[0, y], [960, y + 2], [W, y]], '#c08f68', 2);
    // tiang dan tali
    const LY = (x: number) => 250 + 58 * 4 * ((x - 210) / 1500) * (1 - (x - 210) / 1500) + 5 * wave(t, 2, x / 1600);
    for (const x of [210, 1710]) { c.fillStyle = '#b98152'; c.fillRect(x - 11, 214, 22, 720); shade(c, x, 214, 11, 720, '#6f4326', 70, 9, -1.3, 3); sk(c, [[x - 11, 934], [x - 11, 214], [x + 11, 214], [x + 11, 934]], '#5a3823'); c.fillStyle = 'rgba(94,64,60,0.28)'; c.beginPath(); c.ellipse(x + 50, 938, 74, 12, 0, 0, TAU); c.fill(); }
    // bayang kain
    for (const [x, w, p] of [[420, 520, 0], [1080, 470, 0.35]]) { const s = 40 * wave(t, 2, p); c.save(); c.beginPath(); c.moveTo(x + 90, 906); c.lineTo(x + w + 150 + s, 906); c.lineTo(x + w + 90 + s, 1000); c.lineTo(x + 10 + s * 0.5, 1000); c.closePath(); c.clip(); shade(c, x - 40, 890, w + 300, 120, '#8a6a7c', 330, 33, -0.2, 6); c.restore(); }
    sk(c, Array.from({length: 26}, (_, i) => { const x = 210 + i * 60; return [x, LY(x)]; }), '#5a4b4a', 4);
    [[420, 520, 560, 0], [1080, 470, 610, 0.35]].forEach(([x, w, h, p], ci) => {
      const M = cloth(x, w, h, p, LY), nx = M[0].length - 1, ny = M.length - 1;
      poly(c, '#ffffff', ...M[0], ...M.map((r2) => r2[nx]), ...[...M[ny]].reverse(), ...[...M].reverse().map((r2) => r2[0]));
      // arsiran lipatan ikut z
      c.lineCap = 'round'; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = M[j][i], b = M[j + 1][i + 1], g = M[j][i + 1][2] - a[2], s = Math.max(0, -g * 8.4 + 0.08); if (s < 0.12) continue; for (let q = 0; q < 2; q++) { const f = (q + 0.5) / 2, e = M[j][i + 1], d = M[j + 1][i]; const x0 = a[0] + (e[0] - a[0]) * f, y0 = a[1] + (e[1] - a[1]) * f, x1 = d[0] + (b[0] - d[0]) * f, y1 = d[1] + (b[1] - d[1]) * f; c.strokeStyle = (i + q) % 3 ? '#8fa6c8' : '#b7a6c9'; c.globalAlpha = Math.min(0.8, s * 0.75); c.lineWidth = 3; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1 - 3, y1 + 3); c.stroke(); } } c.globalAlpha = 1;
      // sinar kuning lembut pada lipatan terang
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const g = M[j][i + 1][2] - M[j][i][2]; if (g > 0.07 && i % 2) { c.strokeStyle = '#fbe3a8'; c.globalAlpha = Math.min(0.75, (g - 0.05) * 6); c.lineWidth = 7; c.beginPath(); c.moveTo(M[j][i][0] + 6, M[j][i][1]); c.lineTo(M[j + 1][i][0] + 6, M[j + 1][i][1]); c.stroke(); } } c.globalAlpha = 1;
      sk(c, M[0], '#4a4a63'); sk(c, M[ny], '#4a4a63', 4.4); sk(c, M.map((q) => q[0]), '#4a4a63'); sk(c, M.map((q) => q[nx]), '#4a4a63'); for (const e of [ny - 1]) sk(c, M[e].map(([a, b]) => [a, b + 14]), '#9aa6c0', 2); for (const e of [12, 27]) sk(c, M.slice(5 + (e % 3)).map((q) => q[e]), '#a3aecb', 2.2);
      for (const u of [0.04, 0.35, 0.67, 0.96]) { const X = x + u * w, Y = LY(X); c.save(); c.translate(X, Y); c.rotate(0.05 * wave(t, 2, u)); c.fillStyle = ci ? '#4fa08c' : '#e98a5b'; c.fillRect(-9, -22, 18, 50); c.restore(); sk(c, [[X - 9, Y + 28], [X - 9, Y - 22], [X + 9, Y - 22], [X + 9, Y + 28], [X - 9, Y + 28]], '#5a3b35', 2.6); }
    });
    // bakul rotan
    c.fillStyle = '#d9a566'; c.beginPath(); c.moveTo(1560, 930); c.lineTo(1800, 930); c.lineTo(1770, 1030); c.lineTo(1590, 1030); c.fill(); shade(c, 1560, 930, 240, 100, '#8a5527', 130, 14, -0.5, 3); sk(c, [[1560, 930], [1800, 930], [1770, 1030], [1590, 1030], [1560, 930]], '#5a3823'); c.fillStyle = '#ffffff'; c.beginPath(); c.ellipse(1680, 922, 104, 34, 0, Math.PI, 0); c.fill(); sk(c, Array.from({length: 13}, (_, i) => [1680 + Math.cos(Math.PI + (i / 12) * Math.PI) * 104, 924 + Math.sin(Math.PI + (i / 12) * Math.PI) * 36]), '#4a4a63');
  }} /></AbsoluteFill>;
};
