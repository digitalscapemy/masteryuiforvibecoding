import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Pixel art: tandoor dibelah, naan mengembang pada dinding, cangkuk menarik roti, api menari. */
const PW = 320, PH = 180, CX = 212;
const ST = (() => { const r = mulberry32(4); return Array.from({length: 60}, () => ({x: Math.floor(r() * PW), y: Math.floor(r() * 90), k: 1 + Math.floor(r() * 3), ph: r()})); })();
const SPK = (() => { const r = mulberry32(14); return Array.from({length: 40}, () => ({x: (r() - 0.5) * 56, ph: r(), k: 1 + Math.floor(r() * 3), a: r() * 9})); })();
const NOI = (() => { const r = mulberry32(24); return Array.from({length: 4000}, () => r()); })();
const half = (y: number) => 30 + 30 * Math.sin(Math.min(1, Math.max(0, (y - 44) / 104)) * Math.PI * 0.62 + 0.18); // separuh lebar dalam

export const M087NaanTandoor: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d')!, p = (x: number, y: number, w: number, h: number, c: string) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
    const wv = (k: number, q = 0) => Math.sin(TAU * (k * t + q));
    // langit berjalur
    ['#1a1438', '#231a4a', '#30205c', '#43286a', '#5c3070', '#7a3a70', '#9c4a68'].forEach((c, i) => p(0, i * 18, PW, 18, c)); for (let i = 0; i < 6; i++) for (let x = i % 2; x < PW; x += 2) p(x, 17 + i * 18, 1, 1, ['#231a4a', '#30205c', '#43286a', '#5c3070', '#7a3a70', '#9c4a68'][i]);
    ST.forEach((s) => { const b = wv(s.k, s.ph); if (b > -0.4) p(s.x, s.y, 1, 1, b > 0.4 ? '#fff2cf' : '#a890c8'); });
    // bandar jauh
    for (let i = 0; i < 24; i++) { const h = 12 + Math.floor(NOI[i] * 22), x = i * 14 - 4; p(x, 128 - h, 13, h + 10, i % 2 ? '#2c1a48' : '#341f50'); if (i % 5 === 2) { p(x + 3, 124 - h, 7, 4, '#2c1a48'); p(x + 5, 121 - h, 3, 3, '#2c1a48'); } for (let k = 0; k < 3; k++) if (NOI[i * 7 + k] > 0.45) p(x + 2 + k * 4, 132 - h + (k % 2) * 5, 2, 2, wv(1 + (i % 3), NOI[i + k]) > -0.5 ? '#ffc45a' : '#7a4a50'); }
    // lantai
    p(0, 134, PW, 46, '#4a2438'); p(0, 134, PW, 1, '#8a4a58'); for (let y = 0; y < 5; y++) for (let x = -1; x < 14; x++) { p(x * 24 + (y % 2) * 12, 136 + y * 9, 23, 8, (x + y) % 3 ? '#5a2c40' : '#52283c'); p(x * 24 + (y % 2) * 12, 136 + y * 9, 23, 1, '#6e3a4c'); }
    // cahaya lantai
    for (let y = 0; y < 26; y++) { const w = 92 - Math.abs(y - 14) * 3 + wv(3) * 3; for (let x = -w; x < w; x += 1) if ((Math.round(x) + y) % 2 === 0 && Math.abs(x) > 40) p(CX + x, 144 + y, 1, 1, '#b85a3c'); }
    // badan tandoor (tanah liat)
    for (let y = 38; y < 162; y++) { const h = half(y), o = h + 17; const row = y - 38; for (let x = -Math.round(o); x < Math.round(o); x++) { const e = Math.abs(x) / o; let c = x < -o * 0.55 ? '#d98a54' : x < o * 0.35 ? '#c06f40' : x < o * 0.75 ? '#9c5230' : '#743822'; if ((x + y) % 2 === 0 && e > 0.45 && e < 0.6) c = '#b5653a'; if (NOI[(row * 37 + x + 400) % 4000] > 0.95) c = '#8a4628'; p(CX + x, y, 1, 1, c); } p(CX - o, y, 1, 1, '#4a2018'); p(CX + o - 1, y, 1, 1, '#3a1814'); }
    p(CX - 62, 160, 124, 4, '#3a1814');
    // rongga dalam
    for (let y = 46; y < 156; y++) { const h = Math.round(half(y)); const d = (156 - y) / 110; const fl = NOI[(Math.floor(y / 3) * 13) % 4000] * 0.1 + wv(4, y / 60) * 0.05; const v = 1 - d + fl; p(CX - h, y, h * 2, 1, v > 0.82 ? '#ffb03a' : v > 0.66 ? '#f27a24' : v > 0.46 ? '#c44a1e' : v > 0.24 ? '#8a2a1c' : '#5a1a1c'); for (let x = -h; x < h; x += 2) if ((y + x / 2) % 4 === 0) p(CX + x, y, 1, 1, v > 0.6 ? '#ffd26a' : '#a8381c'); p(CX - h, y, 2, 1, '#e8a060'); p(CX + h - 2, y, 2, 1, '#6a2a1a'); }
    // api
    for (let x = -40; x < 40; x++) { const n = Math.sin(x * 0.31 + TAU * 3 * t) * 5 + Math.sin(x * 0.73 - TAU * 5 * t) * 4 + Math.sin(x * 0.17 + TAU * 2 * t) * 5, hh = 20 + n - Math.abs(x) * 0.22; for (let k = 0; k < hh; k++) p(CX + x, 154 - k, 1, 1, k > hh - 4 ? '#f25a1e' : k > hh * 0.55 ? '#ff9a2a' : k > hh * 0.25 ? '#ffd24a' : '#fff3b0'); }
    for (let i = 0; i < 12; i++) { const b = wv(2 + (i % 3), NOI[i + 90]); p(CX - 42 + i * 7, 151 + (i % 2) * 2, 7, 5, b > 0.2 ? '#ff8a2a' : '#8a2418'); p(CX - 41 + i * 7, 151 + (i % 2) * 2, 3, 1, b > 0.2 ? '#ffe08a' : '#c44a1e'); }
    // naan pada dinding: 6 keping, pusingan bergilir
    const naan = (x: number, y: number, s: number, br: number, fat: number, dir: number) => { const rw = 9 * s * fat, rh = 15 * s; for (let j = -rh; j < rh; j++) { const q = j / rh, w = rw * Math.sqrt(Math.max(0, 1 - q * q)) * (q < 0 ? 0.86 + q * 0.42 : 0.9 + 0.2 * Math.sqrt(q)); for (let i = -w; i < w; i++) { const e = i / w; const n = NOI[(Math.floor(i + 60) * 31 + Math.floor(j + 60) * 17) % 4000]; let c = br < 0.35 ? '#fff0cf' : br < 0.7 ? '#f7d592' : '#eeb866'; if (e * dir > 0.55) c = br < 0.35 ? '#e0c59a' : '#c98a44'; if (n > 1 - br * 0.2) c = '#8a4a20'; if (Math.abs(e) > 0.86 || Math.abs(q) > 0.92) c = br < 0.35 ? '#cfae80' : '#a8642c'; p(x + i, y + j, 1, 1, c); } } };
    const POS = [[-1, 66], [1, 66], [-1, 97], [1, 97], [0, 70], [0, 104]] as const; let hook: number[] | null = null;
    POS.forEach(([s, y], i) => { const q = (t + i / 6) % 1; const h = half(y), x0 = CX + s * (h - 7) + (s ? 0 : i === 4 ? -17 : 17), out = q > 0.86 ? (q - 0.86) / 0.14 : 0; const inn = Math.min(1, q / 0.05), br = Math.min(1, q / 0.75), fat = (s ? 0.55 : 1) * (1 + 0.28 * Math.sin(Math.min(1, br * 1.1) * Math.PI / 2) + 0.03 * wv(4, i * 0.2)); if (out === 0) naan(x0, y, (s ? 0.8 : 1.06) * inn + 0.1, br, fat, s || 1); else { const m = Math.min(1, out / 0.3), u = Math.max(0, (out - 0.3) / 0.7); const x = x0 + (CX - x0) * m, yy = y - u * u * (y + 40); naan(x, yy, s ? 0.9 + 0.16 * m : 1.16, 1, fat + (1.1 - fat) * m, 1); hook = [x, yy - 12]; } if (br > 0.3 && !out) for (let k = 0; k < 2; k++) { const b = (4 * t + k / 2 + i * 0.3) % 1; p(x0 - s * 8 + (k * 5 - 2), y - 4 - b * 14, 1, 2, '#ffd9a8'); } });
    // cangkuk
    if (hook) { const [hx, hy] = hook as number[]; for (let y = -4; y < hy; y++) p(hx + 1, y, 2, 1, y % 7 ? '#b9c0d0' : '#eef2ff'); p(hx - 2, hy, 5, 2, '#eef2ff'); p(hx - 3, hy - 3, 2, 4, '#b9c0d0'); }
    // bibir tandoor (separuh depan terbuka)
    p(CX - 58, 34, 20, 8, '#e8a066'); p(CX - 58, 34, 20, 2, '#ffd0a0'); p(CX - 58, 41, 20, 1, '#743822'); p(CX + 38, 34, 20, 8, '#b5653a'); p(CX + 38, 34, 20, 2, '#e8a066'); p(CX + 38, 41, 20, 1, '#4a2018');
    // hiasan jalur di dinding luar
    for (let i = 0; i < 5; i++) { p(CX - half(120 + i * 6) - 13, 120 + i * 6, 3, 3, '#3fb0a8'); p(CX + half(120 + i * 6) + 9, 120 + i * 6, 3, 3, '#2a7a80'); p(CX - half(60 + i * 6) - 13, 60 + i * 6, 3, 3, '#ffd24a'); p(CX + half(60 + i * 6) + 9, 60 + i * 6, 3, 3, '#c98a2a'); }
    // bara api naik + asap
    SPK.forEach((s) => { const q = (t * s.k + s.ph) % 1; const x = CX + s.x * (1 - q * 0.5) + Math.sin(q * 9 + s.a) * 4, y = 140 - q * 138; p(x, y, q < 0.6 ? 2 : 1, q < 0.6 ? 2 : 1, q < 0.4 ? '#ffe08a' : q < 0.75 ? '#ff9a2a' : '#c44a1e'); });
    for (let i = 0; i < 10; i++) { const q = (2 * t + i / 10) % 1, w = 3 + q * 9, x = CX + Math.sin(q * 7 + i * 2) * (5 + q * 10), y = 32 - q * 40; for (let yy = 0; yy < w; yy++) for (let xx = 0; xx < w; xx++) if ((Math.round(x + xx) + Math.round(y + yy)) % 2 === 0 && (xx - w / 2) ** 2 + (yy - w / 2) ** 2 < (w * w) / 4 && NOI[i] > q * 0.6) p(x + xx, y + yy, 1, 1, '#c9a8c0'); }
    // bakul roti siap di kiri bawah
    p(96, 150, 44, 14, '#8a5230'); for (let y = 0; y < 14; y += 2) for (let x = 0; x < 44; x += 4) p(96 + x + (y % 4), 150 + y, 2, 2, '#c98a4a'); p(94, 148, 48, 3, '#e0a860'); for (let i = 0; i < 4; i++) { p(99 + i * 2, 144 - i * 4, 36 - i * 4, 4, i % 2 ? '#f7d592' : '#eeb866'); p(99 + i * 2, 147 - i * 4, 36 - i * 4, 1, '#a8642c'); p(108 + i * 5, 145 - i * 4, 3, 1, '#8a4a20'); }
  });
  return <AbsoluteFill style={{background: '#1a1438'}}><canvas ref={ref} width={PW} height={PH} style={{width: W, height: H, imageRendering: 'pixelated'}} /></AbsoluteFill>;
};
