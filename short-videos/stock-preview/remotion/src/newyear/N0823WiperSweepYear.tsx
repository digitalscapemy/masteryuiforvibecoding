import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** pengelap cermin kereta menyapu hujan menampakkan 2028: bilah menyapu dua kali, titis terkumpul. */
type Pt = [number, number];
/** Rangka digit dalam kotak w x h (asal kiri atas). n = kepetakan, top = bahagian atas angka 8. */
const dig = (d: string, w: number, h: number, n = 2, top = 0.46): Pt[][] => {
  const se = (cx: number, cy: number, a: number, b: number, k: number, a0: number, a1: number): Pt[] => Array.from({length: k + 1}, (_, i) => {
    const q = a0 + ((a1 - a0) * i) / k, c = Math.cos(q), s = Math.sin(q);
    return [cx + a * Math.sign(c) * Math.abs(c) ** (2 / n), cy + b * Math.sign(s) * Math.abs(s) ** (2 / n)] as Pt;
  });
  const P = Math.PI;
  const sb = (l: Pt[]): Pt[] => [...l, l[1], l[2]];
  if (d === '0') return [sb(se(w / 2, h / 2, w / 2, h / 2, 64, -P / 2, 1.5 * P))];
  if (d === '8') { const a = (h * top) / 2, b = (h - 2 * a) / 2; return [sb(se(w / 2, a, w * 0.43, a, 44, P / 2, 2.5 * P)), sb(se(w / 2, 2 * a + b, w / 2, b, 52, -P / 2, 1.5 * P))]; }
  const b = Math.min(w / 2, h * 0.3), arc = se(w / 2, b, w / 2, b, 34, -P * 0.97, P * (n > 3 ? 0.1 : 0.17)), e = arc[arc.length - 1];
  const di: Pt[] = Array.from({length: 14}, (_, i) => { const q = (i + 1) / 14, m = 1 - q; return [m * m * e[0] + 2 * m * q * (e[0] - w * 0.1) + q * q * 0, m * m * e[1] + 2 * m * q * (e[1] + h * 0.16) + q * q * h] as Pt; });
  return [[...arc, ...di, ...Array.from({length: 8}, (_, i) => [((i + 1) / 8) * w, h] as Pt)]];
};
/** 2028 berpusat di x, atas di y: satu senarai garis setiap digit. */
const yr = (x: number, y: number, w: number, h: number, gap: number, n = 2, top = 0.46): Pt[][][] =>
  ['2', '0', '2', '8'].map((d, i) => dig(d, w, h, n, top).map((l) => l.map((p) => [p[0] + x - (4 * w + 3 * gap) / 2 + i * (w + gap), p[1] + y] as Pt)));
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => {
  const r = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => {
    const c = r.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); d(c); c.restore();
  });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const md = (a: number, b = 1) => ((a % b) + b) % b;
const tr = (c: CanvasRenderingContext2D, ls: Pt[][], w: number, k: string | CanvasGradient, cap: CanvasLineCap = 'round', dx = 0, dy = 0) => {
  c.lineWidth = w; c.strokeStyle = k; c.lineCap = cap; c.lineJoin = cap === 'round' ? 'round' : 'miter'; c.beginPath();
  for (const l of ls) l.forEach((p, i) => (i ? c.lineTo(p[0] + dx, p[1] + dy) : c.moveTo(p[0] + dx, p[1] + dy)));
  c.stroke();
};
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };
const bg = (c: CanvasRenderingContext2D, s: string[], a = 90) => {
  const q = (a * Math.PI) / 180, g = c.createLinearGradient(W / 2 - Math.cos(q) * W / 2, H / 2 - Math.sin(q) * H / 2, W / 2 + Math.cos(q) * W / 2, H / 2 + Math.sin(q) * H / 2);
  s.forEach((k, i) => g.addColorStop(i / (s.length - 1), k)); c.fillStyle = g; c.fillRect(0, 0, W, H);
};
const rg = (c: CanvasRenderingContext2D, x: number, y: number, r: number, s: [number, string][]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((e) => g.addColorStop(e[0], e[1])); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); };
const Y = yr(960, 400, 200, 290, 92, 2.6), L = Y.flat();
const DR = rnd(81, 620, 6);

export const N0823WiperSweepYear: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#24364a'}}>
      <Cv d={(c) => {
const cy = md(t * 2), wa = (c0: number) => { const s = c0 < 0.34 ? ss(0, 0.34, c0) : c0 < 0.68 ? 1 - ss(0.34, 0.68, c0) : 0; return -2.98 + s * 1.5; }, A = wa(cy);
bg(c, ['#1d2c40', '#3f5a72', '#e0926a', '#f4b882']); c.fillStyle = '#24384a'; c.beginPath(); c.moveTo(0, 620); [[200, 560], [420, 600], [700, 540], [960, 596], [1240, 530], [1500, 590], [1750, 550], [1920, 600], [1920, 910], [0, 910]].forEach((p) => c.lineTo(p[0], p[1])); c.fill();
c.fillStyle = '#2a3038'; c.beginPath(); c.moveTo(930, 600); c.lineTo(990, 600); c.lineTo(1560, 900); c.lineTo(360, 900); c.fill(); for (let i = 0; i < 8; i++) { const k = md(i / 8 + t * 4), z = k * k; c.fillStyle = `rgba(255,236,200,${0.9 * k})`; c.fillRect(960 - 2 - z * 12, 602 + z * 300, 4 + z * 24, 3 + z * 46); }
for (const [x, y, s, k] of [[700, 590, 26, '255,90,70'], [1180, 580, 22, '255,90,70'], [1010, 606, 15, '255,230,170'], [1032, 606, 15, '255,230,170'], [300, 540, 30, '255,190,110'], [1620, 530, 34, '255,190,110'], [1420, 560, 22, '140,230,190']] as const) rg(c, x, y, s * 2.3, [[0, `rgba(${k},.9)`], [0.5, `rgba(${k},.4)`], [1, `rgba(${k},0)`]]);
const swept = (x: number, y: number) => { const a = Math.atan2(y - 985, x - 1000), d = Math.hypot(x - 1000, y - 985), b = Math.atan2(y - 985, x - 330), e = Math.hypot(x - 330, y - 985); const hit = (q: number, r: number) => r > 90 && r < 900 && q > -2.98 && q < -1.48; let tm = 9; for (const [q, r] of [[a, d], [b, e]]) if (hit(q, r)) { const u = (q + 2.98) / 1.5, t1 = 0.34 * u, t2 = 0.68 - 0.34 * u; for (const v of [t1, t2]) tm = Math.min(tm, md(cy - v)); } return tm > 2 ? 1 : ss(0.02, 0.5, tm); };
c.fillStyle = 'rgba(190,214,230,.10)'; c.fillRect(0, 0, W, 900);
for (let i = 0; i < 4; i++) tr(c, L, 72 - i * 9, `rgba(255,248,230,${0.16 + i * 0.1})`); tr(c, L, 40, '#fffaf0');
for (const s of DR) { const x = s[0] * W, y0 = s[1] * 900, run = s[2] > 0.86, y = run ? md(s[1] + t * (1 + Math.floor(s[3] * 3))) * 980 - 40 : y0, w = swept(x, y); if (w < 0.03) continue; const r = (3 + s[4] ** 2 * 15) * w; c.fillStyle = 'rgba(20,34,50,.35)'; c.beginPath(); c.ellipse(x, y + r * 0.16, r, r * 1.16, 0, 0, TAU); c.fill(); const g = c.createLinearGradient(0, y - r, 0, y + r); g.addColorStop(0, 'rgba(60,84,108,.75)'); g.addColorStop(0.6, 'rgba(190,212,226,.55)'); g.addColorStop(1, 'rgba(255,240,220,.9)'); c.fillStyle = g; c.beginPath(); c.ellipse(x, y, r * 0.9, r * 1.06, 0, 0, TAU); c.fill(); if (r > 5) { c.fillStyle = 'rgba(255,255,255,.9)'; c.beginPath(); c.arc(x - r * 0.3, y - r * 0.4, r * 0.2, 0, TAU); c.fill(); } if (run) { c.strokeStyle = 'rgba(210,226,236,.25)'; c.lineWidth = r * 0.9; c.beginPath(); c.moveTo(x, y - r); c.lineTo(x + 3, y - 70 - s[5] * 90); c.stroke(); } }
for (const px of [330, 1000]) { c.save(); c.translate(px, 985); c.rotate(A); c.fillStyle = 'rgba(0,0,0,.28)'; c.fillRect(20, 12, 850, 13); c.fillStyle = '#0c1016'; c.beginPath(); c.moveTo(0, -13); c.lineTo(560, -7); c.lineTo(560, 7); c.lineTo(0, 13); c.fill(); c.fillRect(110, -19, 780, 9); c.fillStyle = '#2b333d'; c.fillRect(110, -11, 780, 4); c.restore(); }
c.fillStyle = '#0d1218'; c.beginPath(); c.moveTo(0, 900); c.quadraticCurveTo(960, 850, 1920, 900); c.lineTo(1920, 1080); c.lineTo(0, 1080); c.fill(); c.strokeStyle = '#2b3642'; c.lineWidth = 8; c.beginPath(); c.moveTo(0, 902); c.quadraticCurveTo(960, 852, 1920, 902); c.stroke(); for (const px of [330, 1000]) { c.fillStyle = '#1b222b'; c.beginPath(); c.arc(px, 985, 30, 0, TAU); c.fill(); }
c.strokeStyle = '#0a0e13'; c.lineWidth = 54; c.beginPath(); c.ellipse(1440, 1230, 330, 260, 0, Math.PI, TAU); c.stroke(); c.strokeStyle = '#222b35'; c.lineWidth = 10; c.beginPath(); c.ellipse(1440, 1230, 346, 278, 0, Math.PI, TAU); c.stroke(); for (let i = 0; i < 3; i++) rg(c, 1330 + i * 110, 940, 26, [[0, ['#ffb35c', '#7fe0c0', '#ff7a6a'][i]], [0.3, ['#ffb35c', '#7fe0c0', '#ff7a6a'][i]], [1, 'rgba(0,0,0,0)']]);
      }} />
    </AbsoluteFill>
  );
};
