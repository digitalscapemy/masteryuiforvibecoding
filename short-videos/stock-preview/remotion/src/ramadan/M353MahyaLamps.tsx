import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Mahya: untaian lampu antara dua menara, dilukis dengan titik (pointillism) atas canvas deterministik. */
const r = mulberry32(353);
type D = {x: number; y: number; s: number; c: string; p: number};
const pick = (a: string[]) => a[Math.floor(r() * a.length)];
const inDome = (x: number, y: number, cx: number, by: number, w: number, h: number) => { const u = (x - cx) / w; return y < by && y > by - h * Math.sqrt(Math.max(0, 1 - u * u)) && Math.abs(u) < 1; };
const minX = [430, 1490];
const inMin = (x: number, y: number) => minX.some((m) => { const d = Math.abs(x - m); return (y > 250 && d < 27 + (y - 250) * 0.012) || (y <= 250 && y > 70 && d < (y - 70) * 0.145) || (Math.abs(y - 330) < 13 && d < 48) || (Math.abs(y - 560) < 13 && d < 52); });
const inMosque = (x: number, y: number) => inDome(x, y, 960, 900, 250, 210) || inDome(x, y, 690, 960, 150, 120) || inDome(x, y, 1230, 960, 150, 120) || (y > 890 && Math.abs(x - 960) < 300) || (y > 950 && Math.abs(x - 960) < 470) || inDome(x, y, 540, 1010, 80, 60) || inDome(x, y, 1380, 1010, 80, 60);
const BASE: D[] = [];
for (let gy = 0; gy < H + 12; gy += 11.5) for (let gx = 0; gx < W + 12; gx += 11.5) {
  const x = gx + (r() - 0.5) * 10, y = gy + (r() - 0.5) * 10, v = y / H;
  let c: string, s = 5.4 + r() * 3.2;
  if (inMin(x, y)) { const m = minX.find((q) => Math.abs(x - q) < 60)!, side = m < 960 ? x > m : x < m; c = side ? pick(['#f3c98a', '#e8a96a', '#ffe0a6', '#c98a7a']) : pick(['#6a5a94', '#54498a', '#8f6f96', '#3f3a78']); s = 4 + r() * 2.4; }
  else if (inMosque(x, y)) { const lit = Math.max(0, 1 - Math.hypot(x - 960, (y - 660) * 1.2) / 520); c = r() < lit + 0.12 ? pick(['#d6a071', '#b98088', '#f0c38a']) : pick(['#413a78', '#54488a', '#6b5695', '#2f2f66']); }
  else { const n = Math.sin(x / 260 + Math.sin(y / 120) * 1.4) * 0.09, q = v + n + (r() - 0.5) * 0.16; c = q < 0.3 ? pick(['#0f1a4a', '#16235c', '#1c2f73', '#24286b']) : q < 0.55 ? pick(['#1c2f73', '#2a3f8c', '#3a3a8a', '#24508f']) : q < 0.8 ? pick(['#3c4a96', '#5a4a96', '#3f6a9f', '#6d5aa3']) : pick(['#7a5c9f', '#a86f9a', '#5f7fae', '#c98a92']); }
  BASE.push({x, y, s, c, p: r()});
}
// lapisan titik halus: bentuk masjid dan menara lebih tegas, cahaya dari kiri atas
for (let gy = 60; gy < H + 8; gy += 7) for (let gx = 370; gx < 1560; gx += 7) {
  const x = gx + (r() - 0.5) * 4, y = gy + (r() - 0.5) * 4, a = inMin(x, y), b = inMosque(x, y);
  if (!a && !b) continue;
  let l = 0;
  if (a) { const m = minX.find((q) => Math.abs(x - q) < 60)!; l = 0.62 - (x - m) / 44 + (Math.abs(y - 330) < 13 || Math.abs(y - 560) < 13 ? 0.5 : 0); }
  else { const d = [[960, 250, 900, 210], [690, 150, 960, 120], [1230, 150, 960, 120], [540, 80, 1010, 60], [1380, 80, 1010, 60]].find((q) => inDome(x, y, q[0], q[2], q[1], q[3])); l = d ? 0.62 - (x - d[0]) / d[1] * 0.55 - (y - d[2] + d[3]) / d[3] * 0.32 + (Math.round((x - d[0]) / Math.sqrt(1.02 - ((y - d[2]) / d[3]) ** 2) / (d[1] / 5)) % 2 ? 0.1 : -0.06) : 0.16 + (Math.abs(y - 905) < 9 || Math.abs(y - 962) < 7 ? 0.55 : 0); }
  l += (r() - 0.5) * 0.3;
  BASE.push({x, y, s: 3.6 + r() * 1.6, p: r(), c: l > 0.8 ? pick(['#ffe2a8', '#f8cf95']) : l > 0.58 ? pick(['#eab07a', '#d99a86']) : l > 0.36 ? pick(['#b07796', '#9a6a9c']) : l > 0.14 ? pick(['#6a529a', '#5a4a92']) : pick(['#352f74', '#2a2a68', '#40367e'])});
}
const TWK = BASE.filter((d) => d.y < 860 && !inMin(d.x, d.y) && !inMosque(d.x, d.y)).filter(() => r() < 0.035);
// rekaan: bintang lapan bucu di tengah, bulan sabit kecil kiri dan kanan, setiap titik = satu mentol
type B = {x: number; y: number; g: number};
const BULB: B[] = [];
const seg = (pts: number[][], n: number, g: number) => { for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; for (let k = 0; k < n; k++) BULB.push({x: a[0] + ((b[0] - a[0]) * k) / n, y: a[1] + ((b[1] - a[1]) * k) / n, g}); } };
seg(Array.from({length: 16}, (_, i) => { const R = i % 2 ? 88 : 138, a = (i / 16) * TAU - TAU / 4; return [960 + Math.cos(a) * R, 420 + Math.sin(a) * R]; }), 3, 0);
seg(Array.from({length: 8}, (_, i) => { const a = (i / 8) * TAU; return [960 + Math.cos(a) * 46, 420 + Math.sin(a) * 46]; }), 2, 1);
for (const [cx, f] of [[690, 1], [1230, -1]]) { for (let i = 0; i <= 15; i++) { const a = 0.81 + (i / 15) * (TAU - 1.62); BULB.push({x: cx + Math.cos(a) * 88 * f, y: 408 + Math.sin(a) * 88, g: 2}); } for (let i = 1; i < 12; i++) { const a = 1.13 + (i / 12) * (TAU - 2.26); BULB.push({x: cx + (31 + Math.cos(a) * 70) * f, y: 408 + Math.sin(a) * 70, g: 2}); } }
const ROPES = [0, 1, 2, 3].map((i) => ({y: 262 + i * 104, sag: 26 + i * 6}));

export const M353MahyaLamps: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d')!;
    g.setTransform(2, 0, 0, 2, 0, 0);
    g.fillStyle = '#18225a'; g.fillRect(0, 0, W, H);
    const dot = (x: number, y: number, s: number) => { g.beginPath(); g.arc(x, y, Math.max(0, s), 0, TAU); g.fill(); };
    for (const d of BASE) { g.fillStyle = d.c; dot(d.x + wave(t, 1, d.y / 420 + d.x / 1900) * 2.2, d.y + wave(t, 1, d.p) * 1.2, d.s * (1 + 0.1 * wave(t, 2, d.p))); }
    for (const d of TWK) { const o = 0.5 + 0.5 * wave(t, 1 + Math.floor(d.p * 3), d.p * 7); g.globalAlpha = o; g.fillStyle = '#fff0c4'; dot(d.x, d.y, 1.5 + 3.2 * o); g.globalAlpha = 1; }
    const sway = (x: number, y: number) => { const u = (x - 430) / 1060, k = Math.sin(u * Math.PI); return [wave(t, 1, u * 0.3) * 11 * k * (y / 420), (wave(t, 2, u * 0.6) * 9 + 26) * k]; };
    g.lineWidth = 2; g.strokeStyle = 'rgba(255,214,150,0.4)';
    for (const p of ROPES) { g.beginPath(); for (let i = 0; i <= 40; i++) { const x = 456 + (i / 40) * 1008, [dx, dy] = sway(x, p.y); g.lineTo(x + dx, p.y + dy + Math.sin((i / 40) * Math.PI) * (p.sag - 26)); } g.stroke(); for (let i = 1; i < 34; i++) { const x = 456 + (i / 34) * 1008, [dx, dy] = sway(x, p.y), o = 0.45 + 0.55 * Math.max(0, wave(t, 3, -i / 11 + p.y)); g.fillStyle = `rgba(255,190,110,${o})`; dot(x + dx, p.y + dy + Math.sin((i / 34) * Math.PI) * (p.sag - 26), 3.6); } }
    for (let i = 0; i < 9; i++) { g.fillStyle = '#ffdf9e'; dot(960, 690 - i * 7, 4.4 - i * 0.2); } for (let i = 0; i < 13; i++) { const a = -TAU / 4 + 0.6 + (i / 12) * (TAU - 1.2); g.fillStyle = '#fff0c0'; dot(960 + Math.cos(a) * 15, 615 + Math.sin(a) * 15, 3.4); }
    BULB.forEach((b, i) => {
      const [dx, dy] = sway(b.x, b.y), run = Math.max(0, wave(t, 2, -i / 48)), o = b.g === 1 ? 0.6 + 0.4 * wave(t, 4) : 0.66 + 0.34 * run, x = b.x + dx, y = b.y + dy;
      const gr = g.createRadialGradient(x, y, 0, x, y, 40); gr.addColorStop(0, `rgba(255,205,120,${0.42 * o})`); gr.addColorStop(1, 'rgba(255,190,100,0)'); g.fillStyle = gr; g.fillRect(x - 40, y - 40, 80, 80);
      g.fillStyle = b.g === 1 ? '#ff9f6a' : '#ffd27a'; dot(x, y, 9.5 * (0.8 + 0.25 * o)); g.fillStyle = '#fffbe6'; dot(x, y, 5.2 * o + 1);
    });
    for (const m of minX) for (const y of [318, 548]) for (let i = 0; i < 7; i++) { const x = m - 42 + i * 14, o = 0.6 + 0.4 * wave(t, 3, i / 7); g.fillStyle = `rgba(255,196,104,${o * 0.4})`; dot(x, y, 13); g.fillStyle = '#fff0c0'; dot(x, y, 4.4); }
    for (let i = 0; i < 26; i++) { const a = Math.PI * (1 + i / 25), x = 960 + Math.cos(a) * 250, y = 900 + Math.sin(a) * 210; g.fillStyle = '#ffd894'; g.globalAlpha = 0.6 + 0.4 * wave(t, 2, i / 13); dot(x, y, 5); } g.globalAlpha = 1;
    for (let i = 0; i < 22; i++) { const x = 520 + i * 42, o = 0.6 + 0.4 * wave(t, 1, i * 0.37); g.fillStyle = `rgba(255,190,96,${o})`; for (let k = 0; k < 5; k++) dot(x + (k % 2) * 8, 1000 + k * 13, 5); }
  }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
