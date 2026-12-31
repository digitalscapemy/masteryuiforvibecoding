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

/** Low-poly: bukit berbatu dengan tugu putih, matahari petang bergerak dan bayang memanjang. */
type V = [number, number, number];
const NX = 58, NZ = 26;
const hill = (x: number, z: number) => { const d = Math.hypot((x - 6) / 9.5, (z - 25) / 7); return 9.4 * Math.exp(-d * d * 1.15) + 2.2 * Math.exp(-(((x + 11) / 6) ** 2) - ((z - 30) / 5) ** 2) + 1.4 * Math.exp(-(((x - 24) / 6) ** 2) - ((z - 28) / 5) ** 2); };
const VT: V[][] = (() => { const r = mulberry32(44); return Array.from({length: NZ + 1}, (_, j) => Array.from({length: NX + 1}, (_, i) => { const x = -36 + i * 1.32 + (r() - 0.5) * 0.9, z = 9 + j * 1.25 + (r() - 0.5) * 0.8, h = hill(x, z); return [x, h + (r() - 0.5) * (0.24 + h * 0.2), z] as V; })); })();
const ROCK = (() => { const r = mulberry32(5); return Array.from({length: 130}, () => { const a = r() * TAU, d = Math.sqrt(r()) * 1.5, x = 6 + Math.cos(a) * d * 9, z = 24 + Math.sin(a) * d * 7 - 1; return {x, z, s: 0.25 + r() * 0.75, a: r() * TAU, k: r()}; }).filter((p) => p.z > 12).sort((a, b) => b.z - a.z); })();
const BG = (() => { const r = mulberry32(71); return [0, 1].map((l) => Array.from({length: 30}, (_, i) => [i * 70 - 60, 610 - (30 + r() * 110) * (l ? 0.7 : 1.25)])); })();
const css = (a: number[]) => `rgb(${a.map((v) => Math.round(Math.max(0, Math.min(255, v)))).join(',')})`;
const mx = (a: number[], b: number[], k: number) => a.map((v, i) => v + (b[i] - v) * Math.max(0, Math.min(1, k)));

export const K116ArafahHill: React.FC = () => {
  const t = useT(), F = 1150, cam = 1.3 * wave(t, 1);
  const P = (x: number, y: number, z: number) => [860 + ((x - cam * (1 - 0) ) * F) / z, 628 - ((y - 2.4) * F) / z];
  const sa = 0.55 * wave(t, 1, 0.25), sx = 520 + 210 * sa, sy = 430 - 60 * Math.cos(sa * 1.4), L: V = (() => { const v: V = [-0.75 + 0.5 * sa, 0.48, -0.28], n = Math.hypot(...v); return [v[0] / n, v[1] / n, v[2] / n]; })();
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = lin(c, 0, 0, 0, 660, [0, '#4c4a8c'], [0.4, '#a7689a'], [0.72, '#f58f6c'], [1, '#ffd18c']); c.fillRect(0, 0, W, H);
    c.fillStyle = rad(c, sx, sy, 700, [0, 'rgba(255,246,210,1)'], [0.085, 'rgba(255,238,184,1)'], [0.09, 'rgba(255,214,140,0.55)'], [1, 'rgba(255,190,120,0)']); c.fillRect(0, 0, W, 900);
    const r = mulberry32(6);
    for (let i = 0; i < 11; i++) { const y = 90 + r() * 330, w = 180 + r() * 260, x = r() * W + 70 * wave(t, 1, r()), h = 18 + r() * 24; poly(c, `rgba(255,206,178,${0.35 + r() * 0.25})`, [x, y], [x + w * 0.22, y - h], [x + w * 0.5, y - h * 1.4], [x + w * 0.82, y - h * 0.7], [x + w, y + 4]); poly(c, 'rgba(150,86,140,0.28)', [x, y], [x + w, y + 4], [x + w * 0.7, y + h * 0.6], [x + w * 0.25, y + h * 0.5]); }
    BG.forEach((m, l) => { const a = l ? [140, 82, 128] : [186, 112, 136]; poly(c, css(a), [-60, 660], ...m, [W + 60, 660]); m.forEach((p, i) => { if (i && i % 2) { poly(c, css(mx(a, [255, 178, 130], 0.32)), p, m[i - 1], [m[i - 1][0] + 20, 650], [p[0], 650]); } }); });
    c.fillStyle = '#c08268'; c.fillRect(0, 640, W, H);
    for (let j = NZ - 1; j >= 0; j--) for (let i = 0; i < NX; i++) {
      const q = [VT[j][i], VT[j][i + 1], VT[j + 1][i + 1], VT[j + 1][i]];
      for (const [a, b, d] of (i + j) % 2 ? [[q[0], q[1], q[2]], [q[0], q[2], q[3]]] : [[q[0], q[1], q[3]], [q[1], q[2], q[3]]]) {
        const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [d[0] - a[0], d[1] - a[1], d[2] - a[2]], n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], m = Math.hypot(n[0], n[1], n[2]), s = n[1] < 0 ? -1 : 1, k = Math.max(0, (s * (n[0] * L[0] + n[1] * L[1] + n[2] * L[2])) / m), h = (a[1] + b[1] + d[1]) / 3, z = (a[2] + b[2] + d[2]) / 3;
        const base = mx([214, 148, 100], [186, 122, 98], Math.min(1, h / 3)), col = mx(mx([92, 52, 98], base, 0.12 + k * 1.05), [255, 214, 150], Math.max(0, k - 0.72) * 1.6), p = [a, b, d].map((w) => P(w[0], w[1], w[2]));
        const f = css(mx(col, [232, 150, 118], Math.max(0, (z - 24) / 40))); poly(c, f, ...p); c.strokeStyle = f; c.lineWidth = 1; c.stroke();
      }
    }
    for (const o of ROCK) { const h = hill(o.x, o.z), b = P(o.x, h - 0.12, o.z), k = (F / o.z) * o.s; if (o.z > 25.5) continue; const lit = [240, 176, 122], dk = [112, 66, 98]; poly(c, 'rgba(70,34,74,0.35)', [b[0] - k * 0.5, b[1]], [b[0] + k * 1.7, b[1] + k * 0.1], [b[0] + k * 0.4, b[1] + k * 0.22]); poly(c, css(mx(dk, lit, 0.9)), [b[0] - k * 0.8, b[1]], [b[0] - k * 0.5, b[1] - k * 0.7], [b[0] + k * 0.1, b[1] - k * (0.8 + o.k * 0.4)], [b[0], b[1] + k * 0.1]); poly(c, css(mx(dk, lit, 0.25 + 0.2 * sa)), [b[0], b[1] + k * 0.1], [b[0] + k * 0.1, b[1] - k * (0.8 + o.k * 0.4)], [b[0] + k * 0.7, b[1] - k * 0.4], [b[0] + k * 0.85, b[1]]); }
    // tangga berliku ke puncak
    { const st: number[][] = []; for (let i = 0; i <= 46; i++) { const u = i / 46, z = 16.6 + u * 7.6, x = 2.2 + 3.6 * u + 1.5 * Math.sin(u * 7.5) * (1 - u * 0.6); st.push([...P(x, hill(x, z) + 0.18, z), F / z]); } for (let i = 0; i < st.length; i++) { const [x, y, k] = st[i], w = k * 0.36; c.fillStyle = i % 2 ? '#ffe9c4' : '#d8a783'; c.fillRect(x - w, y - 2, w * 2, Math.max(3, k * 0.08)); } }
    // tugu putih
    { const x = 6, z = 24.6, y = hill(x, z) - 0.1, b = P(x, y, z), k = F / z; poly(c, 'rgba(70,34,74,0.4)', [b[0] - k * 0.2, b[1]], [b[0] + k * 2.6, b[1] + k * (0.8 - 0.3 * sa)], [b[0] + k * 2.6, b[1] + k * (1.05 - 0.3 * sa)], [b[0], b[1] + k * 0.24]); poly(c, '#ffe6c2', [b[0] - k * 0.95, b[1] + k * 0.1], [b[0] - k * 0.8, b[1] - k * 0.3], [b[0], b[1] - k * 0.24], [b[0], b[1] + k * 0.3]); poly(c, '#b98a94', [b[0], b[1] + k * 0.3], [b[0], b[1] - k * 0.24], [b[0] + k * 0.8, b[1] - k * 0.3], [b[0] + k * 0.95, b[1] + k * 0.1]); poly(c, '#fffaf0', [b[0] - k * 0.44, b[1] - k * 0.24], [b[0] - k * 0.38, b[1] - k * 3.5], [b[0], b[1] - k * 3.62], [b[0], b[1] - k * 0.16]); poly(c, css(mx([186, 150, 170], [226, 184, 180], 0.5 + sa * 0.5)), [b[0], b[1] - k * 0.16], [b[0], b[1] - k * 3.62], [b[0] + k * 0.38, b[1] - k * 3.5], [b[0] + k * 0.44, b[1] - k * 0.24]); poly(c, '#fff', [b[0] - k * 0.38, b[1] - k * 3.5], [b[0], b[1] - k * 3.8], [b[0] + k * 0.38, b[1] - k * 3.5], [b[0], b[1] - k * 3.4]); }
    // burung jauh
    for (let i = 0; i < 7; i++) { const u = fr(t + i * 0.024), x = -80 + u * (W + 160), y = 250 + i * 17 * (i % 2 ? 1 : -1) + 40 * Math.sin(u * TAU), f = 9 * wave(t, 14, i * 0.17), o = Math.min(1, u * 12, (1 - u) * 12); c.strokeStyle = `rgba(74,40,86,${0.75 * o})`; c.lineWidth = 3.4; c.beginPath(); c.moveTo(x - 17, y - f); c.quadraticCurveTo(x - 7, y - 5, x, y); c.quadraticCurveTo(x + 7, y - 5, x + 17, y - f); c.stroke(); }
  }} /></AbsoluteFill>;
};
