import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kolaj guntingan kertas: daun sukun berlekuk berenang dan berpusing mengelilingi ruang kosong, buah sukun di penjuru. Ruang teks tengah. */
const lobe = (L: number, n: number, w: number) => { // daun sukun menjari dalam
  const side = (s: number) => { let d = ''; const idx = s > 0 ? [...Array(n).keys()] : [...Array(n).keys()].reverse(); idx.forEach((i) => { const u = (i + 0.6) / (n + 0.4), y = -L * (0.06 + u * 0.74), len = w * Math.sin(Math.PI * (0.22 + u * 0.66)), tipY = y - L * 0.13 - len * 0.2, h = L * 0.062; const a = `L${s * 16} ${y + h * 1.1}`, b = `C${s * len * 0.5} ${y + h * 0.9} ${s * len * 0.86} ${y + h * 0.2} ${s * len} ${tipY}`, c = `C${s * len * 0.82} ${y - h * 1.5} ${s * len * 0.46} ${y - h * 1.1} ${s * 16} ${y - h * 0.95}`; d += s > 0 ? a + b + c : `L${s * 16} ${y - h * 0.95}C${s * len * 0.46} ${y - h * 1.1} ${s * len * 0.82} ${y - h * 1.5} ${s * len} ${tipY}C${s * len * 0.86} ${y + h * 0.2} ${s * len * 0.5} ${y + h * 0.9} ${s * 16} ${y + h * 1.1}`; }); return d; };
  return `M7 0${side(1)}C40 ${-L * 0.94} 16 ${-L} 0 ${-L * 1.04}C-16 ${-L} -40 ${-L * 0.94} -16 ${-L * 0.86}${side(-1)}L-7 0L-6 ${L * 0.14}H6Z`;
};
const LEAF = lobe(330, 5, 176), ALGA = 'M0 0C26 -30 8 -58 22 -92C36 -128 66 -120 70 -92C72 -74 56 -66 52 -80C44 -64 40 -40 40 -20C58 -44 92 -52 104 -30C112 -8 84 4 78 -12C64 -4 46 14 34 34C58 24 88 34 84 56C78 76 54 70 60 54C38 52 18 60 4 76C-8 52 -28 40 -50 46C-40 60 -62 74 -76 58C-84 38 -58 24 -36 30C-46 12 -66 0 -82 2C-86 18 -112 12 -110 -10C-104 -32 -70 -34 -50 -16C-52 -40 -58 -64 -70 -76C-78 -62 -94 -74 -88 -92C-78 -116 -46 -112 -36 -84C-26 -54 -24 -26 0 0Z';
type It = {k: 'L' | 'A'; u: number; r: number; s: number; c: string; sp: number; w: number};
const COLS = ['#1f8a5b', '#f28a2e', '#ffffff', '#e8456b', '#0f5a4a', '#ffcf3d', '#7cc24a', '#ffffff'];
const RING: It[] = Array.from({length: 16}, (_, i) => ({k: i % 2 ? 'A' : 'L', u: i / 16, r: i % 2 ? 0.86 : 1.02, s: i % 2 ? 1.02 : 0.8 + ((i % 8) % 3) * 0.06, c: COLS[(i * 3) % 8], sp: i % 4 < 2 ? 1 : -1, w: i * 0.13}));
const Cut: React.FC<{d: string; c: string; id: number}> = ({d, c, id}) => <g>{[[10, 14, 0.12], [6, 8, 0.14]].map(([x, y, o]) => <path key={x} d={d} transform={`translate(${x} ${y})`} fill="#0b1c4a" opacity={o} />)}<path d={d} fill={c} /><path d={d} fill="url(#br)" opacity={0.5} transform={id % 2 ? undefined : 'scale(1)'} /></g>;
const Bread: React.FC<{r: number; c: string; c2: string; rot: number}> = ({r, c, c2, rot}) => {
  const hex: React.ReactNode[] = []; for (let j = -4; j <= 4; j++) for (let i = -4; i <= 4; i++) { const x = (i + (j % 2 ? 0.5 : 0)) * r * 0.27, y = j * r * 0.235, d = Math.hypot(x, y) / r; if (d > 0.86) continue; const s = r * 0.115 * (1 - d * 0.28); hex.push(<path key={`${i},${j}`} d={'M' + Array.from({length: 6}, (_, k) => { const a = (k / 6) * TAU + 0.5 + Math.sin(i * 3 + j) * 0.12; return `${(x + Math.cos(a) * s).toFixed(1)} ${(y + Math.sin(a) * s * 0.94).toFixed(1)}`; }).join('L') + 'Z'} fill={c2} />); }
  const o = 'M' + Array.from({length: 26}, (_, k) => { const a = (k / 26) * TAU, q = r * (1 + 0.025 * Math.sin(k * 2.7)); return `${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q * 1.05).toFixed(1)}`; }).join('L') + 'Z';
  return <g transform={`rotate(${rot})`}><Cut d={o} c={c} id={0} />{hex}<path d={`M-18 ${-r * 1.02}L-12 ${-r * 1.34}L16 ${-r * 1.3}L18 ${-r * 1.0}Z`} fill="#0f5a4a" /></g>;
};

export const F137BreadfruitCutout: React.FC = () => {
  const t = useT(), r = mulberry32(3);
  const pos = (u: number, k: number) => { const a = u * TAU, c = Math.cos(a), s = Math.sin(a), p = 0.62; return [960 + Math.sign(c) * Math.abs(c) ** p * 800 * k, 540 + Math.sign(s) * Math.abs(s) ** p * 420 * k]; };
  return (
    <AbsoluteFill style={{background: '#2747c4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="br" width="170" height="60" patternUnits="userSpaceOnUse" patternTransform="rotate(12)">{Array.from({length: 22}, (_, i) => <path key={i} d={`M${(i * 53) % 170} ${(i * 17) % 60}h${30 + ((i * 29) % 70)}`} stroke={i % 2 ? '#fff' : '#0b1c4a'} strokeWidth={2 + (i % 3)} opacity={i % 2 ? 0.2 : 0.1} strokeLinecap="round" />)}</pattern></defs>
        <rect width={W} height={H} fill="#2747c4" />
        {/* petak kertas latar */}
        {[[0, 0, 520, 560, '#1c2f96'], [520, 0, 560, 470, '#3f6ae0'], [1080, 0, 840, 500, '#2747c4'], [0, 560, 620, 520, '#4a86e8'], [620, 470, 700, 610, '#1c2f96'], [1320, 500, 600, 580, '#3f6ae0']].map(([x, y, w, h, c], i) => { const j = () => (r() - 0.5) * 22, d = `M${(x as number) + j() - 8} ${(y as number) + j() - 8}L${(x as number) + (w as number) + j() + 8} ${(y as number) + j() - 8}L${(x as number) + (w as number) + j() + 8} ${(y as number) + (h as number) + j() + 8}L${(x as number) + j() - 8} ${(y as number) + (h as number) + j() + 8}Z`; return <g key={i}><path d={d} fill={c as string} /><path d={d} fill="url(#br)" opacity={0.6} /></g>; })}
        {/* panel tengah guntingan */}
        <g transform={`translate(960 540) rotate(${wave(t, 1) * 0.8})`}><Cut d="M-520 -238L-190 -256L170 -240L516 -252L532 -30L518 236L190 250L-170 238L-524 252L-536 20Z" c="#fdf5e2" id={1} /></g>
        {RING.map((q, i) => { const u = q.u + t / 2, [x, y] = pos(u, q.r), a = Math.atan2(y - 540, x - 960) * 57.3 + 90; return <g key={i} transform={`translate(${x} ${y}) rotate(${q.k === 'A' ? q.sp * 90 * 0 + a + wave(t, 1, q.u * 2) * 16 : a + wave(t, 1, q.u * 2) * 12}) scale(${q.s * (1 + 0.04 * wave(t, 2, q.u * 2))})`}>{q.k === 'L' ? <g transform="translate(0 150)"><Cut d={LEAF} c={RING[i].c} id={i} /></g> : <Cut d={ALGA} c={q.c} id={i} />}</g>; }).filter((_, i) => i >= 0)}
        {[[330, 880, 150, '#ffcf3d', '#f28a2e', 1], [1610, 210, 158, '#7cc24a', '#ffffff', -1]].map(([x, y, q, c, c2, k], i) => <g key={i} transform={`translate(${(x as number) + wave(t, 1, i * 0.5) * 22} ${(y as number) + wave(t, 1, 0.25 + i * 0.5) * 18})`}><Bread r={q as number} c={c as string} c2={c2 as string} rot={wave(t, 1, i * 0.4) * 24 * (k as number)} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
