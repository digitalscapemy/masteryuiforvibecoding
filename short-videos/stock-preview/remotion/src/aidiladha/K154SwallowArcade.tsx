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

/** Gouache klasik: burung layang-layang memberi makan anak di sarang bawah gerbang batu masjid. */
const GRN = (() => { const r = mulberry32(14); return Array.from({length: 2600}, () => [r() * W, r() * H, 1 + r() * 3.4, r()]); })();
const NEST = [[560, 330], [1010, 268], [1420, 372]] as [number, number][];

/** Burung terbang: w = kepak -1..1, dilihat sisi. */
const swallow = (c: C, x: number, y: number, s: number, f: number, w: number, rot: number) => {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s * f, s); const u = w * 62;
  c.fillStyle = '#182c55'; c.beginPath(); c.moveTo(4, 0); c.bezierCurveTo(-10, -u * 0.8, -44, -u * 1.25, -104, -u * 1.45); c.bezierCurveTo(-64, -u * 0.6, -42, -4, -22, 9); c.fill();
  c.beginPath(); c.moveTo(-36, 2); c.lineTo(-118, -13); c.lineTo(-62, 7); c.lineTo(-112, 23); c.lineTo(-34, 13); c.fill();
  c.fillStyle = '#fbeedd'; c.beginPath(); c.moveTo(40, -3); c.bezierCurveTo(26, 16, -14, 20, -44, 8); c.bezierCurveTo(-18, -4, 14, -10, 40, -3); c.fill();
  c.fillStyle = '#22407a'; c.beginPath(); c.moveTo(49, -4); c.bezierCurveTo(40, -17, 24, -17, 10, -12); c.bezierCurveTo(-12, -9, -32, -2, -50, 6); c.bezierCurveTo(-18, 2, 20, 2, 40, 0); c.fill(); c.fillStyle = '#c4573a'; c.beginPath(); c.moveTo(47, -4); c.bezierCurveTo(42, 5, 32, 9, 23, 7); c.bezierCurveTo(28, 1, 36, -4, 47, -4); c.fill();
  c.fillStyle = '#ecb04e'; c.beginPath(); c.moveTo(47, -8); c.lineTo(59, -4); c.lineTo(46, -1); c.fill(); c.fillStyle = '#0d1a34'; c.beginPath(); c.arc(38, -8, 2.8, 0, TAU); c.fill();
  c.fillStyle = '#2c5096'; c.beginPath(); c.moveTo(16, -6); c.bezierCurveTo(4, -u, -30, -u * 1.5, -90, -u * 1.75); c.bezierCurveTo(-52, -u * 0.7, -30, -2, -12, 8); c.fill(); c.restore();
};

export const K154SwallowArcade: React.FC = () => {
  const t = useT();
  // lintasan: masuk ke sarang, singgah sebentar, keluar
  const fly = (i: number) => { const f = fr(t * 2 + i * 0.36 + (i === 1 ? 0.2 : 0)), [nx, ny] = NEST[i], IN = i % 2 ? [W + 160, 980] : [-160, 1000], OUT = i % 2 ? [-170, 620] : [W + 170, 660]; if (f < 0.36) { const u = f / 0.36, e = 1 - (1 - u) ** 2; return {x: IN[0] + (nx + (i % 2 ? 78 : -78) - IN[0]) * e, y: IN[1] + (ny + 66 - IN[1]) * e + 90 * Math.sin(u * Math.PI), f: i % 2 ? -1 : 1, w: Math.sin(u * TAU * 5) * (1 - 0.2 * u), r: (i % 2 ? 1 : -1) * (0.42 * (1 - u)), at: false, o: 1}; } if (f < 0.54) { const u = (f - 0.36) / 0.18; return {x: nx + (i % 2 ? 78 : -78) + 0, y: ny + 66 + 5 * Math.sin(u * TAU * 3), f: i % 2 ? -1 : 1, w: Math.sin(u * TAU * 4), r: 0, at: true, o: 1}; } if (f < 0.92) { const u = (f - 0.54) / 0.38, e = u * u * (1.6 - 0.6 * u); return {x: nx + (i % 2 ? 78 : -78) + (OUT[0] - nx) * e, y: ny + 66 + (OUT[1] - ny) * e + 150 * Math.sin(u * Math.PI) * (1 - u * 0.4), f: i % 2 ? -1 : 1, w: Math.sin(u * TAU * 5), r: (i % 2 ? -1 : 1) * 0.3 * Math.cos(u * Math.PI), at: false, o: 1}; } return null; };
  return <AbsoluteFill><Cv draw={(c) => {
    // langit di sebalik gerbang
    c.fillStyle = lin(c, 0, 0, 0, H, [0, '#4d93c4'], [0.6, '#a9d2dc'], [1, '#f8e2b8']); c.fillRect(0, 0, W, H);
    for (const [x, y, s, p] of [[300, 640, 1.3, 0], [980, 760, 1, 0.3], [1500, 600, 1.2, 0.6]]) { const X = x + 50 * wave(t, 1, p); for (const [a, b, r, k] of [[-90, 14, 60, 0.7], [0, -10, 84, 0.85], [96, 12, 64, 0.7], [0, 30, 120, 0.45]]) { c.fillStyle = `rgba(255,250,238,${k})`; c.beginPath(); c.ellipse(X + a * s, y + b * s, r * s, r * 0.5 * s, 0, 0, TAU); c.fill(); } }
    c.fillStyle = '#88a7a0'; c.beginPath(); c.moveTo(0, 1090); for (let x = 0; x <= W; x += 30) c.lineTo(x, 960 - 50 * Math.sin(x / 230 + 1) - 12 * Math.sin(x / 61)); c.lineTo(W, 1090); c.fill(); for (let i = 0; i < 24; i++) { const x = 40 + i * 82 + (i % 3) * 16; c.fillStyle = i % 2 ? '#5f8a72' : '#6f9a7c'; c.beginPath(); c.ellipse(x, 985 - 40 * Math.sin(x / 230 + 1), 15, 64 + (i % 4) * 14, 0, 0, TAU); c.fill(); }
    // dua lapisan gerbang batu melengkung dilihat dari bawah
    const layer = (dx: number, sc: number, y0: number, a: string, b: string, dk: string, th: number) => { for (let i = -1; i < 5; i++) { const cx = dx + i * 450 * sc, R = 190 * sc, sp = y0 + 330 * sc; c.fillStyle = a; c.beginPath(); c.rect(cx - 225 * sc, -20, 450 * sc, sp + 20); c.moveTo(cx - R, sp + 1); c.lineTo(cx - R, sp - 60 * sc); c.arc(cx, sp - 60 * sc, R, Math.PI, 0); c.lineTo(cx + R, sp + 1); c.closePath(); c.fill('evenodd'); c.fillRect(cx + R - 1, sp - 2, (450 * sc - 2 * R) + 2, H);
        // tebal dalam gerbang
        c.fillStyle = dk; c.beginPath(); c.moveTo(cx + R, H); c.lineTo(cx + R, sp - 60 * sc); c.arc(cx, sp - 60 * sc, R, 0, Math.PI, true); c.lineTo(cx - R, sp - 60 * sc - 0); c.lineTo(cx - R + th * 0.2, sp - 60 * sc); c.arc(cx - th * 0.4, sp - 60 * sc + th * 0.5, R - th * 0.6, Math.PI, 0); c.lineTo(cx + R - th, H); c.fill();
        for (let q = 0; q < 17; q++) { const g = Math.PI + (q / 17) * Math.PI, g2 = g + Math.PI / 17 - 0.012, ro = R + 44 * sc; c.fillStyle = q % 2 ? b : a; c.beginPath(); c.arc(cx, sp - 60 * sc, ro, g, g2); c.arc(cx, sp - 60 * sc, R, g2, g, true); c.closePath(); c.fill(); c.strokeStyle = 'rgba(94,58,40,0.35)'; c.lineWidth = 2.4; c.stroke(); }
        // tiang dan kepala tiang
        const px = cx + 225 * sc, pw = (225 * sc - R); c.fillStyle = lin(c, px - pw, 0, px + pw, 0, [0, '#fbe5bd'], [0.35, a], [1, dk]); c.fillRect(px - pw, sp - 40 * sc, pw * 2, H); for (let q = 0; q < 9; q++) { c.strokeStyle = 'rgba(94,58,40,0.25)'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(px - pw, sp + 40 + q * 78 * sc); c.lineTo(px + pw, sp + 40 + q * 78 * sc); c.stroke(); } c.fillStyle = b; c.fillRect(px - pw - 9 * sc, sp - 66 * sc, pw * 2 + 18 * sc, 26 * sc); c.fillStyle = '#fdeecb'; c.fillRect(px - pw - 9 * sc, sp - 66 * sc, pw * 2 + 18 * sc, 6 * sc); for (let q = 0; q < 4; q++) { c.save(); c.translate(px - pw + (q + 0.5) * pw / 2, sp - 20 * sc); c.rotate(TAU / 8); c.fillStyle = 'rgba(94,58,40,0.4)'; c.fillRect(-6 * sc, -6 * sc, 12 * sc, 12 * sc); c.restore(); } } };
    layer(70, 0.78, 380, '#c99a6c', '#b27f57', '#8d5f48', 22); c.fillStyle = 'rgba(248,226,184,0.2)'; c.fillRect(0, 0, W, H);
    layer(110, 1.0, 230, '#e8c48e', '#cf9d68', '#a06d4c', 40);
    // siling bayang dan cahaya bergerak
    c.fillStyle = lin(c, 0, 0, 0, 420, [0, 'rgba(70,36,30,0.6)'], [1, 'rgba(70,36,30,0)']); c.fillRect(0, 0, W, 420); for (let i = 0; i < 4; i++) { const x = 100 + i * 520 + 40 * wave(t, 1, i * 0.2); poly(c, `rgba(255,240,196,${0.10 + 0.04 * wave(t, 1, i * 0.3)})`, [x, 0], [x + 160, 0], [x + 520, H], [x + 260, H]); }
    // jalur kekunci hiasan
    for (let i = 0; i < 30; i++) { const x = i * 66 + 6; c.save(); c.translate(x, 60); for (let k = 0; k < 2; k++) { c.rotate(TAU / 8); c.fillStyle = i % 2 ? 'rgba(47,111,120,0.75)' : 'rgba(196,87,58,0.7)'; c.fillRect(-15, -15, 30, 30); } c.fillStyle = '#e8c48e'; c.beginPath(); c.arc(0, 0, 7, 0, TAU); c.fill(); c.restore(); }
    // sarang tanah liat dan anak burung
    NEST.forEach(([x, y], i) => { const b = fly(i), op = b && b.at ? 1 : 0.35 + 0.35 * Math.max(0, wave(t, 5, i * 0.3)); c.fillStyle = 'rgba(70,36,30,0.35)'; c.beginPath(); c.ellipse(x + 14, y + 40, 82, 46, 0, 0, TAU); c.fill(); for (let q = 0; q < 3; q++) { const cx = x - 32 + q * 32, up = 7 * op * Math.abs(wave(t, 9, q * 0.21 + i * 0.1)) + 8 * op; c.fillStyle = '#26406f'; c.beginPath(); c.arc(cx, y - 14 - up, 16, 0, TAU); c.fill(); c.fillStyle = '#fbeedd'; c.beginPath(); c.arc(cx, y - 4 - up, 12, 0, TAU); c.fill(); const m = 9 * op; c.fillStyle = '#f2b544'; c.beginPath(); c.moveTo(cx - 9, y - 15 - up); c.lineTo(cx, y - 23 - up - m); c.lineTo(cx + 9, y - 15 - up); c.lineTo(cx, y - 8 - up + m * 0.4); c.fill(); c.fillStyle = '#c4573a'; c.beginPath(); c.ellipse(cx, y - 15 - up, 5, 2 + m * 0.5, 0, 0, TAU); c.fill(); c.fillStyle = '#0d1a34'; for (const e of [-10, 10]) { c.beginPath(); c.arc(cx + e, y - 20 - up, 2.2, 0, TAU); c.fill(); } }
      const g = mulberry32(40 + i); c.fillStyle = '#7d5238'; c.beginPath(); c.moveTo(x - 76, y); c.bezierCurveTo(x - 70, y + 62, x - 26, y + 88, x, y + 92); c.bezierCurveTo(x + 26, y + 88, x + 70, y + 62, x + 76, y); c.quadraticCurveTo(x, y + 16, x - 76, y); c.fill(); for (let q = 0; q < 70; q++) { const u = (g() - 0.5) * 2, v = g(), w = 72 * (1 - v * v * 0.9); c.fillStyle = ['#9a6a48', '#6a432d', '#b5835a'][Math.floor(g() * 3)]; c.beginPath(); c.ellipse(x + u * w, y + 12 + v * 72, 8, 6, 0, 0, TAU); c.fill(); } c.strokeStyle = '#d9b06a'; c.lineWidth = 3; for (let q = 0; q < 6; q++) { c.beginPath(); const sx = x - 62 + q * 24; c.moveTo(sx, y + 5); c.quadraticCurveTo(sx + 8, y + 22 + q % 3 * 8, sx + 3 + 3 * wave(t, 2, q * 0.2), y + 40 + (q % 3) * 14); c.stroke(); } });
    for (let i = 0; i < 3; i++) { const b = fly(i); if (b) swallow(c, b.x, b.y, 1.12, b.f, b.w, b.r); }
    for (let i = 0; i < 4; i++) { const u = fr(t + i * 0.23), x = i % 2 ? W + 100 - u * (W + 200) : -100 + u * (W + 200), y = 640 + i * 60 + 70 * Math.sin(u * TAU * 1.5 + i); swallow(c, x, y, 0.42, i % 2 ? -1 : 1, wave(t, 13, i * 0.2), 0.14 * Math.cos(u * TAU * 1.5 + i) * (i % 2 ? -1 : 1)); }
    for (const [x, y, s, o] of GRN) { c.fillStyle = o > 0.5 ? 'rgba(255,248,226,0.13)' : 'rgba(70,40,30,0.08)'; c.fillRect(x, y, s * 1.7, s * 0.7); }
  }} /></AbsoluteFill>;
};
