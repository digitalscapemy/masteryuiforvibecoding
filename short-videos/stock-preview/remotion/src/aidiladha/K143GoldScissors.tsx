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

/** 3D minimal mewah: gunting emas tahallul membuka dan menutup, helaian halus gugur perlahan. */
const G = (c: C, x0: number, y0: number, x1: number, y1: number) => lin(c, x0, y0, x1, y1, [0, '#7a5012'], [0.18, '#e6b552'], [0.36, '#fff6cf'], [0.5, '#d79c38'], [0.72, '#8d5d18'], [0.88, '#f3cf77'], [1, '#6b430d']);
const HR = (() => { const r = mulberry32(52); return Array.from({length: 46}, () => ({x: 250 + r() * 470, p: r(), k: 1 + Math.floor(r() * 2), l: 24 + r() * 46, b: (r() - 0.5) * 34, s: r()})); })();
const PX = 1010, PY = 470;

const Blade = (c: C, sd: number, open: number, sh: boolean) => {
  c.save(); c.translate(PX + (sh ? 46 : 0), PY + (sh ? 74 : 0)); c.rotate(-0.36 + sd * open);
  if (sh) c.fillStyle = 'rgba(92,96,72,0.24)';
  const bl = () => { c.beginPath(); c.moveTo(38, sd * 30); c.lineTo(20, -sd * 34); c.bezierCurveTo(-160, -sd * 40, -420, -sd * 26, -610, sd * 3); c.bezierCurveTo(-420, sd * 13, -170, sd * 15, 38, sd * 30); c.fill(); };
  if (!sh) c.fillStyle = lin(c, 0, -sd * 40, 0, sd * 24, [0, '#fff8dc'], [0.22, '#e9bd62'], [0.55, '#b98029'], [0.7, '#ffeeb8'], [1, '#93621c']); bl();
  if (!sh) { c.fillStyle = 'rgba(255,253,238,0.85)'; c.beginPath(); c.moveTo(16, sd * 17); c.bezierCurveTo(-170, sd * 8, -420, sd * 7, -606, sd * 3); c.bezierCurveTo(-420, sd * 12, -170, sd * 14, 34, sd * 26); c.fill(); c.strokeStyle = 'rgba(110,70,16,0.5)'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, -sd * 12); c.bezierCurveTo(-140, -sd * 16, -320, -sd * 12, -470, -sd * 2); c.stroke(); for (let i = 0; i < 5; i++) { const x = -40 - i * 58; c.fillStyle = 'rgba(112,72,18,0.55)'; c.save(); c.translate(x, -sd * (15 - i)); c.rotate(TAU / 8); c.fillRect(-6 + i * 0.7, -6 + i * 0.7, 12 - i * 1.4, 12 - i * 1.4); c.restore(); } }
  // tangkai melengkung dan gelang jari
  const arm = (w: number, k: string | CanvasGradient) => { c.strokeStyle = k; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(16, 0); c.bezierCurveTo(110, sd * 6, 170, sd * 26, 250, sd * 74); c.stroke(); c.beginPath(); c.ellipse(362, sd * 120, 128, 86, sd * 0.36, 0, TAU); c.stroke(); };
  if (sh) arm(46, 'rgba(92,96,72,0.24)'); else { arm(46, G(c, 40, -sd * 60, 330, sd * 240)); arm(30, G(c, 330, sd * 230, 60, -sd * 40)); arm(9, 'rgba(255,250,222,0.8)'); }
  c.restore();
};

export const K143GoldScissors: React.FC = () => {
  const t = useT(), open = 0.055 + 0.235 * (0.5 - 0.5 * Math.cos(TAU * 3 * t)), fl = 8 * wave(t, 1);
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = lin(c, 0, 0, W, H, [0, '#dfe5d0'], [0.5, '#c6d0b4'], [1, '#a5b392']); c.fillRect(0, 0, W, H);
    c.fillStyle = rad(c, 560, 260, 1000, [0, 'rgba(255,255,244,0.75)'], [1, 'rgba(255,255,240,0)']); c.fillRect(0, 0, W, H);
    // gerbang latar lembut bertindih
    for (let i = 0; i < 5; i++) { const s = 1 - i * 0.15, x = 1490, y = 1090; c.fillStyle = ['#b7c3a4', '#c1ccaf', '#cbd5ba', '#d6dec6', '#e2e8d4'][i]; c.save(); c.shadowColor = 'rgba(84,96,66,0.3)'; c.shadowBlur = 26; c.shadowOffsetX = -8; c.shadowOffsetY = 12; c.beginPath(); c.moveTo(x - 440 * s, y); c.lineTo(x - 440 * s, y - 540 * s); c.bezierCurveTo(x - 440 * s, y - 800 * s, x - 150 * s, y - 850 * s, x, y - 1010 * s); c.bezierCurveTo(x + 150 * s, y - 850 * s, x + 440 * s, y - 800 * s, x + 440 * s, y - 540 * s); c.lineTo(x + 440 * s, y); c.fill(); c.restore(); }
    // cahaya tingkap serong
    for (let i = 0; i < 3; i++) { const x = 120 + i * 210 + 30 * wave(t, 1); poly(c, 'rgba(255,255,240,0.2)', [x, 0], [x + 130, 0], [x + 620, H], [x + 440, H]); }
    // kain putih berlipat di bawah
    for (let i = 0; i < 4; i++) { const y = 900 + i * 48; c.fillStyle = ['#f3efe2', '#fdfbf3', '#efeadb', '#fffef8'][i]; c.save(); c.shadowColor = 'rgba(84,96,66,0.35)'; c.shadowBlur = 20; c.shadowOffsetY = -5; c.beginPath(); c.moveTo(-20, y + 30); c.bezierCurveTo(260, y - 34 + 6 * wave(t, 1, i * 0.2), 460, y + 48, 760, y + 6 + 6 * wave(t, 1, i * 0.2 + 0.3)); c.bezierCurveTo(980, y - 20, 1200, y + 44, 1320, y + 180); c.lineTo(-20, y + 220); c.fill(); c.restore(); c.strokeStyle = 'rgba(190,184,160,0.5)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-20, y + 44); c.bezierCurveTo(260, y - 18, 460, y + 64, 760, y + 22); c.bezierCurveTo(980, y - 4, 1180, y + 60, 1290, y + 180); c.stroke(); }
    // helaian gugur
    const strand = (h: typeof HR[number], sh: boolean) => { const u = fr(h.p + h.k * t), y = 330 + u * 600, x = h.x + h.b * Math.sin(u * TAU * 1.5 + h.s * 6) + (sh ? 22 : 0), a = 0.6 * Math.sin(u * TAU + h.s * 9) + h.s * 2, o = Math.min(1, u * 9, (1 - u) * 6); if (y > 930) return; c.save(); c.translate(x, y + (sh ? 34 : 0)); c.rotate(a); c.strokeStyle = sh ? `rgba(84,96,66,${0.15 * o})` : `rgba(62,44,34,${0.85 * o})`; c.lineWidth = sh ? 5 : 3; c.lineCap = 'round'; c.beginPath(); c.moveTo(-h.l / 2, 0); c.quadraticCurveTo(0, h.b * 0.6, h.l / 2, 0); c.stroke(); c.restore(); };
    HR.forEach((h) => strand(h, true)); HR.forEach((h, i) => { if (i % 2) strand(h, false); });
    c.save(); c.translate(0, fl); Blade(c, 1, open, true); Blade(c, -1, open, true); Blade(c, 1, open, false); c.save(); c.globalAlpha = 0.3; c.translate(8, 12); c.filter = 'none'; c.restore(); Blade(c, -1, open, false);
    // skru
    c.save(); c.translate(PX, PY); c.fillStyle = 'rgba(80,50,10,0.5)'; c.beginPath(); c.arc(4, 6, 31, 0, TAU); c.fill(); c.fillStyle = rad(c, -9, -11, 42, [0, '#fffbe4'], [0.45, '#e2b04e'], [1, '#7a5012']); c.beginPath(); c.arc(0, 0, 29, 0, TAU); c.fill(); c.rotate(-0.36 + 0.5 * open); c.fillStyle = '#6b430d'; c.fillRect(-18, -3.4, 36, 6.8); c.fillStyle = 'rgba(255,246,206,0.8)'; c.fillRect(-18, 3, 36, 1.8); c.restore();
    c.restore(); HR.forEach((h, i) => { if (!(i % 2)) strand(h, false); });
    // kilau
    for (const [x, y, p] of [[560, 640, 0], [1330, 400, 0.33], [860, 500, 0.66], [1390, 280, 0.5]]) { const s = 46 * Math.max(0, wave(t, 2, p)) ** 5; if (s < 1) continue; c.fillStyle = '#fffef2'; c.beginPath(); for (let n = 0; n < 8; n++) { const a = (n / 8) * TAU, r = n % 2 ? s * 0.12 : s; c.lineTo(x + Math.cos(a) * r, y + fl + Math.sin(a) * r); } c.fill(); }
  }} /></AbsoluteFill>;
};
