import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const h = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), p = h(a), q = h(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const Cv: React.FC<{draw: (g: CanvasRenderingContext2D) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const g = r.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H); g.save(); draw(g); g.restore(); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};

export const G0221WaterChestnut: React.FC = () => {
  const t = useT(), u = 15, NX = 128, NY = 72;
  const draw = (g: CanvasRenderingContext2D) => {
    g.fillStyle = '#16233f'; g.fillRect(0, 0, W, H); const M: string[] = new Array(NX * NY).fill('');
    const set = (x: number, y: number, c: string) => { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < NX && y < NY) M[y * NX + x] = c; };
    for (let y = 0; y < NY; y++) for (let x = 0; x < NX; x++) { let c = ''; if (y < 34) c = y > 26 && (x + y) % 2 ? '#2a4470' : (x * 7 + y * 13) % 61 === 0 ? '#cfe3f2' : ''; else if (y < 46) { const w = Math.sin(TAU * (x / 32 + t * 2) + y) + Math.sin(TAU * (x / 21.333 - t) + y * 1.7); c = w > 0.9 ? '#8fd6d8' : w > -0.3 ? '#3d93a6' : '#2c7590'; } else { const n = (x * 31 + y * 57 + ((x * y) % 17) * 3) % 23; c = n < 3 ? '#6a4a3c' : n < 5 ? '#3a2630' : y > 62 ? '#442c33' : '#543a36'; } M[y * NX + x] = c; }
    for (let a = -7; a <= 7; a++) for (let b = -7; b <= 7; b++) if (a * a + b * b <= 46) { set(104 + a, 13 + b, a + b > 4 ? '#e9c878' : '#fbe9ae'); if ((b + 20) % 3 === 0) { const s = Math.round(wave(t, 2, b * 0.13) * 2); set(104 + a * 0.9 + s, 40 + b * 0.55, '#fbe9ae'); } }
    [12, 30, 48, 66, 84].forEach((X, m) => { for (let s = 0; s < 9; s++) { const h = 20 + ((s * 5 + m * 3) % 9), lean = (s - 4) * 0.9; for (let k = 0; k < h; k++) { const q = k / h; set(X + (s - 4) * 0.9 + lean * q * q * 1.6 + wave(t, 1, m * 0.15 + s * 0.03 - q * 0.15) * 3.2 * q * q, 45 - k, k > h - 3 ? '#d8b25e' : (s + k) % 3 === 0 ? '#2e8f6a' : s % 2 ? '#5cc08a' : '#3fa578'); } }
      for (let s = -3; s <= 3; s++) for (let k = 0; k < 8 + Math.abs(s); k++) set(X + s * (1 + k * 0.35), 47 + k * 0.9, '#e8d9b8');
      [[-7, 57], [6, 58], [-1, 64]].forEach(([dx, y], j) => { const gl = 0.5 + 0.5 * wave(t, 2, m * 0.2 + j * 0.33); for (let a = -5; a <= 5; a++) for (let b = -4; b <= 4; b++) if ((a / 5.2) ** 2 + (b / 4) ** 2 <= 1) set(X + dx + a, y + b, b === -1 || b === 2 ? '#5f2a1e' : a < -1 && b < 0 ? mix('#c8743c', '#ffd98a', gl) : mix('#96482a', '#e08a44', gl)); set(X + dx, y - 5, '#f0e2b4'); set(X + dx + 1, y - 6, '#7cc77a'); set(X + dx, y - 6, '#7cc77a'); }); });
    for (let f = 0; f < 2; f++) { const q = fr(t + f * 0.5), dir = f ? -1 : 1, X = f ? 134 - q * 148 : -12 + q * 148 - 0, y = 40 + f * 3 + wave(t, 3, f * 0.4); for (let a = -4; a <= 4; a++) for (let b = -1; b <= 1; b++) if (Math.abs(a) + Math.abs(b) * 2 < 5) set(X + a * dir, y + b, a > 2 ? '#ffb48a' : b ? '#e8603c' : '#ff8a54'); set(X - 5 * dir, y - 1, '#ffb48a'); set(X - 5 * dir, y + 1, '#ffb48a'); set(X + 3 * dir, y, '#16233f'); }
    g.fillStyle = '#1e3054'; for (let y = 0; y < NY; y++) for (let x = 0; x < NX; x++) { g.fillRect(x * u + 1, y * u + 1, 1.6, 1.6); }
    g.lineWidth = 4.6; g.lineCap = 'round'; const by: Record<string, number[]> = {}; M.forEach((c, i) => { if (c) (by[c] ??= []).push(i); });
    for (const c in by) { g.strokeStyle = c; g.beginPath(); for (const i of by[c]) { const x = (i % NX) * u, y = Math.floor(i / NX) * u; g.moveTo(x + 3, y + 3); g.lineTo(x + 12.5, y + 12.5); g.moveTo(x + 12.5, y + 3); g.lineTo(x + 3, y + 12.5); } g.stroke(); }
    g.strokeStyle = 'rgba(255,255,255,.16)'; g.lineWidth = 1.3; g.beginPath(); M.forEach((c, i) => { if (c) { const x = (i % NX) * u, y = Math.floor(i / NX) * u; g.moveTo(x + 11.5, y + 3); g.lineTo(x + 3, y + 11.5); } }); g.stroke();
  };
  return <Cv draw={draw} />;
};
