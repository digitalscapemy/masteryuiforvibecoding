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

/** Mozek tesera: sejadah tersusun membulat mengadap kubus di pusat, setiap cincin berputar satu sejadah. */
const CX = 960, CY = 540;
const RG = [[150, 12], [262, 18], [378, 26], [498, 34], [622, 42], [750, 50], [882, 58], [1018, 66]];
const PALS = [['#a5273a', '#e7b75a', '#5f1526', '#f4e2be'], ['#1c6b58', '#e7c56a', '#0f4237', '#f4e9cf'], ['#25578a', '#e9b95c', '#14335a', '#eaf0ee'], ['#b8622e', '#f2d9a0', '#6e3214', '#1c6b58']];
/** Corak sejadah 7×11: 0 rumbai, 1 bingkai, 2 medan, 3 mihrab, 4 aksen. */
const PAT = ['1111111', '1222221', '1223221', '1233321', '1233321', '1234321', '1233321', '1233321', '1234321', '1222221', '1111111'];
const shade = (h: string, k: number) => { const n = parseInt(h.slice(1), 16); return `rgb(${[n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.max(0, Math.min(255, Math.round(v * k)))).join(',')})`; };
const J = (() => { const r = mulberry32(41); return Array.from({length: 5200}, () => r()); })();

export const K135RugRings: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = '#d8cbb0'; c.fillRect(0, 0, W, H);
    // latar tesera berputar pegun
    for (let i = 0; i < 1700; i++) { const x = (i % 50) * 39 + J[i] * 6, y = Math.floor(i / 50) * 32 + J[i + 900] * 6; const k = 0.88 + J[i + 60] * 0.2; c.fillStyle = shade('#e6dbc3', k); c.fillRect(x, y, 35, 28); }
    RG.forEach(([R, n], ri) => {
      const dir = ri % 2 ? 1 : -1, a0 = (dir * t * TAU * 2) / n, hh = 100, w0 = (R * TAU) / n * 0.86;
      for (let i = 0; i < n; i++) {
        const a = a0 + (i / n) * TAU, x = CX + Math.cos(a) * R, y = CY + Math.sin(a) * R; if (x < -90 || x > W + 90 || y < -90 || y > H + 90) continue;
        const P = PALS[(i % 2) * 2 + (ri % 2)] , g = pulse(t * 2, fr(ri / 8 + 0.02), 0.13), w = Math.min(70, w0);
        c.save(); c.translate(x, y); c.rotate(a - Math.PI / 2 + Math.PI); c.fillStyle = 'rgba(70,46,30,0.4)'; c.fillRect(-w / 2 + 4, -hh / 2 + 5, w, hh); c.fillStyle = '#efe4cc'; c.fillRect(-w / 2 - 2, -hh / 2 - 2, w + 4, hh + 4);
        const tw = w / 7, th = hh / 11; for (let q = 0; q < 77; q++) { const cx = q % 7, cy = Math.floor(q / 7), v = +PAT[cy][cx], j = J[(q * 3 + (i % 2) * 77 + ri * 160) % 5200], glint = Math.max(0, Math.cos(a * 2 + TAU * t * 1 + j * 5)) ** 10; const base = v === 1 ? P[1] : v === 2 ? P[0] : v === 3 ? P[2] : P[3]; const k = 0.82 + j * 0.3 + g * 0.42 + glint * 0.35; c.fillStyle = shade(base, k); c.fillRect(-w / 2 + cx * tw + 0.9, -hh / 2 + cy * th + 0.9, tw - 1.8, th - 1.8); }
        c.strokeStyle = shade(P[1], 0.95); c.lineWidth = 2; for (let q = 0; q < 6; q++) for (const s of [-1, 1]) { c.beginPath(); c.moveTo(-w / 2 + (q + 0.5) * (w / 6), (s * hh) / 2 + s * 2); c.lineTo(-w / 2 + (q + 0.5) * (w / 6), (s * hh) / 2 + s * 8); c.stroke(); }
        c.restore();
      }
    });
    // medan pusat: cahaya dan kubus
    c.fillStyle = '#efe4cc'; c.beginPath(); c.arc(CX, CY, 92, 0, TAU); c.fill(); for (let q = 0; q < 3; q++) { const m = 16 + q * 8, R = 60 + q * 13; for (let i = 0; i < m; i++) { const a = (i / m) * TAU + (q % 2 ? 1 : -1) * (t * TAU) / 8, k = 0.86 + J[i + q * 40] * 0.26 + 0.2 * Math.max(0, wave(t, 2, i / m)); c.save(); c.translate(CX + Math.cos(a) * R, CY + Math.sin(a) * R); c.rotate(a); c.fillStyle = shade(['#e7b75a', '#1c6b58', '#e7b75a'][q], k); c.fillRect(-5, -8, 10, 16); c.restore(); } }
    c.save(); c.translate(CX, CY); c.rotate(TAU / 8); c.fillStyle = 'rgba(50,30,20,0.45)'; c.fillRect(-30, -26, 66, 66); for (let i = 0; i < 49; i++) { const x = i % 7, y = Math.floor(i / 7), e = x === 0 || y === 0 || x === 6 || y === 6; c.fillStyle = shade(e ? '#e0b04e' : '#2b272d', 0.85 + J[i + 300] * 0.4 + (e ? 0.2 * Math.max(0, wave(t, 2, (x + y) / 12)) : 0)); c.fillRect(-33 + x * 9.5, -33 + y * 9.5, 8.4, 8.4); } c.restore();
    c.fillStyle = rad(c, CX, CY, 480, [0, 'rgba(255,238,186,0.42)'], [1, 'rgba(255,238,186,0)']); c.fillRect(0, 0, W, H);
    c.fillStyle = rad(c, CX, CY, 1150, [0.5, 'rgba(40,20,20,0)'], [1, 'rgba(40,20,20,0.5)']); c.fillRect(0, 0, W, H);
  }} /></AbsoluteFill>;
};
