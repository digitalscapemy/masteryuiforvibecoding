import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Pixel art 320×180: hidrangea bertukar biru ke merah jambu mengikut sapuan warna, hujan renyai atas teres. */
const PW = 320, PH = 180;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);
const FLO = [['#22307e', '#3a56b8', '#5f86e0', '#94b8f7', '#d3e6ff'], ['#3a2a80', '#6448b4', '#8f70dc', '#bba2f5', '#e6daff'], ['#5e2478', '#9a42a8', '#cc6cc6', '#ee9fdf', '#ffd9f3'], ['#7a1f52', '#c23a7a', '#ec6a9c', '#ffa0bd', '#ffdbe4']].map((r) => r.map(hx));
type Hd = {x: number; y: number; r: number; f: {x: number; y: number; k: number}[]};
const HEADS: Hd[] = (() => { const r = mulberry32(12); return [[196, 96, 25], [237, 84, 28], [279, 98, 26], [167, 122, 21], [214, 122, 25], [258, 120, 26], [302, 124, 22], [236, 140, 20], [190, 142, 18], [282, 143, 19]].map(([x, y, R]) => { const f: Hd['f'] = []; for (let i = 0; i < 400 && f.length < R * 3.4; i++) { const a = r() * TAU, d = Math.sqrt(r()) * R, X = Math.round(Math.cos(a) * d), Y = Math.round(Math.sin(a) * d * 0.88); if (f.every((q) => Math.abs(q.x - X) + Math.abs(q.y - Y) > 4)) f.push({x: X, y: Y, k: r()}); } f.sort((p, q) => p.y - q.y); return {x, y, r: R, f}; }); })();
const LEAF = (() => { const r = mulberry32(4); return Array.from({length: 44}, () => ({x: 148 + r() * 172, y: 104 + r() * 54, a: r() * TAU, l: 13 + r() * 10, k: r()})).sort((a, b) => a.y - b.y); })();
const RAIN = (() => { const r = mulberry32(9); return Array.from({length: 90}, () => ({x: r() * PW, p: r(), n: 5 + Math.floor(r() * 4), l: 3 + Math.floor(r() * 4)})); })();
const DRIP = (() => { const r = mulberry32(19); return Array.from({length: 24}, () => ({x: Math.floor(r() * PW), y: 162 + Math.floor(r() * 16), p: r(), n: 3 + Math.floor(r() * 3)})); })();

export const F196HydrangeaPixel: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const cv = document.createElement('canvas'); cv.width = PW; cv.height = PH; const c = cv.getContext('2d')!, im = c.createImageData(PW, PH), D = im.data;
    const px = (x: number, y: number, q: number[], a = 1) => { x |= 0; y |= 0; if (x < 0 || y < 0 || x >= PW || y >= PH) return; const i = (y * PW + x) * 4; for (let k = 0; k < 3; k++) D[i + k] = a === 1 ? q[k] : D[i + k] * (1 - a) + q[k] * a; D[i + 3] = 255; };
    const dith = (x: number, y: number, v: number, R: number[][]) => { const m = Math.max(0, Math.min(R.length - 1.001, v * (R.length - 1))), i = Math.floor(m); return R[m - i > BAYER[(y & 3) * 4 + (x & 3)] ? i + 1 : i]; };
    const wall = ['#8fb7b4', '#a7cbc2', '#c2ddcd', '#dcecd6'].map(hx), stone = ['#4a5568', '#5d6b80', '#76869a', '#94a5b4'].map(hx);
    for (let y = 0; y < PH; y++) for (let x = 0; x < PW; x++) { if (y < 158) { let v = 1 - Math.hypot(x - 90, y - 34) / 250; v += 0.05 * Math.sin(TAU * t + x / 60); let q = dith(x, y, v, wall); if (y % 26 === 25 || (x + (Math.floor(y / 26) % 2) * 22) % 44 === 0) q = q.map((n) => n * 0.93); px(x, y, q); } else { let q = dith(x, y, 0.85 - (y - 158) / 34, stone); if (y === 158) q = hx('#c6d3da'); else if ((x + (y - 158) * (x < 160 ? 2 : -2)) % 46 === 0) q = q.map((n) => n * 0.78); px(x, y, q); } }
    // tingkap kiri
    const fr = hx('#f4efe0'), fd = hx('#b9ad92'), gl = ['#3e6c86', '#5b93a8', '#86bcc4', '#c3e3dc'].map(hx);
    for (let y = 26; y < 112; y++) for (let x = 24; x < 104; x++) { const e = x < 29 || x > 98 || y < 31 || y > 106 || Math.abs(x - 63.5) < 2 || Math.abs(y - 66) < 2; px(x, y, e ? (x === 24 || y === 26 ? hx('#fffdf4') : x === 103 || y === 111 ? fd : fr) : dith(x, y, 0.3 + 0.35 * Math.sin((x + y) / 17 + 1) + 0.18 * Math.sin(TAU * t + x / 20), gl)); } for (let x = 18; x < 110; x++) for (let y = 112; y < 117; y++) px(x, y, y === 112 ? hx('#fffdf4') : y > 115 ? fd : fr);
    // pasu besar
    const pot = ['#6e2f24', '#97452f', '#c0623d', '#e08a56', '#f4b27c'].map(hx); for (let y = 146; y < 174; y++) { const w = y < 152 ? 66 : 61 - (y - 152) * 0.75; for (let x = Math.round(236 - w); x <= 236 + w; x++) { let v = 0.75 - ((x - 236) / w) * 0.5 - ((x - 236) / w) ** 2 * 0.25; if (y === 146) v += 0.3; if (y === 152) v -= 0.35; px(x, y, dith(x, y, v, pot)); } } for (let x = 170; x < 312; x++) if (((x + 174) & 1) === 0) { px(x, 174, hx('#39445a')); px(x + 1, 175, hx('#39445a')); }
    // daun
    const lv = ['#12382c', '#1d5a3c', '#2f8149', '#58a854', '#93cf6a'].map(hx); for (const l of LEAF) { const a = l.a + 0.09 * Math.round(2 * Math.sin(TAU * (t + l.k))) / 2, ca = Math.cos(a), sa = Math.sin(a); for (let u = 0; u <= l.l; u += 0.5) { const w = l.l * 0.36 * Math.sin((Math.PI * u) / l.l); for (let v = -w; v <= w; v += 0.5) { const x = l.x + ca * u - sa * v, y = l.y + (sa * u + ca * v) * 0.8; px(x, y, Math.abs(v) < 0.4 ? lv[4] : dith(x | 0, y | 0, 0.42 + (v < 0 ? 0.22 : -0.12) + (l.k - 0.5) * 0.4, lv)); } } }
    // kepala bunga
    for (const h of HEADS) {
      const by = Math.round(1.2 * Math.sin(TAU * (t + h.x / 300))), R = h.r; for (let y = -R; y <= R; y++) for (let x = -R; x <= R; x++) if (x * x + (y * y) / 0.8 < R * R * 1.02) px(h.x + x, h.y + y + by, FLO[0][0].map((n, k) => (n + FLO[3][0][k]) * 0.3));
      for (const f of h.f) { const X = h.x + f.x, Y = h.y + f.y + by, u = 0.5 + 0.5 * Math.cos(TAU * (t - (X - 150) / 260 - Y / 500)) , hue = Math.max(0, Math.min(3, Math.floor(u * 3.4 + f.k * 0.6 - 0.05))), P = FLO[hue], lit = 0.6 - (f.x * 0.45 + f.y * 0.75) / R * 0.5 + (f.k - 0.5) * 0.2, b = Math.max(1, Math.min(3, Math.round(lit * 3.2)));
        for (const [dx, dy] of [[-1, -2], [0, -2], [-1, -1], [0, -1], [-1, 1], [0, 1], [-1, 2], [0, 2], [-3, -1], [-3, 0], [-2, -1], [-2, 0], [1, -1], [1, 0], [2, -1], [2, 0]]) px(X + dx, Y + dy, P[dy < 0 || dx < -1 ? Math.min(4, b + 1) : b]); px(X - 1, Y, P[b - 1]); px(X, Y, P[b - 1]); px(X - 1, Y - 1 + 1, hx('#fff6c4')); px(X + 1, Y + 1, P[Math.max(0, b - 1)]); }
    }
    // hujan + percikan
    for (const r of RAIN) { const y = Math.floor(((r.p + t * r.n) % 1) * (PH + 14)) - 8; for (let k = 0; k < r.l; k++) px(r.x - Math.floor((y + k) / 9), y + k, hx('#f1fbff'), 0.55); }
    for (const d of DRIP) { const u = (d.p + t * d.n) % 1; if (u < 0.35) { const w = Math.floor(u * 14) + 1; for (const s of [-1, 1]) { px(d.x + s * w, d.y, hx('#e4f2f6'), 0.8); if (u < 0.16) px(d.x + s, d.y - 1 - Math.floor(u * 14), hx('#ffffff')); } } }
    c.putImageData(im, 0, 0); const g = ref.current!.getContext('2d')!; g.setTransform(1, 0, 0, 1, 0, 0); g.imageSmoothingEnabled = false; g.drawImage(cv, 0, 0, W * 2, H * 2);
  });
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
