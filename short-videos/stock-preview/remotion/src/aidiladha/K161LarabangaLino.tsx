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

/** Linocut: masjid putih berkayu gaya Afrika Barat dan pokok baobab, burung melintas. */
const BK = '#17120f', WT = '#f5ecd9', RD = '#b9472c';
const CUT = (() => { const r = mulberry32(77); return Array.from({length: 900}, () => [r(), r(), r(), r()]); })();
const gouge = (c: C, x: number, y: number, l: number, a: number, w: number) => { const dx = Math.cos(a), dy = Math.sin(a), nx = -dy * w, ny = dx * w; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + dx * l * 0.4 + nx, y + dy * l * 0.4 + ny, x + dx * l, y + dy * l); c.quadraticCurveTo(x + dx * l * 0.4 - nx, y + dy * l * 0.4 - ny, x, y); c.fill(); };
/** Piramid masjid dengan kayu toron. */
const tower = (c: C, x: number, y: number, w: number, h: number) => { const P = () => { c.beginPath(); c.moveTo(x - w / 2, y); c.quadraticCurveTo(x - w * 0.42, y - h * 0.55, x - w * 0.12, y - h * 0.94); c.quadraticCurveTo(x, y - h * 1.06, x + w * 0.12, y - h * 0.94); c.quadraticCurveTo(x + w * 0.42, y - h * 0.55, x + w / 2, y); c.closePath(); }; P(); c.fillStyle = WT; c.fill(); c.save(); P(); c.clip(); c.fillStyle = BK; for (let i = 0; i < 46; i++) { const q = CUT[(i * 7 + Math.round(x)) % 900], v = q[0], hw = (w / 2) * (1 - v * 0.8); gouge(c, x + hw * (0.1 + q[1] * 0.8), y - v * h * 0.95, 20 + q[2] * 22, 1.9, 2 + q[3] * 3.4); } c.restore(); P(); c.strokeStyle = BK; c.lineWidth = 9; c.lineJoin = 'round'; c.stroke(); for (let j = 1; j < 5; j++) { const yy = y - (h * j) / 5.2, hw = (w / 2) * (1 - (j / 5.2) * 0.84); for (const u of [-0.62, 0, 0.62]) { const X = x + u * hw; c.fillStyle = BK; c.fillRect(X - 17, yy - 7, 34, 14); c.fillStyle = RD; c.fillRect(X - 12, yy - 3.4, 24, 6.8); } for (const s of [-1, 1]) { c.fillStyle = BK; c.fillRect(s < 0 ? x - hw - 30 : x + hw - 6, yy - 7, 36, 14); } } c.fillStyle = BK; c.beginPath(); c.arc(x, y - h - 12, 13, 0, TAU); c.fill(); c.fillStyle = WT; c.beginPath(); c.arc(x - 3, y - h - 15, 5, 0, TAU); c.fill(); };

export const K161LarabangaLino: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = WT; c.fillRect(0, 0, W, H);
    // matahari merah dengan sinaran cungkil
    c.save(); c.translate(720, 380); for (let i = 0; i < 40; i++) { const a = (i / 40) * TAU + (TAU * t) / 20, l = i % 2 ? 130 : 220; c.fillStyle = RD; gouge(c, Math.cos(a) * 190, Math.sin(a) * 190, l, a, i % 2 ? 9 : 14); } c.fillStyle = RD; c.beginPath(); c.arc(0, 0, 166, 0, TAU); c.fill(); c.fillStyle = WT; for (let i = 0; i < 30; i++) { const q = CUT[i + 40], a = q[0] * TAU, r = 40 + q[1] * 112; gouge(c, Math.cos(a) * r, Math.sin(a) * r, 26, a + 1.57, 2.6); } c.restore();
    // garis langit mendatar beralun
    c.fillStyle = BK; for (let j = 0; j < 9; j++) for (let i = -1; i < 12; i++) { const x = i * 190 + (j % 2) * 95 + fr(t * (j % 2 ? 1 : 2)) * 190, y = 60 + j * 62, d = Math.hypot(x + 50 - 720, y - 380); const k = Math.min(1, (d - 470) / 70, y > 200 ? (1240 - x) / 70 : 1); if (k <= 0) continue; gouge(c, x, y + 5 * Math.sin(j * 2), 120 * (0.4 + 0.6 * k), 0.02, (3.4 + (j % 3)) * k); }
    // burung
    for (let i = 0; i < 8; i++) { const u = fr(t + i * 0.022), x = -80 + u * (W + 160), y = 190 + (i % 2 ? i * 13 : -i * 9) + 40 * Math.sin(u * TAU), f = 21 * wave(t, 10, i * 0.13); c.fillStyle = BK; c.beginPath(); c.moveTo(x - 46, y - f); c.quadraticCurveTo(x - 18, y - 15, x, y - 2); c.quadraticCurveTo(x + 18, y - 15, x + 46, y - f); c.quadraticCurveTo(x + 18, y + 3, x + 6, y + 9); c.lineTo(x + 22, y + 17); c.lineTo(x - 7, y + 10); c.quadraticCurveTo(x - 18, y + 3, x - 46, y - f); c.fill(); }
    // bukit dan tanah merah
    c.fillStyle = BK; c.beginPath(); c.moveTo(-10, 800); for (let x = -10; x <= W + 10; x += 30) c.lineTo(x, 742 - 36 * Math.sin(x / 260 + 0.5) - 9 * Math.sin(x / 60)); c.lineTo(W + 10, 1090); c.lineTo(-10, 1090); c.fill(); c.fillStyle = WT; for (let i = 0; i < 150; i++) { const q = CUT[i + 200]; gouge(c, q[0] * W, 744 - 36 * Math.sin(q[0] * W / 260 + 0.5) + 6 + q[1] * 60, 30 + q[2] * 30, 0.3 + q[3] * 0.3, 2.6); }
    c.fillStyle = RD; c.beginPath(); c.moveTo(-10, 1090); c.lineTo(-10, 842); c.quadraticCurveTo(500, 806, 1000, 838); c.quadraticCurveTo(1500, 868, W + 10, 836); c.lineTo(W + 10, 1090); c.fill(); for (let i = 0; i < 210; i++) { const q = CUT[i + 420], y = 862 + q[1] * 220; c.fillStyle = i % 3 ? BK : WT; gouge(c, q[0] * W, y, 40 + q[2] * 60, (q[3] - 0.5) * 0.24, 2 + q[2] * 3.4); }
    // bayang pokok berayun di tanah
    const sw = 0.018 * wave(t, 1) + 0.008 * wave(t, 3, 0.2);
    c.save(); c.translate(1560, 880); c.transform(1, 0, -1.5 - sw * 6, 0.2, 0, 0); c.fillStyle = BK; for (let i = 0; i < 7; i++) { c.beginPath(); c.ellipse(-250 + i * 84, 560 + (i % 2) * 60, 90, 60, 0, 0, TAU); c.fill(); } c.fillRect(-60, 0, 120, 520); c.restore();
    // masjid
    c.fillStyle = BK; c.beginPath(); c.ellipse(560, 912, 560, 26, 0, 0, TAU); c.fill(); const wall = (x: number, w: number, h: number) => { c.fillStyle = WT; c.strokeStyle = BK; c.lineWidth = 9; c.beginPath(); c.moveTo(x, 905); c.lineTo(x + 6, 905 - h); c.lineTo(x + w - 6, 905 - h); c.lineTo(x + w, 905); c.closePath(); c.fill(); c.stroke(); c.fillStyle = BK; for (let i = 0; i < 30; i++) { const q = CUT[i + Math.round(x)]; gouge(c, x + 14 + q[0] * (w - 40), 900 - q[1] * (h - 14), 22 + q[2] * 24, 0.1, 2 + q[3] * 2.4); } };
    wall(150, 820, 176); for (let i = 0; i < 9; i++) tower(c, 186 + i * 93, 905, 62, 226 + (i % 2) * 14); tower(c, 330, 908, 214, 430); tower(c, 786, 908, 230, 500);
    // pintu dan lubang cahaya
    c.fillStyle = BK; c.beginPath(); c.moveTo(520, 906); c.lineTo(520, 822); c.quadraticCurveTo(560, 764, 600, 822); c.lineTo(600, 906); c.fill(); c.fillStyle = RD; c.beginPath(); c.moveTo(534, 906); c.lineTo(534, 828); c.quadraticCurveTo(560, 790, 586, 828); c.lineTo(586, 906); c.fill(); c.fillStyle = BK; for (let i = 0; i < 4; i++) c.fillRect(534, 836 + i * 18, 52, 4); for (const x of [450, 670]) for (let q = 0; q < 3; q++) { c.beginPath(); c.moveTo(x - 15 + q * 0, 800 + q * 32); c.lineTo(x, 780 + q * 32); c.lineTo(x + 15, 800 + q * 32); c.fill(); }
    // baobab: batang tebal, dahan berayun
    c.save(); c.translate(1560, 900); const T = new Path2D('M-124 20C-86 -60 -104 -250 -84 -360C-96 -430 -170 -470 -236 -500L-226 -522C-150 -500 -100 -474 -66 -440C-70 -500 -104 -560 -132 -604L-110 -616C-70 -566 -40 -520 -24 -466C-14 -530 -10 -590 -20 -650L10 -652C22 -590 22 -530 26 -470C48 -520 84 -570 122 -606L142 -590C110 -548 80 -500 72 -444C112 -480 170 -506 232 -520L238 -496C176 -470 110 -430 94 -364C112 -250 92 -60 132 20Z'); c.transform(1, 0, sw, 1, 0, 0); c.fillStyle = BK; c.fill(T); c.save(); c.clip(T); c.fillStyle = WT; for (let i = 0; i < 130; i++) { const q = CUT[i + 600], y = -q[0] * 560; gouge(c, -90 + q[1] * 110 + Math.sin(y / 60) * 6, y, 46 + q[2] * 60, -1.57 + (q[3] - 0.5) * 0.3, 2.4 + q[2] * 3); } c.restore();
    const LF = [[-246, -528, 92], [-142, -640, 100], [-10, -690, 112], [132, -636, 100], [246, -540, 94], [-70, -590, 80], [66, -590, 80]]; for (const [x, y, r] of LF) { const o = 9 * wave(t, 2, x / 700); c.save(); c.translate(x + o, y); c.fillStyle = BK; c.beginPath(); for (let i = 0; i <= 26; i++) { const a = (i / 26) * TAU, k = i % 2 ? r : r * 0.84; c.lineTo(Math.cos(a) * k * 1.2, Math.sin(a) * k * 0.74); } c.fill(); for (let i = 0; i < 26; i++) { const q = CUT[(i * 5 + Math.round(r + x + 300)) % 900], a = q[0] * TAU, d = Math.sqrt(q[1]) * r * 0.78; c.fillStyle = i % 4 ? WT : RD; gouge(c, Math.cos(a) * d * 1.15 - 8, Math.sin(a) * d * 0.7, 24 + q[2] * 12, a + 0.05 * wave(t, 3, q[3]), 5); } c.restore(); } c.restore();
    // rumput hadapan
    for (let i = 0; i < 60; i++) { const x = i * 33 - 10, h = 40 + CUT[i][2] * 56, b = 12 * wave(t, 2, -x / 900) + (CUT[i][3] - 0.5) * 30; c.fillStyle = BK; c.beginPath(); c.moveTo(x - 6, 1090); c.quadraticCurveTo(x, 1070 - h * 0.6, x + b, 1080 - h); c.quadraticCurveTo(x + 9, 1070 - h * 0.5, x + 9, 1090); c.fill(); }
    c.strokeStyle = BK; c.lineWidth = 22; c.strokeRect(11, 11, W - 22, H - 22); c.fillStyle = WT; for (let i = 0; i < 90; i++) { const q = CUT[i + 100]; gouge(c, q[0] * W, i % 2 ? 7 : H - 9, 40, 0, 2); }
  }} /></AbsoluteFill>;
};
