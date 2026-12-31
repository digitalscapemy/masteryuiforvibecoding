import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };

/** Barisan tong oksigen di bilik simpanan: jarum tolok bergerak, kilauan cahaya menyapu keluli. */
const TK = [[260, 0.86, '#2f8f6b'], [540, 0.94, '#e9eef0'], [850, 1.06, '#2f8f6b'], [1180, 1, '#4a7fa8'], [1480, 0.9, '#e9eef0'], [1740, 0.8, '#2f8f6b']] as [number, number, string][];
export const D057OxygenRow: React.FC = () => {
  const t = useT();
  return (
    <Sv bg="#263238">
      <defs><G id="wl" v s="0 #53656c, .7 #37474e, 1 #232e34" /><G id="fl" v s="0 #5b6b70, 1 #20292e" />{TK.map(([, , c], i) => <G key={i} id={`t${i}`} s={`0 ${mix(c, '#0a1418', 0.72)}, .16 ${mix(c, '#0a1418', 0.25)}, .3 ${mix(c, '#ffffff', 0.62)}, .42 ${c}, .75 ${mix(c, '#0a1418', 0.45)}, .93 ${mix(c, '#0a1418', 0.7)}, 1 ${mix(c, '#ffffff', 0.1)}`} />)}<G id="br" s="0 #6b4a16, .3 #ffe39a, .6 #c9942f, 1 #5b3c10" /><G id="mt" s="0 #58666e, .3 #f4f8fa, .6 #a3b0b7, 1 #48555c" /><R id="sp" cx={0.5} cy={0} r={0.9} s="0 #e8fff4 .5, 1 #e8fff4 0" /><R id="fc" cx={0.4} cy={0.35} r={0.8} s="0 #fff, .8 #e6ecec, 1 #b5c0c2" /><R id="sh" s="0 #0a1013 .7, 1 #0a1013 0" /><G id="gl" s="0 #fff 0, .5 #fff .5, 1 #fff 0" /></defs>
      <rect width={W} height={H} fill="url(#wl)" />{N(9).map((j) => N(14).map((i) => <rect key={`${i}${j}`} x={i * 152 - (j % 2) * 76} y={j * 96} width={148} height={92} rx={3} fill="#fff" opacity={0.018 + ((i * 7 + j * 3) % 5) * 0.007} />))}
      <rect width={W} height={H} fill="url(#sp)" /><rect y={890} width={W} height={190} fill="url(#fl)" /><path d="M0 890H1920" stroke="#7e9095" strokeWidth={3} opacity={0.6} />
      {TK.map(([x, s], i) => { const nd = -50 + 64 * (0.5 + 0.5 * wave(t, 1 + (i % 2), i * 0.23)) + 3 * wave(t, 6, i / 6), gx = mod(t * 2 - x / 1900) * 700 - 350; return (
        <g key={i} transform={`translate(${x} 960) scale(${s})`}><ellipse cx={26} cy={2} rx={170} ry={26} fill="url(#sh)" />
          <clipPath id={`k${i}`}><path d="M-112 -10V-480Q-112 -590 -40 -606H40Q112 -590 112 -480V-10Q112 6 90 6H-90Q-112 6 -112 -10Z" /></clipPath><path d="M-112 -10V-480Q-112 -590 -40 -606H40Q112 -590 112 -480V-10Q112 6 90 6H-90Q-112 6 -112 -10Z" fill={`url(#t${i})`} />
          <g clipPath={`url(#k${i})`}><rect x={-112} y={-470} width={224} height={34} fill="#fff" opacity={0.85} /><rect x={-112} y={-150} width={224} height={12} fill="#fff" opacity={0.35} /><rect x={gx - 60} y={-620} width={120} height={640} fill="url(#gl)" opacity={0.55} transform="skewX(-10)" /></g>
          <rect x={-62} y={-390} width={124} height={156} rx={16} fill="#f7fbfa" opacity={0.94} /><g fill="#2f8f6b"><circle cx={-20} cy={-326} r={22} /><circle cx={20} cy={-326} r={22} /></g><circle cx={-20} cy={-326} r={9} fill="#fff" opacity={0.8} /><circle cx={20} cy={-326} r={9} fill="#fff" opacity={0.8} /><path d="M-40 -276H40M-40 -258H16" stroke="#9fb0b2" strokeWidth={7} strokeLinecap="round" />
          <rect x={-34} y={-640} width={68} height={42} rx={7} fill="url(#br)" /><rect x={-20} y={-700} width={40} height={66} fill="url(#br)" /><rect x={-46} y={-722} width={92} height={28} rx={11} fill="#2b373d" />{N(6).map((q) => <rect key={q} x={-40 + q * 15} y={-720} width={6} height={24} rx={3} fill="#5b6b73" />)}<rect x={14} y={-684} width={70} height={24} rx={7} fill="url(#mt)" />
          <g transform="translate(104 -706)"><circle r={54} fill="url(#mt)" /><circle r={45} fill="url(#fc)" /><path d="M-26 20A33 33 0 0 1 -22 -24" stroke="#e0523f" strokeWidth={7} fill="none" /><path d="M-22 -24A33 33 0 0 1 26 20" stroke="#2f8f6b" strokeWidth={7} fill="none" />{N(9).map((q) => <path key={q} transform={`rotate(${-130 + q * 32.5})`} d="M0 -41v8" stroke="#26343a" strokeWidth={3} />)}<g transform={`rotate(${nd})`}><path d="M-4 10L0 -34L4 10Z" fill="#e0523f" /></g><circle r={6} fill="#26343a" /></g>
          <path d={`M84 -672Q140 -640 ${150 + 5 * wave(t, 2, i / 6)} -540T${132 + 7 * wave(t, 2, i / 6 + 0.2)} -300`} stroke="#8fd8b8" strokeWidth={8} fill="none" opacity={0.75} strokeLinecap="round" /></g>); })}
      <path d="M0 640H1920" stroke="#1a2328" strokeWidth={15} opacity={0.55} transform="translate(0 7)" />{N(64).map((i) => <ellipse key={i} cx={i * 31} cy={636 + 5 * Math.sin(i * 0.55)} rx={19} ry={9} fill="none" stroke={i % 2 ? '#c9d3d7' : '#8b999f'} strokeWidth={5} />)}
    </Sv>
  );
};
