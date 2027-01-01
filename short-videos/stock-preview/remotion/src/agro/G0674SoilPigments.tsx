import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const pa = (p: number[][], z = 'Z') => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + z;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Knolling: 4x6 kuali serbuk tanah; alur garpu serbuk berpusar perlahan, skop kecil menggaul. */
const r = mulberry32(24), COL = [['#e9b44c', '#c98a24'], ['#d98a3c', '#b0642a'], ['#c8552f', '#96381c'], ['#8f3a22', '#662413'], ['#6b3f26', '#472715'], ['#3a2a22', '#211712'], ['#f2e0bd', '#d6bd8c'], ['#dcc39a', '#b99a68'], ['#b9a27c', '#8f7a56'], ['#9aa07a', '#6f7654'], ['#7f8f86', '#58675f'], ['#a9a6a0', '#7d7a74'], ['#e07f54', '#b85a34'], ['#b5763f', '#87522a'], ['#caa23f', '#9c7822'], ['#d9a58c', '#b07a60'], ['#7a5a3a', '#543b24'], ['#c9c2b0', '#a29a86'], ['#a8432f', '#7b2c1d'], ['#e8cf7f', '#c2a652'], ['#5f4a3c', '#3f3026'], ['#8a6f4f', '#634d35'], ['#bf6f4a', '#934f31'], ['#dfd6c4', '#b9ae98']];
const SPK = R(24, () => R(34, () => [Math.sqrt(r()) * 96, r() * TAU, 1.5 + r() * 3.5, r()]));
export const G0674SoilPigments: React.FC = () => {
  const t = useT();
  return (
    <Sv bg="#efe9df">
      <defs><G id="b" r c={['#fbf8f2', '#efe8dc', '#d9cfbf']} u="0.35 0.3 0.95" /><G id="rm" c={['#ffffff', '#ddd6ca']} /><G id="in" r c={['#00000000 0 .7', '#2a1a10 .45']} u="0.5 0.5 0.5" /></defs>
      <rect width={W} height={H} fill="url(#b)" />
      {COL.map((c, i) => { const gx = i % 6, gy = Math.floor(i / 6), x = 430 + gx * 266, y = 147 + gy * 262, rot = (i % 2 ? 1 : -1) * 360 * t, n = 3 + (i % 3); return <g key={i} transform={`translate(${x} ${y})`}>
        <circle cx={12} cy={18} r={117} fill="#6b563f" opacity={0.28} /><circle r={116} fill="url(#rm)" /><circle r={104} fill={c[1]} /><clipPath id={`c${i}`}><circle r={103} /></clipPath>
        <g clipPath={`url(#c${i})`}><g transform={`rotate(${rot})`}>{i % 4 === 0 ? R(9, (k) => <circle key={k} r={6 + k * 12} fill="none" stroke={c[0]} strokeWidth={7} strokeDasharray={`${(6 + k * 12) * 4.4} ${(6 + k * 12) * 1.883}`} transform={`rotate(${k * 40})`} strokeLinecap="round" />) : i % 4 === 1 ? R(n * 3, (k) => <path key={k} d={`M0 0Q${40} ${-46} ${112} ${-20}Q${60} ${6} 0 0Z`} fill={c[0]} transform={`rotate(${(k * 360) / (n * 3)})`} />) : i % 4 === 2 ? <path d={R(96, (k) => { const a = k * 0.33, q = k * 1.08; return `${k ? 'L' : 'M'}${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q).toFixed(1)}`; }).join('')} stroke={c[0]} strokeWidth={11} fill="none" strokeLinecap="round" /> : R(13, (k) => <path key={k} d={`M-110 ${-96 + k * 16}q28 -10 55 0t55 0t55 0t55 0`} stroke={c[0]} strokeWidth={8} fill="none" />)}</g>
          {SPK[i].map((s, k) => { const a = s[1] + (rot * Math.PI) / 180; return <circle key={k} cx={Math.cos(a) * s[0]} cy={Math.sin(a) * s[0]} r={s[2]} fill={s[3] > 0.5 ? '#ffffff' : '#1a0f0a'} opacity={0.2} />; })}<path d="M-70 -66Q0 -116 74 -60Q0 -84 -70 -66Z" fill="#fff" opacity={0.22} /></g>
        <circle r={104} fill="url(#in)" /><path d="M-98 -52A112 112 0 0 1 20 -109" stroke="#fff" strokeWidth={7} strokeLinecap="round" fill="none" /></g>; })}
      {/* alat di kiri: berus, sudu, batu */}
      <g transform={`translate(110 330) rotate(${-8 + 1.5 * wave(t, 1)})`}><path d="M-9 20L9 20L14 330Q0 352 -14 330Z" fill="#6b563f" opacity={0.25} transform="translate(9 12)" /><path d="M-9 20H9L14 330Q0 352 -14 330Z" fill="#c8552f" /><rect x={-15} y={-34} width={30} height={60} rx={4} fill="#cfd3d4" /><path d="M-15 -34C-22 -90 -12 -130 2 -168C14 -130 22 -90 15 -34Z" fill="#4a3326" /><path d="M-9 -94C-8 -130 -4 -146 2 -168C10 -140 14 -120 13 -94Z" fill="#e9b44c" /></g>
      <g transform={`translate(214 640) rotate(${10 + 1.5 * wave(t, 1, 0.3)})`}><path d="M-8 -60L8 -60L10 -330Q0 -344 -10 -330Z" fill="#a9b0b2" /><path d="M-40 -56H40Q46 40 0 62Q-46 40 -40 -56Z" fill="#c3c9ca" /><path d="M-28 -30H28Q30 30 0 44Q-30 30 -28 -30Z" fill="#8f3a22" /></g>
      {[[90, 820, 52, '#c98a4a'], [180, 930, 62, '#8f3a22'], [70, 980, 40, '#9aa07a'], [214, 820, 34, '#e9d9b4']].map(([x, y, s, c], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${i * 40})`}><path d={pa(R(9, (k) => [Math.cos(k * 0.698) * +s * (0.84 + ((k * 5) % 4) * 0.07) + 7, Math.sin(k * 0.698) * +s * 0.82 + 9]))} fill="#6b563f" opacity={0.3} /><path d={pa(R(9, (k) => [Math.cos(k * 0.698) * +s * (0.84 + ((k * 5) % 4) * 0.07), Math.sin(k * 0.698) * +s * 0.82]))} fill={c as string} /><path d={`M${-+s * 0.5} ${-+s * 0.3}L${+s * 0.1} ${-+s * 0.5}L${+s * 0.5} ${-+s * 0.1}`} stroke="#fff" strokeWidth={6} fill="none" opacity={0.35} strokeLinejoin="round" /></g>)}
    </Sv>
  );
};
