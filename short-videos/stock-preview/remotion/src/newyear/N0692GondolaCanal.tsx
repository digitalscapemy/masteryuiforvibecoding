import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const md = (v: number, m = 1) => ((v % m) + m) % m;
const r = mulberry32(692);
const BD = [['#e9a98c', 250, 560], ['#f2cf98', 230, 640], ['#d98f86', 260, 520], ['#eebfa0', 210, 600], ['#c9a4b0', 270, 560], ['#f0c48a', 240, 620], ['#dd9c84', 300, 540]] as [string, number, number][];
const WA = Array.from({length: 30}, () => [r() * W, r() * 760, 60 + r() * 130, Math.floor(r() * 3)]);
const Hs = ({t, f}: any) => { let x = -20; return <>{BD.map(([c, w, h], i) => { const X = x; x += w + 12; return <g key={i}><rect x={X} y={760 - h} width={w} height={h} fill={c} /><path d={`M${X - 10} ${760 - h}h${w + 20}v-18h-${w + 20}z`} fill="#a8624e" />{[0, 1, 2].map((j) => [0, 1, 2].map((k) => { const q = w / 3; return j * 160 + 60 < h - 90 && <g key={j + '' + k} transform={`translate(${X + q * (k + 0.5)} ${760 - h + 60 + j * 160})`}><path d="M-22 76V16Q-22 -16 0 -22Q22 -16 22 16V76Z" fill="#6b4a58" opacity={0.75} /><path d="M-22 76V16Q-22 -16 0 -22Q22 -16 22 16V76Z" fill="none" stroke="#fff3e2" strokeWidth={6} />{f && (i + k) % 2 === 0 && j === 1 && <><rect x={-30} y={74} width={60} height={14} fill="#8a5a48" />{[-18, 0, 18].map((a) => <circle key={a} cx={a + wave(t, 2, i * 0.2 + a * 0.02) * 2} cy={68} r={12} fill={a ? '#e0506a' : '#5d9a5a'} />)}</>}</g>; }))}</g>; })}</>; };
const Gon = ({t, p, c}: any) => <g transform={`translate(0 ${wave(t, 2, p) * 9}) rotate(${wave(t, 1, p) * 2.2})`}><path d="M-420 -76C-400 -20 -330 24 -180 34H190C330 22 400 -30 424 -110L404 -112C380 -50 320 -22 200 -16H-190C-310 -20 -370 -40 -400 -84Z" fill="#22303c" /><path d="M-190 -16H200L190 4H-180Z" fill={c} /><path d="M414 -112q-4 -40 20 -56l-4 20l18 0l-14 14l16 6l-20 10z" fill="#c9ced2" /><path d="M-420 -76q-18 -18 -8 -40l16 34z" fill="#c9a04a" /><path d="M-90 -18Q-84 -84 -20 -84Q40 -84 44 -18Z" fill={c} /><path d="M-70 -24Q-60 -66 -20 -66Q20 -66 26 -24Z" fill="#fff" opacity={0.2} /><path d="M100 -18q0 -36 40 -36t40 36z" fill={c} /></g>;
/** Gondola bertambat terangguk di terusan tenang dengan pantulan bangunan, cat air. */
export const N0692GondolaCanal: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#f3d5bf'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs>{['#fff', '#e9a98c', '#8fb8b8'].map((c, i) => <radialGradient key={i} id={'w' + i}><stop offset="0" stopColor={c} stopOpacity="0.35" /><stop offset="0.5" stopColor={c} stopOpacity="0.14" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient>)}<linearGradient id="k" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4f9a9c" stopOpacity="0.72" /><stop offset="1" stopColor="#2c6f7a" stopOpacity="0.96" /></linearGradient><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bcdce0" /><stop offset="1" stopColor="#fbe3cf" /></linearGradient></defs>
<rect width={W} height={H} fill="url(#s)" /><Hs t={t} f />{WA.map(([x, y, q, c], i) => <circle key={i} cx={x} cy={y} r={q} fill={`url(#w${c})`} />)}
<path d="M0 744H1920V780H0Z" fill="#cdb9a4" /><g transform="translate(0 1540) scale(1 -1)"><Hs t={t} /></g><rect y={776} width={W} height={304} fill="url(#k)" />
{Array.from({length: 40}, (_, i) => <path key={i} d={`M${(i * 311) % 2000 - 80 + wave(t, 2, i * 0.13) * 30} ${792 + i * 7.2}q${40 + (i % 4) * 14} -7 ${80 + (i % 4) * 28} 0`} stroke={i % 3 ? '#dff2ee' : '#f2cf98'} strokeWidth={3 + i * 0.07} fill="none" strokeLinecap="round" opacity={0.5 + 0.3 * wave(t, 3, i * 0.21)} />)}
{[300, 860, 1400, 1800].map((x, i) => <g key={x}><path d={`M${x} 980V${600 + (i % 2) * 24}`} stroke="#f7efe2" strokeWidth={24} /><path d={`M${x} 980V${600 + (i % 2) * 24}`} stroke={i % 2 ? '#3f6f9c' : '#c9485a'} strokeWidth={24} strokeDasharray="24 24" /><circle cx={x} cy={592 + (i % 2) * 24} r={19} fill="#d9a84a" /><ellipse cx={x} cy={982} rx={34 + wave(t, 2, i * 0.3) * 5} ry={8} fill="none" stroke="#dff2ee" strokeWidth={4} /></g>)}
<g transform="translate(560 900) scale(0.92)"><Gon t={t} p={0} c="#a83c50" /></g><g transform="translate(1330 960) scale(1.1)"><Gon t={t} p={0.35} c="#3f6f9c" /></g>
{[0, 1, 2].map((i) => <path key={i} transform={`translate(${md(i * 200 + t * 2200, 2200) - 200} ${110 + i * 40})`} d={`M-34 ${-8 - wave(t, 10, i * 0.3) * 14}Q-14 -12 0 0Q14 -12 34 ${-8 - wave(t, 10, i * 0.3) * 14}`} stroke="#5a4a58" strokeWidth={6} fill="none" strokeLinecap="round" />)}
      </svg>
    </AbsoluteFill>
  );
};
