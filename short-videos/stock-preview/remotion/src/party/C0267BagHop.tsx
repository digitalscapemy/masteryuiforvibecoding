import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT, wave} from '../lib';

/** beg kertas hadiah melompat beratur | melompat, tisu bergoyang | pentas warna | sisi | kartun garis tebal | oren, biru, hijau | atas */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (q: string) => { const s = q.length === 4 ? q.replace(/\w/g, '$&$&') : q; return [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)); }, A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const md = (v: number) => ((v % 1) + 1) % 1;
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const star = (R: number, r = R * 0.45, n = 5) => pl(Array.from({length: n * 2}, (_, i) => { const a = (i / n) * Math.PI - Math.PI / 2, k = i % 2 ? r : R; return [Math.cos(a) * k, Math.sin(a) * k]; }));
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const C = ['#ff5a4f', '#ffd23b', '#25b7ff', '#5fd06b', '#ff8ad0', '#9a6bff', '#ff5a4f', '#ffd23b'];

export const C0267BagHop: React.FC = () => {
  const t = useT();
const INK = '#25143a';
  return <AbsoluteFill><Svg>
    <rect width={W} height={H} fill="#ff9a3d" />{Array.from({length: 16}, (_, i) => <circle key={i} cx={(i % 8) * 270 + (i > 7 ? 135 : 0)} cy={110 + Math.floor(i / 8) * 210} r={46 + 6 * wave(t, 2, i * 0.11)} fill="#ffb066" />)}<path d="M0 820Q480 780 960 820T1920 820V1080H0Z" fill="#7a2fd0" /><path d="M0 820Q480 780 960 820T1920 820" stroke={INK} strokeWidth={10} fill="none" />
    {Array.from({length: 8}, (_, i) => { const u = md(t * 4 - i * 0.14), h = u < 0.55 ? Math.sin((u / 0.55) * Math.PI) * 190 : 0, sq = u < 0.55 ? -0.1 * Math.sin((u / 0.55) * Math.PI) : 0.2 * Math.sin(((u - 0.55) / 0.45) * Math.PI) , x = md((i + 0.5) / 8 - t) * 2400 - 240, c = C[i % 6 === 0 ? 0 : i % 6], ti = wave(t, 8, i * 0.2) * 9, dk = mix(c, INK, 0.28); return <g key={i}><ellipse cx={x} cy={912} rx={104 - h * 0.26} ry={18 - h * 0.05} fill={INK} opacity={0.5} /><g transform={`translate(${x} ${910 - h}) scale(${1 + sq * 0.6} ${1 - sq}) rotate(${ti * 0.4})`} stroke={INK} strokeWidth={8} strokeLinejoin="round">
      <path d={`M-78 -236L${-92 + ti} -300L-48 -270L${-26 + ti} -330L4 -276L${40 + ti} -322L54 -268L${94 + ti} -292L80 -236Z`} fill="#fff" /><path d={`M-50 -240C-50 ${-316 + ti} 36 ${-316 + ti} 36 -240`} fill="none" /><path d="M-96 -240H62V0H-88Z" fill={c} /><path d="M62 -240L100 -222L92 -10L62 0Z" fill={dk} />
      <g stroke="none">{i % 3 === 0 ? [0, 1, 2, 3, 4].map((j) => <circle key={j} cx={-60 + (j % 2) * 76} cy={-200 + j * 42} r={13} fill="#fff" />) : i % 3 === 1 ? [0, 1, 2].map((j) => <path key={j} d={`M${-92 + j * 1.6} ${-196 + j * 70}H62v30H${-91 + j * 1.6}Z`} fill="#fff" opacity={0.85} />) : <path d={star(52)} transform="translate(-14 -116)" fill="#fff" />}</g><path d="M-86 -222V-60" stroke="#fff" strokeWidth={7} opacity={0.55} strokeLinecap="round" /></g>
      {u > 0.55 && u < 0.8 && [-1, 1].map((k) => <path key={k} d={`M${x + k * (116 + (u - 0.55) * 160)} 900l${k * 26} -12`} stroke={INK} strokeWidth={8} strokeLinecap="round" opacity={1 - (u - 0.55) * 4} />)}</g>; })}
  </Svg></AbsoluteFill>;
};
