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

/** Dari dalam gua: sarang merpati di mulut gua, sawang berembun berkilau, lembah cerah di luar. */
const rim = (() => { const r = mulberry32(24); return Array.from({length: 44}, (_, i) => { const a = (i / 44) * TAU, k = 0.9 + r() * 0.2; return [1010 + Math.cos(a) * 640 * k, 500 + Math.sin(a) * 430 * k * (Math.sin(a) > 0 ? 0.92 : 1)]; }); })();
const hole = (c: C, g: number) => { c.moveTo(1010 + (rim[0][0] - 1010) * g, 500 + (rim[0][1] - 500) * g); for (let i = 1; i <= 44; i++) { const p = rim[i % 44]; c.lineTo(1010 + (p[0] - 1010) * g, 500 + (p[1] - 500) * g); } };
const TW = (() => { const r = mulberry32(71); return Array.from({length: 190}, (_, i) => { const back = i < 80, a = (r() - 0.5) * 2; return {x: a * 205, y: back ? -26 + r() * 22 : 8 + r() * 66, l: 70 + r() * 90, r: (r() - 0.5) * 0.6 + (back ? 0 : a * -0.24), k: Math.floor(r() * 5), b: back, w: 3 + r() * 4}; }); })();
const WC = [560, 206], NS = 17, NR = 13;

const dove = (c: C, x: number, y: number, s: number, f: number, hb: number, hx: number, br: number, pal: string[]) => {
  c.save(); c.translate(x, y); c.scale(s * f, s);
  poly(c, pal[2], [-96, -34], [-206, -26], [-214, -4], [-196, 6], [-92, 4]); poly(c, pal[1], [-96, -30], [-196, -20], [-198, -8], [-92, 0]);
  c.fillStyle = lin(c, 0, -100, 0, 40, [0, pal[0]], [0.55, pal[1]], [1, pal[2]]); c.beginPath(); c.moveTo(-104, -30); c.bezierCurveTo(-60, -98 - br, 40, -96 - br, 84, -48); c.bezierCurveTo(98, -6, 66, 36, 0, 38); c.bezierCurveTo(-50, 38, -92, 14, -104, -30); c.fill();
  c.save(); c.translate(60 + hx, -62 + hb); c.fillStyle = lin(c, -30, -60, 40, 40, [0, pal[0]], [1, pal[1]]); c.beginPath(); c.moveTo(-34, 24); c.bezierCurveTo(-30, -20, -26, -56, 8, -60); c.bezierCurveTo(38, -60, 46, -30, 38, -14); c.bezierCurveTo(34, 4, 36, 24, 26, 40); c.closePath(); c.fill(); c.fillStyle = '#e8a184'; c.beginPath(); c.moveTo(40, -36); c.quadraticCurveTo(62, -34, 66, -24); c.quadraticCurveTo(50, -22, 40, -24); c.fill(); c.fillStyle = '#3b211b'; c.beginPath(); c.arc(20, -36, 5.4, 0, TAU); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(21.6, -38, 1.8, 0, TAU); c.fill(); c.restore();
  c.fillStyle = lin(c, -100, -60, 40, 30, [0, pal[2]], [0.5, pal[1]], [1, pal[0]]); c.beginPath(); c.moveTo(40, -46 - br); c.bezierCurveTo(10, -84 - br, -50, -76 - br, -150, -8); c.bezierCurveTo(-90, 8, -10, 26, 30, 2); c.bezierCurveTo(50, -10, 52, -32, 40, -46 - br); c.fill(); c.strokeStyle = 'rgba(120,70,60,0.35)'; c.lineWidth = 3; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(16 - i * 16, -44 + i * 12 - br); c.quadraticCurveTo(-34 - i * 12, -34 + i * 11, -98 - i * 6 + i * 14, -12 + i * 6); c.stroke(); } c.restore();
};

export const K137ThawrNest: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv draw={(c) => {
    // luar: langit, lembah berlapis
    c.fillStyle = lin(c, 0, 60, 0, 900, [0, '#f7a65a'], [0.35, '#ffd595'], [0.6, '#fff0cb'], [1, '#eeb27c']); c.fillRect(0, 0, W, H); c.fillStyle = rad(c, 1220, 380, 620, [0, 'rgba(255,255,240,1)'], [0.14, 'rgba(255,250,220,0.8)'], [1, 'rgba(255,236,190,0)']); c.fillRect(0, 0, W, H);
    [[520, 70, '#edb98c', 1.2], [590, 90, '#d99a74', 2.7], [670, 80, '#b97558', 4.1]].forEach(([y, a, k, s], i) => { c.fillStyle = k as string; c.beginPath(); c.moveTo(200, 1000); for (let x = 200; x <= 1800; x += 16) c.lineTo(x, (y as number) - (a as number) * Math.abs(Math.sin(x / (190 + i * 40) + (s as number))) - 16 * Math.sin(x / 47 + (s as number))); c.lineTo(1800, 1000); c.fill(); c.fillStyle = `rgba(255,238,204,${0.34 + 0.06 * wave(t, 1, i * 0.3)})`; c.beginPath(); c.ellipse(1000 + 70 * wave(t, 1, i * 0.27), (y as number) + 20, 620, 22, 0, 0, TAU); c.fill(); });
    for (let i = 0; i < 26; i++) { const x = 760 + i * 19, y = 664 + ((i * 13) % 17); c.fillStyle = i % 3 ? '#f6dcb6' : '#d3a083'; c.fillRect(x, y, 12, 10 + (i % 4) * 5); }
    for (let i = 0; i < 5; i++) { const u = fr(t + i * 0.05), x = 300 + u * 1400, y = 300 + i * 20 - 70 * Math.sin(u * Math.PI), f = 11 * wave(t, 13, i * 0.21); c.strokeStyle = 'rgba(120,70,54,0.75)'; c.lineWidth = 4; c.beginPath(); c.moveTo(x - 19, y - f); c.quadraticCurveTo(x - 6, y - 5, x, y); c.quadraticCurveTo(x + 6, y - 5, x + 19, y - f); c.stroke(); }
    // dinding gua berlapis dari terang ke gelap
    [[1, '#8b4a34'], [1.07, '#6a3329'], [1.16, '#4b2320'], [1.28, '#321718'], [1.44, '#1e0e12']].forEach(([g, k]) => { c.fillStyle = k as string; c.beginPath(); c.rect(-10, -10, W + 20, H + 20); hole(c, g as number); c.fill('evenodd'); });
    c.strokeStyle = 'rgba(255,214,150,0.8)'; c.lineWidth = 6; c.lineJoin = 'round'; c.beginPath(); hole(c, 1.0); c.stroke(); for (let i = 0; i < 44; i += 1) { const p = rim[i]; c.strokeStyle = `rgba(255,190,120,${0.18 + 0.08 * Math.cos(i)})`; c.lineWidth = 4; c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(1010 + (p[0] - 1010) * 1.18 + 12 * Math.sin(i * 3), 500 + (p[1] - 500) * 1.18); c.stroke(); }
    // sinar masuk
    for (let i = 0; i < 7; i++) { const a = 2.2 + i * 0.2 + 0.02 * wave(t, 1, i * 0.17); poly(c, `rgba(255,222,160,${0.06 + 0.035 * wave(t, 1 + (i % 2), i * 0.3)})`, [1190, 390], [1190 + Math.cos(a) * 1500, 390 + Math.sin(a) * 1500], [1190 + Math.cos(a + 0.1) * 1500, 390 + Math.sin(a + 0.1) * 1500]); }
    // sawang di penjuru kiri atas
    const sway = 5 * wave(t, 1), nd = (i: number, r: number) => { const a = (i / NS) * TAU + 0.2, R = r * (118 + 74 * Math.abs(Math.sin(i * 1.7 + 0.6))) * 1.42; return [WC[0] + Math.cos(a) * R + sway * Math.sin(r * 2.2), WC[1] + Math.sin(a) * R * 0.92 + sway * 0.6 * r]; };
    for (let i = 0; i < NS; i++) { const a = nd(i, 0.04), b = nd(i, 1.18); c.strokeStyle = 'rgba(255,240,214,0.62)'; c.lineWidth = 2.2; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); for (let r = 1; r <= NR; r++) { const q = r / NR, p = nd(i, q), n = nd((i + 1) % NS, q), m = [(p[0] + n[0]) / 2 + (WC[0] - (p[0] + n[0]) / 2) * 0.1, (p[1] + n[1]) / 2 + (WC[1] - (p[1] + n[1]) / 2) * 0.1]; c.strokeStyle = 'rgba(255,240,214,0.5)'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(p[0], p[1]); c.quadraticCurveTo(m[0], m[1], n[0], n[1]); c.stroke(); for (let d = 0; d < 3; d++) { const u = (d + 0.5) / 3, x = (1 - u) ** 2 * p[0] + 2 * u * (1 - u) * m[0] + u * u * n[0], y = (1 - u) ** 2 * p[1] + 2 * u * (1 - u) * m[1] + u * u * n[1], g = pulse(t * 2, fr((x + y) / 700), 0.1); c.fillStyle = `rgba(255,${244 - 20 * g | 0},${222 - 60 * g | 0},${0.6 + 0.4 * g})`; c.beginPath(); c.arc(x, y + 1, 1.8 + 2.6 * g + (d === 1 ? 0.8 : 0), 0, TAU); c.fill(); } } }
    // birai batu
    poly(c, '#2a1315', [560, 1090], [610, 900], [720, 842], [930, 818], [1200, 822], [1400, 846], [1540, 910], [1600, 1090]); poly(c, '#5b2b25', [610, 900], [720, 842], [930, 818], [1200, 822], [1400, 846], [1540, 910], [1380, 884], [1080, 862], [800, 872]); c.strokeStyle = 'rgba(255,206,140,0.7)'; c.lineWidth = 5; c.beginPath(); c.moveTo(610, 900); c.lineTo(720, 842); c.lineTo(930, 818); c.lineTo(1200, 822); c.lineTo(1400, 846); c.lineTo(1540, 910); c.stroke();
    // sarang, merpati, telur
    const NX = 1060, NY = 800, tw = (b: boolean) => { for (const w of TW) if (w.b === b) { const ed = Math.abs(w.x) / 205, y = NY + w.y * (b ? 1 : 1 - ed * 0.35) + (b ? -10 : 0) - ed * ed * 18; c.save(); c.translate(NX + w.x, y); c.rotate(w.r); c.fillStyle = ['#5a3020', '#8a5230', '#b67a45', '#d9a564', '#6d3d26'][w.k]; c.beginPath(); c.roundRect(-w.l / 2, -w.w / 2, w.l, w.w, 3); c.fill(); c.restore(); } };
    c.fillStyle = 'rgba(20,8,10,0.5)'; c.beginPath(); c.ellipse(NX + 10, NY + 62, 280, 30, 0, 0, TAU); c.fill(); tw(true); c.fillStyle = '#3a1c17'; c.beginPath(); c.ellipse(NX, NY + 6, 190, 34, 0, 0, TAU); c.fill();
    for (const [x, y, r] of [[-84, -2, -0.2], [-36, 6, 0.15]]) { c.save(); c.translate(NX + x, NY + y); c.rotate(r); c.fillStyle = rad(c, 8, -14, 46, [0, '#fffdf2'], [0.7, '#f3dcc0'], [1, '#c99a7c']); c.beginPath(); c.ellipse(0, 0, 25, 33, 0, 0, TAU); c.fill(); c.restore(); }
    const nod = Math.max(0, wave(t, 3)) ** 2, nod2 = Math.max(0, wave(t, 2, 0.35)) ** 2; dove(c, NX + 76, NY - 6, 1.1, 1, 10 * nod, 7 * nod, 2.6 * wave(t, 4), ['#fff6e6', '#e8c9b2', '#b98a7a']); tw(false);
    dove(c, 1396, 790, 0.94, -1, 16 * nod2, 8 * nod2, 2.4 * wave(t, 4, 0.3), ['#fbe9d2', '#d9b49c', '#a47463']); c.strokeStyle = '#d98a6a'; c.lineWidth = 6; c.lineCap = 'round'; for (const x of [1392, 1414]) { c.beginPath(); c.moveTo(x, 820); c.lineTo(x - 3, 848); c.lineTo(x - 20, 852); c.moveTo(x - 3, 848); c.lineTo(x + 12, 853); c.stroke(); }
    // debu cahaya
    const r = mulberry32(4); for (let i = 0; i < 50; i++) { const x = 420 + r() * 1150, y = 330 + r() * 600, p = r(); c.fillStyle = `rgba(255,232,180,${0.25 + 0.35 * wave(t, 2, p)})`; c.beginPath(); c.arc(x + 30 * wave(t, 1, p * 3), y + 22 * wave(t, 1, p * 5), 1.5 + r() * 2.6, 0, TAU); c.fill(); }
  }} /></AbsoluteFill>;
};
