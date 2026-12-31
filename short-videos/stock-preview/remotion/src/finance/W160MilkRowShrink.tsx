import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cat air: lima botol susu di ambang tingkap, setiap satu lebih kecil dan lebih kosong; paras susu surut dan berombak. */
const r = mulberry32(36), Y = 850;
const BL = Array.from({length: 13}, () => ({x: r() * W, y: r() * 760, s: 170 + r() * 260, k: Math.floor(r() * 3), p: r()})), SP = Array.from({length: 70}, () => ({x: r() * W, y: r() * H, s: 1 + r() ** 3 * 10, k: r()})), GR = Array.from({length: 260}, () => ({x: r() * W, y: r() * H, l: 8 + r() * 28}));
const B = [{x: 330, s: 1.12, f: 0.92}, {x: 690, s: 0.98, f: 0.76}, {x: 1010, s: 0.85, f: 0.6}, {x: 1290, s: 0.72, f: 0.45}, {x: 1530, s: 0.6, f: 0.28}];
const BOT = 'M-52 -500H52V-430C52 -386 112 -360 112 -286V-26Q112 0 86 0H-86Q-112 0 -112 -26V-286C-112 -360 -52 -386 -52 -430Z';
const FLW = Array.from({length: 7}, (_, i) => ({a: -52 + i * 17, l: 150 + (i % 3) * 44, p: i / 7}));

export const W160MilkRowShrink: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#fdfaf1'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>{[['b0', '#bfe0ee'], ['b1', '#ffe6a3'], ['b2', '#d6e4f5']].map(([i, c]) => <radialGradient key={i} id={i}><stop offset="0" stopColor={c} stopOpacity=".6" /><stop offset=".74" stopColor={c} stopOpacity=".36" /><stop offset=".88" stopColor={c} stopOpacity=".5" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient>)}<linearGradient id="mk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#dfeaf3" /><stop offset=".3" stopColor="#ffffff" /><stop offset=".75" stopColor="#f3f3ee" /><stop offset="1" stopColor="#c7d9e6" /></linearGradient><clipPath id="bt"><path d={BOT} /></clipPath></defs>
        <rect width={W} height={H} fill="#fdfaf1" />{BL.map((b, i) => <ellipse key={i} cx={b.x + wave(t, 1, b.p) * 16} cy={b.y} rx={b.s} ry={b.s * 0.72} fill={`url(#b${b.k})`} />)}
        {/* bingkai tingkap + cahaya */}
        <g opacity={0.85}><path d="M120 -10V700M960 -10V760M1800 -10V700M120 330H1800" stroke="#8fb4c8" strokeWidth={17} opacity={0.35} /><path d="M112 -10V700M952 -10V760M1792 -10V700M120 322H1800" stroke="#5f8ba3" strokeWidth={4} opacity={0.4} /></g>{[0, 1, 2].map((i) => <path key={i} d={`M${260 + i * 520 + wave(t, 1, i * 0.2) * 24} 0h170l-240 860h-250Z`} fill="#fff3c4" opacity={0.33} />)}
        <path d={`M-20 ${Y - 30}C400 ${Y - 44} 1300 ${Y - 24} 1940 ${Y - 36}V${Y + 80}C1300 ${Y + 90} 500 ${Y + 72} -20 ${Y + 84}Z`} fill="#e8c27c" opacity={0.72} /><path d={`M-20 ${Y + 76}C500 ${Y + 66} 1300 ${Y + 84} 1940 ${Y + 72}V1100H-20Z`} fill="#c98f4c" opacity={0.6} /><path d={`M-20 ${Y + 78}C500 ${Y + 68} 1300 ${Y + 86} 1940 ${Y + 74}M60 ${Y + 10}q200 -14 420 2M900 ${Y + 30}q260 14 520 -4`} stroke="#8a5a26" strokeWidth={4} fill="none" opacity={0.45} />
        {SP.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill={s.k > 0.5 ? '#8fc3dc' : '#f3c65a'} opacity={0.3} />)}
        {B.map((b, i) => { const f = b.f + 0.1 * wave(t, 1, -i * 0.12 + 0.25), h = 470 * f, ly = -h, sl = wave(t, 3, i * 0.17) * 8; return <g key={i} transform={`translate(${b.x} ${Y}) scale(${b.s})`}>
          <ellipse cx={60} cy={6} rx={190} ry={24} fill="#6b7f9c" opacity={0.32} /><path d={BOT} fill="#bfe0ee" opacity={0.4} />
          <g clipPath="url(#bt)"><path d={`M-120 ${ly + sl}C-60 ${ly + sl - 12} 40 ${ly - sl + 12} 120 ${ly - sl}V10H-120Z`} fill="url(#mk)" /><path d={`M-120 ${ly + sl}C-60 ${ly + sl - 12} 40 ${ly - sl + 12} 120 ${ly - sl}`} stroke="#9fbfd2" strokeWidth={5} fill="none" /><path d={`M-120 ${ly + sl + 16}C-60 ${ly + sl + 4} 40 ${ly - sl + 28} 120 ${ly - sl + 16}`} stroke="#fff" strokeWidth={11} fill="none" opacity={0.9} /><path d="M60 -300C84 -200 82 -100 74 0H112V-300Z" fill="#8fb4c8" opacity={0.28} /><path d={`M-112 ${-470 * b.f - 40}H112`} stroke="#ef8a4a" strokeWidth={0} /></g>
          <path d={BOT} fill="none" stroke="#4f86a3" strokeWidth={6} opacity={0.75} strokeLinejoin="round" /><path d={BOT} fill="none" stroke="#4f86a3" strokeWidth={15} opacity={0.14} /><path d="M-84 -280V-60M-84 -36V-26" stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.9} /><path d="M-62 -506C-62 -530 62 -530 62 -506V-470H-62Z" fill="#f3b53a" opacity={0.9} /><path d="M-62 -506C-62 -530 62 -530 62 -506V-470H-62ZM-40 -500V-476M-14 -504V-476M14 -504V-476M40 -500V-476" fill="none" stroke="#b77a14" strokeWidth={4} opacity={0.7} />
          <path d="M-46 -190C-46 -232 46 -232 46 -190S-46 -148 -46 -190Z" fill="none" stroke="#6f9fc4" strokeWidth={6} opacity={0.6} /><path d="M0 -216C14 -196 18 -188 18 -180A18 18 0 0 1 -18 -180C-18 -188 -14 -196 0 -216Z" fill="#6f9fc4" opacity={0.55} />
          {i < 4 && null}</g>; })}
        {/* pasu bunga kuning */}
        <g transform={`translate(1760 ${Y})`}><ellipse cx={24} cy={8} rx={96} ry={16} fill="#6b7f9c" opacity={0.3} />{FLW.map((f, i) => { const a = f.a + wave(t, 1, f.p) * 3; return <g key={i} transform={`translate(0 -110) rotate(${a})`}><path d={`M0 0Q8 ${-f.l / 2} 0 ${-f.l}`} stroke="#6c9a4a" strokeWidth={7} fill="none" opacity={0.8} />{[0, 1, 2, 3, 4].map((k) => <ellipse key={k} cx={Math.cos((k / 5) * TAU) * 17} cy={-f.l + Math.sin((k / 5) * TAU) * 17} rx={15} ry={12} fill="#f8cb45" opacity={0.85} />)}<circle cy={-f.l} r={9} fill="#c9791f" /></g>; })}<path d="M-54 -120H54L42 -8Q40 0 30 0H-30Q-40 0 -42 -8Z" fill="#7fb0d6" opacity={0.85} /><path d="M-54 -120H54L42 -8Q40 0 30 0H-30Q-40 0 -42 -8Z" fill="none" stroke="#3f6f99" strokeWidth={5} opacity={0.7} /><path d="M-48 -84Q0 -70 49 -84" stroke="#fff" strokeWidth={8} fill="none" opacity={0.8} /></g>
        {GR.map((g, i) => <path key={i} d={`M${g.x} ${g.y}h${g.l}`} stroke="#8a7a55" strokeWidth={1.4} opacity={0.05} />)}
      </svg>
    </AbsoluteFill>
  );
};
