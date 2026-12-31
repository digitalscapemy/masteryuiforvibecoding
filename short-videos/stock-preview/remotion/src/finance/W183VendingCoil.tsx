import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W} from '../lib';

/** Pixel art malam: mesin layan diri; syiling masuk, lingkaran berputar, snek jatuh ke dulang, paparan harga naik. */
const S = 8, CW = 240, CH = 135, r = mulberry32(38), MX = 34, MY = 10;
const PAL = [['#ff6b6b', '#ffc2b8', '#b53449'], ['#ffd15c', '#fff2b0', '#c48a1c'], ['#5fd6a0', '#c4f7dc', '#2a8d68'], ['#66b8ff', '#cde9ff', '#2b6cb8'], ['#c78bff', '#ead1ff', '#7a45b8'], ['#ff9f5c', '#ffdcb8', '#b8592a']];
const RAIN = Array.from({length: 70}, () => ({x: r() * CW, p: r(), k: 3 + Math.floor(r() * 3), l: 3 + Math.floor(r() * 4)})), WIN = Array.from({length: 220}, () => r());
const SEQ = [[1, 2], [3, 0], [0, 1], [2, 3]]; // lajur, baris

export const W183VendingCoil: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const f = Math.floor(t * 300) / 300, off = document.createElement('canvas'); off.width = CW; off.height = CH; const g = off.getContext('2d', {willReadFrequently: true})!;
    const px = (x: number, y: number, w: number, h: number, c: string) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), w, h); };
    const s = f * 4, n = Math.floor(s) % 4, u = s - Math.floor(s);
    px(0, 0, CW, CH, '#101436'); px(0, 30, CW, 40, '#151b45'); px(0, 64, CW, 50, '#1b2356');
    // bandar
    [[0, 44, 16], [18, 30, 14], [118, 38, 20], [140, 22, 16], [158, 46, 22], [182, 30, 18], [202, 40, 14], [218, 26, 22]].forEach(([x, y, w], k) => { px(x, y, w, 84, k % 2 ? '#0c1030' : '#0a0d28'); for (let j = 0; j < 14; j++) for (let i = 0; i < w - 3; i += 4) { const q = WIN[(k * 31 + j * 7 + i) % 220]; if (q > 0.62) px(x + 2 + i, y + 3 + j * 5, 2, 2, Math.sin(6.2832 * (f * 2 + q * 9)) > -0.75 ? (q > 0.85 ? '#ff9fd0' : '#ffd97a') : '#2a2f60'); } });
    px(0, 114, CW, 21, '#22284f'); px(0, 114, CW, 1, '#4a55a0'); for (let i = 0; i < 12; i++) px(i * 22 + 4, 124, 12, 1, '#2f3868');
    // pantulan
    for (let y = 0; y < 17; y++) { const w = 74 - (y % 3) * 6; px(MX + 6 + ((y * 5) % 7), 117 + y, w, 1, y % 2 ? '#3a3f8a' : '#54408f'); }
    // badan
    px(MX - 2, MY + 1, 94, 104, '#070922'); px(MX, MY, 90, 104, '#e2476b'); px(MX, MY, 90, 2, '#ff8fa6'); px(MX, MY, 2, 104, '#ff8fa6'); px(MX + 87, MY, 3, 104, '#a32748'); px(MX + 4, 114, 8, 3, '#070922'); px(MX + 78, 114, 8, 3, '#070922');
    const bl = Math.sin(6.2832 * f * 8) > 0; px(MX + 5, MY + 4, 80, 9, '#2b1040'); for (let i = 0; i < 13; i++) px(MX + 7 + i * 6, MY + 6, 4, 5, (i + (bl ? 0 : 1)) % 2 ? '#ffe27a' : '#ff9f5c');
    // kaca
    const GX = MX + 5, GY = MY + 16, GW = 58, GH = 66; px(GX - 1, GY - 1, GW + 2, GH + 2, '#2b1040'); px(GX, GY, GW, GH, '#cfeaff'); px(GX, GY, GW, 22, '#e4f5ff');
    const snack = (x: number, y: number, k: number, ty: number) => { const p = PAL[k]; if (ty === 0) { px(x, y, 9, 11, p[2]); px(x, y, 8, 11, p[0]); px(x, y, 8, 1, p[1]); px(x, y + 10, 8, 1, p[1]); px(x + 2, y + 4, 4, 3, '#ffffff'); px(x + 1, y + 2, 1, 7, p[1]); } else if (ty === 1) { px(x + 2, y - 1, 4, 2, p[2]); px(x + 1, y + 1, 7, 10, p[2]); px(x + 1, y + 1, 6, 10, p[0]); px(x + 2, y + 1, 1, 10, p[1]); px(x + 1, y + 5, 6, 3, '#ffffff'); } else { px(x, y + 3, 9, 8, p[2]); px(x, y + 3, 8, 8, p[0]); px(x, y + 3, 8, 2, p[1]); px(x + 3, y + 6, 2, 3, '#ffffff'); } };
    for (let j = 0; j < 4; j++) { const y = GY + 3 + j * 16; px(GX, y + 12, GW, 2, '#7f9fc4'); px(GX, y + 14, GW, 1, '#4f6a94'); for (let i = 0; i < 4; i++) { const x = GX + 4 + i * 14, act = SEQ[n][0] === i && SEQ[n][1] === j, k = (i * 2 + j * 3) % 6, ty = (i + j) % 3; const hide = act && u > 0.42; if (!hide) snack(x + (act && u > 0.25 ? (Math.floor(u * 90) % 2) : 0), y, k, ty); if (hide && u > 0.72) snack(x, y - Math.max(0, Math.round((0.86 - u) * 30)), k, ty);
      const sp = act && u > 0.2 && u < 0.45 ? Math.floor(u * 60) % 4 : 0; for (let q = 0; q < 3; q++) px(x - 1 + ((q * 4 + sp) % 12), y + 9 + (q % 2), 2, 2, '#5a6a88'); px(x + 1, y + 13, 5, 1, act && u > 0.15 && u < 0.7 && Math.floor(u * 24) % 2 ? '#ff4a5e' : '#ffffff'); } }
    if (u > 0.42 && u < 0.66) { const i = SEQ[n][0], j = SEQ[n][1], v = (u - 0.42) / 0.24, y0 = GY + 3 + j * 16, y = y0 + v * v * (GY + GH + 8 - y0); snack(GX + 4 + i * 14 + Math.round(v * 2), y, (i * 2 + j * 3) % 6, (i + j) % 3); }
    for (let y = 0; y < GH; y++) { px(GX + 40 - Math.floor(y * 0.5), GY + y, 3, 1, 'rgba(255,255,255,.4)'); px(GX + 46 - Math.floor(y * 0.5), GY + y, 1, 1, 'rgba(255,255,255,.4)'); }
    // dulang
    px(GX, MY + 86, GW, 14, '#2b1040'); px(GX + 2, MY + 88, GW - 4, 10, '#120722'); if (u > 0.64 || u < 0.1) { const pn = u < 0.1 ? (n + 3) % 4 : n, i = SEQ[pn][0], j = SEQ[pn][1], b = u > 0.64 && u < 0.74 ? Math.round(Math.abs(Math.sin((u - 0.64) * 50)) * 3) : 0; g.save(); g.beginPath(); g.rect(GX + 2, MY + 88, GW - 4, 10); g.clip(); snack(GX + 8 + i * 11, MY + 88 - b, (i * 2 + j * 3) % 6, (i + j) % 3); g.restore(); } px(GX + 2, MY + 86, GW - 4, 2, '#ff8fa6');
    // panel
    const PX = MX + 67; px(PX, MY + 16, 19, 84, '#8a2140'); px(PX + 1, MY + 17, 17, 82, '#c23558'); px(PX + 3, MY + 20, 13, 13, '#120722'); const lv = 1 + n * 1.6 + (u > 0.15 ? 1.6 : 0); for (let i = 0; i < 5; i++) if (i < lv) px(PX + 4 + i * 2 + (i > 2 ? 0 : 0), MY + 31 - i * 2, 1, 2 + i * 2, i > 3 ? '#ff4a5e' : '#5fffb0'); if (Math.floor(f * 40) % 2) px(PX + 13, MY + 21, 2, 2, '#ff4a5e');
    for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) { const on = u > 0.12 && u < 0.2 && i === n % 3 && j === (n + 1) % 4; px(PX + 3 + i * 5, MY + 38 + j * 5, 3, 3, on ? '#fff6b0' : '#ffb8c6'); }
    px(PX + 5, MY + 61, 9, 5, '#2b1040'); px(PX + 9, MY + 62, 1, 3, '#ffe27a'); px(PX + 4, MY + 72, 11, 7, '#2b1040'); px(PX + 4, MY + 72, 11, 1, '#66b8ff');
    if (u < 0.14) { const v = u / 0.14, x = MX + 112 - v * 32, y = MY + 40 + v * 21 - Math.sin(v * 3.14) * 10, w = [8, 6, 2, 6][Math.floor(u * 70) % 4]; px(x + 4 - w / 2, y, w, 8, '#c48a1c'); px(x + 4 - w / 2, y + 1, w, 6, '#ffd15c'); if (w > 4) px(x + 3, y + 2, 1, 4, '#fff6c8'); }
    // cahaya mesin pada lantai & tepi
    g.fillStyle = 'rgba(180,220,255,.08)'; g.fillRect(MX + 90, MY + 10, 18, 94); g.fillStyle = 'rgba(180,220,255,.05)'; g.fillRect(MX + 108, MY + 20, 14, 84);
    // lampu jalan
    px(214, 52, 2, 63, '#0a0d28'); px(204, 50, 12, 2, '#0a0d28'); px(202, 51, 6, 3, '#ffe9a0'); for (let y = 0; y < 60; y++) { g.fillStyle = 'rgba(255,233,160,.08)'; g.fillRect(204 - Math.floor(y * 0.3), 54 + y, 3 + Math.floor(y * 0.6), 1); }
    RAIN.forEach((q) => { const y = ((f * q.k * 1 + q.p) % 1) * (CH + 10) - 8; px(q.x - y * 0.12, y, 1, q.l, 'rgba(150,180,255,.42)'); if (y > 108) px(q.x - 14 + (y % 3), 116 + (q.x % 16), 2, 1, 'rgba(190,210,255,.6)'); });
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.imageSmoothingEnabled = false; c.drawImage(off, 0, 0, W * 2, H * 2);
  }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} data-s={S} /></AbsoluteFill>;
};
