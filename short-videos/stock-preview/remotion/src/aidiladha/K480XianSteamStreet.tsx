import React, {useMemo} from 'react';
import {AbsoluteFill} from 'remotion';
import {Cv, G2, H, lit, mod, mulberry32, useT, W, wave} from './K401CounterchangeCamels';

/** Pixel art 8px: jalan makanan; timbunan pengukus buluh berwap, tanglung berkelip, papan kosong berhias corak, kereta sorong roti. */
const S = 8, NX = W / S, NY = H / S;
type Rc = [number, number, number, number, string];
const stat = (): Rc[] => {
  const o: Rc[] = [], r = mulberry32(77), R = (x: number, y: number, w: number, h: number, c: string) => o.push([x, y, w, h, c]);
  ['#1f2350', '#2a2f66', '#3b3f7d', '#5a5596', '#8a6fa8', '#c4849f', '#f0a58a', '#ffc98a'].forEach((c, i) => R(0, i * 7, NX, 7, c));
  for (let i = 0; i < 60; i++) R(Math.floor(r() * NX), Math.floor(r() * 30), 1, 1, r() > 0.5 ? '#fff4d8' : '#c9b8e8');
  // siluet menara gendang jauh
  R(96, 40, 48, 30, '#4a3f78'); R(92, 38, 56, 3, '#3a3168'); R(88, 36, 4, 2, '#3a3168'); R(148, 36, 4, 2, '#3a3168'); R(102, 28, 36, 9, '#4a3f78'); R(98, 25, 44, 3, '#3a3168'); R(94, 23, 4, 2, '#3a3168'); R(142, 23, 4, 2, '#3a3168'); R(110, 19, 20, 6, '#3a3168'); R(118, 14, 4, 5, '#3a3168');
  // bangunan kiri & kanan
  const bld = (x: number, w: number, y: number, c: string, d: string) => { R(x, y, w, 98 - y, c); for (let k = y + 4; k < 98; k += 4) R(x, k, w, 1, d); R(x - 3, y - 3, w + 6, 3, '#2f3a4a'); R(x - 5, y - 4, 4, 2, '#2f3a4a'); R(x + w + 1, y - 4, 4, 2, '#2f3a4a'); for (let k = 0; k < w + 6; k += 3) R(x - 3 + k, y - 1, 2, 1, '#4f6070'); for (let i = 0; i < Math.floor(w / 13); i++) { const wx = x + 4 + i * 13; R(wx, y + 7, 9, 13, '#5a2a22'); R(wx + 1, y + 8, 7, 11, '#ffcf6a'); R(wx + 4, y + 8, 1, 11, '#5a2a22'); R(wx + 1, y + 11, 7, 1, '#5a2a22'); R(wx + 1, y + 15, 7, 1, '#5a2a22'); } };
  bld(4, 46, 34, '#a8432f', '#8a3426'); bld(54, 34, 44, '#8f6a4a', '#75543a'); bld(152, 40, 42, '#7a5a7a', '#634863'); bld(196, 44, 32, '#b8553a', '#96402c');
  // kedai bawah
  R(0, 98, NX, 37, '#4a3a4a'); for (let y = 100; y < 135; y += 5) for (let x = (y % 2) * 6; x < NX; x += 12) R(x, y, 10, 4, y % 3 ? '#5a4858' : '#54424f');
  return o;
};
export const K480XianSteamStreet: React.FC = () => {
  const t = useT(), B = useMemo(stat, []), f = t;
  return (
    <AbsoluteFill style={{background: '#1f2350'}}>
      <Cv draw={(g: G2) => {
        const R = (x: number, y: number, w: number, h: number, c: string) => { g.fillStyle = c; g.fillRect(Math.round(x) * S, Math.round(y) * S, w * S, h * S); };
        g.imageSmoothingEnabled = false; for (const b of B) R(...b);
        for (let i = 0; i < 18; i++) if (wave(f, 2 + (i % 3), i * 0.17) > 0.3) R((i * 37 + 9) % NX, (i * 13) % 26, 1, 1, '#ffffff');
        // kanopi kedai berjalur + pam ombak
        const stall = (x: number, w: number, c: string, c2: string, k: number) => { R(x + 1, 62, 2, 48, '#5a3a28'); R(x + w - 3, 62, 2, 48, '#5a3a28'); for (let i = 0; i < w; i += 6) { const cc = (i / 6) % 2 ? c2 : c, d = wave(f, 1, i / 60 + k * 0.2) > 0 ? 1 : 0; R(x + i, 58, 6, 8, cc); R(x + i, 66, 6, 2 + d, lit(cc, -0.2)); R(x + i + 1, 68 + d, 4, 1, lit(cc, -0.2)); } R(x - 1, 56, w + 2, 2, '#3a2a30'); R(x, 92, w, 4, '#d9a05a'); R(x, 96, w, 14, '#8a4a30'); for (let i = 3; i < w - 6; i += 9) { R(x + i, 98, 7, 9, '#a85a3a'); R(x + i + 2, 101, 3, 3, '#f2c14e'); } };
        stall(8, 60, '#d8432f', '#fff0d0', 0); stall(84, 66, '#2f8a7a', '#fff0d0', 1); stall(166, 66, '#e09a2f', '#fff0d0', 2);
        // pengukus buluh
        const steamer = (x: number, n: number, w: number, k: number) => { for (let i = 0; i < n; i++) { const y = 91 - i * 6; R(x, y - 5, w, 6, '#c98f4a'); R(x, y - 5, w, 1, '#f0c98a'); R(x, y - 1, w, 1, '#8a5a2c'); for (let q = 2; q < w; q += 4) R(x + q, y - 4, 1, 3, '#a8723a'); } const ty = 91 - n * 6, b = wave(f, 2, k * 0.27) > 0.2 ? 1 : 0; R(x - 1, ty - 1 - b, w + 2, 2, '#e2b06a'); R(x + 2, ty - 3 - b, w - 4, 2, '#d9a05a'); R(x + w / 2 - 2, ty - 5 - b, 4, 2, '#8a5a2c'); return ty - 6; };
        const tops: [number, number][] = []; ([[14, 5, 18], [36, 4, 18], [92, 6, 20], [116, 4, 20], [174, 3, 18], [196, 5, 20]] as const).forEach(([x, n, w], k) => tops.push([x + w / 2, steamer(x, n, w, k)]));
        // roti bulat & sate di kaunter
        for (let i = 0; i < 4; i++) { R(140, 88 - i * 3, 9, 3, i % 2 ? '#f2c98a' : '#e2ae66'); } for (let i = 0; i < 4; i++) { R(220 + i * 3, 80, 1, 12, '#8a5a2c'); R(219 + i * 3, 81, 3, 2, '#a8432f'); R(219 + i * 3, 84, 3, 2, '#c9703a'); R(219 + i * 3, 87, 3, 2, '#a8432f'); } for (let i = 0; i < 3; i++) R(56, 88 - i * 3, 9, 3, i % 2 ? '#f2c98a' : '#e2ae66');
        // tanglung merentas jalan
        for (let i = 0; i < 13; i++) { const x = 6 + i * 19, sag = Math.round(5 * Math.sin((i / 12) * Math.PI)), sw = Math.round(1.4 * wave(f, 1, i * 0.11)), on = wave(f, 2, i * 0.23) > -0.35, c = on ? '#ff5a3a' : '#c43a2f'; R(x - 9, 44 + sag, 19, 1, '#2a2238'); R(x, 45 + sag, 1, 2, '#2a2238'); const y = 47 + sag; if (on) { g.fillStyle = 'rgba(255,170,80,.20)'; g.fillRect((x - 6 + sw) * S, (y - 3) * S, 13 * S, 13 * S); g.fillStyle = 'rgba(255,170,80,.16)'; g.fillRect((x - 8 + sw) * S, (y - 5) * S, 17 * S, 17 * S); } R(x - 1 + sw, y, 3, 1, '#f2c14e'); R(x - 3 + sw, y + 1, 7, 5, c); R(x - 2 + sw, y + 1, 1, 5, lit(c, 0.3)); R(x + 1 + sw, y + 1, 1, 5, lit(c, -0.2)); R(x - 1 + sw, y + 6, 3, 1, '#f2c14e'); R(x + sw, y + 7, 1, 2, '#f2c14e'); }
        // wap
        tops.forEach(([x, y], k) => { for (let i = 0; i < 9; i++) { const u = mod(i / 9 + f * 3 + k * 0.17), px = x + Math.round(4 * Math.sin(u * 7 + i + k) * u + u * 5), py = y - u * 34, w = Math.round(2 + u * 7), a = (1 - u) * 0.62; g.globalAlpha = Math.round(a * 6) / 6; R(px - w / 2, py, w, Math.max(1, Math.round(w * 0.6)), '#ffffff'); R(px - w / 2 + 1, py - 1, Math.max(1, w - 2), 1, '#ffffff'); } g.globalAlpha = 1; });
        // pantulan lantai basah
        for (let i = 0; i < 13; i++) { const x = 6 + i * 19, on = wave(f, 2, i * 0.23) > -0.35; if (on) for (let q = 0; q < 6; q++) { const w = 5 - Math.floor(q / 2) + (wave(f, 3, q * 0.2 + i * 0.1) > 0 ? 1 : 0); g.globalAlpha = 0.4 - q * 0.05; R(x - w / 2 + (q % 2), 114 + q * 3, w, 1, '#ff8a5a'); } } g.globalAlpha = 1;
        // kucing pixel di hadapan kedai (ekor bergerak)
        const cx = 158, tl = Math.round(wave(f, 2) * 2); R(cx, 104, 8, 6, '#f0a04a'); R(cx + 6, 99, 6, 6, '#f0a04a'); R(cx + 6, 97, 1, 2, '#f0a04a'); R(cx + 11, 97, 1, 2, '#f0a04a'); R(cx + 7, 101, 1, 1, '#2a2238'); R(cx + 10, 101, 1, 1, '#2a2238'); R(cx + 1, 110, 1, 2, '#f0a04a'); R(cx + 6, 110, 1, 2, '#f0a04a'); R(cx - 2, 102 + tl, 2, 1, '#f0a04a'); R(cx - 3, 99 + tl, 1, 3, '#f0a04a'); R(cx + 2, 104, 1, 3, '#c97a2f'); R(cx + 4, 104, 1, 3, '#c97a2f');
      }} />
    </AbsoluteFill>
  );
};
