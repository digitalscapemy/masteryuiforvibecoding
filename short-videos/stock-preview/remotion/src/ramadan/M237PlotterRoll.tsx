import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W} from '../lib';
import {Ctx, Cv, mod1} from './M201CompassConstruct';

/** Mesin plotter: lapan pen berayun pada rel sementara gulungan kertas naik, melukis jalur bintang berjalin. */
const X0 = 860, X1 = 1700, PY = 790, PER = 560, CYC = 2, NP = 8, MX = (X0 + X1) / 2;
const tri = (u: number) => { const m = mod1(u); return Math.asin(Math.sin(TAU * m) * 0.985) / (Math.PI / 2); };
const px = (k: number, u: number) => MX + (k < 4 ? 1 : -1) * (tri(u + (k % 4) / 4 + (k < 4 ? 0 : 0.125)) * 300 + 40 * Math.sin(TAU * 3 * (u + (k % 4) / 4 + (k < 4 ? 0 : 0.125))));
const COL = ['#1746ff', '#1746ff', '#1746ff', '#1746ff', '#ff5a3c', '#ff5a3c', '#ff5a3c', '#ff5a3c'];
const rr = (g: Ctx, x: number, y: number, w: number, h: number, r: number, f: string | CanvasGradient) => { g.beginPath(); g.roundRect(x, y, w, h, r); g.fillStyle = f; g.fill(); };
const vg = (g: Ctx, y: number, h: number, c: string[]) => { const l = g.createLinearGradient(0, y, 0, y + h); c.forEach((k, i) => l.addColorStop(i / (c.length - 1), k)); return l; };
const draw = (g: Ctx, t: number) => {
  // kertas keluar ke atas
  const p = g.createLinearGradient(X0, 0, X1, 0); p.addColorStop(0, '#e9eaf0'); p.addColorStop(0.06, '#ffffff'); p.addColorStop(0.9, '#fdfdff'); p.addColorStop(1, '#e2e4ee'); g.fillStyle = p; g.fillRect(X0, -10, X1 - X0, 960);
  g.fillStyle = '#cfd4e6'; for (let y = -30 - mod1(t * 22) * (1120 / 22); y < 960; y += 1120 / 22) { g.beginPath(); g.arc(X0 + 20, y, 6, 0, TAU); g.arc(X1 - 20, y, 6, 0, TAU); g.fill(); }
  g.save(); g.beginPath(); g.rect(X0, -10, X1 - X0, PY + 10); g.clip(); g.lineJoin = 'round'; g.lineCap = 'round';
  for (const [w, k0] of [[13, 0], [4.6, 1]] as const) for (let k = 0; k < NP; k++) { g.beginPath(); for (let d = 0; d <= PY + 12; d += 4) { const x = px(k, t * CYC - d / PER); d ? g.lineTo(x, PY - d) : g.moveTo(x, PY); } g.strokeStyle = k0 ? COL[k] : k < 4 ? 'rgba(23,70,255,0.12)' : 'rgba(255,90,60,0.12)'; g.lineWidth = w; g.stroke(); }
  // bintang dicop pada paksi setiap separuh tempoh
  g.restore();
  // badan mesin
  g.fillStyle = 'rgba(30,40,90,0.14)'; g.fillRect(X0, PY + 34, X1 - X0, 60);
  rr(g, X0 - 120, 850, X1 - X0 + 240, 190, 36, vg(g, 850, 190, ['#ffffff', '#e4e8f4', '#b9c1da'])); rr(g, X0 - 90, 880, X1 - X0 + 180, 16, 8, '#2a335c');
  rr(g, X0 - 70, 930, 190, 70, 18, '#1d2547'); for (let i = 0; i < 9; i++) { const h = 10 + 30 * Math.abs(Math.sin(TAU * (t * 2 + i / 9))); rr(g, X0 - 52 + i * 18, 984 - h, 9, h, 4, i % 3 ? '#5f8bff' : '#ff7a5c'); }
  for (let i = 0; i < 3; i++) { const x = X1 - 120 + i * 66; g.beginPath(); g.arc(x, 966, 24, 0, TAU); g.fillStyle = vg(g, 942, 48, ['#ffffff', '#c3cbe2']); g.fill(); g.strokeStyle = '#98a3c6'; g.lineWidth = 2; g.stroke(); const a = TAU * (t * (i + 1)) - 1.2; g.beginPath(); g.moveTo(x + 6 * Math.cos(a), 966 + 6 * Math.sin(a)); g.lineTo(x + 19 * Math.cos(a), 966 + 19 * Math.sin(a)); g.strokeStyle = '#1746ff'; g.lineWidth = 5; g.stroke(); }
  // penggelek + tiang sisi
  rr(g, X0 - 60, 826, X1 - X0 + 120, 34, 17, vg(g, 826, 34, ['#8a94b8', '#eef1fa', '#6f7aa3'])); for (let i = 0; i < 26; i++) { const x = X0 - 40 + mod1((i + 0) / 26) * (X1 - X0 + 80), s = mod1(t * CYC * 2) * 0; rr(g, x + s, 830, 4, 26, 2, 'rgba(60,70,110,0.22)'); }
  for (const s of [X0 - 112, X1 + 34]) { rr(g, s, 660, 78, 230, 24, vg(g, 660, 230, ['#ffffff', '#cfd6ea'])); g.beginPath(); g.arc(s + 39, 843, 25, 0, TAU); g.fillStyle = '#2a335c'; g.fill(); for (let i = 0; i < 8; i++) { const a = (i * TAU) / 8 - t * TAU * 3; g.beginPath(); g.moveTo(s + 39, 843); g.lineTo(s + 39 + 19 * Math.cos(a), 843 + 19 * Math.sin(a)); g.strokeStyle = '#8fa0e0'; g.lineWidth = 4; g.stroke(); } }
  // rel
  for (const y of [704, 738]) rr(g, X0 - 80, y, X1 - X0 + 160, 13, 6, vg(g, y, 13, ['#f4f6fd', '#7e89b0']));
  const ks = Array.from({length: NP}, (_, k) => k).sort((a, b) => (a < 4 ? 0 : 1) - (b < 4 ? 0 : 1));
  for (const k of ks) { const x = px(k, t * CYC), c = COL[k], up = k < 4 ? 0 : 6; g.beginPath(); g.ellipse(x + 12, PY + 5, 18, 5, 0, 0, TAU); g.fillStyle = 'rgba(20,30,80,0.2)'; g.fill(); rr(g, x - 25, 690 + up, 50, 66, 11, vg(g, 690, 66, ['#ffffff', '#d3daee'])); g.strokeStyle = '#aab4d4'; g.lineWidth = 2; g.stroke(); rr(g, x - 10, 668 + up, 20, 98, 6, c); rr(g, x - 6, 672 + up, 5, 88, 2, 'rgba(255,255,255,0.45)'); g.beginPath(); g.moveTo(x - 9, 765); g.lineTo(x + 9, 765); g.lineTo(x + 1.6, PY); g.lineTo(x - 1.6, PY); g.closePath(); g.fillStyle = '#2a335c'; g.fill(); }
};
export const M237PlotterRoll: React.FC = () => (
  <AbsoluteFill style={{background: 'linear-gradient(120deg, #dfe6fb 0%, #c4d0f4 60%, #a9b9ea 100%)'}}>
    <svg width={W} height={H} style={{position: 'absolute'}}><rect y={960} width={W} height={120} fill="#8fa2dc" /><circle cx={300} cy={330} r={250} fill="#fff" opacity={0.28} /><circle cx={300} cy={330} r={170} fill="#fff" opacity={0.25} /></svg>
    <Cv res={0.1} style={{opacity: 0.4}} draw={(g) => { rr(g, X0 - 110, 940, X1 - X0 + 270, 120, 30, '#1c2a66'); g.fillStyle = 'rgba(28,42,102,0.4)'; g.fillRect(X0 + 14, 0, X1 - X0 + 20, 900); }} />
    <Cv draw={draw} />
  </AbsoluteFill>
);
