import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;

/** Ambulans tanah liat melantun atas bukit; bentuk gemuk, cahaya lembut, kesan cap jari. */
export const D027ClayAmbulance: React.FC = () => {
  const t = useT(), c = mod(t * 8), hop = Math.abs(Math.sin(Math.PI * c)), sq = 1 - 0.09 * Math.pow(1 - hop, 6), st = t;
  const hill = (y: number, a: number, k: number, ph: number, wl: number) => { let d = `M0 ${H}`; for (let x = 0; x <= W; x += 24) d += `L${x} ${(y + a * Math.sin(TAU * (x / wl + k * st + ph))).toFixed(1)}`; return d + `L${W} ${H}Z`; };
  const Blob: React.FC<{x: number; y: number; r: number; f: string; ry?: number}> = ({x, y, r, f, ry}) => <g><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#${f})`} /><ellipse cx={x - r * 0.3} cy={y - (ry ?? r) * 0.42} rx={r * 0.34} ry={(ry ?? r) * 0.2} fill="#fff" opacity={0.35} transform={`rotate(-20 ${x} ${y})`} /></g>;
  const Pr: React.FC<{x: number; y: number}> = ({x, y}) => <g transform={`translate(${x} ${y}) rotate(-25)`} opacity={0.08} fill="none" stroke="#5a3a4a" strokeWidth={2.2}>{[6, 12, 18].map((r) => <ellipse key={r} rx={r} ry={r * 1.3} />)}</g>;
  return (
    <Sv bg="#bfe6ec">
      <defs><G id="sky" v s="0 #9fd8e6, 1 #fbe8dc" /><R id="wh" cx={0.35} cy={0.28} r={0.85} s="0 #fff, .55 #fbf0ea, 1 #cdaeb6" /><R id="cl" cx={0.4} cy={0.25} r={0.8} s="0 #fff, .6 #fbeef0, 1 #d3bfd4" /><R id="tl" cx={0.35} cy={0.28} r={0.85} s="0 #7fe0c0, .6 #3fb893, 1 #1f7a66" /><R id="gr" cx={0.38} cy={0.3} r={0.8} s="0 #7a7f92, .6 #4c5166, 1 #2a2d40" /><R id="ye" cx={0.35} cy={0.3} r={0.8} s="0 #ffeaa0, .6 #f9c852, 1 #cf8b2c" /><R id="bl" cx={0.35} cy={0.3} r={0.8} s="0 #c4ecff, .6 #5fb2ee, 1 #2f70b8" /><G id="h1" v s="0 #bfe39a, 1 #7dbb7a" /><G id="h2" v s="0 #8fd08a, 1 #4d9f72" /><G id="h3" v s="0 #f7b5a4, 1 #d97f8a" /><R id="sh" s="0 #2d5a44 .55, 1 #2d5a44 0" /></defs>
      <rect width={W} height={H} fill="url(#sky)" /><Blob x={1560} y={230} r={105} f="ye" />{N(10).map((i) => { const a = (i / 10) * TAU + t * (TAU / 10) * 2; return <Blob key={i} x={1560 + Math.cos(a) * 160} y={230 + Math.sin(a) * 160} r={19} f="ye" />; })}
      {[[200, 200, 1.1], [1000, 150, 0.85], [1800, 330, 1], [2300, 220, 0.8]].map(([x, y, s], i) => { const xx = mod(x / 2700 - st) * 2700 - 350; return <g key={i} transform={`translate(${xx} ${y + 8 * wave(st, 2, i / 4)}) scale(${s})`}><Blob x={-90} y={12} r={62} f="cl" /><Blob x={96} y={14} r={58} f="cl" /><Blob x={-20} y={-26} r={84} f="cl" /><Blob x={54} y={-8} r={70} f="cl" /><ellipse cx={0} cy={40} rx={140} ry={36} fill="url(#cl)" /></g>; })}
      <path d={hill(720, 60, 1, 0.1, 960)} fill="url(#h1)" />
      {N(8).map((i) => { const x = mod(i / 8 - st) * 2160 - 120, y = 720 + 60 * Math.sin(TAU * (x / 960 + st + 0.1)); return <g key={i} transform={`translate(${x} ${y}) scale(${0.8 + (i % 3) * 0.2})`}><rect x={-13} y={-60} width={26} height={76} rx={12} fill="#b5795c" /><Blob x={0} y={-104} r={58} f="tl" /><Pr x={16} y={-100} /></g>; })}
      <path d={hill(850, 26, 2, 0.4, 960)} fill="url(#h2)" />
      <ellipse cx={940} cy={868} rx={400 - 60 * hop} ry={34} fill="url(#sh)" />
      <g transform={`translate(940 ${864 - hop * 92}) rotate(${5 * Math.sin(TAU * c)}) scale(${2 - sq} ${sq})`}>
        <path d="M-330 -70Q-350 -340 -270 -360Q-60 -384 90 -356Q150 -346 190 -240Q330 -226 342 -150Q350 -70 320 -56Q0 -34 -310 -52Q-328 -54 -330 -70Z" fill="url(#wh)" /><path d="M-334 -150Q0 -128 343 -146Q346 -110 338 -92Q0 -74 -333 -98Z" fill="url(#tl)" /><Pr x={-250} y={-300} /><Pr x={250} y={-190} /><Pr x={40} y={-60} />
        <path d="M52 -316Q104 -322 128 -290Q150 -258 154 -226Q120 -208 56 -214Q40 -216 40 -232V-300Q40 -314 52 -316Z" fill="url(#gr)" /><path d="M58 -304Q86 -308 104 -296L76 -240L56 -244Z" fill="#fff" opacity={0.25} /><rect x={-290} y={-318} width={96} height={84} rx={26} fill="url(#gr)" /><path d="M-278 -300Q-250 -310 -236 -302L-262 -256L-280 -262Z" fill="#fff" opacity={0.25} />
        <path d={`M-98 -330q21 -5 42 0q5 21 2 44q24 -3 44 2q5 20 0 42q-20 5 -44 2q3 23 -2 44q-21 5 -42 0q-5 -21 -2 -44q-24 3 -44 -2q-5 -21 0 -42q20 -5 44 -2q-3 -23 2 -44z`} fill="url(#tl)" />
        <Blob x={40} y={-384} r={44} ry={34} f="bl" /><circle cx={40} cy={-388} r={120} fill="#8fd4ff" opacity={0.2 + 0.18 * wave(t, 10)} /><Blob x={322} y={-172} r={22} f="ye" /><ellipse cx={-326} cy={-180} rx={11} ry={26} fill="#ec7272" />
        {[-190, 200].map((x) => <g key={x} transform={`translate(${x} -40)`}><Blob x={0} y={0} r={80} f="gr" /><Blob x={0} y={0} r={38} f="wh" /><g transform={`rotate(${t * 360 * 8})`}>{N(5).map((i) => <circle key={i} cx={58 * Math.cos((i * TAU) / 5)} cy={58 * Math.sin((i * TAU) / 5)} r={8} fill="#2a2d40" />)}<circle cx={14} r={7} fill="#cdaeb6" /></g></g>)}
      </g>
      <path d={hill(985, 34, 4, 0.7, 1920)} fill="url(#h3)" />{N(10).map((i) => { const x = mod(i / 10 - st * 4) * 2100 - 90; const y = 985 + 34 * Math.sin(TAU * (x / 1920 + 4 * st + 0.7)); return <g key={i} transform={`translate(${x} ${y - 14})`}><path d="M0 20V-14" stroke="#4d9f72" strokeWidth={10} strokeLinecap="round" />{N(5).map((k) => <circle key={k} cx={17 * Math.cos((k * TAU) / 5)} cy={-28 + 17 * Math.sin((k * TAU) / 5)} r={13} fill={i % 2 ? '#fff' : '#ffd36b'} />)}<circle cy={-28} r={10} fill="#ef7f6a" /></g>; })}
    </Sv>
  );
};
