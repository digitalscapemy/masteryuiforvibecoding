import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Mekanisme kunci masa peti besi: gear loyang berputar, escapement berdetik dan roda imbang berayun. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const gear = (n: number, R: number, h: number) => { let s = ''; for (let i = 0; i < n; i++) { const a = i / n * TAU, w = TAU / n; [[0, R - h], [0.18, R], [0.42, R], [0.6, R - h]].forEach(([k, r], q) => { const b = a + w * k; s += `${i || q ? 'L' : 'M'}${(Math.cos(b) * r).toFixed(1)} ${(Math.sin(b) * r).toFixed(1)}`; }); } return s + 'Z'; };
const Gear: React.FC<{x: number; y: number; n: number; R: number; a: number; sp: number; c?: string}> = ({x, y, n, R, a, sp, c = 'br'}) => { const ri = R - 44, hub = R * 0.24; return <g transform={`translate(${x} ${y})`}><g transform={`translate(8 14) rotate(${a})`} opacity={0.45}><path d={gear(n, R, 17)} fill="#0c0f0b" /></g><g transform={`rotate(${a})`}>
  <path d={`${gear(n, R, 17)}M${ri} 0A${ri} ${ri} 0 1 0 ${-ri} 0A${ri} ${ri} 0 1 0 ${ri} 0Z`} fillRule="evenodd" fill={`url(#${c})`} stroke="#5e4212" strokeWidth={2.5} />{seq(sp).map((i) => <path key={i} transform={`rotate(${i * 360 / sp})`} d={`M${hub * 0.7} -13L${ri + 4} -8V8L${hub * 0.7} 13Z`} fill={`url(#${c})`} stroke="#5e4212" strokeWidth={2} />)}
  </g><circle r={ri} fill="none" stroke="#fff0b8" strokeWidth={3} opacity={0.55} /><circle r={hub} fill={`url(#${c})`} stroke="#5e4212" strokeWidth={3} /><circle r={hub * 0.5} fill="#c9283a" /><circle cx={-hub * 0.14} cy={-hub * 0.16} r={hub * 0.18} fill="#ffb3b8" /></g>; };

export const W233TimeLock: React.FC = () => {
  const t = useT();
  const TK = 40, q = t * TK, tick = Math.floor(q) + ss(0, 0.3, fr(q)), A = tick * 6 , bal = wave(t, 10) * 150;
  return (
    <AbsoluteFill style={{background: '#5f7566'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('pl', 2, '#93a996', '#647a6a .5', '#3f5246')}{L('br', 2, '#fff0b0', '#d9a840 .4', '#a9761f .7', '#f0cf7a')}{L('st', 2, '#ffffff', '#a9b4b8 .45', '#66727a .7', '#dfe6ea')}{G('vg', '#10180f .5 0', '#10180f 1 .65')}<pattern id="pg" width={76} height={76} patternUnits="userSpaceOnUse"><circle cx={38} cy={38} r={34} fill="none" stroke="#fff" strokeWidth={2} opacity={0.12} /><circle cx={0} cy={0} r={34} fill="none" stroke="#24332a" strokeWidth={2} opacity={0.16} /></pattern>
        </defs>
        <rect width={W} height={H} fill="url(#pl)" /><rect width={W} height={H} fill="url(#pg)" />
        <rect x={30} y={30} width={W - 60} height={H - 60} rx={30} fill="none" stroke="#2c3b31" strokeWidth={8} /><rect x={36} y={37} width={W - 72} height={H - 72} rx={26} fill="none" stroke="#c9d9c9" strokeWidth={3} opacity={0.6} />
        {[[90, 90], [1830, 90], [90, 990], [1830, 990], [760, 90], [760, 990]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${i * 41})`}><circle r={21} fill="url(#st)" stroke="#2c3b31" strokeWidth={4} /><path d="M-14 0H14" stroke="#2c3b31" strokeWidth={6} /></g>)}
        <Gear x={1330} y={430} n={60} R={300} a={A} sp={6} /><Gear x={1000} y={700} n={30} R={158} a={-A * 2 + 3} sp={6} c="st" />
        <Gear x={1690} y={300} n={24} R={128} a={-A * 2.5 + 8} sp={6} /><Gear x={1640} y={740} n={30} R={158} a={-A * 2 - 3} sp={6} />
        <Gear x={820} y={830} n={20} R={106} a={A * 3 + 9} sp={4} />
        <path d="M1120 960Q1120 760 1330 760T1540 960Z" fill="#2c3b31" opacity={0.4} transform="translate(10 14)" /><circle cx={1330} cy={870} r={170} fill="none" stroke="#24332a" strokeWidth={8} opacity={0.35} transform="translate(8 14)" />
        <g transform={`translate(1330 870) rotate(${bal})`}><circle r={158} fill="none" stroke="url(#br)" strokeWidth={26} /><circle r={158} fill="none" stroke="#fff0b8" strokeWidth={3} />{[0, 90].map((a) => <path key={a} d="M-150 -8H150V8H-150Z" transform={`rotate(${a})`} fill="url(#br)" stroke="#5e4212" strokeWidth={2} />)}{seq(12).map((i) => <circle key={i} cx={Math.cos(i * TAU / 12) * 158} cy={Math.sin(i * TAU / 12) * 158} r={9} fill="url(#st)" stroke="#5e4212" strokeWidth={2} />)}</g>
        <path d={(() => { let s = 'M1330 870'; const k = 1 + wave(t, 10) * 0.12; for (let i = 0; i <= 150; i++) { const a = i / 150 * TAU * 4.5 + bal * 0.0174 * (1 - i / 150), r = (14 + i * 0.62) * (1 + (k - 1) * Math.sin(i / 150 * Math.PI)); s += `L${(1330 + Math.cos(a) * r).toFixed(1)} ${(870 + Math.sin(a) * r).toFixed(1)}`; } return s; })()} stroke="#2f5fa8" strokeWidth={4.5} fill="none" /><circle cx={1330} cy={870} r={22} fill="url(#st)" stroke="#2c3b31" strokeWidth={4} /><circle cx={1330} cy={870} r={10} fill="#c9283a" />
        <g transform={`translate(1330 700) rotate(${wave(t, 10, 0.05) * 11})`}><path d="M-14 0L-100 -66L-88 -92L-46 -46H46L88 -92L100 -66L14 0L6 60H-6Z" fill="url(#st)" stroke="#2c3b31" strokeWidth={4} /><circle r={13} fill="#c9283a" /></g>
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
