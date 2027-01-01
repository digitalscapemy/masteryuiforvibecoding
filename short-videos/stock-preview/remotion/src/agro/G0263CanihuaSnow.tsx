import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const h = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), p = h(a), q = h(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const Cv: React.FC<{draw: (g: CanvasRenderingContext2D) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const g = r.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H); g.save(); draw(g); g.restore(); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};

export const G0263CanihuaSnow: React.FC = () => {
  const t = useT(), c = 16;
  const draw = (g: CanvasRenderingContext2D) => {
    const NX = 120, NY = 68, M: string[] = new Array(NX * NY).fill('#2d5c9c'); const S = (x: number, y: number, k: string) => { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < NX && y < NY) M[y * NX + x] = k; };
    for (let y = 0; y < NY; y++) for (let x = 0; x < NX; x++) { let k = y < 7 ? '#254d8a' : y < 15 ? '#2f63a6' : y < 23 ? '#4f8ac0' : y < 30 ? '#8ab8d4' : '#f0c98a'; if (y > 31) k = '#e0a553'; if (y > 46) k = '#b5602f'; if (y > 62) { const m = Math.abs(((x + y) % 12) - 6), n = Math.abs(((x - y + 120) % 12) - 6); k = Math.min(m, n) < 2 ? '#f3dca0' : (Math.floor((x + y) / 12) % 2 ? '#8e2036' : '#1f4a7a'); } M[y * NX + x] = k; }
    for (const [cx, h, w] of [[22, 17, 24], [56, 22, 30], [96, 19, 27]]) for (let i = 0; i < h; i++) { const q = Math.floor(i / 2) * 2, hw = (q / h) * w; for (let x = -hw; x <= hw; x++) S(cx + x, 32 - h + i, i < h * 0.42 - (Math.abs(x) % 5) * 0.7 ? '#f8f2e2' : x > 1 ? '#5b4a7c' : '#7a68a0'); }
    for (let k = 0; k < 3; k++) { const q = Math.floor(fr(t + k / 3) * 150) - 15; for (let i = 0; i < 12; i++) { S(q + i, 5 + k * 4, '#f8f2e2'); if (i > 2 && i < 10) S(q + i, 4 + k * 4, '#f8f2e2'); } }
    const bl = 0.5 + 0.5 * wave(t, 1); for (let r0 = 0; r0 < 3; r0++) for (let i = 0; i < 12 + r0; i++) { const X = i * (11 - r0) + 3 + r0 * 2 - 2, Y = 42 + r0 * 9, H0 = 9 + r0 * 2, sw = Math.round(wave(t, 1, i * 0.09 + r0 * 0.2) * 1.4); for (let j = 0; j < H0; j++) { const u = j / H0, w = Math.round((1 - Math.abs(u - 0.45) * 1.3) * (2.4 + r0 * 0.6)), sx = Math.round(sw * u * u * 1.4); for (let m = -w; m <= w; m++) if ((m + j) % 2 === 0 || Math.abs(m) < 2) { const fz = fr(t + (i * 7 + r0 * 3) / 40) < 0.5; S(X + m + sx, Y - j, m === 0 ? '#5b1f33' : mix((m + j) % 3 ? '#6f8f3c' : '#8fae4a', (m + j) % 3 ? '#c21f4a' : '#ea5a5f', Math.min(1, Math.max(0, bl * 1.6 - (i % 4) * 0.16 + (fz ? 0.06 : 0))))); } } }
    const lx = 82 + Math.round(wave(t, 1, 0.2) * 9), d = Math.cos(TAU * (t + 0.2)) > 0 ? 1 : -1, ly = 42, st = Math.floor(t * 30) % 2, LL = ['0000011', '0000011', '0000010', '1111110', '1111110', '1111100']; LL.forEach((s, j) => s.split('').forEach((ch, i) => { if (ch === '1') S(lx + d * (i - 3), ly - 8 + j, j === 3 && i % 2 ? '#d8344f' : '#f8f2e2'); })); S(lx + d * 4, ly - 8, '#f8f2e2'); for (const [i, k] of [[-3, 0], [-2, 1], [1, 0], [2, 1]]) { S(lx + d * i, ly - 2, '#f8f2e2'); S(lx + d * (i + (st === k ? 0 : 0)), ly - 1, '#f8f2e2'); if (st === k) S(lx + d * i, ly, '#f8f2e2'); }
    const r = mulberry32(9); for (let i = 0; i < 44; i++) { const a = r(), y = Math.floor(fr(a + t * (1 + (i % 2))) * 62), x = Math.floor(r() * 120 + Math.sin(y / 5 + i) * 2); S(x, y, '#ffffff'); if (i % 4 === 0) { S(x - 1, y, '#dbeaf6'); S(x + 1, y, '#dbeaf6'); S(x, y - 1, '#dbeaf6'); S(x, y + 1, '#dbeaf6'); } }
    for (let y = 0; y < NY; y++) for (let x = 0; x < NX; x++) { const k = M[y * NX + x], X = x * c, Y = y * c; g.fillStyle = k; g.fillRect(X, Y, c, c); } g.lineCap = 'round'; for (const o of [0, 1]) { g.strokeStyle = o ? 'rgba(255,255,255,.17)' : 'rgba(0,0,0,.2)'; g.lineWidth = 2.6; g.beginPath(); for (let y = 0; y < NY; y++) for (let x = 0; x < NX; x++) { const X = x * c, Y = y * c; g.moveTo(X + 2, Y + 3 + o * 2); g.lineTo(X + 8, Y + 13 + o * 2 - 2); g.lineTo(X + 14, Y + 3 + o * 2); } g.stroke(); }
  };
  return <Cv draw={draw} />;
};
