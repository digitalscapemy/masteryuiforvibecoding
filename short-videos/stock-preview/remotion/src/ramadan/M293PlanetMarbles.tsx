import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Dulang kayu beralur sepusat dari atas: guli kaca berpusar mengelilingi guli mentari di atas baldu ungu. */
const CX = 680, CY = 540;
const M = [
  {r: 122, n: 4, p: 0.1, s: 25, c: ['#ffd9c2', '#d9785a', '#5a1f14']}, {r: 186, n: 3, p: 0.62, s: 32, c: ['#fff3c4', '#eab24a', '#6e3f08']}, {r: 256, n: 2, p: 0.3, s: 35, c: ['#c4f4ff', '#2a8fd0', '#062a5a']},
  {r: 326, n: 2, p: 0.86, s: 29, c: ['#ffc4a8', '#d8432e', '#4a0d0a']}, {r: 402, n: 1, p: 0.45, s: 46, c: ['#fff0dc', '#d99a6a', '#532c14']},
];
const rn = mulberry32(17);
const NAP = Array.from({length: 520}, () => ({x: rn() * W, y: rn() * H, l: 8 + rn() * 26, a: rn() * 50 - 25, o: 0.04 + rn() * 0.1, c: rn() > 0.5}));
const SEQ = Array.from({length: 46}, () => ({x: 1180 + rn() * 720, y: rn() * H, s: 5 + rn() * 11, p: rn(), k: 1 + Math.floor(rn() * 3)}));
const GR = Array.from({length: 34}, (_, i) => ({y: CY - 470 + i * 28.5, b: (rn() - 0.5) * 26, w: 1.5 + rn() * 4, o: 0.15 + rn() * 0.25}));

export const M293PlanetMarbles: React.FC = () => {
  const t = useT();
  const Marble: React.FC<{x: number; y: number; s: number; c: string[]; id: string; rot: number; k: number}> = ({x, y, s, c, id, rot, k}) => (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx={s * 0.42} cy={s * 0.52} rx={s * 1.12} ry={s * 1.0} fill="url(#ds)" /><ellipse cx={s * 0.62} cy={s * 0.72} rx={s * 0.62} ry={s * 0.44} fill={c[1]} opacity={0.5} transform={`rotate(45 ${s * 0.62} ${s * 0.72})`} />
      <circle r={s} fill={`url(#${id})`} />
      <g clipPath={`circle(${s * 0.97}px)`}><g transform={`rotate(${rot})`}>{[0, 1, 2].map((i) => <path key={i} transform={`rotate(${i * 120})`} d={`M0 ${-s * 1.05}C${s * 0.8} ${-s * 0.5} ${-s * 0.5} ${-s * 0.1} 0 0C${s * 0.15} ${-s * 0.2} ${s * 0.95} ${-s * 0.4} ${s * 0.35} ${-s * 1.05}Z`} fill={i === k % 3 ? '#fff' : c[0]} opacity={i === k % 3 ? 0.75 : 0.45} />)}<circle cx={s * 0.3} cy={s * 0.3} r={s * 0.07} fill="#fff" opacity={0.7} /><circle cx={-s * 0.4} cy={s * 0.2} r={s * 0.05} fill="#fff" opacity={0.7} /></g></g>
      <circle r={s} fill="url(#gz)" /><path d={`M${s * 0.3} ${s * 0.82}A${s * 0.88} ${s * 0.88} 0 0 0 ${s * 0.84} ${s * 0.26}`} stroke="#fff" strokeWidth={s * 0.1} fill="none" strokeLinecap="round" opacity={0.45} /><ellipse cx={-s * 0.36} cy={-s * 0.44} rx={s * 0.27} ry={s * 0.15} transform={`rotate(-42 ${-s * 0.36} ${-s * 0.44})`} fill="#fff" opacity={0.92} />
    </g>);
  return (
    <AbsoluteFill style={{background: '#2a1240'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="vb" cx="0.35" cy="0.4" r="0.95"><stop offset="0" stopColor="#6a3a96" /><stop offset="0.6" stopColor="#3f1c63" /><stop offset="1" stopColor="#1a0a2c" /></radialGradient>
          <linearGradient id="wd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f2cc96" /><stop offset="0.5" stopColor="#d49f62" /><stop offset="1" stopColor="#9a6432" /></linearGradient>
          <linearGradient id="gv" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5f3414" /><stop offset="0.5" stopColor="#a56c38" /><stop offset="1" stopColor="#f0c890" /></linearGradient>
          <radialGradient id="ds"><stop offset="0.3" stopColor="#1f0c04" stopOpacity="0.7" /><stop offset="1" stopColor="#1f0c04" stopOpacity="0" /></radialGradient>
          <radialGradient id="gz" cx="0.38" cy="0.32" r="0.75"><stop offset="0" stopColor="#fff" stopOpacity="0.3" /><stop offset="0.6" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.45" /></radialGradient>
          {M.map((m, i) => <radialGradient key={i} id={`m${i}`} cx="0.64" cy="0.68" r="0.85"><stop offset="0" stopColor={m.c[0]} /><stop offset="0.45" stopColor={m.c[1]} /><stop offset="1" stopColor={m.c[2]} /></radialGradient>)}
          <radialGradient id="sn" cx="0.6" cy="0.64" r="0.85"><stop offset="0" stopColor="#fffbe0" /><stop offset="0.4" stopColor="#ffc93e" /><stop offset="1" stopColor="#c4540e" /></radialGradient>
          <radialGradient id="hl"><stop offset="0" stopColor="#ffdf8a" stopOpacity="0.75" /><stop offset="1" stopColor="#ffdf8a" stopOpacity="0" /></radialGradient>
          <clipPath id="tr"><circle cx={CX} cy={CY} r={478} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#vb)" />{NAP.map((n, i) => <path key={i} transform={`translate(${n.x} ${n.y}) rotate(${n.a})`} d={`M0 0q${n.l / 2} -3 ${n.l} 0`} stroke={n.c ? '#b98ae0' : '#12051f'} strokeWidth={2} fill="none" opacity={n.o} />)}
        {/* manik bintang bertaburan */}
        {SEQ.map((q, i) => { const s = q.s * (0.8 + 0.3 * wave(t, q.k, q.p)); return <g key={i} transform={`translate(${q.x} ${q.y}) rotate(${q.p * 90})`}><path d={`M3 ${-s + 4}L${s * 0.3 + 3} ${-s * 0.3 + 4}L${s + 3} 4L${s * 0.3 + 3} ${s * 0.3 + 4}L3 ${s + 4}L${-s * 0.3 + 3} ${s * 0.3 + 4}L${-s + 3} 4L${-s * 0.3 + 3} ${-s * 0.3 + 4}Z`} fill="#0f0418" opacity={0.4} /><path d={`M0 ${-s}L${s * 0.3} ${-s * 0.3}L${s} 0L${s * 0.3} ${s * 0.3}L0 ${s}L${-s * 0.3} ${s * 0.3}L${-s} 0L${-s * 0.3} ${-s * 0.3}Z`} fill={i % 3 ? '#f0c76a' : '#e6d3ff'} /></g>; })}
        {/* dulang */}
        <circle cx={CX + 20} cy={CY + 26} r={492} fill="#0d0316" opacity={0.45} /><circle cx={CX + 9} cy={CY + 12} r={488} fill="#0d0316" opacity={0.5} /><circle cx={CX} cy={CY} r={484} fill="#7a4a20" /><circle cx={CX} cy={CY} r={478} fill="url(#wd)" />
        <g clipPath="url(#tr)">{GR.map((g, i) => <path key={i} d={`M${CX - 490} ${g.y}C${CX - 200} ${g.y + g.b} ${CX + 160} ${g.y - g.b} ${CX + 490} ${g.y + g.b * 0.6}`} stroke="#7f4d20" strokeWidth={g.w} fill="none" opacity={g.o} />)}</g>
        <circle cx={CX} cy={CY} r={466} fill="none" stroke="#fff0cf" strokeWidth={3} opacity={0.5} />
        {M.map((m, i) => <g key={i}><circle cx={CX} cy={CY} r={m.r} fill="none" stroke="url(#gv)" strokeWidth={m.s * 1.18} /><circle cx={CX} cy={CY} r={m.r} fill="none" stroke="#7a4820" strokeWidth={m.s * 0.55} opacity={0.35} /></g>)}
        {/* ukiran bintang antara alur dan tepi */}
        {Array.from({length: 24}, (_, i) => <path key={i} transform={`rotate(${i * 15} ${CX} ${CY}) translate(${CX} ${CY - 449})`} d="M0 -13L4 -4L13 0L4 4L0 13L-4 4L-13 0L-4 -4Z" fill="#7f4d20" />)}
        <circle cx={CX} cy={CY} r={82} fill="#8a5424" /><circle cx={CX} cy={CY} r={260} fill="url(#hl)" opacity={0.5 + 0.08 * wave(t, 2)} />
        {Array.from({length: 12}, (_, i) => <path key={i} transform={`rotate(${i * 30} ${CX} ${CY})`} d={`M${CX - 8} ${CY - 66}L${CX} ${CY - 84}L${CX + 8} ${CY - 66}Z`} fill="#f0c76a" />)}
        <Marble x={CX} y={CY} s={60} c={['#fff6c8', '#ffb52e', '#c4540e']} id="sn" rot={t * 360} k={1} />
        {M.map((m, i) => { const a = TAU * (m.n * t + m.p); return <Marble key={i} x={CX + m.r * Math.cos(a)} y={CY + m.r * Math.sin(a)} s={m.s} c={m.c} id={`m${i}`} rot={t * 360 * (m.n + 2)} k={i} />; })}
        {/* guli simpanan dalam uncang */}
        <g transform="translate(1660 860)"><ellipse cx={14} cy={30} rx={210} ry={120} fill="#0d0316" opacity={0.45} /><path d="M-190 10C-200 -80 -100 -140 10 -130C120 -140 210 -70 196 20C190 100 90 140 0 134C-100 140 -184 90 -190 10Z" fill="#2f8f8a" /><path d="M-160 0C-160 -70 -80 -108 8 -102C100 -108 170 -56 160 14C150 74 70 100 0 96C-90 100 -154 64 -160 0Z" fill="#14504f" />{Array.from({length: 18}, (_, i) => { const a = (i / 18) * TAU; return <path key={i} d={`M${165 * Math.cos(a)} ${2 + 104 * Math.sin(a)}L${188 * Math.cos(a)} ${2 + 126 * Math.sin(a)}`} stroke="#8fe0d6" strokeWidth={4} opacity={0.6} />; })}</g>
        {[[1590, 840, 40, 2], [1680, 812, 36, 0], [1740, 880, 42, 3], [1640, 906, 34, 4], [1560, 900, 28, 1]].map(([x, y, s, k], i) => <Marble key={i} x={x} y={y} s={s} c={M[k].c} id={`m${k}`} rot={i * 50 + wave(t, 1, i * 0.2) * 14} k={i} />)}
      </svg>
    </AbsoluteFill>
  );
};
