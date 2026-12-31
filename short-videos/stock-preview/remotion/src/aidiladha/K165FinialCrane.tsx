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

/** Isometrik mainan: kren kuning menurunkan mercu ke puncak kubah, kemudian berpusing semula mengambilnya. */
const O = [960, 640], I = (x: number, y: number, z = 0) => [O[0] + (x - y) * 0.866, O[1] + (x + y) * 0.5 - z];
const box = (c: C, x: number, y: number, z: number, w: number, d: number, h: number, a: string, l: string, r: string) => { poly(c, l, I(x, y + d, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x, y + d, z + h)); poly(c, r, I(x + w, y, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x + w, y, z + h)); poly(c, a, I(x, y, z + h), I(x + w, y, z + h), I(x + w, y + d, z + h), I(x, y + d, z + h)); };
const ease = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x));
const ln = (c: C, a: number[], b: number[], w: number, k: string) => { c.strokeStyle = k; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); };

const finial = (c: C, x: number, y: number, s: number) => { c.save(); c.translate(x, y); c.scale(s, s); const g = lin(c, -14, 0, 14, 0, [0, '#fff4cf'], [0.4, '#f2bb4e'], [1, '#a86c18']); c.fillStyle = g; c.beginPath(); c.moveTo(-20, 0); c.lineTo(20, 0); c.lineTo(9, -14); c.lineTo(-9, -14); c.fill(); c.fillRect(-3.4, -96, 6.8, 90); for (const [q, r] of [[-26, 14], [-52, 10], [-72, 6.6]]) { c.beginPath(); c.arc(0, q, r, 0, TAU); c.fill(); } c.strokeStyle = '#f2bb4e'; c.lineWidth = 6.4; c.beginPath(); c.arc(0, -112, 15, -0.7, Math.PI + 0.7); c.stroke(); c.restore(); };

export const K165FinialCrane: React.FC = () => {
  const t = fr(useT() + 0.3);
  // fasa: 0-.2 pusing ke kubah, .2-.38 turun, .38-.46 lepas, .46-.56 naik, .56-.78 pusing ke lori, .78-.9 turun ambil, .9-1 naik
  const sw = ease(t / 0.2) - ease((t - 0.56) / 0.2), low = ease((t - 0.21) / 0.15) - ease((t - 0.45) / 0.1), low2 = ease((t - 0.77) / 0.09) - ease((t - 0.91) / 0.09), held = t < 0.4 || t > 0.875, set = t >= 0.4 && t < 0.72 ? 1 : 0, fade = t >= 0.4 ? 1 - ease((t - 0.66) / 0.06) : 0;
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = lin(c, 0, 0, W, H, [0, '#bfe4fb'], [0.6, '#8fc8f0'], [1, '#5f9fd6']); c.fillRect(0, 0, W, H);
    for (let i = 0; i < 4; i++) { const x = fr(i / 4 + t) * (W + 600) - 300, y = [130, 290, 90, 940][i], s = [1, 0.7, 0.8, 1.1][i]; c.fillStyle = 'rgba(255,255,255,0.75)'; for (const [a, b, r] of [[-60, 8, 34], [0, -10, 48], [62, 8, 34]]) { c.beginPath(); c.arc(x + a * s, y + b * s, r * s, 0, TAU); c.fill(); } c.fillRect(x - 60 * s, y + 8 * s, 122 * s, 34 * s); }
    c.save(); c.translate(120, 196); c.scale(0.76, 0.76);
    // pulau tapak
    c.fillStyle = 'rgba(30,80,130,0.24)'; c.beginPath(); c.ellipse(O[0], O[1] + 330, 640, 150, 0, 0, TAU); c.fill(); box(c, -400, -330, -60, 800, 700, 46, '#c99a68', '#a97b4e', '#8d6340'); box(c, -400, -330, -14, 800, 700, 14, '#e6c793', '#cfa977', '#b58f60'); for (let i = 0; i < 40; i++) { const p = I(-380 + ((i * 197) % 760), -310 + ((i * 131) % 660)); c.fillStyle = 'rgba(160,112,66,0.4)'; c.beginPath(); c.ellipse(p[0], p[1], 7, 4, 0, 0, TAU); c.fill(); }
    // masjid
    const MX = -90, MY = -40; box(c, MX - 170, MY - 170, 0, 340, 340, 20, '#ffffff', '#dfe6ea', '#c3ced6'); box(c, MX - 146, MY - 146, 20, 292, 292, 150, '#fdfdfb', '#eef0ee', '#cbd5dc'); for (let i = 0; i < 3; i++) { const w = (u: number, v: number, s: 0 | 1) => s ? I(MX + 146, MY - 116 + i * 88 + u, 20 + v) : I(MX - 116 + i * 88 + u, MY + 146, 20 + v); for (const s of [0, 1] as const) { poly(c, '#f2bb4e', w(-6, 0, s), w(62, 0, s), w(62, 84, s), w(28, 124, s), w(-6, 84, s)); poly(c, s ? '#2c6f9e' : '#3a86b8', w(2, 0, s), w(54, 0, s), w(54, 80, s), w(28, 110, s), w(2, 80, s)); } } for (const [x, y] of [[-146, -146], [122, -146], [-146, 122], [122, 122]]) box(c, MX + x, MY + y, 170, 24, 24, 30, '#ffffff', '#e7ecec', '#c3ced6'); box(c, MX - 100, MY - 100, 170, 200, 200, 40, '#ffffff', '#eef0ee', '#cbd5dc');
    { const p = I(MX, MY, 210), R = 116; c.fillStyle = lin(c, p[0] - R, 0, p[0] + R, 0, [0, '#fff'], [1, '#bfccd6']); c.beginPath(); c.ellipse(p[0], p[1], R, R * 0.54, 0, 0, Math.PI); c.lineTo(p[0] - R, p[1] - 26); c.lineTo(p[0] + R, p[1] - 26); c.fill(); const y = p[1] - 26; const D = () => { c.beginPath(); c.moveTo(p[0] - R, y); c.bezierCurveTo(p[0] - R * 1.12, y - 88, p[0] - R * 0.5, y - 150, p[0], y - 176); c.bezierCurveTo(p[0] + R * 0.5, y - 150, p[0] + R * 1.12, y - 88, p[0] + R, y); c.ellipse(p[0], y, R, R * 0.54, 0, 0, Math.PI); }; D(); c.fillStyle = lin(c, p[0] - R, 0, p[0] + R, 0, [0, '#6fb7e0'], [0.3, '#bfe6f7'], [0.55, '#5aa6d6'], [1, '#2a6b9e']); c.fill(); c.save(); D(); c.clip(); c.strokeStyle = 'rgba(255,255,255,0.45)'; c.lineWidth = 3; for (let i = -4; i < 5; i++) { c.beginPath(); c.moveTo(p[0] + i * 27, y + 60); c.bezierCurveTo(p[0] + i * 30, y - 80, p[0] + i * 13, y - 140, p[0], y - 176); c.stroke(); } c.restore();
      const tip = [p[0], y - 172]; if (set || fade > 0) { c.globalAlpha = fade; finial(c, tip[0], tip[1], 0.86); c.globalAlpha = 1; } const fl = pulse(t, 0.415, 0.022); if (fl > 0.02) for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU, r = 34 + 90 * (t - 0.37) / 0.06; c.strokeStyle = `rgba(255,236,150,${fl})`; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(tip[0] + Math.cos(a) * r, tip[1] - 50 + Math.sin(a) * r); c.lineTo(tip[0] + Math.cos(a) * (r + 24), tip[1] - 50 + Math.sin(a) * (r + 24)); c.stroke(); } }
    // perancah tepi masjid
    for (let i = 0; i < 4; i++) { const x = MX - 130 + i * 76, y = MY + 196; ln(c, I(x, y), I(x, y, 200), 6, '#c98a4e'); if (i < 3) for (const z of [70, 140, 200]) ln(c, I(x, y, z), I(x + 76, y, z), 5, '#e0a868'); if (i < 3) ln(c, I(x, y, 0), I(x + 76, y, 140), 3.4, '#b87c44'); } poly(c, '#f0cf9a', I(MX - 134, MY + 180, 142), I(MX + 102, MY + 180, 142), I(MX + 102, MY + 206, 142), I(MX - 134, MY + 206, 142));
    // lori kecil membawa mercu
    const TX = 330, TY = 270; { box(c, TX - 90, TY - 36, 16, 124, 72, 16, '#e4604e', '#c44a3a', '#a53a2e'); box(c, TX + 38, TY - 36, 16, 46, 72, 66, '#f4f7f8', '#d3dde2', '#b7c5cd'); poly(c, '#5aa6d6', I(TX + 84, TY - 28, 46), I(TX + 84, TY + 28, 46), I(TX + 84, TY + 28, 74), I(TX + 84, TY - 28, 74)); for (const [x, y] of [[-62, 38], [60, 38]]) { const p = I(TX + x, TY + y, 14); c.fillStyle = '#2b3942'; c.beginPath(); c.ellipse(p[0], p[1], 15, 18, 0, 0, TAU); c.fill(); c.fillStyle = '#c3ced6'; c.beginPath(); c.ellipse(p[0], p[1], 6, 8, 0, 0, TAU); c.fill(); } }
    const TIP = 210 + 26 + 172, CRX = 210, CRY = -190, CZ = 640; const load = I(TX - 34, TY, 32), a0 = Math.atan2(TY - CRY, TX - 34 - CRX), r0 = Math.hypot(TX - 34 - CRX, TY - CRY), a1 = Math.atan2(MY - CRY, MX - CRX), r1 = Math.hypot(MX - CRX, MY - CRY); void load;
    // mercu baru tersedia di atas lori ketika kren kembali
    if (t > 0.62 && t <= 0.875) { const o = ease((t - 0.62) / 0.06), p = I(TX - 34, TY, 32); finial(c, p[0], p[1], 0.86 * o); }
    // kren menara
    box(c, CRX - 34, CRY - 34, 0, 68, 68, 24, '#dbe3e8', '#b7c5cd', '#98a9b4'); const Y = '#ffc93c', Yd = '#e09a1c'; for (const [x, y] of [[-15, -15], [15, -15], [-15, 15], [15, 15]]) ln(c, I(CRX + x, CRY + y, 24), I(CRX + x, CRY + y, CZ), 6, x > 0 ? Yd : Y); for (let z = 24; z < CZ; z += 38) { ln(c, I(CRX - 15, CRY + 15, z), I(CRX + 15, CRY + 15, z + 38), 3.4, Y); ln(c, I(CRX + 15, CRY + 15, z), I(CRX + 15, CRY - 15, z + 38), 3.4, Yd); ln(c, I(CRX - 15, CRY + 15, z), I(CRX + 15, CRY + 15, z), 3.4, Y); }
    let da = a1 - a0; while (da > Math.PI) da -= TAU; while (da < -Math.PI) da += TAU; const A = a0 + da * sw, RD = r0 + (r1 - r0) * sw, D = (r: number, z: number, o = 0) => I(CRX + Math.cos(A) * r - Math.sin(A) * o, CRY + Math.sin(A) * r + Math.cos(A) * o, CZ + z);
    { const jib = () => { for (const o of [-10, 10]) ln(c, D(-130, 0, o), D(470, 0, o), 5.4, o > 0 ? Yd : Y); ln(c, D(-10, 34), D(460, 8), 5, Y); for (let r = 0; r < 460; r += 34) { const h = 34 - 26 * (r / 460); ln(c, D(r, 0, 10), D(r + 17, h), 3, Y); ln(c, D(r + 17, h), D(r + 34, 0, -10), 3, Yd); } ln(c, D(0, 0), D(0, 112), 8, Yd); ln(c, D(0, 110), D(330, 14), 3, '#5b6b76'); ln(c, D(0, 110), D(-124, 4), 3, '#5b6b76'); }; jib(); const w = D(-116, -16); c.fillStyle = '#7f919d'; c.beginPath(); c.roundRect(w[0] - 26, w[1] - 22, 52, 44, 6); c.fill(); c.fillStyle = '#a3b3bd'; c.fillRect(w[0] - 26, w[1] - 22, 52, 9); const k = I(CRX, CRY, CZ - 26); c.fillStyle = '#e4604e'; c.beginPath(); c.roundRect(k[0] - 24, k[1] - 26, 48, 46, 8); c.fill(); c.fillStyle = '#bfe6f7'; c.beginPath(); c.roundRect(k[0] - 16, k[1] - 18, 32, 20, 4); c.fill(); }
    // troli, kabel, beban
    { const tr = D(RD, -6); c.fillStyle = '#4b5b66'; c.beginPath(); c.roundRect(tr[0] - 15, tr[1] - 7, 30, 13, 4); c.fill(); const zHook = CZ - 116 - low * (CZ - 116 - TIP - 104) - low2 * (CZ - 116 - 32 - 104), sway = (1 - Math.max(low, low2)) * 12 * wave(t, 5) * Math.min(1, 1), hp = I(CRX + Math.cos(A) * RD, CRY + Math.sin(A) * RD, zHook); hp[0] += sway; ln(c, [tr[0] - 5, tr[1]], [hp[0] - 3, hp[1]], 2.6, '#33424c'); ln(c, [tr[0] + 5, tr[1]], [hp[0] + 3, hp[1]], 2.6, '#33424c'); c.fillStyle = '#e4604e'; c.beginPath(); c.roundRect(hp[0] - 11, hp[1] - 4, 22, 18, 5); c.fill(); c.strokeStyle = '#33424c'; c.lineWidth = 5; c.beginPath(); c.arc(hp[0], hp[1] + 20, 7, -1.4, 2.4); c.stroke(); if (held) finial(c, hp[0], hp[1] + 26 + 0.86 * 127 - 8, 0.86); const g = I(CRX + Math.cos(A) * RD, CRY + Math.sin(A) * RD, 0); void g; }
    // kon keselamatan
    for (const [x, y] of [[-350, 300], [-250, 330], [120, 330]]) { const p = I(x, y); c.fillStyle = 'rgba(120,80,40,0.3)'; c.beginPath(); c.ellipse(p[0] + 8, p[1] + 3, 20, 8, 0, 0, TAU); c.fill(); poly(c, '#ff8a3c', [p[0] - 14, p[1]], [p[0], p[1] - 40], [p[0] + 14, p[1]]); poly(c, '#ffffff', [p[0] - 8.6, p[1] - 15], [p[0] - 5, p[1] - 25], [p[0] + 5, p[1] - 25], [p[0] + 8.6, p[1] - 15]); }
    c.restore();
  }} /></AbsoluteFill>;
};
