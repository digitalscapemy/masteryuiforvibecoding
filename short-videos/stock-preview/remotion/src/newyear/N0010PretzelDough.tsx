import React from 'react';
import {AbsoluteFill} from 'remotion';
import {mulberry32, useT, wave} from '../lib';
import {Dig, Svg, word} from './kit0104';
/** Doh pretzel berpintal bentuk 2028, mengembang dan garam melompat; rupa tanah liat. */
const G = word({y: 265, h: 405, font: 'round', gap: 58}), R1 = mulberry32(31);
const SALT = G.flatMap((g) => g.pts(17).filter(() => R1() > 0.35).map((p) => { const k = (R1() - 0.5) * 50; return {x: p.x - Math.sin(p.a) * k - 6, y: p.y + Math.cos(p.a) * k - 10, r: R1() * 90, s: 6 + R1() * 6, ph: p.x / 1900 + R1() * 0.06}; }));
export const N0010PretzelDough: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(160deg,#3f7fb0,#2b5f92)'}}>
      <Svg>
        <defs><linearGradient id="pp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fbf3e2" /><stop offset="1" stopColor="#eadfc6" /></linearGradient></defs>
        {Array.from({length: 60}, (_, i) => <circle key={i} cx={(i * 211) % 1920} cy={(i * 397) % 1080} r={18 + (i % 4) * 9} fill="#fff" opacity={0.045} />)}
        <path d="M120 110Q960 78 1806 118Q1838 520 1800 872Q960 905 130 868Q92 500 120 110Z" fill="#153d63" opacity={0.45} transform="translate(14 22)" />
        <path d="M120 110Q960 78 1806 118Q1838 520 1800 872Q960 905 130 868Q92 500 120 110Z" fill="url(#pp)" />
        <path d="M150 240Q900 200 1780 260M170 700Q960 760 1770 690M520 100Q560 480 500 880M1380 100Q1330 500 1410 880" stroke="#d6c8a8" strokeWidth={4} fill="none" opacity={0.6} />
        {G.map((g) => { const e = 1 + 0.045 * wave(t, 1, -g.i * 0.14), w = (x: number) => x * e; const P = g.pts(44); return (
          <g key={g.i}>
            <Dig g={[g]} w={w(106)} c="#a8906a" dx={12} dy={20} opacity={0.5} /><Dig g={[g]} w={w(104)} c="#5d2a0e" /><Dig g={[g]} w={w(96)} c="#8b4515" /><Dig g={[g]} w={w(80)} c="#a95a1d" dx={-3} dy={-4} /><Dig g={[g]} w={w(58)} c="#c27428" dx={-6} dy={-9} />
            {P.slice(1, -1).map((p, i) => <path key={i} d="M-16 -44C6 -26 10 22 -8 46" transform={`translate(${p.x} ${p.y}) rotate(${(p.a * 180) / Math.PI}) scale(${e})`} stroke="#6d3510" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.75} />)}
            <Dig g={[g]} w={w(20)} c="#e3a258" dx={-15} dy={-20} opacity={0.75} strokeDasharray="70 60" /><Dig g={[g]} w={w(7)} c="#ffe0ae" dx={-17} dy={-25} opacity={0.85} strokeDasharray="38 92" strokeDashoffset={-14} />
          </g>); })}
        {SALT.map((s, i) => { const j = Math.max(0, wave(t, 2, -s.ph)) ** 2 * 26; return <g key={i} transform={`translate(${s.x} ${s.y - j}) rotate(${s.r + j * 3})`}><rect x={-s.s / 2 + 2} y={-s.s / 2 + 3 + j * 0.5} width={s.s} height={s.s} fill="#4a1f08" opacity={0.45} /><rect x={-s.s / 2} y={-s.s / 2} width={s.s} height={s.s} rx={1.6} fill="#fffdf6" /><rect x={-s.s / 2} y={s.s * 0.1} width={s.s} height={s.s * 0.4} rx={1.4} fill="#cfd6dd" /></g>; })}
        {[[200, 960, 0.2], [1660, 975, -0.15]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a * 60 + wave(t, 1, i * 0.5) * 4})`}>{[-70, -35, 0, 35, 70].map((q, j) => <ellipse key={j} cx={q * 1.5} cy={j % 2 ? 14 : -14} rx={40} ry={20} transform={`rotate(${j % 2 ? 28 : -28} ${q * 1.5} ${j % 2 ? 14 : -14})`} fill={j % 2 ? '#e9b44c' : '#f6cc6e'} stroke="#a86f1f" strokeWidth={4} />)}</g>)}
      </Svg>
    </AbsoluteFill>
  );
};
