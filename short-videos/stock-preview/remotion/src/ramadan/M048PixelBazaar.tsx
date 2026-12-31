import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {mulberry32, TAU, useT, wave} from '../lib';

/** Bazar malam pixel art 384x216: gerai berkanopi, wap periuk, lampu tali berkelip, kucing berjalan. */
const PW = 384, PH = 216;
const P = {n0: '#0d0b26', n1: '#1b1546', n2: '#32216b', n3: '#5a2f8f', m: '#b03a9a', pk: '#ff5fa8', o: '#ff8c42', y: '#ffd34f', w: '#fff4d9', c: '#36d6e7', t: '#1c8fa8', g: '#58d68d', dg: '#1f7a5c', br: '#7a4426', db: '#3f2220', r: '#e23d4b'};
const STAR = (() => { const r = mulberry32(4); return Array.from({length: 70}, () => ({x: Math.floor(r() * PW), y: Math.floor(r() * 96), k: 1 + Math.floor(r() * 4), p: r()})); })();
const WIN = (() => { const r = mulberry32(14); return Array.from({length: 120}, () => r()); })();
const G = 176; // lantai

const Scene: React.FC<{t: number}> = ({t}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d')!; const R = (x: number, y: number, w: number, h: number, c: string) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), w, h); };
    const S = (rows: string[], x: number, y: number, m: Record<string, string>, flip = false) => rows.forEach((r, j) => { for (let i = 0; i < r.length; i++) { const c = m[r[i]]; if (c) R(x + (flip ? r.length - 1 - i : i), y + j, 1, 1, c); } });
    const wv = (k: number, p = 0) => Math.sin(TAU * (k * t + p)), st = (k: number, p = 0) => ((((t * k + p) % 1) + 1) % 1);
    // langit berjalur dithering
    const bands = [P.n0, P.n1, P.n2, P.n3]; for (let y = 0; y < G; y++) { const v = Math.min(2.999, (y / G) * 3), b = Math.floor(v), f = v - b; for (let x = 0; x < PW; x += 1) { const th = [[0.1, 0.6], [0.85, 0.35]][y % 2][x % 2]; if (x % 2 === 0 || true) { g.fillStyle = f > th ? bands[b + 1] : bands[b]; g.fillRect(x, y, 1, 1); } } }
    STAR.forEach((s) => { const v = wv(s.k, s.p); if (v > -0.5) R(s.x, s.y, 1, 1, v > 0.6 ? P.w : P.c); if (v > 0.93) { R(s.x - 1, s.y, 3, 1, P.w); R(s.x, s.y - 1, 1, 3, P.w); } });
    // bulan sabit
    for (let y = -15; y <= 15; y++) for (let x = -15; x <= 15; x++) if (x * x + y * y < 220 && (x - 7) ** 2 + (y + 4) ** 2 > 170) R(62 + x, 34 + y, 1, 1, x < -8 ? P.w : P.y);
    // siluet kota: kubah + menara
    const dome = (cx: number, by: number, r: number, c: string) => { for (let y = 0; y <= r * 1.2; y++) { const u = y / (r * 1.2), h = Math.round(r * Math.sqrt(1 - u * u) * (1 - 0.15 * u)); R(cx - h, by - y, h * 2 + 1, 1, c); } R(cx, by - r * 1.2 - 5, 1, 5, c); };
    const mina = (x: number, h: number, c: string) => { R(x - 3, G - h, 7, h, c); R(x - 5, G - h + 14, 11, 2, c); R(x - 4, G - h - 2, 9, 2, c); for (let i = 0; i < 8; i++) R(x - Math.floor((8 - i) / 2.6), G - h - 3 - i, Math.floor((8 - i) / 2.6) * 2 + 1, 1, c); R(x, G - h - 15, 1, 5, c); };
    [[0, 58], [34, 44], [70, 66], [112, 50], [246, 54], [290, 70], [338, 48]].forEach(([x, h], i) => { R(x, G - h - 24, 46, h + 24, '#271b58'); for (let a = 0; a < 4; a++) for (let b = 0; b < 5; b++) { const w = WIN[i * 17 + a * 5 + b]; if (w > 0.45) R(x + 6 + a * 10, G - h - 16 + b * 11, 4, 5, wv(1 + Math.floor(w * 3), w * 7) > -0.55 ? (w > 0.8 ? P.o : P.y) : P.n3); } });
    R(150, G - 74, 88, 74, '#211550'); dome(194, G - 74, 27, '#2c1d68'); dome(162, G - 74, 11, '#2c1d68'); dome(226, G - 74, 11, '#2c1d68'); mina(144, 122, '#2c1d68'); mina(244, 122, '#2c1d68'); [168, 190, 212].forEach((x) => { R(x, G - 58, 9, 20, P.y); R(x + 1, G - 60, 7, 2, P.y); R(x + 3, G - 62, 3, 2, P.y); R(x + 4, G - 58, 1, 20, P.o); }); R(194, G - 74 - 38, 1, 3, P.y);
    // lantai batu
    R(0, G, PW, PH - G, '#2a1a4a'); for (let j = 0; j < 5; j++) for (let i = -1; i < 26; i++) { R(i * 17 + (j % 2) * 8, G + 2 + j * 8, 15, 6, (i * 3 + j * 5) % 4 ? '#3a2560' : '#46306f'); R(i * 17 + (j % 2) * 8, G + 2 + j * 8, 15, 1, '#59408a'); }
    // tali lampu (dua lengkung)
    [[-8, 196, 78, 14], [188, 392, 74, 16]].forEach(([a, b, y, sg], q) => { for (let x = a; x < b; x++) { const u = (x - a) / (b - a); R(x, y + 4 * sg * u * (1 - u) + wv(1, q * 0.3) * 1.2 * Math.sin(Math.PI * u), 1, 1, '#0d0b26'); } for (let i = 1; i < 12; i++) { const u = i / 12, x = a + (b - a) * u, yy = y + 4 * sg * u * (1 - u) + wv(1, q * 0.3) * 1.2 * Math.sin(Math.PI * u), c = [P.y, P.pk, P.c, P.g][i % 4], on = wv(3, i * 0.25 + q * 0.1) > -0.35; if (on) { g.globalAlpha = 0.22; R(x - 5, yy - 2, 11, 11, c); R(x - 3, yy - 4, 7, 15, c); g.globalAlpha = 1; } R(x - 1, yy + 1, 3, 1, P.n0); R(x - 1, yy + 2, 3, 4, on ? c : P.n3); if (on) R(x, yy + 3, 1, 2, P.w); } });
    // gerai
    const stall = (x: number, c1: string, c2: string, kind: number) => {
      const top = G - 56; g.globalAlpha = 0.2; R(x + 2, top + 16, 76, 42, P.y); g.globalAlpha = 1;
      R(x + 3, top + 6, 3, 52, P.br); R(x + 74, top + 6, 3, 52, P.br); R(x + 5, top + 8, 1, 50, P.o); R(x + 6, top + 14, 68, 24, '#4a2340'); 
      for (let i = 0; i < 8; i++) { const c = i % 2 ? c2 : c1; for (let y = 0; y < 13; y++) R(x + 4 + i * 9 + (4 - i) * (13 - y) * 0.13, top - 1 + y, 9, 1, c); const fl = Math.round(wv(2, i * 0.14 + kind * 0.2) * 0.9); R(x + 2 + i * 9.5, top + 12, 9, 4 + fl, c); R(x + 4 + i * 9.5, top + 16 + fl, 5, 1, c); } R(x + 7, top - 2, 66, 1, P.w);
      R(x, G - 20, 80, 22, P.br); R(x, G - 20, 80, 2, P.o); for (let i = 0; i < 8; i++) R(x + 2 + i * 10, G - 15, 8, 14, '#5e321f'); R(x, G - 3, 80, 2, P.db);
      const lx = x + 40; R(lx, top + 15, 1, 5, P.n0); g.globalAlpha = 0.35 + 0.1 * wv(3, kind * 0.3); R(lx - 7, top + 18, 15, 11, P.y); g.globalAlpha = 1; R(lx - 2, top + 20, 5, 1, P.db); R(lx - 3, top + 21, 7, 5, P.o); R(lx - 1, top + 22, 3, 3, P.w); R(lx - 2, top + 26, 5, 1, P.db);
      if (kind === 0) { [[8, P.y], [26, P.r], [44, P.g], [62, P.o]].forEach(([q, c]) => { for (let j = 0; j < 7; j++) R(x + (q as number) + j - 1, G - 21 - j, 14 - j * 2, 1, c as string); R(x + (q as number) + 3, G - 26, 2, 1, P.w); R(x + (q as number) - 2, G - 21, 15, 2, '#a8663a'); }); }
      if (kind === 1) { [14, 50].forEach((q, k) => { R(x + q, G - 32, 18, 11, '#5f7088'); R(x + q - 2, G - 33, 22, 2, '#a9bccf'); R(x + q + 2, G - 31, 2, 8, '#a9bccf'); R(x + q + 3, G - 34, 12, 1, k ? P.o : P.g); for (let i = 0; i < 6; i++) { const u = st(3, i / 6 + k * 0.08), sx = x + q + 8 + Math.sin(TAU * (u * 1.5 + k * 0.4)) * 4, sz = u < 0.3 ? 2 : u < 0.7 ? 4 : 3; g.globalAlpha = 0.75 * (1 - u); R(sx - sz / 2, G - 36 - u * 34, sz, sz, P.w); g.globalAlpha = 1; } for (let i = 0; i < 5; i++) { const h = 2 + Math.round(1.5 + 1.5 * wv(8, i * 0.27 + k * 0.4)); R(x + q + 2 + i * 3, G - 20 - 1, 2, 1, P.r); R(x + q + 2 + i * 3, G - 14 - h, 2, h, i % 2 ? P.o : P.y); } }); }
      if (kind === 2) { for (let i = 0; i < 6; i++) { const q = x + 8 + i * 12, d = Math.round(wv(2, i * 0.13) * 1.2); R(q, top + 17, 1, 3, P.n0); R(q - 2 + d * 0.5, top + 20, 6, 8, [P.c, P.pk, P.y][i % 3]); R(q - 1 + d * 0.5, top + 22, 1, 4, P.w); } [[6, P.t], [24, P.m], [42, P.g], [60, P.c]].forEach(([q, c], k) => { R(x + (q as number), G - 31, 12, 11, c as string); R(x + (q as number) + 2, G - 34, 8, 3, c as string); R(x + (q as number) + 1, G - 28, 10, 2, P.y); R(x + (q as number) + 2, G - 30, 1, 8, P.w); void k; }); }
    };
    stall(24, P.r, P.w, 0); stall(152, P.t, P.y, 1); stall(280, P.m, P.w, 2);
    // tong + sayur + belon lampu depan
    const lamp = (x: number) => { R(x, G - 46, 2, 54, P.n0); R(x - 1, G + 7, 4, 2, P.n0); g.globalAlpha = 0.24 + 0.08 * wv(4, x * 0.01); R(x - 9, G - 60, 20, 20, P.o); R(x - 6, G - 63, 14, 26, P.o); g.globalAlpha = 1; R(x - 3, G - 56, 8, 2, P.n0); R(x - 4, G - 54, 10, 8, P.o); R(x - 2, G - 53, 6, 6, P.y); R(x, G - 52, 2, 4, P.w); R(x - 3, G - 46, 8, 1, P.n0); }; lamp(126); lamp(254);
    // kucing berjalan: satu lintasan setiap loop
    const cx = Math.floor(-34 + t * (PW + 68)), fr = Math.floor(t * 60) % 4;
    const A = ['..k......................', '.kkk..............k.k....', '.kk...............kkk....', '..kk.............kkkkk...', '...kkkkkkkkkkkkkkkykykk..', '....kkkkkkkkkkkkkkkkkpk..', '....kkkkkkkkkkkkkkkkk....', '....kkkkkkkkkkkkkkk......'], L = [['....kk..kk....kk.kk......', '...kk....kk..kk...kk.....', '...k......k..k.....k.....'], ['.....kk.kk.....kkkk......', '.....kk..k.....kk.k......', '.....k...k.....k..k......'], ['.....kkkk......kkkk......', '......kk........kk.......', '......k.k.......k.k......'], ['....kkk.kk....kk.kk......', '....kk...kk...kk..kk.....', '....k.....k...k....k.....']][fr];
    g.globalAlpha = 0.35; R(cx + 3, 209, 19, 2, P.n0); g.globalAlpha = 1; S([...A, ...L], cx, 199 - (fr % 2), {k: '#ff9b45', y: P.n0, p: P.pk}); for (let i = 0; i < 4; i++) R(cx + 7 + i * 3, 203 - (fr % 2), 1, 2, '#b85a1e');
    // kelip-kelip
    for (let i = 0; i < 12; i++) { const u = st(1 + (i % 2), i * 0.37), x = 20 + ((i * 97) % 350) + 10 * Math.sin(TAU * (u + i * 0.2)), y = 150 - ((i * 31) % 70) - 8 * Math.sin(TAU * u); if (wv(4, i * 0.3) > 0) R(x, y, 1, 1, P.g); }
  });
  return <canvas ref={ref} width={PW} height={PH} style={{width: 1920, height: 1080, imageRendering: 'pixelated'}} />;
};
export const M048PixelBazaar: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: P.n0}}><Scene t={t} />
      <div style={{position: 'absolute', inset: 0, background: `radial-gradient(circle at ${50 + 4 * wave(t, 1)}% 70%, rgba(255,150,90,.16), rgba(13,11,38,0) 55%, rgba(13,11,38,.4))`}} />
    </AbsoluteFill>
  );
};
