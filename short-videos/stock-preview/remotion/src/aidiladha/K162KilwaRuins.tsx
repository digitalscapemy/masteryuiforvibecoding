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

/** Cat minyak: runtuhan gerbang batu karang di pantai Swahili, sinar pagi bergerak melalui gerbang. */
const ST = (() => { const r = mulberry32(97); return Array.from({length: 9000}, () => [r(), r(), r(), r(), r()]); })();
const mx = (a: number[], b: number[], k: number) => a.map((v, i) => v + (b[i] - v) * Math.max(0, Math.min(1, k)));
/** Sapuan berus: garisan tebal pendek ikut arah medan, warna dari fungsi. */
const dabs = (c: C, n: number, sd: number, x0: number, y0: number, w: number, h: number, L: number, wd: number, col: (x: number, y: number, r: number) => number[] | null, dir: (x: number, y: number) => number) => { c.lineCap = 'round'; for (let i = 0; i < n; i++) { const q = ST[(sd * 331 + i) % 9000], x = x0 + q[0] * w, y = y0 + q[1] * h, k = col(x, y, q[2]); if (!k) continue; const a = dir(x, y) + (q[3] - 0.5) * 0.5, l = L * (0.5 + q[4]), g = 0.92 + q[2] * 0.16; c.strokeStyle = `rgba(${k[0] * g | 0},${k[1] * g | 0},${k[2] * g | 0},${k[3] ?? 0.86})`; c.lineWidth = wd * (0.6 + q[3] * 0.8); c.beginPath(); c.moveTo(x - Math.cos(a) * l / 2, y - Math.sin(a) * l / 2); c.lineTo(x + Math.cos(a) * l / 2, y + Math.sin(a) * l / 2); c.stroke(); } };
const AR = [[470, 330, 0.62], [960, 408, 1], [1510, 340, 0.66]] as [number, number, number][];
const inArch = (x: number, y: number) => { for (const [cx, w, s] of AR) { const hw = w / 2, u = (x - cx) / hw; if (Math.abs(u) > 1 || y > 860) continue; const sp = 860 - 440 * s, top = sp - 250 * s * (1 - Math.pow(Math.abs(u), 1.7)); if (y > top) return true; } return false; };
const PTH = (c: C, [cx, w, s]: [number, number, number], g = 0) => { const hw = w / 2 + g, sp = 860 - 440 * s; c.beginPath(); c.moveTo(cx - hw, 862); c.lineTo(cx - hw, sp); for (let i = -20; i <= 20; i++) { const u = i / 20; c.lineTo(cx + u * hw, sp - (250 * s + g) * (1 - Math.pow(Math.abs(u), 1.7))); } c.lineTo(cx + hw, 862); c.closePath(); };

export const K162KilwaRuins: React.FC = () => {
  const t = useT(), sx = 900 + 330 * wave(t, 1), boil = Math.floor(t * 40 + 0.5) % 4;
  return <AbsoluteFill><Cv draw={(c) => {
    // luar: langit, laut
    c.fillStyle = lin(c, 0, 100, 0, 860, [0, '#7fb8d0'], [0.4, '#f7dcae'], [0.56, '#ffd394'], [0.58, '#4fb0b8'], [0.8, '#8fd3c4'], [1, '#f0dcae']); c.fillRect(0, 0, W, H);
    const suny = 470; dabs(c, 900, 1 + boil, 200, 110, 1600, 480, 60, 15, (x, y) => mx(mx([104, 170, 200], [255, 220, 168], (y - 140) / 380), [255, 246, 206], Math.exp(-(((x - sx) / 190) ** 2) - ((y - suny) / 150) ** 2) * 1.3).concat(0.7), (x, y) => 0.12 * Math.sin(x / 160 + y / 90)); c.fillStyle = rad(c, sx, suny, 420, [0, 'rgba(255,252,226,1)'], [0.12, 'rgba(255,244,196,0.9)'], [1, 'rgba(255,230,170,0)']); c.fillRect(200, 60, 1600, 860);
    dabs(c, 620, 9, 200, 588, 1600, 170, 70, 9, (x, y, r) => { const g = Math.exp(-(((x - sx) / (60 + (y - 580) * 0.7)) ** 2)) * (0.6 + 0.4 * Math.sin(TAU * (3 * t) + y / 9 + r * 4)); return mx(mx([44, 148, 164], [130, 212, 198], (y - 588) / 170), [255, 246, 208], g).concat(0.8); }, () => 0.01); for (let j = 0; j < 3; j++) { const y = 768 + j * 24 + 7 * wave(t, 2, j * 0.3); dabs(c, 90, 20 + j, 200, y - 5, 1600, 9, 60, 7, () => [252, 250, 238, 0.85], () => 0); } dabs(c, 300, 25, 200, 806, 1600, 60, 60, 12, (x, y) => mx([236, 210, 160], [255, 238, 196], (y - 806) / 50).concat(0.85), () => 0);
    // perahu dhow kecil
    { const x = 1010 + 60 * wave(t, 1, 0.4), y = 650 + 4 * wave(t, 3); c.fillStyle = '#6a3b2a'; c.beginPath(); c.moveTo(x - 52, y); c.quadraticCurveTo(x, y + 26, x + 58, y - 8); c.lineTo(x + 40, y + 16); c.quadraticCurveTo(x, y + 30, x - 38, y + 16); c.fill(); c.fillStyle = '#fbf0da'; c.beginPath(); c.moveTo(x - 6, y - 6); c.quadraticCurveTo(x + 46, y - 60, x + 24, y - 118); c.lineTo(x - 30, y - 12); c.fill(); }
    // dinding batu karang dengan bukaan gerbang
    c.save(); c.beginPath(); c.rect(-10, -10, W + 20, 880); for (const a of AR) { const [cx, w, s] = a, hw = w / 2, sp = 860 - 440 * s; c.moveTo(cx - hw, 862); c.lineTo(cx - hw, sp); for (let i = -20; i <= 20; i++) { const u = i / 20; c.lineTo(cx + u * hw, sp - 250 * s * (1 - Math.pow(Math.abs(u), 1.7))); } c.lineTo(cx + hw, 862); c.closePath(); } c.clip('evenodd'); c.fillStyle = '#7a5648'; c.fillRect(0, 0, W, 880);
    dabs(c, 3000, 31, -20, -20, W + 40, 900, 46, 21, (x, y, r) => { let e = 0; for (const [cx, w] of AR) e = Math.max(e, Math.exp(-((Math.abs(x - cx) - w / 2) ** 2) / 5200) * (y > 180 ? 1 : 0.4)); const side = (x - sx) / 900; return mx(mx([96, 66, 62], [178, 134, 108], r * 0.8 + (y < 160 ? 0 : 0.12)), [255, 214, 158], e * (0.72 - Math.abs(side) * 0.4)).concat(0.92); }, (x, y) => (Math.floor(y / 62) % 2 ? 0.06 : -0.08) + 0.15 * Math.sin(x / 70)); for (let j = 0; j < 14; j++) dabs(c, 60, 60 + j, -20, j * 62 + 4, W + 40, 5, 50, 5, () => [66, 42, 46, 0.5], () => 0.02); c.restore();
    // tepi gerbang bercahaya dan tebal
    AR.forEach((a, i) => { for (const [g, k, w] of [[13, 'rgba(92,58,52,0.9)', 22], [2, 'rgba(255,226,170,0.95)', 9]] as [number, string, number][]) { PTH(c, a, g); c.strokeStyle = k; c.lineWidth = w; c.lineJoin = 'round'; c.stroke(); } void i; });
    // lantai dalaman: tompok cahaya ikut matahari
    c.fillStyle = '#6a4a40'; c.fillRect(0, 858, W, 230); dabs(c, 800, 81, -20, 860, W + 40, 230, 80, 16, (x, y, r) => { let l = 0; for (const [cx, w] of AR) { const v = (y - 860) / 220, mxx = cx + (cx - sx) * v * 0.85, hw = (w / 2) * (1 + v * 0.45); l = Math.max(l, Math.min(1, Math.max(0, (hw - Math.abs(x - mxx)) / 40))); } return mx(mx([88, 60, 56], [128, 92, 78], r), [255, 220, 160], l * 0.86).concat(0.9); }, () => 0.02);
    // sinar volumetrik
    for (const [cx, w, s] of AR) { const y0 = 860 - 440 * s - 130 * s; for (let i = 0; i < 3; i++) { const u = -0.6 + i * 0.6, a = cx + u * w * 0.4, d = (a - sx) * 0.9; poly(c, `rgba(255,232,176,${0.085})`, [a - w * 0.12, y0], [a + w * 0.12, y0], [a + d + w * 0.3, 1090], [a + d - w * 0.3, 1090]); } }
    // tumbuhan menjalar dari atas
    for (let v = 0; v < 13; v++) { const x0 = [40, 150, 246, 690, 742, 1196, 1260, 1330, 1700, 1766, 1830, 1890, 640][v], L = 160 + ST[v][0] * 330; let px = x0, py = -10; for (let i = 0; i < 26; i++) { const u = i / 25, y = u * L, x = x0 + (24 * wave(t, 1, v * 0.13) + 9 * wave(t, 2, v * 0.2)) * u * u + 12 * Math.sin(u * 7 + v); c.strokeStyle = '#33543a'; c.lineWidth = 5; c.beginPath(); c.moveTo(px, py); c.lineTo(x, y); c.stroke(); px = x; py = y; if (i % 1 === 0) { const q = ST[v * 30 + i], s = i % 2 ? 1 : -1; c.save(); c.translate(x, y); c.rotate(s * 0.8 + 0.14 * wave(t, 2, q[0])); c.fillStyle = q[1] > 0.6 ? '#9fbf62' : q[1] > 0.3 ? '#5f8f4c' : '#3a6a42'; c.beginPath(); c.ellipse(s * 13, 6, 15, 7.6, s * 0.5, 0, TAU); c.fill(); c.restore(); } } }
    // daun jatuh
    for (let i = 0; i < 12; i++) { const q = ST[i + 700], u = fr(q[0] + (1 + (i % 2)) * t), x = 200 + q[1] * 1500 + 60 * Math.sin(u * TAU * 2 + i), y = -40 + u * 1000, o = Math.min(1, (1 - u) * 6); c.save(); c.translate(x, y); c.rotate(u * TAU * 2 + i); c.scale(1, 0.35 + 0.65 * Math.abs(Math.cos(u * TAU * 3 + i))); c.globalAlpha = o; c.fillStyle = i % 3 ? '#b9cf6a' : '#e8a94c'; c.beginPath(); c.moveTo(-17, 0); c.quadraticCurveTo(0, -13, 17, 0); c.quadraticCurveTo(0, 13, -17, 0); c.fill(); c.restore(); }
    dabs(c, 260, 91, -20, 1000, W + 40, 90, 40, 15, (x, _, r) => mx([44, 70, 50], [120, 150, 84], r).concat(0.85), (x) => -1.4 + 0.24 * wave(t, 2, x / 800));
    c.fillStyle = rad(c, 960, 560, 1200, [0.55, 'rgba(40,18,22,0)'], [1, 'rgba(40,18,22,0.5)']); c.fillRect(0, 0, W, H); void inArch;
  }} /></AbsoluteFill>;
};
