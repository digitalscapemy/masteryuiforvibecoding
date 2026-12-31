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

/** Meja pasir bulat: bola keluli melukis kubah dalam pasir, kemudian laluan disapu semula. */
type P2 = [number, number];
const seg = (o: P2[], f: (u: number) => P2, n: number) => { for (let i = 0; i <= n; i++) o.push(f(i / n)); };
/** Satu laluan berterusan yang membentuk masjid, tertutup. */
const PATH = (() => {
  const o: P2[] = []; const dome = (x: number, y: number, w: number, h: number) => (u: number): P2 => { const v = u * 2 - 1, a = 1 - Math.abs(v), b = 1 + 0.18 * Math.sin(Math.PI * Math.min(1, a * 1.8)); return [x + v * w * b * Math.min(1, 0.0 + 1), y - h * (0.74 * Math.pow(a, 0.5) + 0.26 * Math.pow(a, 3))]; };
  const L = (x0: number, y0: number, x1: number, y1: number, n = 24) => seg(o, (u) => [x0 + (x1 - x0) * u, y0 + (y1 - y0) * u], n);
  // menara kiri, naik dan turun
  L(-330, 250, -270, 250); L(-270, 250, -270, -120); L(-270, -120, -290, -120, 6); L(-290, -120, -290, -146, 4); L(-290, -146, -268, -146, 6); L(-268, -146, -266, -220, 10); seg(o, (u) => [-266 + 22 * u, -220 - 70 * u * u], 10); seg(o, (u) => [-244 + 22 * u, -290 + 70 * (1 - (1 - u) ** 2)], 10); L(-222, -220, -220, -146, 10); L(-220, -146, -198, -146, 6); L(-198, -146, -198, -120, 4); L(-198, -120, -218, -120, 6); L(-218, -120, -218, 60, 20); L(-218, 60, -176, 60, 8);
  // kubah bergaris sepusat
  for (let k = 0; k < 6; k++) { const w = 168 - k * 25, h = 262 - k * 34, f = dome(0, 60, w, h); seg(o, k % 2 ? (u) => f(1 - u) : f, 70); if (k < 5) L(o[o.length - 1][0], 60, (k % 2 ? -1 : 1) * (168 - (k + 1) * 25), 60, 6); }
  L(o[o.length - 1][0], 60, 218, 60, 24);
  L(218, 60, 218, -120, 20); L(218, -120, 198, -120, 6); L(198, -120, 198, -146, 4); L(198, -146, 220, -146, 6); L(220, -146, 222, -220, 10); seg(o, (u) => [222 + 22 * u, -220 - 70 * u * u], 10); seg(o, (u) => [244 + 22 * u, -290 + 70 * (1 - (1 - u) ** 2)], 10); L(266, -220, 268, -146, 10); L(268, -146, 290, -146, 6); L(290, -146, 290, -120, 4); L(290, -120, 270, -120, 6); L(270, -120, 270, 250, 30); L(270, 250, 216, 250, 8);
  // gerbang bawah
  for (let i = 0; i < 5; i++) { const x = 172 - i * 86; L(o[o.length - 1][0], 250, x + 32, 250, 6); L(x + 32, 250, x + 32, 168, 10); seg(o, (u) => [x + 32 - 32 * u, 168 - 46 * Math.sqrt(u) * 1], 12); seg(o, (u) => [x - 32 * u, 122 + 46 * (1 - Math.sqrt(1 - u))], 12); L(x - 32, 168, x - 32, 250, 10); }
  L(o[o.length - 1][0], 250, -330, 250, 12); L(-330, 250, -330, 278, 4); L(-330, 278, 330, 278, 40); L(330, 278, 330, 304, 4); L(330, 304, -330, 304, 40); L(-330, 304, -330, 250, 5);
  // sampel semula pada jarak sekata
  const D = [0]; for (let i = 1; i < o.length; i++) D.push(D[i - 1] + Math.hypot(o[i][0] - o[i - 1][0], o[i][1] - o[i - 1][1])); const T = D[D.length - 1], n = 1500, r: P2[] = []; let j = 0; for (let i = 0; i < n; i++) { const d = (i / n) * T; while (D[j + 1] < d) j++; const u = (d - D[j]) / Math.max(1e-6, D[j + 1] - D[j]); r.push([o[j][0] + (o[j + 1][0] - o[j][0]) * u, o[j][1] + (o[j + 1][1] - o[j][1]) * u]); } return r;
})();
const GRN = (() => { const r = mulberry32(58); return Array.from({length: 9000}, () => { const a = r() * TAU, d = Math.sqrt(r()) * 446; return [Math.cos(a) * d, Math.sin(a) * d, r()]; }); })();
const KX = 1290, KY = 540;

export const K189SandTable: React.FC = () => {
  const t = useT(); const n = PATH.length, hd = fr(t + 0.86);
  // bola lukis 0..0.8, kemudian sapu 0.8..1 dengan lengan berputar
  const DR = 0.74, prog = Math.min(1, hd / 0.66), wipe = Math.max(0, (hd - DR) / (1 - DR));
  const wa = -Math.PI / 2 + TAU * Math.min(1, Math.max(0, wipe - 0.06) / 0.88);
  return <AbsoluteFill><Cv draw={(c) => {
    // lantai kayu gelap hangat
    c.fillStyle = '#5a3a28'; c.fillRect(0, 0, W, H); for (let i = 0; i < 9; i++) { c.fillStyle = ['#6a4630', '#5f3e2a', '#724c34', '#593825'][i % 4]; c.fillRect(0, i * 122, W, 119); for (let k = 0; k < 9; k++) { c.strokeStyle = 'rgba(30,14,8,0.22)'; c.lineWidth = 2; c.beginPath(); for (let x = 0; x <= W; x += 60) c.lineTo(x, i * 122 + 12 + k * 12 + 5 * Math.sin(x / (180 + k * 23) + i * 2 + k)); c.stroke(); } } c.fillStyle = lin(c, 0, 0, W, H, [0, 'rgba(255,214,160,0.35)'], [0.5, 'rgba(255,214,160,0.05)'], [1, 'rgba(20,8,4,0.5)']); c.fillRect(0, 0, W, H);
    // meja: rim tembaga
    c.shadowColor = 'rgba(16,6,2,0.65)'; c.shadowBlur = 60; c.shadowOffsetX = 30; c.shadowOffsetY = 38; c.fillStyle = '#7a4326'; c.beginPath(); c.arc(KX, KY, 508, 0, TAU); c.fill(); c.shadowColor = 'transparent'; const rm = c.createConicGradient(-0.8, KX, KY); [[0, '#ffd9b0'], [0.12, '#c4713f'], [0.3, '#7c3f22'], [0.5, '#e09a66'], [0.62, '#a85a30'], [0.8, '#6e361c'], [1, '#ffd9b0']].forEach(([a, b]) => rm.addColorStop(a as number, b as string)); c.fillStyle = rm; c.beginPath(); c.arc(KX, KY, 506, 0, TAU); c.fill(); c.fillStyle = '#4a2412'; c.beginPath(); c.arc(KX, KY, 462, 0, TAU); c.fill();
    // pasir
    c.save(); c.beginPath(); c.arc(KX, KY, 454, 0, TAU); c.clip(); c.fillStyle = lin(c, KX - 454, KY - 454, KX + 454, KY + 454, [0, '#f6e2be'], [0.6, '#e2c391'], [1, '#c39c66']); c.fillRect(KX - 460, KY - 460, 920, 920); c.translate(KX, KY);
    // alur pusar lembut latar
    c.lineWidth = 7; for (let r = 356; r < 452; r += 15) { c.strokeStyle = 'rgba(122,78,36,0.22)'; c.beginPath(); c.arc(-1.6, -1.6, r, 0, TAU); c.stroke(); c.strokeStyle = 'rgba(255,248,226,0.4)'; c.beginPath(); c.arc(2.4, 2.4, r, 0, TAU); c.stroke(); }
    // alur dilukis; semasa sapuan hanya bahagian yang belum dilalui lengan kekal
    const e = Math.floor(prog * (n - 1)); c.save(); if (wipe > 0) { c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 470, wa, Math.PI * 1.5 + 0.0001); c.closePath(); if (wa >= Math.PI * 1.5 - 0.001) c.rect(0, 0, 0, 0); c.clip(); } if (!(wipe > 0 && wa >= Math.PI * 1.5 - 0.001)) { const tr = (dx: number, dy: number, w: number, k: string) => { c.strokeStyle = k; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); for (let i = 0; i <= e; i++) c.lineTo(PATH[i][0] * 1.08 + dx, PATH[i][1] * 1.08 + dy); c.stroke(); }; tr(0, 0, 19, 'rgba(252,236,204,0.95)'); tr(3.6, 3.6, 14, '#fff8e4'); tr(-1.5, -1.5, 12, '#a87a48'); tr(1.6, 1.8, 7.5, '#c99f69'); } c.restore();
    // lengan sapu nipis
    if (wipe > 0) { const s = Math.min(1, wipe * 14, (1 - wipe) * 14); c.save(); c.rotate(wa); c.globalAlpha = s; c.fillStyle = 'rgba(70,36,14,0.3)'; c.fillRect(0, 8, 452, 18); c.fillStyle = lin(c, 0, -10, 0, 12, [0, '#ffe2c0'], [0.5, '#c4713f'], [1, '#6e361c']); c.fillRect(-14, -9, 466, 18); for (let i = 0; i < 26; i++) { c.fillStyle = 'rgba(255,246,220,0.8)'; c.beginPath(); c.arc(16 + i * 17, 17 + (i % 3) * 3, 7, 0, TAU); c.fill(); } c.restore(); }
    for (const [x, y, a] of GRN) { c.fillStyle = a > 0.62 ? 'rgba(255,252,236,0.5)' : a > 0.3 ? 'rgba(120,78,38,0.26)' : 'rgba(190,140,86,0.35)'; c.fillRect(x, y, 2.2, 2.2); }
    // bola keluli
    { const back = Math.min(1, wipe * 1), p = PATH[e], bx = (wipe > 0 ? PATH[0][0] : p[0]) * 1.08, by = (wipe > 0 ? PATH[0][1] : p[1]) * 1.08; void back; c.fillStyle = 'rgba(70,36,14,0.42)'; c.beginPath(); c.ellipse(bx + 13, by + 15, 21, 18, 0.7, 0, TAU); c.fill(); c.fillStyle = rad(c, bx - 6, by - 8, 27, [0, '#ffffff'], [0.3, '#cfd6de'], [0.7, '#69727e'], [1, '#2e343e']); c.beginPath(); c.arc(bx, by, 19, 0, TAU); c.fill(); c.fillStyle = 'rgba(240,206,150,0.55)'; c.beginPath(); c.arc(bx, by, 16, 0.5, 2.2); c.arc(bx, by - 3, 13, 2.2, 0.5, true); c.fill(); }
    c.fillStyle = rad(c, 0, 0, 456, [0, 'rgba(60,26,8,0)'], [0.9, 'rgba(60,26,8,0)'], [1, 'rgba(60,26,8,0.5)']); c.fillRect(-460, -460, 920, 920); c.restore();
    // bayang daun beralun di lantai
    c.save(); c.translate(150, 1010); for (let i = 0; i < 9; i++) { c.save(); c.rotate(-1.75 + i * 0.24 + 0.035 * wave(t, 1, i * 0.07) + 0.012 * wave(t, 3, i * 0.1)); c.fillStyle = 'rgba(26,10,4,0.3)'; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(220, -52, 470, 0); c.quadraticCurveTo(220, 36, 0, 0); c.fill(); c.restore(); } c.restore();
  }} /></AbsoluteFill>;
};
