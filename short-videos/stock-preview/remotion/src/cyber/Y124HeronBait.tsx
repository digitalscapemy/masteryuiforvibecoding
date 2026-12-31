import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Low-poly: burung pucung meletak umpan berkilau di permukaan air dan menunggu mangsa. */
type P2 = [number, number];
const mix = (a: string, b: string, k: number) => { const p = (c: string, i: number) => c[0] === '#' ? parseInt(c.slice(1 + i * 2, 3 + i * 2), 16) : +c.slice(4, -1).split(',')[i]; return `rgb(${[0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * Math.min(1, Math.max(0, k)))).join(',')})`; };
const r0 = mulberry32(124);
const jit = Array.from({length: 900}, () => r0() - 0.5);
const grid = (x0: number, y0: number, x1: number, y1: number, nx: number, ny: number, j: number, o: number): P2[] => Array.from({length: (nx + 1) * (ny + 1)}, (_, i) => { const a = i % (nx + 1), b = Math.floor(i / (nx + 1)), e = a === 0 || a === nx, f = b === 0 || b === ny; return [x0 + ((x1 - x0) * a) / nx + (e ? 0 : jit[(i * 2 + o) % 900] * j), y0 + ((y1 - y0) * b) / ny + (f ? 0 : jit[(i * 2 + 1 + o) % 900] * j * 0.6)] as P2; });
const SKY = grid(0, 0, W, 620, 12, 5, 110, 0), SEA = grid(0, 600, W, H, 15, 7, 80, 200);
const HILL = [[0, 470, 0.2], [230, 330, 0.5], [420, 430, 0.9], [640, 270, 0.4], [860, 440, 0.8], [1080, 350, 0.3], [1290, 460, 0.7], [1540, 310, 0.5], [1760, 420, 0.2], [1920, 350, 0.6]];

export const Y124HeronBait: React.FC = () => {
  const t = useT();
  const dip = Math.exp(-(((t - 0.36) / 0.075) ** 2)), look = wave(t, 1, 0.1) * 6;
  // leher: S lembut dari bahu ke kepala
  const S: P2 = [1330, 470], Hd: P2 = [1120 - dip * 130 + look, 300 + dip * 400];
  const neck = Array.from({length: 9}, (_, i) => { const u = i / 8, bx = [S[0], S[0] - 130 - dip * 30, S[0] + 20 - dip * 210, Hd[0]], by = [S[1], S[1] - 70 + dip * 20, S[1] - 190 + dip * 190, Hd[1]], v = 1 - u; const f = (q: number[]) => v ** 3 * q[0] + 3 * v * v * u * q[1] + 3 * v * u * u * q[2] + u ** 3 * q[3]; return [f(bx), f(by)] as P2; });
  const side = (s: number) => neck.map((p, i) => { const a = neck[Math.max(0, i - 1)], b = neck[Math.min(8, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), w = 44 - i * 3.2; return [p[0] - (dy / L) * w * s, p[1] + (dx / L) * w * s] as P2; });
  const A = side(-1), B = side(1);
  const tri = (a: P2, b: P2, c: P2, f: string, k: string | number) => <path key={k} d={`M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}L${c[0].toFixed(1)} ${c[1].toFixed(1)}Z`} fill={f} stroke={f} strokeWidth={1.2} />;
  const mesh = (g: P2[], nx: number, ny: number, col: (x: number, y: number, k: number) => string) => Array.from({length: nx * ny}, (_, i) => { const a = (i % nx) + Math.floor(i / nx) * (nx + 1), p = g[a], q = g[a + 1], r = g[a + nx + 1], s = g[a + nx + 2]; const f = (u: P2, v: P2, w: P2, k: number) => col((u[0] + v[0] + w[0]) / 3, (u[1] + v[1] + w[1]) / 3, i * 2 + k); return <g key={i}>{tri(p, q, r, f(p, q, r, 0), 0)}{tri(q, s, r, f(q, s, r, 1), 1)}</g>; });
  const drift = ((t - 0.36 + 1) % 1), lure: P2 = [955, 770 + wave(t, 3) * 6];
  const held = t < 0.36 && t > 0.05, bx = held ? Hd[0] - 172 : lure[0], by = held ? Hd[1] + 44 : lure[1];
  const beakA = 14 + dip * 34;
  const rot = (x: number, y: number): P2 => { const a = (-beakA * Math.PI) / 180; return [Hd[0] + x * Math.cos(a) - y * Math.sin(a), Hd[1] + x * Math.sin(a) + y * Math.cos(a)]; };
  return (
    <AbsoluteFill style={{background: '#f7b27c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="gl"><stop offset="0" stopColor="#fff2b8" stopOpacity=".95" /><stop offset=".3" stopColor="#ffc94f" stopOpacity=".5" /><stop offset="1" stopColor="#ffb03a" stopOpacity="0" /></radialGradient></defs>
        {mesh(SKY, 12, 5, (x, y, k) => mix(mix('#3d8f9e', '#ffd9a0', y / 560), '#ffb070', Math.max(0, 1 - Math.hypot(x - 520, (y - 560) * 1.4) / 900) * 0.8 + jit[k] * 0.16 + 0.02 * wave(t, 1, k * 0.13)))}
        <path d="M430 610L455 520L520 480L590 520L615 610Z" fill="#fff0c0" /><path d="M430 610L455 520L520 610Z" fill="#ffe3a0" />
        {HILL.slice(0, -1).map((h, i) => { const n = HILL[i + 1], pk = i % 2 ? h : n, b: P2 = [(h[0] + n[0]) / 2 + 30, 620]; return <g key={i}>{tri([h[0], h[1]], [n[0], n[1]], b, mix('#2f7f86', '#ef9f78', 0.35 + (i % 2) * 0.22), 0)}{tri([h[0], h[1]], b, [h[0] - 20, 620], mix('#1f6470', '#d98268', 0.2 + (i % 3) * 0.12), 1)}{tri([n[0], n[1]], b, [n[0] + 20, 620], mix('#1f6470', '#d98268', 0.4 - (i % 3) * 0.1), 2)}{tri([pk[0], pk[1]], [pk[0] - 34, pk[1] + 46], [pk[0] + 30, pk[1] + 40], '#fff3e0', 3)}</g>; })}
        {mesh(SEA, 15, 7, (x, y, k) => mix(mix('#e9b98c', '#0f5563', (y - 590) / 330), '#8fe0d2', 0.18 + 0.2 * wave(t, 1 + (k % 2), x / 700 + y / 300) + jit[(k * 7) % 900] * 0.24))}
        {/* pantulan */}
        <path d="M1240 860L1500 860L1470 1080L1290 1080Z" fill="#0a3b48" opacity={0.35} />
        {/* gelang umpan */}
        {[0, 1, 2, 3].map((i) => { const u = (t * 2 + i / 4) % 1, R = 30 + u * 250; return <polygon key={i} points={Array.from({length: 11}, (_, k) => `${lure[0] + Math.cos((k / 11) * TAU + i) * R},${782 + Math.sin((k / 11) * TAU + i) * R * 0.3}`).join(' ')} fill="none" stroke="#fff3d0" strokeWidth={5 * (1 - u)} opacity={(1 - u) * (held ? 0 : 1) * Math.min(1, drift * 14)} />; })}
        {/* ikan mendekat */}
        {[0, 1, 2].map((i) => { const u = Math.min(1, Math.max(0, (((t + 1 - 0.42) % 1) - i * 0.07) / 0.5)), e = Math.sin(Math.PI * u), x = 620 - i * 120 + e * (240 - i * 10), y = 890 + i * 44 - e * 60, f = u < 0.5 ? 1 : -1, k = wave(t, 8, i * 0.3) * 9; return <g key={i} transform={`translate(${x} ${y}) scale(${f * (1.1 - i * 0.14)} ${1.1 - i * 0.14})`} opacity={0.75}><path d="M70 0L20 -28L-40 -14L-54 0L-40 14L20 24Z" fill="#e7713f" /><path d="M70 0L20 -28L-40 -14L10 -2Z" fill="#ff9a5c" /><path d={`M-50 0L-92 ${-24 + k}L-80 ${k}L-92 ${24 + k}Z`} fill="#c9542c" /><circle cx={38} cy={-6} r={4} fill="#20343a" /></g>; })}
        {/* kaki */}
        {[[1400, 1376], [1470, 1500]].map(([a, b], i) => <g key={i}><path d={`M${a} 610L${b} 740L${a + 6} 880`} stroke="#d9793a" strokeWidth={16} fill="none" strokeLinejoin="bevel" /><path d={`M${a - 4} 610L${b - 5} 740L${a + 1} 880`} stroke="#ffb066" strokeWidth={5} fill="none" />{[0, 1].map((k) => { const u = (t * 2 + k / 2 + i * 0.25) % 1; return <ellipse key={k} cx={a + 6} cy={880} rx={16 + u * 80} ry={4 + u * 20} fill="none" stroke="#e8fff6" strokeWidth={4 * (1 - u)} />; })}</g>)}
        {/* badan */}
        {([[[1290, 420], [1470, 380], [1380, 520], '#ffffff'], [[1470, 380], [1620, 470], [1380, 520], '#dfeeee'], [[1290, 420], [1380, 520], [1300, 560], '#eaf4f2'], [[1300, 560], [1380, 520], [1430, 640], '#c3dcdc'], [[1380, 520], [1620, 470], [1430, 640], '#9cc3c8'], [[1620, 470], [1690, 600], [1430, 640], '#6fa1ab'], [[1620, 470], [1800, 660], [1690, 600], '#3f7683'], [[1690, 600], [1800, 660], [1560, 640], '#2c5c69'], [[1470, 380], [1560, 390], [1620, 470], '#b9d6d8'], [[1420, 470], [1640, 500], [1540, 590], '#4f8793'], [[1420, 470], [1540, 590], [1440, 570], '#76aab3'], [[1640, 500], [1770, 640], [1540, 590], '#356977']] as [P2, P2, P2, string][]).map(([a, b, c, f], i) => { const o = wave(t, 1) * 4; return tri([a[0], a[1] + o], [b[0], b[1] + o], [c[0], c[1] + o], f, i); })}
        {/* leher + kepala */}
        {A.slice(0, 8).map((_, i) => <g key={i}>{tri(A[i], A[i + 1], B[i], i % 2 ? '#ffffff' : '#eef6f4', 0)}{tri(B[i], A[i + 1], B[i + 1], i % 2 ? '#b9d4d6' : '#cfe2e2', 1)}</g>)}
        {tri(rot(34, -44), rot(-50, -34), rot(0, 6), '#ffffff', 'h1')}{tri(rot(34, -44), rot(0, 6), rot(48, 26), '#dbe9e9', 'h2')}{tri(rot(-50, -34), rot(-62, 8), rot(0, 6), '#c7dcde', 'h3')}{tri(rot(-62, 8), rot(-10, 34), rot(0, 6), '#a9c8cc', 'h4')}{tri(rot(0, 6), rot(-10, 34), rot(48, 26), '#c7dcde', 'h5')}
        {tri(rot(-10, -40), rot(48, -40), rot(170, -10 + wave(t, 2) * 9), '#1f4954', 'cr')}{tri(rot(20, -30), rot(48, -36), rot(140, 16 + wave(t, 2, 0.1) * 9), '#2f6672', 'cr2')}
        {tri(rot(-56, -20), rot(-226, 10), rot(-60, 4), '#ffb84d', 'b1')}{tri(rot(-60, 4), rot(-220, 14 + (held ? 6 : 0)), rot(-44, 24), '#e8892f', 'b2')}
        <circle cx={rot(-30, -12)[0]} cy={rot(-30, -12)[1]} r={9} fill="#20343a" /><circle cx={rot(-33, -15)[0]} cy={rot(-33, -15)[1]} r={3} fill="#fff" />
        {/* umpan: sampul kecil berkilau */}
        {(t > 0.05) && (t < 0.97) && <g transform={`translate(${bx} ${by}) scale(${Math.min(1, (t - 0.05) * 30, (0.97 - t) * 20)}) rotate(${wave(t, 2) * 9})`}><circle r={150 + wave(t, 5) * 16} fill="url(#gl)" /><path d="M-46 -30L46 -30L0 6Z" fill="#fff8dc" /><path d="M-46 -30L0 6L-46 32Z" fill="#ffe08a" /><path d="M46 -30L46 32L0 6Z" fill="#ffc94f" /><path d="M-46 32L0 6L46 32Z" fill="#fff0b4" /></g>}
        {[1660, 1720, 1790, 1850, 60, 130, 190].map((x, i) => { const s = wave(t, 1, i * 0.15) * 22, h = 260 + (i % 3) * 90; return <g key={i}><path d={`M${x - 9} 1090L${x + s * 0.5} ${1080 - h * 0.6}L${x + s} ${1080 - h}L${x + 12} 1090Z`} fill={i % 2 ? '#1b4d50' : '#28676350'.slice(0, 7)} /><path d={`M${x + s - 9} ${1080 - h}L${x + s} ${1010 - h}L${x + s + 10} ${1080 - h}L${x + s} ${1120 - h}Z`} fill="#a4532f" /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
