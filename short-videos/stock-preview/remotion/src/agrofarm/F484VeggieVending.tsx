import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

/** Pixel art 320×180: mesin layan diri sayur di lorong hujan malam; gegelung berputar, sayur jatuh ke laci. */
const PW = 320, PH = 180;
// sprite 11×11: huruf = warna
const PAL: Record<string, string> = {r: '#ff4d4d', R: '#b3202f', o: '#ff9a2e', O: '#c2600f', g: '#54d66a', G: '#1f8a45', p: '#b06bff', P: '#6a2fb0', y: '#ffe14d', Y: '#c99a12', w: '#ffffff', b: '#d99a5a', B: '#8d5a2c', l: '#c6f58a'};
const SP = [
  ['....g.g....', '...ggGgg...', '....GGG....', '...ooooO...', '...owooO...', '...oooOO...', '....oooO...', '....oOoO...', '.....oO....', '.....oO....', '......O....'],
  ['.....G.....', '...g.G.g...', '..rrGGGrr..', '.rrrrGrrrR.', '.rwwrrrrrR.', '.rwrrrrrrR.', '.rrrrrrrrR.', '.rrrrrrrRR.', '..rrrrrRR..', '...RRRRR...', '...........'],
  ['....ggg....', '..gglggGg..', '.gglgggGgG.', '.glggGgggG.', '.gggggGggG.', '..gGggggG..', '...GllGG...', '....llG....', '....llG....', '....llG....', '...........'],
  ['.....G.....', '....GGG....', '....pGp....', '...ppppP...', '...pwppP...', '..ppwpppP..', '..pwppppP..', '..ppppppP..', '..pppppPP..', '...ppPPP...', '...........'],
  ['....gg.....', '...gGg.....', '...yyY.....', '..yywyY....', '..ywyyY....', '..yyyyyY...', '..yyyyyY...', '...yyyyY...', '...yyyYY...', '....YYY....', '...........'],
  ['...........', '....bbb....', '..bbbbbbB..', '.bbwbbbbbB.', '.bbbbbBbbB.', '.bbbBbbbbB.', '.bbbbbbbBB.', '..bbBbbBB..', '...BBBBB...', '...........', '...........'],
];
const ORD = [[1, 0], [3, 1], [0, 2], [2, 1], [3, 0]]; // slot dijual: kolum, baris

export const F484VeggieVending: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d')!; const r = (x: number, y: number, w: number, h: number, f: string, a = 1) => { c.globalAlpha = a; c.fillStyle = f; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); c.globalAlpha = 1; };
    const spr = (k: number, x: number, y: number, dim = 0) => SP[k].forEach((row, j) => [...row].forEach((ch, i) => { if (ch !== '.') { r(x + i, y + j, 1, 1, PAL[ch]); if (dim) r(x + i, y + j, 1, 1, '#10203c', dim); } }));
    // dinding lorong bata
    r(0, 0, PW, PH, '#141a38'); for (let j = 0; j < 20; j++) for (let i = -1; i < 22; i++) { const x = i * 16 + (j % 2) * 8, k = (i * 7 + j * 13 + 70) % 5; r(x, j * 7, 15, 6, ['#1c2449', '#20294f', '#1a2145', '#242d58', '#1d2549'][k]); }
    // cahaya mesin pada dinding & lantai
    [[92, 0.05], [70, 0.06], [50, 0.07]].forEach(([d, a]) => r(196 - d, 12 - d * 0.2, 104 + d * 2, 150, '#3ff0d0', a * (1 + 0.15 * Math.round(Math.sin(6.2832 * 2 * t)))));
    // paip, kotak, tanda neon daun
    r(20, 0, 4, 140, '#2f3a6b'); r(20, 0, 1, 140, '#5a6bb0'); for (const y of [30, 84]) r(18, y, 8, 3, '#445292'); r(24, 60, 60, 4, '#2f3a6b'); r(24, 60, 60, 1, '#5a6bb0');
    const on = Math.sin(6.2832 * 3 * t) > -0.86, nc = on ? '#ff5fc4' : '#7a2f68'; const leaf: [number, number][] = [[8, 0], [6, 1], [10, 1], [4, 3], [5, 2], [11, 2], [12, 3], [3, 5], [3, 4], [13, 4], [13, 5], [3, 6], [13, 6], [3, 7], [13, 7], [4, 8], [12, 8], [5, 9], [11, 9], [6, 10], [10, 10], [7, 11], [9, 11], [8, 12], [8, 3], [8, 5], [8, 7], [8, 9], [8, 14], [8, 16], [6, 6], [10, 6], [7, 0], [9, 0]]; if (on) r(48, 82, 44, 48, '#ff5fc4', 0.1); leaf.forEach(([x, y]) => r(54 + x * 2, 86 + y * 2, 2, 2, nc)); if (on) leaf.forEach(([x, y], i) => i % 3 === 0 && r(54 + x * 2, 86 + y * 2, 1, 1, '#ffd6f0'));
    // lantai basah
    r(0, 140, PW, 40, '#0d1229'); r(0, 140, PW, 1, '#39457c'); for (let i = 0; i < 26; i++) r((i * 53) % PW, 144 + ((i * 17) % 34), 10 + (i % 4) * 4, 1, '#1b2347');
    // mesin
    const MX = 196, MY = 14; r(MX - 2, MY + 2, 108, 130, '#05070f'); r(MX, MY, 104, 128, '#12806f'); r(MX, MY, 104, 2, '#5ff0d8'); r(MX, MY, 2, 128, '#2fc4ac'); r(MX + 102, MY, 2, 128, '#0a4f46'); r(MX, MY + 4, 104, 12, '#0a4f46'); for (let i = 0; i < 12; i++) { const v = (i + Math.floor(t * 40)) % 4 === 0; r(MX + 6 + i * 8, MY + 8, 4, 4, v ? '#fff3b0' : '#ffb347'); }
    r(MX + 6, MY + 20, 74, 84, '#05070f'); r(MX + 7, MY + 21, 72, 82, '#16345c'); r(MX + 7, MY + 21, 72, 2, '#d6fbff'); r(MX + 7, MY + 23, 72, 3, '#7fd6ea', 0.5);
    const n = ORD.length, g = t * n, id = Math.floor(g) % n, u = g % 1;
    for (let b = 0; b < 3; b++) { const y = MY + 42 + b * 27; r(MX + 7, y, 72, 3, '#9fb8d0'); r(MX + 7, y + 2, 72, 1, '#4a6488'); for (let a = 0; a < 4; a++) { const x = MX + 10 + a * 18, k = (a + b * 2) % 6, sel = ORD[id][0] === a && ORD[id][1] === b, spin = sel && u < 0.4 ? Math.floor(u * 20) % 4 : 0;
      r(x + 5, y, 3, 1, sel && u < 0.45 ? '#fff3b0' : '#ff5fc4'); // tanda petak
      if (sel) { const show = u > 0.55 ? Math.max(0, 1 - (u - 0.55) / 0.35) : -1; spr(k, x, y - 11, show < 0 ? 0.55 : Math.round(show * 4) / 4 * 0.55); if (u < 0.4) spr(k, x, y - 11 + (u > 0.3 ? 1 : 0)); } else spr(k, x, y - 11);
      for (let q = 0; q < 4; q++) { const px = x + 1 + q * 3; r(px, y - 3 - ((q + spin) % 4 < 2 ? 1 : 0), 1, 3, '#dfeaf5', sel ? 0.95 : 0.65); r(px, y - 1, 3, 1, '#dfeaf5', sel ? 0.95 : 0.5); } } }
    // jatuhan
    const [sa, sb] = ORD[id], fx = MX + 10 + sa * 18, fy0 = MY + 42 + sb * 27 - 10, end = MY + 111; if (u >= 0.4) { const q = Math.min(1, (u - 0.4) / 0.26), y = fy0 + (end - fy0) * q * q, bo = u > 0.66 ? Math.abs(Math.sin((u - 0.66) * 30)) * 5 * Math.max(0, 1 - (u - 0.66) / 0.16) : 0, tx = MX + 38; if (y < MY + 92) { spr((sa + sb * 2) % 6, fx, y); } else { r(0, 0, 0, 0, '#000'); }
      r(MX + 10, MY + 106, 66, 17, '#05070f'); r(MX + 12, MY + 108, 62, 13, '#0b1a33'); if (y >= MY + 92) spr((sa + sb * 2) % 6, tx + (fx - tx) * (1 - q), end - 2 - bo - (u > 0.92 ? 0 : 0)); if (u > 0.94) r(MX + 12, MY + 108, 62, 13, '#0b1a33', (u - 0.94) / 0.06); } else { r(MX + 10, MY + 106, 66, 17, '#05070f'); r(MX + 12, MY + 108, 62, 13, '#0b1a33'); }
    r(MX + 10, MY + 106, 66, 2, '#5ff0d8'); r(MX + 12, MY + 119, 62, 2, '#2fc4ac'); r(MX + 7, MY + 103, 72, 1, '#5ff0d8');
    for (let j = 0; j < 26; j++) r(MX + 60 - j, MY + 26 + j * 2, 4, 2, '#fff', 0.1);
    // panel
    r(MX + 84, MY + 22, 16, 60, '#0a4f46'); r(MX + 86, MY + 24, 12, 9, '#05140f'); for (let i = 0; i < 5; i++) r(MX + 87 + i * 2, MY + 31 - ((i * 3 + Math.floor(t * 20)) % 5), 1, 1 + ((i * 3 + Math.floor(t * 20)) % 5), '#7dff9a'); for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) r(MX + 86 + i * 4, MY + 37 + j * 5, 3, 3, j * 3 + i === (id * 5) % 12 && u < 0.3 ? '#fff3b0' : '#5ff0d8'); r(MX + 87, MY + 62, 10, 3, '#05070f'); r(MX + 87, MY + 70, 10, 8, '#ff5fc4'); r(MX + 89, MY + 72, 6, 1, '#ffd6f0');
    r(MX + 6, MY + 128, 10, 4, '#05070f'); r(MX + 88, MY + 128, 10, 4, '#05070f');
    // pantulan
    for (let y = 0; y < 30; y++) { const w = Math.round(2 * Math.sin(y * 0.9 + 6.2832 * 2 * t)); r(MX + 4 + w, 147 + y, 96, 1, y % 5 < 2 ? '#2fc4ac' : '#16345c', 0.34 * (1 - y / 30)); if (on) r(56 + w, 147 + y, 30, 1, '#ff5fc4', 0.2 * (1 - y / 30)); }
    // kotak tanaman + kucing tiada; pasu
    r(120, 124, 26, 18, '#8d5a2c'); r(120, 124, 26, 3, '#d99a5a'); for (let i = 0; i < 6; i++) { const s = Math.round(1.2 * Math.sin(6.2832 * (t + i * 0.2))); r(122 + i * 4 + s, 112 - (i % 2) * 4, 3, 7, '#54d66a'); r(123 + i * 4, 117 - (i % 2) * 3, 1, 8, '#1f8a45'); r(122 + i * 4 + s, 111 - (i % 2) * 4, 1, 3, '#c6f58a'); }
    // hujan
    for (let i = 0; i < 90; i++) { const y = ((i * 0.6180339 + t * (4 + (i % 3))) % 1) * 190 - 8, x = (i * 71 + 400 - y * 0.25) % PW; r(x, y, 1, 4 + (i % 3), '#8fb4e8', 0.42); } for (let i = 0; i < 14; i++) { const q = (i * 0.31 + t * 5) % 1; r((i * 97) % PW - q * 3, 146 + ((i * 11) % 30), 1 + q * 6, 1, '#8fb4e8', 0.5 * (1 - q)); }
  });
  return <AbsoluteFill style={{background: '#141a38'}}><canvas ref={ref} width={PW} height={PH} style={{width: W, height: H, imageRendering: 'pixelated'}} /></AbsoluteFill>;
};
