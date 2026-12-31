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

/** Pen dan basuhan warna: rumah lama Hijaz dengan tingkap kayu rawasheen yang terbuka bergilir. */
const ease = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x));
const NOI = (() => { const r = mulberry32(91); return Array.from({length: 4000}, () => r() * 2 - 1); })();
let ni = 0;
const ink = (c: C, p: number[][], w = 2.6, k = '#2c2a3a') => { c.strokeStyle = k; c.lineCap = 'round'; c.lineJoin = 'round'; c.lineWidth = w; c.beginPath(); p.forEach(([x, y], i) => { const X = x + NOI[(ni * 7 + i) % 4000] * 1.5, Y = y + NOI[(ni * 13 + i * 3) % 4000] * 1.5; if (!i) c.moveTo(X, Y); else { const [a, b] = p[i - 1]; c.quadraticCurveTo((a + x) / 2 + NOI[(ni + i) % 4000] * 2.6, (b + y) / 2 + NOI[(ni + i * 5) % 4000] * 2.6, X, Y); } }); c.stroke(); ni++; };
const rc = (x: number, y: number, w: number, h: number) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]];
/** Basuhan: isian lut dengan tompok tepi gelap. */
const wash = (c: C, k: string, p: number[][], o = 0.5) => { c.fillStyle = `rgba(${k},${o})`; c.beginPath(); p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.fill(); c.strokeStyle = `rgba(${k},${o * 0.7})`; c.lineWidth = 4; c.stroke(); };
const BLO = (() => { const r = mulberry32(17); return Array.from({length: 60}, () => ({x: r() * W, y: r() * H, a: 40 + r() * 150, b: 26 + r() * 80, k: r(), s: r() * 3})); })();

const Bay = (c: C, x: number, y: number, w: number, h: number, op: number, t: number, col: string) => {
  // bayang condong
  wash(c, '80,74,110', [[x + w, y + 14], [x + w + 46, y + 54], [x + w + 46, y + h + 52], [x + 26, y + h + 52], [x, y + h + 14]], 0.26);
  wash(c, col, rc(x, y, w, h), 0.62); wash(c, '255,240,214', rc(x + 5, y + 5, w * 0.2, h - 10), 0.18); ink(c, rc(x, y, w, h), 3.4);
  // mahkota berukir
  wash(c, col, [[x - 14, y], [x - 6, y - 26], [x + w * 0.2, y - 34], [x + w * 0.35, y - 62], [x + w / 2, y - 84], [x + w * 0.65, y - 62], [x + w * 0.8, y - 34], [x + w + 6, y - 26], [x + w + 14, y]], 0.72); ink(c, [[x - 14, y], [x - 6, y - 26], [x + w * 0.2, y - 34], [x + w * 0.35, y - 62], [x + w / 2, y - 84], [x + w * 0.65, y - 62], [x + w * 0.8, y - 34], [x + w + 6, y - 26], [x + w + 14, y], [x - 14, y]], 3); ink(c, [[x + w / 2, y - 60], [x + w / 2 + 14, y - 42], [x + w / 2, y - 24], [x + w / 2 - 14, y - 42], [x + w / 2, y - 60]], 2);
  // tapak kurungan
  wash(c, col, [[x + 6, y + h], [x + w - 6, y + h], [x + w * 0.72, y + h + 44], [x + w * 0.28, y + h + 44]], 0.72); ink(c, [[x + 6, y + h], [x + w * 0.28, y + h + 44], [x + w * 0.72, y + h + 44], [x + w - 6, y + h]], 3); for (const u of [0.36, 0.5, 0.64]) ink(c, [[x + w * u, y + h], [x + w * (0.5 + (u - 0.5) * 0.7), y + h + 44]], 1.8);
  const n = 3, cw = (w - 24) / n;
  for (let i = 0; i < n; i++) {
    const cx = x + 12 + i * cw, a = cw - 8, yy = y + h * 0.36, hh = h * 0.34;
    // panel kekisi atas
    for (let g = 1; g < 6; g++) { ink(c, [[cx + (a * g) / 6, y + 14], [cx + (a * g) / 6, yy - 12]], 1.4); } for (let g = 0; g < 5; g++) ink(c, [[cx, y + 14 + ((yy - 26 - y) * g) / 4], [cx + a, y + 14 + ((yy - 26 - y) * g) / 4]], 1.4); 
    // bukaan
    wash(c, '46,42,66', rc(cx, yy, a, hh), 0.88); const lit = ease(op * 1.4 - 0.3); if (lit > 0) wash(c, '255,206,120', rc(cx + 3, yy + 3, a - 6, hh - 6), 0.55 * lit);
    if (op > 0.3) { const sw = 9 * wave(t, 3, i * 0.2 + x * 0.001); wash(c, '250,244,232', [[cx + 4, yy + 4], [cx + a - 4, yy + 4], [cx + a - 8 + sw * 0.4, yy + hh * 0.55], [cx + a * 0.72 + sw, yy + hh - 2 + sw * 0.4], [cx + a * 0.3 + sw, yy + hh - 4], [cx + 8 + sw * 0.5, yy + hh * 0.5]], 0.6 * Math.min(1, (op - 0.3) * 2)); }
    // daun tingkap: mengecil ikut sudut buka
    const lw = (a / 2) * Math.cos(op * 1.32), ex = 20 * Math.sin(op * 1.32); for (const s of [0, 1]) { const h0 = s ? cx + a : cx, e = s ? h0 - lw : h0 + lw, ey = ex * 0.6; const q = [[h0, yy], [e, yy - ey * 0.4], [e, yy + hh + ey], [h0, yy + hh]]; wash(c, col, q, 0.92); ink(c, [...q, q[0]], 2.6); for (let g = 1; g < 7; g++) { const v = g / 7; ink(c, [[h0 + (e - h0) * 0.16, yy + hh * v], [h0 + (e - h0) * 0.84, yy + hh * v + ey * (v - 0.3)]], 1.6); } }
    // panel bawah berukir
    const py = yy + hh + 12, ph = y + h - 12 - py; ink(c, rc(cx, py, a, ph), 2); ink(c, [[cx + a / 2, py + 6], [cx + a - 6, py + ph / 2], [cx + a / 2, py + ph - 6], [cx + 6, py + ph / 2], [cx + a / 2, py + 6]], 1.8);
  }
};

export const K134RawasheenHouse: React.FC = () => {
  const t = useT(), op = (i: number) => { const f = fr(t - i * 0.115); return ease(f / 0.13) * (1 - ease((f - 0.52) / 0.15)); };
  return <AbsoluteFill><Cv draw={(c) => {
    ni = 0; c.fillStyle = '#f8f1e2'; c.fillRect(0, 0, W, H);
    // langit basuhan
    for (const b of BLO.slice(0, 34)) { c.fillStyle = `rgba(${b.k > 0.3 ? '112,170,190' : '246,206,150'},0.11)`; c.beginPath(); c.ellipse(b.x + 22 * wave(t, 1, b.k), b.y * 0.55, b.a * 1.7, b.b * 1.4, b.s * 0.2, 0, TAU); c.fill(); }
    // rumah jauh di kanan
    for (const [x, y, w, h, k] of [[1440, 520, 230, 560, '232,206,170'], [1640, 610, 190, 470, '224,190,158'], [1800, 470, 200, 610, '236,212,180']] as [number, number, number, number, string][]) { wash(c, k, rc(x, y, w, h), 0.5); ink(c, rc(x, y, w, h), 2, '#8b8494'); for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) { const X = x + 26 + (i * (w - 60)) / 2, Y = y + 50 + j * 100; if (Y < 1000) { wash(c, '96,128,132', rc(X, Y, 26, 46), 0.45); ink(c, rc(X, Y, 26, 46), 1.4, '#8b8494'); } } for (let i = 0; i < 6; i++) ink(c, [[x + (i * w) / 6, y], [x + (i * w) / 6, y - 14], [x + ((i + 0.5) * w) / 6, y - 14], [x + ((i + 0.5) * w) / 6, y]], 1.6, '#8b8494'); }
    { const x = 1590; wash(c, '240,226,200', rc(x - 20, 250, 40, 330), 0.7); ink(c, rc(x - 20, 250, 40, 330), 2, '#8b8494'); ink(c, rc(x - 32, 338, 64, 14), 2, '#8b8494'); ink(c, [[x - 20, 250], [x - 14, 214], [x, 176], [x + 14, 214], [x + 20, 250]], 2, '#8b8494'); }
    // burung
    for (let i = 0; i < 6; i++) { const u = fr(t + i * 0.035), x = 1950 - u * 700, y = 190 + i * 22 - 60 * Math.sin(u * 3), f = 9 * wave(t, 15, i * 0.2), o = Math.min(1, u * 8, (1 - u) * 8); c.globalAlpha = o; ink(c, [[x - 16, y - f], [x, y], [x + 16, y - f]], 2.8, '#4c4a60'); c.globalAlpha = 1; }
    // dinding utama
    wash(c, '244,226,196', rc(-20, 60, 1390, 1040), 0.85); for (const b of BLO) { if (b.x > 1300) continue; c.fillStyle = `rgba(${b.k > 0.5 ? '206,164,122' : '255,252,240'},0.13)`; c.beginPath(); c.ellipse(b.x, b.y, b.a, b.b, b.s, 0, TAU); c.fill(); } wash(c, '120,104,130', rc(1290, 60, 80, 1040), 0.2); ink(c, [[-20, 60], [1370, 60], [1370, 1090]], 4);
    for (let i = 0; i < 18; i++) { const x = i * 78 - 10; wash(c, '244,226,196', [[x, 60], [x, 28], [x + 20, 8], [x + 40, 28], [x + 40, 60]], 0.85); ink(c, [[x, 60], [x, 28], [x + 20, 8], [x + 40, 28], [x + 40, 60]], 2.4); }
    for (const y of [438, 808]) { wash(c, '196,150,112', rc(-20, y, 1390, 16), 0.55); ink(c, [[-20, y], [1370, y]], 2.4); ink(c, [[-20, y + 16], [1370, y + 16]], 2.4); for (let i = 0; i < 46; i++) ink(c, [[i * 30, y + 3], [i * 30 + 12, y + 13]], 1.4); }
    const r = mulberry32(2); for (let i = 0; i < 46; i++) { const x = r() * 1330, y = 80 + r() * 960, w = 18 + r() * 30; ink(c, [[x, y], [x + w, y], [x + w, y + 10]], 1.1, 'rgba(120,96,86,0.5)'); }
    const B: [number, number, number, number, string][] = [[70, 166, 330, 246, '46,134,128'], [520, 166, 330, 246, '172,106,60'], [970, 166, 330, 246, '46,134,128'], [70, 540, 330, 246, '172,106,60'], [520, 540, 330, 246, '46,134,128'], [970, 540, 330, 246, '172,106,60']];
    B.forEach(([x, y, w, h, k], i) => Bay(c, x, y - 0, w, h - 26, op([0, 2, 4, 5, 1, 3][i]), t, k));
    // pintu berukir di bawah
    for (const [x, k] of [[232, '46,134,128'], [686, '172,106,60'], [1138, '46,134,128']] as [number, string][]) { wash(c, '214,184,146', [[x - 110, 1090], [x - 110, 950], [x - 70, 886], [x, 858], [x + 70, 886], [x + 110, 950], [x + 110, 1090]], 0.75); ink(c, [[x - 110, 1090], [x - 110, 950], [x - 70, 886], [x, 858], [x + 70, 886], [x + 110, 950], [x + 110, 1090]], 3); wash(c, k, [[x - 84, 1090], [x - 84, 956], [x - 52, 906], [x, 884], [x + 52, 906], [x + 84, 956], [x + 84, 1090]], 0.75); ink(c, [[x - 84, 1090], [x - 84, 956], [x - 52, 906], [x, 884], [x + 52, 906], [x + 84, 956], [x + 84, 1090]], 2.6); ink(c, [[x, 884], [x, 1090]], 2.6); for (const s of [-1, 1]) { ink(c, rc(x + (s < 0 ? -72 : 12), 966, 60, 96), 1.8); ink(c, [[x + s * 42, 976], [x + s * 66, 1014], [x + s * 42, 1052], [x + s * 18, 1014], [x + s * 42, 976]], 1.8); } }
    // tali kain kecil merentas lorong
    { const P = Array.from({length: 13}, (_, i) => { const u = i / 12; return [1370 + u * 560, 300 + 70 * 4 * u * (1 - u) + 40 * u + 4 * wave(t, 2, u)]; }); ink(c, P, 2.4); P.slice(1, 12).forEach(([x, y], i) => { const s = 10 * wave(t, 2, i * 0.12), q = [[x - 17, y], [x + 17, y], [x + s, y + 44]]; wash(c, ['196,84,64', '232,176,76', '46,134,128'][i % 3], q, 0.78); ink(c, [...q, q[0]], 2); }); }
  }} /></AbsoluteFill>;
};
