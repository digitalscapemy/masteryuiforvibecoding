import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

/** sebiji belon merah merentas gumuk | hanyut, bayang meluncur atas pasir | gurun senja | lebar | minimal landskap | merah, aprikot | kanan */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const md = (v: number) => ((v % 1) + 1) % 1;
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Lg: React.FC<{id: string; s: (string | number)[][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
/** Cahaya lembut tanpa blur. */
const Gl: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'gl' + c.slice(1)}><stop offset="0" stopColor={c} /><stop offset="0.25" stopColor={c} stopOpacity={0.55} /><stop offset="0.6" stopColor={c} stopOpacity={0.14} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#gl${c.slice(1)})`} /></g>;
/** Belon getah: asal di tengah, simpul di bawah. */
const Bal: React.FC<{x: number; y: number; r: number; c: string; a?: number; o?: number; sx?: number}> = ({x, y, r, c, a = 0, o = 1, sx = 1}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${(r * sx) / 100} ${r / 100})`}><radialGradient id={'bl' + c.slice(1)} cx={0.36} cy={0.28} r={0.8}><stop offset="0" stopColor={mix(c, '#ffffff', 0.5)} /><stop offset="0.3" stopColor={mix(c, '#ffffff', 0.12)} /><stop offset="0.68" stopColor={c} /><stop offset="1" stopColor={mix(c, '#1a0526', 0.42)} /></radialGradient><path d="M-9 128L9 128L4 113L-4 113Z" fill={mix(c, '#1a0526', 0.3)} /><path d="M0 -106C62 -106 98 -58 96 -4C94 54 40 100 0 117C-40 100 -94 54 -96 -4C-98 -58 -62 -106 0 -106Z" fill={`url(#bl${c.slice(1)})`} fillOpacity={o} /><path d="M-66 -18C-68 -56 -46 -80 -20 -86C-44 -68 -54 -46 -54 -18Q-60 -8 -66 -18Z" fill="#fff" opacity={0.62} /><path d="M78 24C70 54 44 78 18 92C46 68 62 46 70 22Z" fill="#fff" opacity={0.16} /></g>;
const D = [[650, 46, 1, '#f3b482', '#d98a5c'], [740, 62, 2, '#eda069', '#c26f45'], [850, 74, 2, '#e28950', '#a85636']] as [number, number, number, string, string][];

export const C0244DuneBalloon: React.FC = () => {
  const t = useT();
const P = 1920, ridge = (i: number, x: number) => D[i][0] - D[i][1] * Math.sin((x / P) * TAU * D[i][2] + i * 2) - D[i][1] * 0.4 * Math.sin((x / P) * TAU * D[i][2] * 2 + i);
  const bx = 700 + wave(t, 1) * 50, by = 400 + wave(t, 2) * 26;
  return <AbsoluteFill><Svg>
    <defs><Lg id="sk" s={[[0, '#f2856d'], [0.45, '#fcb98a'], [0.7, '#ffe3b4']]} />{D.map((d, i) => <Lg key={i} id={`d${i}`} s={[[0, d[3]], [1, mix(d[3], d[4], 0.7)]]} />)}</defs><rect width={W} height={H} fill="url(#sk)" /><circle cx={1480} cy={470} r={124} fill="#fff3d2" /><Gl x={1480} y={470} r={620} c="#fff0c4" o={0.75} />
    {[[300, 200, 1.2], [1000, 130, 0.9], [1750, 250, 1]].map((c, i) => <path key={i} d="M-230 8Q-80 -12 0 -4T230 6Q60 20 -60 14T-230 8Z" transform={`translate(${c[0] + wave(t, 1, i * 0.3) * 50} ${c[1]}) scale(${c[2]})`} fill="#fff1dc" opacity={0.6} />)}
    {D.map((d, i) => { const o = md(t * (i + 1)) * P, L = Array.from({length: 97}, (_, j) => [j * 20, ridge(i, j * 20 + o)]); const pk: number[] = []; for (let x = -400; x < W + 400; x += 8) { const a = ridge(i, x - 8 + o), b = ridge(i, x + o), c = ridge(i, x + 8 + o); if (b < a && b <= c) pk.push(x); } return <g key={i}><path d={pl(L, false) + `L1920 1080L0 1080Z`} fill={`url(#d${i})`} />{pk.map((x, k) => { const y = ridge(i, x + o); const q = Array.from({length: 26}, (_, j) => [x - j * 15, ridge(i, x - j * 15 + o)]); return <path key={k} d={pl(q, false) + `Q${x - 190} ${y + 150 + i * 30} ${x - 60} ${y + 120 + i * 30}Q${x - 90} ${y + 60} ${x} ${y}Z`} fill={d[4]} opacity={0.5} />; })}{i === 2 && Array.from({length: 7}, (_, k) => <path key={k} d={pl(Array.from({length: 49}, (_, j) => [j * 40, ridge(2, j * 40 + o) + 50 + k * 28 + 7 * Math.sin((j * 40 + o) * TAU * 16 / P + k)]), false)} stroke="#a85636" strokeWidth={4} fill="none" opacity={0.22} />)}</g>; })}
    {(() => { const o = md(t * 3) * P, sx = bx - 250; return <g transform={`translate(${sx} ${ridge(2, sx + o) + 110}) rotate(${(Math.atan2(ridge(2, sx + 40 + o) - ridge(2, sx - 40 + o), 80) * 180) / Math.PI - 4})`}><ellipse rx={190} ry={30} fill="#6a2c22" opacity={0.42} /><path d="M180 0Q330 -10 520 8" stroke="#6a2c22" strokeWidth={5} fill="none" opacity={0.35} /></g>; })()}
    <path d={`M${bx - Math.sin(((8 + wave(t, 2, 0.2) * 5) * Math.PI) / 180) * 170} ${by + 166}Q${bx - 40 + wave(t, 2, 0.1) * 30} ${by + 270} ${bx - 60 + wave(t, 2, 0.3) * 40} ${by + 400}`} stroke="#7a2a20" strokeWidth={4} fill="none" /><Bal x={bx} y={by} r={134} c="#e22b2f" a={8 + wave(t, 2, 0.2) * 5} />
  </Svg></AbsoluteFill>;
};
