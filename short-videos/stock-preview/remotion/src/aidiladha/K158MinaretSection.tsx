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

/** Blueprint sian: keratan menara mendedahkan tangga pusar dan lif, cahaya naik ke balkoni. */
const CX = 640, Y0 = 960, HT = 760;
const LN = 'rgba(210,248,255,', GD = 'rgba(255,224,140,';
const line = (c: C, p: number[][], o = 0.9, w = 2.4, k = LN) => { c.strokeStyle = `${k}${o})`; c.lineWidth = w; c.beginPath(); p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); };

export const K158MinaretSection: React.FC = () => {
  const t = useT(), up = fr(t), e = up < 0.42 ? up / 0.42 : up < 0.55 ? 1 : up < 0.92 ? 1 - (up - 0.55) / 0.37 : 0, s = e * e * (3 - 2 * e), top = pulse(t, 0.485, 0.075);
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = rad(c, 700, 480, 1400, [0, '#0f7d8c'], [0.5, '#0a5a6b'], [1, '#053843']); c.fillRect(0, 0, W, H);
    for (let i = 0; i <= 96; i++) { c.strokeStyle = i % 6 ? 'rgba(170,240,250,0.07)' : 'rgba(170,240,250,0.17)'; c.lineWidth = 1.3; c.beginPath(); c.moveTo(i * 20, 0); c.lineTo(i * 20, H); if (i < 56) { c.moveTo(0, i * 20); c.lineTo(W, i * 20); } c.stroke(); }
    c.lineCap = 'round'; c.lineJoin = 'round'; line(c, [[36, 36], [W - 36, 36], [W - 36, H - 36], [36, H - 36], [36, 36]], 0.6, 3);
    // tanah berarsir
    line(c, [[180, Y0], [1110, Y0]], 1, 4); for (let i = 0; i < 38; i++) line(c, [[190 + i * 24, Y0 + 4], [172 + i * 24, Y0 + 24]], 0.5, 2);
    // asas cerucuk
    for (const x of [-70, -24, 24, 70]) { line(c, [[CX + x - 9, Y0 + 30], [CX + x - 9, Y0 + 84], [CX + x, Y0 + 100], [CX + x + 9, Y0 + 84], [CX + x + 9, Y0 + 30]], 0.7, 2); }
    line(c, [[CX - 110, Y0], [CX - 110, Y0 + 30], [CX + 110, Y0 + 30], [CX + 110, Y0]], 0.9, 2.6);
    // dinding menara: dua garisan dengan arsiran potongan
    const wd = (y: number) => 92 - 22 * ((Y0 - y) / HT), y1 = Y0 - 560; for (const d of [-1, 1]) { line(c, [[CX + d * wd(Y0), Y0], [CX + d * wd(y1), y1]], 1, 3.4); line(c, [[CX + d * (wd(Y0) - 15), Y0], [CX + d * (wd(y1) - 13), y1]], 0.9, 2.4); for (let i = 0; i < 40; i++) { const y = Y0 - 8 - i * 14; line(c, [[CX + d * wd(y), y], [CX + d * (wd(y) - 14), y - 11]], 0.4, 1.6); } }
    // teras lif di tengah
    for (const x of [-15, 15]) line(c, [[CX + x, Y0], [CX + x, y1]], 0.7, 2); for (let i = 0; i < 28; i++) line(c, [[CX - 15, Y0 - i * 20], [CX + 15, Y0 - i * 20 - (i % 2 ? 20 : -0)]], 0.22, 1.2);
    // tangga pusar: anak tangga ikut sinus, menyala bila cahaya lalu
    const N = 96, sy = (u: number) => Y0 - 6 - u * 548; for (let i = 0; i < N; i++) { const u = i / N, a = u * TAU * 6.5, r = wd(sy(u)) - 18, x0 = Math.cos(a) * 17, x1 = Math.cos(a) * r, z = Math.sin(a), y = sy(u), g = Math.exp(-(((u - s) / 0.05) ** 2)), o = z > 0 ? 0.95 : 0.34; line(c, [[CX + x0, y], [CX + x1, y]], Math.min(1, o + g), z > 0 ? 3 : 1.8, g > 0.3 ? GD : LN); const a2 = ((i + 1) / N) * TAU * 6.5, r2 = wd(sy((i + 1) / N)) - 18; line(c, [[CX + x1, y - 11], [CX + Math.cos(a2) * r2, sy((i + 1) / N) - 11]], o * 0.8, 1.8, g > 0.3 ? GD : LN); }
    // kabin lif bertentangan
    { const y = Y0 - 34 - s * 500; line(c, [[CX, y - 20], [CX, y1]], 0.6, 1.8); c.fillStyle = 'rgba(10,90,107,1)'; c.fillRect(CX - 13, y - 20, 26, 42); c.fillStyle = `${GD}0.5)`; c.fillRect(CX - 13, y - 20, 26, 42); line(c, [[CX - 13, y - 20], [CX + 13, y - 20], [CX + 13, y + 22], [CX - 13, y + 22], [CX - 13, y - 20]], 1, 2.6, GD); line(c, [[CX, y - 20], [CX, y + 22]], 0.9, 1.8, GD); }
    // tingkap celah
    for (let i = 0; i < 5; i++) for (const d of [-1, 1]) { const y = Y0 - 90 - i * 100; const x = CX + d * (wd(y) - 7); line(c, [[x, y], [x, y - 34]], 1, 6, 'rgba(8,70,84,'); line(c, [[x - 8, y], [x + 8, y], [x + 8, y - 28], [x, y - 40], [x - 8, y - 28], [x - 8, y]], 0.8, 1.8); }
    // balkoni
    const b = y1; line(c, [[CX - 70, b], [CX - 128, b - 34], [CX + 128, b - 34], [CX + 70, b]], 1, 3); for (let i = 0; i < 9; i++) { const u = i / 8; line(c, [[CX - 70 + u * 140, b], [CX - 128 + u * 256, b - 34]], 0.5, 1.6); } line(c, [[CX - 128, b - 34], [CX - 128, b - 66], [CX + 128, b - 66], [CX + 128, b - 34]], 1, 2.6); for (let i = 1; i < 16; i++) line(c, [[CX - 128 + i * 16, b - 34], [CX - 128 + i * 16, b - 66]], 0.6, 1.6);
    // bilik atas, kubah, mercu
    line(c, [[CX - 46, b - 34], [CX - 46, b - 138], [CX + 46, b - 138], [CX + 46, b - 34]], 1, 3); line(c, [[CX - 36, b - 34], [CX - 36, b - 130], [CX + 36, b - 130], [CX + 36, b - 34]], 0.6, 1.8); line(c, [[CX - 14, b - 34], [CX - 14, b - 84], [CX, b - 104], [CX + 14, b - 84], [CX + 14, b - 34]], 1, 2.2); line(c, [[CX - 60, b - 138], [CX + 60, b - 138], [CX + 60, b - 148], [CX - 60, b - 148], [CX - 60, b - 138]], 1, 2.4); c.strokeStyle = `${LN}1)`; c.lineWidth = 3.2; c.beginPath(); c.moveTo(CX - 46, b - 148); c.bezierCurveTo(CX - 66, b - 192, CX - 30, b - 222, CX, b - 258); c.bezierCurveTo(CX + 30, b - 222, CX + 66, b - 192, CX + 46, b - 148); c.stroke(); c.lineWidth = 1.8; c.beginPath(); c.moveTo(CX - 36, b - 148); c.bezierCurveTo(CX - 52, b - 190, CX - 22, b - 214, CX, b - 242); c.bezierCurveTo(CX + 22, b - 214, CX + 52, b - 190, CX + 36, b - 148); c.stroke(); line(c, [[CX, b - 258], [CX, b - 296]], 1, 3); c.beginPath(); c.arc(CX, b - 308, 12, -0.8, Math.PI + 0.8); c.lineWidth = 3; c.stroke();
    // cahaya penuh di balkoni
    c.fillStyle = rad(c, CX, b - 80, 330, [0, `rgba(255,226,140,${0.62 * top})`], [1, 'rgba(255,220,130,0)']); c.fillRect(CX - 330, b - 410, 660, 660); for (let i = 0; i < 5; i++) { const u = fr((t - 0.42) * 5 + i * 0.0) ; void u; } for (const d of [-1, 1]) for (let i = 0; i < 4; i++) { const u = fr(4 * t + i / 4); c.strokeStyle = `${GD}${top * (1 - u)})`; c.lineWidth = 4; c.beginPath(); c.arc(CX, b - 84, 90 + 190 * u, d > 0 ? -0.5 : Math.PI - 0.5, d > 0 ? 0.5 : Math.PI + 0.5); c.stroke(); }
    // garis ukuran (tanpa angka)
    const dim = (x: number, a: number, q: number) => { line(c, [[x, a], [x, q]], 0.8, 1.8, GD); for (const y of [a, q]) { line(c, [[x - 12, y], [x + 12, y]], 0.8, 1.8, GD); line(c, [[x - 6, y + 6], [x + 6, y - 6]], 0.9, 2.4, GD); } }; dim(420, Y0, y1); dim(420, y1, b - 148); dim(360, Y0, b - 296); for (const y of [Y0, y1, b - 148, b - 296]) { c.setLineDash([8, 8]); line(c, [[340, y], [CX - (y === Y0 ? 110 : y === y1 ? 74 : 60), y]], 0.35, 1.4); c.setLineDash([]); }
    // pelan bulat pada tiga aras, berputar ikut tangga
    [[960, 250, 0.98], [960, 520, 0.6], [960, 790, 0.12]].forEach(([x, y, u], i) => { const R = 92 - i * 0, on = Math.exp(-(((u - s) / 0.13) ** 2)); c.fillStyle = `${GD}${0.2 * on})`; c.beginPath(); c.arc(x, y, R, 0, TAU); c.fill(); for (const r of [R, R - 13, 20]) { c.strokeStyle = `${LN}0.9)`; c.lineWidth = r === R ? 3 : 2; c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke(); } for (let q = 0; q < 24; q++) { const a = (q / 24) * TAU + s * TAU * 2, g = Math.exp(-(((q - 4) / 3) ** 2)); line(c, [[x + Math.cos(a) * 20, y + Math.sin(a) * 20], [x + Math.cos(a) * (R - 13), y + Math.sin(a) * (R - 13)]], 0.5 + 0.5 * g, 1.8 + g, g > 0.4 ? GD : LN); } for (let q = 0; q < 4; q++) { const a = (q / 4) * TAU; line(c, [[x + Math.cos(a) * (R + 8), y + Math.sin(a) * (R + 8)], [x + Math.cos(a) * (R + 26), y + Math.sin(a) * (R + 26)]], 0.7, 1.8); } const yy = sy(u); c.setLineDash([10, 9]); line(c, [[CX + 96, yy], [x - R - 40, yy], [x - R - 26, y]], 0.4 + 0.5 * on, 1.8, on > 0.4 ? GD : LN); c.setLineDash([]); });
    c.fillStyle = lin(c, 1150, 0, W, 0, [0, 'rgba(3,40,50,0)'], [1, 'rgba(3,40,50,0.5)']); c.fillRect(1150, 0, 770, H);
  }} /></AbsoluteFill>;
};
