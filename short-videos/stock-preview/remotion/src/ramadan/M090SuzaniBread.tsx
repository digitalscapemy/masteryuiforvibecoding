import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Bordir suzani: roti non Uzbek dijahit benang demi benang, jarum bergerak di hadapan jahitan. */
const CX = 1330, CY = 560;
type S = {x: number; y: number; a: number; l: number; w: number; c: number[]; q: number};
const hex = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const R = mulberry32(12);
const st = (o: S[], x: number, y: number, a: number, l: number, w: number, c: string) => { const j = 0.88 + R() * 0.2; o.push({x, y, a: a + (R() - 0.5) * 0.07, l: l * (0.94 + R() * 0.12), w, c: hex(c).map((v) => v * j), q: 0}); };
const ringS = (o: S[], r: number, l: number, n: number, c: (i: number) => string, tilt = 0) => { for (let i = 0; i < n; i++) { const a = (i / n) * TAU; st(o, Math.cos(a) * r, Math.sin(a) * r, a + tilt, l, 7.4, c(i)); } };
const petal = (o: S[], cx: number, cy: number, a: number, L: number, wd: number, c1: string, c2: string) => { const n = Math.round(L / 5.6); for (let i = 1; i < n; i++) { const f = i / n, h = wd * Math.sin(Math.PI * Math.pow(f, 0.8)); const x = cx + Math.cos(a) * L * f, y = cy + Math.sin(a) * L * f; for (const s of [-1, 1]) st(o, x + Math.cos(a + (s * Math.PI) / 2) * h * 0.5, y + Math.sin(a + (s * Math.PI) / 2) * h * 0.5, a + s * 1.15, h * 1.12, 6.4, s > 0 ? c1 : c2); } };
const BREAD = (() => { const o: S[] = []; // luar ke dalam
  ringS(o, 392, 58, 330, (i) => (i % 9 < 5 ? '#c9782e' : '#b5641f'), 0.35); ringS(o, 346, 54, 290, (i) => (i % 2 ? '#e09a45' : '#d68d3a'), -0.3); ringS(o, 300, 54, 250, (i) => (i % 2 ? '#eebb66' : '#e5aa52'), 0.3); ringS(o, 258, 44, 210, () => '#b5641f', 0); ringS(o, 214, 58, 180, (i) => (i % 2 ? '#f6d592' : '#f0c878'), 0.25); ringS(o, 160, 58, 136, (i) => (i % 2 ? '#fae0a8' : '#f4d08a'), -0.25); ringS(o, 108, 56, 92, (i) => (i % 2 ? '#f6d592' : '#eebb66'), 0.2); ringS(o, 60, 50, 52, () => '#e5aa52', 0); ringS(o, 26, 34, 24, () => '#c9782e', 0);
  for (let k = 0; k < 12; k++) { const a = (k / 12) * TAU; petal(o, Math.cos(a) * 62, Math.sin(a) * 62, a, 150, 26, '#a8501a', '#8f3f12'); } for (let k = 0; k < 12; k++) { const a = ((k + 0.5) / 12) * TAU; for (let i = 0; i < 9; i++) { const b = (i / 9) * TAU; st(o, Math.cos(a) * 190 + Math.cos(b) * 13, Math.sin(a) * 190 + Math.sin(b) * 13, b, 13, 5.4, '#8f3f12'); } }
  for (let k = 0; k < 46; k++) { const a = R() * TAU, r = 286 + R() * 100; st(o, Math.cos(a) * r, Math.sin(a) * r, R() * TAU, 13, 7, k % 3 ? '#fff3d6' : '#2f2018'); }
  return o; })();
const FLO = (() => { const o: S[] = []; const fl = (x: number, y: number, s: number, n: number, c: string[]) => { for (let k = 0; k < n; k++) petal(o, x + Math.cos((k / n) * TAU) * 22 * s, y + Math.sin((k / n) * TAU) * 22 * s, (k / n) * TAU, 84 * s, 48 * s, c[0], c[1]); for (let r = 0; r < 3; r++) for (let i = 0; i < 16 - r * 4; i++) { const a = (i / (16 - r * 4)) * TAU; st(o, x + Math.cos(a) * (22 - r * 7) * s, y + Math.sin(a) * (22 - r * 7) * s, a, 13 * s, 6, r % 2 ? c[3] : c[2]); } }; const vine = (p: number[][], c: string) => { for (let i = 0; i < p.length - 1; i++) { const [x0, y0] = p[i], [x1, y1] = p[i + 1], d = Math.hypot(x1 - x0, y1 - y0), n = Math.round(d / 13); for (let k = 0; k < n; k++) { const f = k / n; st(o, x0 + (x1 - x0) * f, y0 + (y1 - y0) * f, Math.atan2(y1 - y0, x1 - x0) + 0.45, 18, 6.4, c); } } };
  const cv = (a: number[], b: number[], c: number[]) => Array.from({length: 13}, (_, i) => { const f = i / 12, g = 1 - f; return [g * g * a[0] + 2 * g * f * b[0] + f * f * c[0], g * g * a[1] + 2 * g * f * b[1] + f * f * c[1]]; });
  vine(cv([-20, 330], [180, 330], [140, 96]), '#2f6b4a'); vine(cv([-20, 760], [200, 720], [150, 960]), '#2f6b4a'); vine(cv([150, 960], [380, 1010], [560, 960]), '#2f6b4a'); vine(cv([140, 96], [380, 40], [620, 96]), '#2f6b4a'); vine(cv([1800, -20], [1700, 90], [1880, 210]), '#2f6b4a');
  fl(140, 110, 1.25, 8, ['#c22a30', '#a01c28', '#f0b84a', '#24305c']); fl(150, 960, 1.3, 8, ['#c22a30', '#a01c28', '#f0b84a', '#24305c']); fl(620, 90, 0.8, 6, ['#d9566a', '#b83c56', '#24305c', '#f0b84a']); fl(570, 970, 0.8, 6, ['#24305c', '#34457c', '#f0b84a', '#c22a30']); fl(1850, 110, 1.05, 8, ['#24305c', '#34457c', '#f0b84a', '#c22a30']); fl(60, 545, 0.72, 6, ['#d9566a', '#b83c56', '#24305c', '#f0b84a']);
  [[80, 300, -0.6], [160, 250, 0.5], [300, 60, 0.9], [440, 60, -0.9], [100, 760, 0.5], [340, 1000, -0.8], [430, 1000, 0.8], [1790, 60, 2.4]].forEach((l) => petal(o, l[0], l[1], l[2], 76, 34, '#3f8a5c', '#2f6b4a')); return o; })();
const ALL = BREAD.length; BREAD.forEach((s, i) => { s.q = i / ALL; });
const CLOTH = (() => { const r = mulberry32(2); return Array.from({length: 2600}, () => [r() * W, r() * H, 10 + r() * 26, r()]); })();
const sm = (x: number) => { const c = Math.min(1, Math.max(0, x)); return c * c * (3 - 2 * c); };

export const M090SuzaniBread: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d')!; g.setTransform(2, 0, 0, 2, 0, 0); g.fillStyle = '#f3e6cb'; g.fillRect(0, 0, W, H); g.lineCap = 'butt';
    g.lineWidth = 1.5; for (const c of CLOTH) { g.strokeStyle = c[3] > 0.5 ? 'rgba(160,120,70,.16)' : 'rgba(255,255,255,.4)'; g.beginPath(); if (c[3] * 10 % 1 > 0.5) { g.moveTo(c[0], c[1]); g.lineTo(c[0] + c[2], c[1]); } else { g.moveTo(c[0], c[1]); g.lineTo(c[0], c[1] + c[2]); } g.stroke(); }
    const vg = g.createRadialGradient(1100, 500, 300, 960, 540, 1250); vg.addColorStop(0, 'rgba(120,70,20,0)'); vg.addColorStop(1, 'rgba(120,70,20,.3)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
    g.lineCap = 'round';
    const draw = (s: S, ox: number, oy: number, k: number, sh: number) => { const dx = (Math.cos(s.a) * s.l) / 2, dy = (Math.sin(s.a) * s.l) / 2, x = s.x + ox, y = s.y + oy, ex = x - dx + dx * 2 * k, ey = y - dy + dy * 2 * k; g.strokeStyle = 'rgba(60,24,8,.34)'; g.lineWidth = s.w; g.beginPath(); g.moveTo(x - dx + 2, y - dy + 3); g.lineTo(ex + 2, ey + 3); g.stroke(); const m = (f: number) => `rgb(${s.c.map((v) => Math.max(0, Math.min(255, Math.round(v * f)))).join(',')})`; g.strokeStyle = m(1); g.lineWidth = s.w; g.beginPath(); g.moveTo(x - dx, y - dy); g.lineTo(ex, ey); g.stroke(); g.strokeStyle = m(1.22 + sh); g.lineWidth = s.w * 0.34; g.beginPath(); g.moveTo(x - dx * 0.7 - 0.8, y - dy * 0.7 - 1); g.lineTo(x + (ex - x) * 0.7 - 0.8, y + (ey - y) * 0.7 - 1); g.stroke(); };
    const sheen = (x: number, y: number) => 0.55 * Math.pow(Math.max(0, Math.cos(TAU * ((x + y * 0.6) / 1500 - t))), 10);
    for (const s of FLO) draw(s, 0, 0, 1, sheen(s.x, s.y));
    g.fillStyle = 'rgba(80,40,14,.2)'; g.beginPath(); g.arc(CX + 14, CY + 20, 424, 0, TAU); g.fill();
    // garis pensel
    g.strokeStyle = 'rgba(150,90,50,.55)'; g.lineWidth = 2.4; for (const r of [420, 278, 236, 80]) { g.setLineDash([9, 9]); g.beginPath(); g.arc(CX, CY, r, 0, TAU); g.stroke(); } g.setLineDash([]);
    // siap t 0..0.6, kekal, buka jahitan 0.78..1 dari mula
    const tt = (t + 0.35) % 1, head = sm(tt / 0.62) * 1.004, tail = sm((tt - 0.78) / 0.22) * 1.004;
    let ni = -1; BREAD.forEach((s, i) => { if (s.q >= head || s.q < tail) return; const k = Math.min(1, (head - s.q) * ALL / 5), k2 = Math.min(1, (s.q - tail) * ALL / 5 + (tail > 0 ? 0 : 1)); draw(s, CX, CY, Math.min(k, Math.max(0.05, k2)), sheen(s.x + CX, s.y + CY)); ni = i; });
    // jarum
    const f = Math.min(0.99999, Math.max(0, head)) * (ALL - 1), n = Math.floor(f), A = BREAD[n], B = BREAD[Math.min(ALL - 1, n + 1)], fr = f - n, up = sm((tt - 0.62) / 0.07) * (1 - sm((tt - 0.93) / 0.07));
    const hop = Math.min(1, 26 / Math.max(26, Math.hypot(A.x - B.x, A.y - B.y))); let x = CX + A.x + (B.x - A.x) * fr * hop + (B.x - A.x) * (1 - hop) * sm(fr), y = CY + A.y + (B.y - A.y) * fr * hop + (B.y - A.y) * (1 - hop) * sm(fr);
    // laluan lancar jarum: purata tempatan
    let sx = 0, sy = 0, sw = 0; for (let i = -14; i <= 14; i++) { const q = BREAD[Math.max(0, Math.min(ALL - 1, n + i))], w = 1 - Math.abs(i - fr) / 16; if (w > 0) { sx += q.x * w; sy += q.y * w; sw += w; } } x = CX + sx / sw; y = CY + sy / sw; const start = [CX + 392, CY]; const back = sm((tt - 0.7) / 0.28); if (tt > 0.62) { x = x + (start[0] - x) * back; y = y + (start[1] - y) * back; }
    const px = Math.sin(TAU * 40 * t) * 7 * (1 - up), nx = x + up * 40 + 8, ny = y - up * 60 + px;
    g.strokeStyle = 'rgba(60,24,8,.3)'; g.lineWidth = 9; g.beginPath(); g.moveTo(nx + 16 + up * 26, ny + 22 + up * 40); g.lineTo(nx + 150 + up * 26, ny - 86 + up * 40); g.stroke();
    g.strokeStyle = '#c9782e'; g.lineWidth = 5; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + 60, y + 90, nx + 210, ny + 40, nx + 136, ny - 122); g.stroke();
    const gr = g.createLinearGradient(nx, ny, nx + 14, ny + 12); gr.addColorStop(0, '#ffffff'); gr.addColorStop(1, '#7d8794'); g.fillStyle = gr; g.beginPath(); g.moveTo(nx, ny); g.lineTo(nx + 134, ny - 128); g.quadraticCurveTo(nx + 156, ny - 140, nx + 146, ny - 116); g.closePath(); g.fill(); g.fillStyle = '#5a4a3a'; g.beginPath(); g.ellipse(nx + 136, ny - 121, 8, 2.8, -0.75, 0, TAU); g.fill();
  });
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
