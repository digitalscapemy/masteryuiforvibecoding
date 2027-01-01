import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** mesin jahit menyulam burung di dahan | jarum naik turun, benang */
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
const N = (n: number) => Array.from({length: n}, (_, i) => i);

const SHP = [['M1010 760C1150 700 1300 720 1620 560', '#7a4b2c', 26], ['M1180 712C1160 640 1200 600 1260 580', '#7a4b2c', 16]] as [string, string, number][];
const ST = (() => { const o: {x: number; y: number; a: number; l: number; c: string}[] = [], r = mulberry32(9), fillE = (cx: number, cy: number, rx: number, ry: number, ro: number, ang: number, cols: string[], den = 9) => { const C = Math.cos(ro), S1 = Math.sin(ro); for (let v = -1; v <= 1; v += den / ry) { const w = Math.sqrt(Math.max(0, 1 - v * v)); for (let u = -w + r() * 0.12; u < w; u += 21 / rx) { const X = u * rx, Y = v * ry; o.push({x: cx + X * C - Y * S1, y: cy + X * S1 + Y * C, a: ang + (r() - 0.5) * 0.2, l: 24, c: cols[Math.floor(r() * cols.length)]}); } } };
  for (let i = 0; i < 70; i++) { const u = i / 69, x = mix(1000, 1660, u), y = 770 - 60 * Math.sin(u * 2.2) - 170 * u * u; for (let j = -1; j <= 1; j++) o.push({x, y: y + j * 9, a: -0.1 - u * 0.5, l: 22, c: ['#7a4b2c', '#9a6238', '#5f3a22'][j + 1]}); }
  fillE(1290, 560, 150, 96, -0.35, -0.35, ['#d8402f', '#e85a3c', '#c2331f']); fillE(1340, 590, 92, 48, -0.35, -0.2, ['#f7e2b8', '#f2c66a']); fillE(1408, 462, 66, 60, 0, -0.2, ['#d8402f', '#e85a3c']); fillE(1246, 548, 112, 46, -0.15, 0.1, ['#1f5f6f', '#2f8a94', '#174a5a']); for (let k = 0; k < 4; k++) fillE(1120 - k * 6, 628 + k * 15, 84, 13, -0.55 + k * 0.1, -0.5 + k * 0.1, k % 2 ? ['#1f5f6f', '#2f8a94'] : ['#d8402f']); fillE(1484, 462, 26, 10, 0.15, 0.1, ['#f2b43c'], 5); fillE(1426, 448, 9, 9, 0, 0, ['#2a1a18'], 4);
  [[1060, 700], [1540, 560], [1640, 640], [1200, 830], [1420, 720]].forEach(([x, y], i) => { for (let k = 0; k < 5; k++) { const a = k / 5 * TAU; fillE(x + Math.cos(a) * 27, y + Math.sin(a) * 27, 21, 14, a, a, i % 2 ? ['#f29bb5', '#f7bfcf'] : ['#fff3df', '#f7dca8'], 6); } fillE(x, y, 9, 9, 0, 0, ['#f2b43c'], 5); });
  [[1120, 790, 0.5], [1310, 780, 0.7], [1500, 660, 0.4], [1600, 530, -0.8], [1180, 660, -1.0]].forEach(([x, y, a]) => fillE(x, y, 40, 15, a, a + 0.5, ['#4f8a4a', '#6fae58'], 6)); return o; })();
const S0: React.FC = () => {
  const t = (useT() + 0.8) % 1;
const B = 0.86, k = Math.min(1, t / B), n = Math.floor(k * (ST.length - 1)), fd = 1 - ss(0.9, 0.985, t), s = ST[n], kf = k * (ST.length - 1), av = (q: number) => { let X = 0, Y = 0, Z = 0; for (let i = Math.max(0, Math.ceil(q - 26)); i <= Math.min(ST.length - 1, q + 26); i++) { const w = 0.5 + 0.5 * Math.cos((i - q) / 26 * Math.PI); X += ST[i].x * w; Y += ST[i].y * w; Z += w; } return [X / Z, Y / Z]; }, e0 = av(kf), h0 = av(0), rt = ss(B, 1, t), e = [mix(e0[0], h0[0], rt), mix(e0[1], h0[1], rt)], up = t < B ? 30 * Math.abs(wave(t, 30)) : 40; void SHP;
const grp: Record<string, string> = {}; ST.slice(0, n + 1).forEach((q) => { const dx = Math.cos(q.a) * q.l / 2, dy = Math.sin(q.a) * q.l / 2; grp[q.c] = (grp[q.c] ?? '') + `M${(q.x - dx).toFixed(0)} ${(q.y - dy).toFixed(0)}L${(q.x + dx).toFixed(0)} ${(q.y + dy).toFixed(0)}`; });
return <>
  <rect width={W} height={H} fill="#efe3cb" /><path d={N(108).map((i) => `M0 ${i * 10 + 3}H1920`).join('')} stroke="#e0d0b0" strokeWidth={4} /><path d={N(192).map((i) => `M${i * 10 + 3} 0V1080`).join('')} stroke="#f8efdd" strokeWidth={3} opacity={0.7} /><path d="M-10 -10H1930M-10 1060H1930" stroke="#c9b48a" strokeWidth={5} strokeDasharray="18 12" />
  <circle cx={1330} cy={606} r={440} fill="none" stroke="#7a5a30" strokeWidth={40} opacity={0.25} transform="translate(8 14)" /><circle cx={1330} cy={606} r={440} fill="none" stroke="#c98f52" strokeWidth={38} /><circle cx={1330} cy={606} r={432} fill="none" stroke="#e8b87c" strokeWidth={9} /><rect x={1290} y={144} width={80} height={44} rx={10} fill="#b8863f" />
  <g opacity={fd}>{Object.entries(grp).map(([c, d]) => <g key={c}><path d={d} stroke={sh(c, -0.4)} strokeWidth={9.5} strokeLinecap="round" transform="translate(1.5 2.5)" opacity={0.5} /><path d={d} stroke={c} strokeWidth={8.5} strokeLinecap="round" /><path d={d} stroke={sh(c, 0.35)} strokeWidth={2} strokeLinecap="round" transform="translate(-1 -2)" /></g>)}</g>
  <g transform={`translate(${e[0]} ${e[1]})`}><ellipse cx={8} cy={12} rx={52} ry={18} fill="#3a2410" opacity={0.25} /><path d="M-44 8V-20Q-44 -44 -20 -44H20Q44 -44 44 -20V8H26V-16H-26V8Z" fill="#c9d2da" stroke="#7f8b96" strokeWidth={5} /><g transform={`translate(0 ${-up})`}><path d="M-6 -190H6L4 -20L0 2L-4 -20Z" fill="#eef3f6" stroke="#8a97a3" strokeWidth={3} /><rect x={-20} y={-250} width={40} height={74} rx={8} fill="#8a97a3" /><rect x={-9} y={-430} width={18} height={190} fill="#b7c2cb" /></g><path d={`M0 -20Q-60 ${-150 - up} -20 ${-430}`} stroke={s.c} strokeWidth={4} fill="none" /><path d="M-110 -1200H110V-430Q110 -390 70 -390H-70Q-110 -390 -110 -430Z" fill="#2f7f86" /><path d="M-110 -1200H-60V-392H-70Q-110 -390 -110 -430Z" fill="#5fb0b2" /></g>
</>;
};

export const Z0721StitchBird: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
