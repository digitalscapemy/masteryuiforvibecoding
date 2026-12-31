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

/** Risograph: kapal wap penumpang lama di Laut Merah, tiga dakwat dengan salah daftar dan titik halftone. */
const PK = '#f2687a', BL = '#27407f', YL = '#f8c04c', PA = '#f7efdf';
const SPK = (() => { const r = mulberry32(8); return Array.from({length: 2400}, () => [r() * W, r() * H, 0.7 + r() * 1.7, r()]); })();
/** Titik halftone di dalam laluan semasa: saiz ikut fungsi. */
const dots = (c: C, k: string, x0: number, y0: number, x1: number, y1: number, f: (x: number, y: number) => number, g = 13) => { c.fillStyle = k; c.beginPath(); for (let j = Math.floor(y0 / g); j * g < y1; j++) for (let i = Math.floor(x0 / g); i * g < x1; i++) { const x = i * g + (j % 2 ? g / 2 : 0), y = j * g, r = Math.min(0.78, f(x, y)) * g; if (r < 0.8) continue; c.moveTo(x + r, y); c.arc(x, y, r, 0, TAU); } c.fill(); };
const wv = (x: number, y: number, a: number, L: number, k: number, t: number, p: number) => y + a * Math.sin(TAU * (x / L + k * t + p)) + a * 0.35 * Math.sin(TAU * ((x * 2) / L - k * t + p * 3));

export const K140PilgrimSteamer: React.FC = () => {
  const t = useT(), bob = 9 * wave(t, 2), rock = 0.014 * wave(t, 2, 0.2);
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = PA; c.fillRect(0, 0, W, H);
    // matahari kuning + titik merah jambu di langit
    c.fillStyle = YL; c.beginPath(); c.arc(1430, 400, 230 + 4 * wave(t, 1), 0, TAU); c.fill(); dots(c, PK, 0, 0, W, 720, (x, y) => 0.12 + 0.42 * (y / 720) - 0.4 * Math.max(0, 1 - Math.hypot(x - 1430, y - 400) / 330), 14);
    for (let i = 0; i < 7; i++) { const y = 432 + i * 30; c.fillStyle = PA; c.fillRect(1180, y, 500, 4 + i * 2.4); }
    // awan
    for (let i = 0; i < 4; i++) { const x = fr(i / 4 + 0.08 - t) * (W + 700) - 350, y = 130 + (i % 2) * 100, s = 0.8 + (i % 3) * 0.3; c.fillStyle = PA; c.beginPath(); c.ellipse(x, y, 170 * s, 24 * s, 0, 0, TAU); c.ellipse(x - 40 * s, y - 24 * s, 70 * s, 32 * s, 0, 0, TAU); c.ellipse(x + 44 * s, y - 18 * s, 80 * s, 28 * s, 0, 0, TAU); c.fill(); c.save(); c.clip(); dots(c, BL, x - 200 * s, y - 60 * s, x + 200 * s, y + 40 * s, (_, q) => 0.03 + Math.max(0, (q - y) / (60 * s)) * 0.6, 11); c.restore(); }
    // pantai jauh
    c.fillStyle = PK; c.beginPath(); c.moveTo(-10, 700); for (let x = -10; x < W + 20; x += 20) c.lineTo(x, 652 - 46 * Math.abs(Math.sin(x / 260 + 0.8)) - 12 * Math.sin(x / 70)); c.lineTo(W + 10, 720); c.lineTo(-10, 720); c.fill(); c.save(); c.clip(); dots(c, BL, 0, 560, W, 720, (x) => 0.2 + 0.2 * Math.sin(x / 130), 11); c.restore();
    // laut belakang
    const sea = (y: number, a: number, L: number, k: number, p: number, f: string) => { c.fillStyle = f; c.beginPath(); c.moveTo(-10, H + 10); for (let x = -10; x <= W + 10; x += 10) c.lineTo(x, wv(x, y, a, L, k, t, p)); c.lineTo(W + 10, H + 10); c.fill(); };
    sea(704, 8, 320, 1, 0, '#7fa0c9'); c.save(); c.clip(); dots(c, BL, 0, 690, W, 830, (x, y) => 0.18 + (y - 700) / 500 + 0.1 * Math.sin(TAU * (x / 320 + t)), 12); c.restore();
    // asap berpintal
    for (let f = 0; f < 2; f++) for (let i = 0; i < 13; i++) { const u = fr(i / 13 + 2 * t + f * 0.03), x = 760 + f * 150 - 10 - u * 860, y = 318 + bob - 150 * Math.pow(u, 0.7) + 26 * Math.sin(u * 9 + f - 0), r = 20 + 104 * u, o = Math.min(1, u * 9, (1 - u) * 3.4); if (o < 0.03) continue; c.fillStyle = f ? '#8f9fc0' : BL; c.globalAlpha = 1; c.save(); c.beginPath(); c.arc(x, y, r * Math.min(1, o * 1.5), 0, TAU); c.clip(); if (u < 0.34) { c.globalAlpha = 1 - u / 0.34; c.fillRect(x - r, y - r, r * 2, r * 2); c.globalAlpha = 1; } dots(c, BL, x - r, y - r, x + r, y + r, (a, b) => 0.62 * o * (1 - u * 0.5) * (0.5 + 0.5 * ((b - y) / r)) + 0.12 * o, 12); c.restore(); }
    // kapal
    c.save(); c.translate(880, 706 + bob); c.rotate(rock);
    const mis = (d: () => void, k: string, dx: number, dy: number) => { c.save(); c.translate(dx, dy); c.fillStyle = k; d(); c.restore(); };
    const hull = () => { c.beginPath(); c.moveTo(-640, -96); c.lineTo(690, -118); c.quadraticCurveTo(650, 20, 590, 130); c.lineTo(-540, 130); c.quadraticCurveTo(-620, 40, -640, -96); c.fill(); };
    mis(hull, PK, 7, 5); mis(hull, BL, 0, 0); c.fillStyle = PA; c.beginPath(); c.moveTo(-634, -72); c.lineTo(684, -94); c.lineTo(680, -80); c.lineTo(-631, -58); c.fill(); c.fillStyle = PK; c.beginPath(); c.moveTo(-592, 40); c.lineTo(632, 40); c.lineTo(590, 130); c.lineTo(-540, 130); c.fill(); for (let i = 0; i < 22; i++) { const x = -560 + i * 54; c.fillStyle = i % 5 === 2 ? YL : PA; c.beginPath(); c.arc(x, -22 - i * 0.6, 11, 0, TAU); c.fill(); c.fillStyle = BL; c.beginPath(); c.arc(x, -22 - i * 0.6, 5, 0, TAU); c.fill(); }
    // dek berlapis
    for (const [x, y, w, h, f] of [[-470, -170, 900, 78, PA], [-390, -236, 720, 68, PA], [40, -296, 230, 62, PA]] as [number, number, number, number, string][]) { mis(() => c.fillRect(x, y, w, h), YL, 7, 6); c.fillStyle = f; c.fillRect(x, y, w, h); c.strokeStyle = BL; c.lineWidth = 5; c.strokeRect(x, y, w, h); c.fillStyle = BL; for (let i = 0; i < w / 46 - 1; i++) { c.beginPath(); c.roundRect(x + 20 + i * 46, y + 18, 26, h - 34, [13, 13, 0, 0]); c.fill(); if ((i * 7 + Math.round(w)) % 4 === 0) { c.fillStyle = YL; c.beginPath(); c.roundRect(x + 24 + i * 46, y + 22, 18, h - 42, [9, 9, 0, 0]); c.fill(); c.fillStyle = BL; } } c.fillRect(x - 14, y - 9, w + 28, 9); }
    c.strokeStyle = BL; c.lineWidth = 3.4; c.beginPath(); for (let i = 0; i < 22; i++) { const x = -628 + i * 60; if (x > -480 && x < 430) continue; c.moveTo(x, -97 - (x + 640) * 0.0165); c.lineTo(x, -134 - (x + 640) * 0.0165); } c.moveTo(-640, -134); c.lineTo(-476, -137); c.moveTo(436, -152); c.lineTo(690, -156); c.stroke();
    // cerobong
    for (const x of [-190, -40]) { const ch = () => { c.beginPath(); c.moveTo(x - 36, -236); c.lineTo(x - 26, -404); c.lineTo(x + 48, -404); c.lineTo(x + 42, -236); c.fill(); }; mis(ch, YL, 7, 5); mis(ch, PK, 0, 0); c.fillStyle = BL; c.beginPath(); c.moveTo(x - 28, -372); c.lineTo(x - 26, -404); c.lineTo(x + 48, -404); c.lineTo(x + 47, -372); c.fill(); c.fillStyle = PA; c.beginPath(); c.moveTo(x - 31, -322); c.lineTo(x - 29, -346); c.lineTo(x + 46, -346); c.lineTo(x + 45, -322); c.fill(); c.fillStyle = BL; c.save(); c.translate(x + 8, -334); c.rotate(TAU / 8); c.fillRect(-6, -6, 12, 12); c.restore(); }
    // tiang, tali dan bendera kain
    c.strokeStyle = BL; c.lineWidth = 8; c.beginPath(); c.moveTo(470, -110); c.lineTo(478, -500); c.moveTo(-530, -100); c.lineTo(-536, -430); c.stroke(); c.lineWidth = 2.6; c.beginPath(); for (const e of [690, 330, 250]) { c.moveTo(477, -480); c.lineTo(e, e === 690 ? -118 : -170); } for (const e of [-640, -400]) { c.moveTo(-535, -416); c.lineTo(e, e === -640 ? -96 : -170); } c.stroke(); for (const [x, y, k] of [[478, -500, PK], [-536, -430, YL]] as [number, number, string][]) { c.fillStyle = k; c.beginPath(); c.moveTo(x, y); for (let i = 0; i <= 10; i++) c.lineTo(x - i * 9, y + i * 2.2 + 6 * wave(t, 6, i * 0.09) * (i / 10)); for (let i = 10; i >= 0; i--) c.lineTo(x - i * 9, y + 46 - i * 1.6 + 6 * wave(t, 6, i * 0.09) * (i / 10)); c.fill(); }
    // bot kecil gantung
    for (const x of [-420, -300, 300]) { c.fillStyle = BL; c.fillRect(x - 2, -262, 4, 30); c.fillRect(x + 66, -262, 4, 30); c.fillStyle = YL; c.beginPath(); c.moveTo(x - 14, -262); c.lineTo(x + 84, -262); c.quadraticCurveTo(x + 70, -232, x + 35, -232); c.quadraticCurveTo(x, -232, x - 14, -262); c.fill(); c.strokeStyle = BL; c.lineWidth = 3.4; c.stroke(); }
    c.restore();
    // buih haluan dan ombak hadapan
    const foam = 700 + 700 + bob * 0.4; for (let i = 0; i < 16; i++) { const u = fr(i / 16 + 3 * t), x = 1480 + 10 - u * 330, y = 812 - 60 * Math.sin(Math.PI * u) * (0.6 + (i % 3) * 0.3), r = (10 + 15 * (i % 3)) * Math.sin(Math.PI * u); c.fillStyle = PA; c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); } void foam;
    sea(812, 15, 480, 2, 0.1, PA); sea(822, 15, 480, 2, 0.1, '#4a6db0'); c.save(); c.clip(); dots(c, BL, 0, 800, W, 960, (x, y) => 0.2 + (y - 820) / 330 + 0.14 * Math.sin(TAU * (x / 480 + 2 * t + 0.1)), 13); c.restore();
    sea(912, 20, 640, 3, 0.45, PA); sea(924, 20, 640, 3, 0.45, BL); c.save(); c.clip(); dots(c, PK, 0, 900, W, H, (x, y) => 0.44 - (y - 920) / 330 + 0.12 * Math.sin(TAU * (x / 640 + 3 * t + 0.45)), 15); c.restore();
    for (const [x, y, s, o] of SPK) { c.fillStyle = o > 0.6 ? 'rgba(39,64,127,0.13)' : 'rgba(255,252,240,0.4)'; c.fillRect(x, y, s, s); }
  }} /></AbsoluteFill>;
};
