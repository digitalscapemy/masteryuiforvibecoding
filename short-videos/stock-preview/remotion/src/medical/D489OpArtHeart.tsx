import React, {useMemo} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W} from '../lib';

/** Op art: jalur hitam putih mendatar mengalir dan membonjol membentuk hati merah yang berdenyut. Ruang teks di sekeliling. */
export const D489OpArtHeart: React.FC = () => {
  const t = useT(), N = 34, SP = H / N * 1.0, CX = 1240, CY = 540;
  // kedalaman bonjol hati: jarak anggaran ke tepi, dihitung sekali pada grid
  const dep = useMemo(() => { const S = 12, nx = 110, ny = 100, g = new Float32Array(nx * ny), ed: number[][] = []; for (let i = 0; i < 260; i++) { const q = (i / 260) * TAU, s = Math.sin(q); ed.push([330 * 1.1 * s ** 3, -(330 / 15.2) * (13 * Math.cos(q) - 5 * Math.cos(2 * q) - 2 * Math.cos(3 * q) - Math.cos(4 * q))]); } for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const x = (i - nx / 2) * S, y = (j - ny / 2) * S; let m = 1e9; for (const [a, b] of ed) m = Math.min(m, (a - x) ** 2 + (b - y) ** 2); let ins = false; for (let k = 0, l = ed.length - 1; k < ed.length; l = k++) { const [xi, yi] = ed[k], [xj, yj] = ed[l]; if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) ins = !ins; } const d = Math.min(1, Math.sqrt(m) / 190); g[j * nx + i] = ins ? Math.sqrt(1 - (1 - d) ** 2) : 0; } return (x: number, y: number) => { const u = Math.max(0, Math.min(nx - 1.001, x / S + nx / 2)), v = Math.max(0, Math.min(ny - 1.001, y / S + ny / 2)), i = Math.floor(u), j = Math.floor(v), f = u - i, h = v - j; return (g[j * nx + i] * (1 - f) + g[j * nx + i + 1] * f) * (1 - h) + (g[(j + 1) * nx + i] * (1 - f) + g[(j + 1) * nx + i + 1] * f) * h; }; }, []);
  const b = 1 + 0.16 * (pulse((t * 8) % 1, 0.18, 0.07) + 0.6 * pulse((t * 8) % 1, 0.44, 0.08));
  const line = (y0: number, k: number) => { const p: string[] = []; for (let x = -10; x <= W + 10; x += 10) { const q = 13 * Math.sin(TAU * (x / 960 + t * 1)) * Math.min(1, Math.abs(x - CX) / 500), dx = x - CX, dy = y0 - CY; p.push(`${x} ${(y0 + q - (k ? dep(dx, dy) * 116 * b : 0)).toFixed(1)}`); } return p; };
  const mk = (k: number) => { const L: string[][] = []; for (let i = -10; i <= N + 9; i++) L.push(line((i + t * 6) * SP, k)); return Array.from({length: Math.floor(L.length / 2)}, (_, i) => `M${L[i * 2].join('L')}L${[...L[i * 2 + 1]].reverse().join('L')}Z`).join(''); };
  const heart = Array.from({length: 121}, (_, i) => { const q = (i / 120) * TAU, s = Math.sin(q); return `${(CX + 363 * s ** 3).toFixed(1)} ${(CY - 21.7 * (13 * Math.cos(q) - 5 * Math.cos(2 * q) - 2 * Math.cos(3 * q) - Math.cos(4 * q))).toFixed(1)}`; }).join('L');
  return (
    <AbsoluteFill style={{background: '#f7f5f0'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><clipPath id="ht"><path d={`M${heart}Z`} /></clipPath><radialGradient id="sh" gradientUnits="userSpaceOnUse" cx={CX - 90} cy={CY - 150} r="560"><stop offset="0" stopColor="#fff" stopOpacity="0.4" /><stop offset="0.4" stopColor="#fff" stopOpacity="0" /><stop offset="0.72" stopColor="#40000a" stopOpacity="0.1" /><stop offset="1" stopColor="#40000a" stopOpacity="0.65" /></radialGradient></defs>
      <path d={mk(0)} fill="#131313" /><path d={`M${heart}Z`} fill="#000" opacity={0.35} transform="translate(16 24)" />
      <g clipPath="url(#ht)"><rect width={W} height={H} fill="#f3222f" /><path d={mk(1)} fill="#8c0615" /><rect width={W} height={H} fill="url(#sh)" /></g>
    </svg></AbsoluteFill>
  );
};
