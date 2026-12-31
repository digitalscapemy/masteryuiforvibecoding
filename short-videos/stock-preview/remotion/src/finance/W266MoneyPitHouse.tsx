import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** Komik halftone: rumah rakus menganga pintunya dan mengunyah syiling yang melompat masuk, bumbung melantun. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const K = '#17130f', NC = 8;

export const W266MoneyPitHouse: React.FC = () => {
  const t = useT();
  const N = 8, c = fr(t * N), op = Math.pow(Math.sin(Math.PI * c), 2), sq = 1 + (op - 0.5) * 0.07, HX = 1290, BY = 880, lip = 60 + op * 150, bnc = -Math.abs(Math.sin(Math.PI * c)) * 26;
  return (
    <AbsoluteFill style={{background: '#ffd23c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="d1" width={24} height={24} patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx={12} cy={12} r={6.4} fill="#ffab1f" /></pattern><pattern id="d2" width={15} height={15} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx={7.5} cy={7.5} r={3.9} fill="#17130f" /></pattern><pattern id="d3" width={17} height={17} patternUnits="userSpaceOnUse" patternTransform="rotate(20)"><circle cx={8} cy={8} r={5} fill="#1b5f96" /></pattern>{G('fd', '#fff3b8', '#ffe27a .5 .8', '#ffd23c 1 0')}
        </defs>
        <rect width={W} height={H} fill="#ffd23c" /><rect width={W} height={H} fill="url(#d1)" /><circle cx={HX} cy={520} r={760} fill="url(#fd)" />
        <g transform={`rotate(${t * 40} ${HX} 560)`}>{seq(18).map((i) => <path key={i} transform={`rotate(${i * 20} ${HX} 560)`} d={`M${HX} 100L${HX - 46} -1300H${HX + 46}Z`} fill="#fff" opacity={0.7} />)}</g>
        <g stroke={K} strokeWidth={10} strokeLinejoin="round"><path d="M-20 880H1940V1100H-20Z" fill="#2f8fd0" /><path d="M-20 960H1940V1100H-20Z" fill="url(#d3)" strokeWidth={0} /><path d={`M${HX - 90} 884H${HX + 90}L${HX + 60} 1100H${HX - 420}Z`} fill="#fff" /></g>
        <g transform={`translate(${HX} ${BY}) scale(${2 - sq} ${sq})`} stroke={K} strokeWidth={11} strokeLinejoin="round">
          <rect x={-280} y={-400} width={560} height={400} rx={14} fill="#fff" /><path d="M170 -396Q210 -200 170 -6H274V-396Z" fill="url(#d2)" strokeWidth={0} opacity={0.75} />
          <g transform={`translate(0 ${bnc})`}><path d="M130 -520V-690H206V-470Z" fill="#8a4fc0" /><rect x={116} y={-712} width={104} height={34} fill="#8a4fc0" />{seq(3).map((i) => { const u = fr(t * N / 2 + i / 3); return <circle key={i} cx={168 + u * 60 + (i % 2) * 14} cy={-730 - u * 110} r={(16 + u * 28) * (1 - u * u)} fill="#fff" strokeWidth={7} />; })}<path d="M-340 -386L0 -640L340 -386Q0 -350 -340 -386Z" fill="#e8402f" /><path d="M60 -594L340 -386Q230 -372 150 -370Z" fill="#a92a1e" strokeWidth={0} /><path d="M-340 -386L0 -640L340 -386Q0 -350 -340 -386Z" fill="none" /><path d="M-190 -444Q-120 -430 -60 -444M-60 -510Q0 -498 60 -510M20 -440Q90 -426 160 -442" fill="none" strokeWidth={8} strokeLinecap="round" /></g>
          {[-190, 90].map((x, i) => <g key={x}><rect x={x} y={-326} width={100} height={88} fill="#8fdcf7" /><path d={`M${x} -326h100v${20 + (1 - op) * 24}h-100z`} fill="#e8402f" /><path d={`M${x + 50} ${-306 + (1 - op) * 24}V-238M${x} -276h100`} strokeWidth={7} /><path d={i ? `M${x + 108} -362L${x - 8} -340` : `M${x - 8} -362L${x + 108} -340`} strokeWidth={15} strokeLinecap="round" /></g>)}
          <path d={`M-150 ${-26}V${-60 - lip * 0.62}Q-150 ${-90 - lip * 0.8} 0 ${-90 - lip * 0.8}T150 ${-60 - lip * 0.62}V-26Z`} fill="#4a1420" /><clipPath id="mo"><path d={`M-150 ${-26}V${-60 - lip * 0.62}Q-150 ${-90 - lip * 0.8} 0 ${-90 - lip * 0.8}T150 ${-60 - lip * 0.62}V-26Z`} /></clipPath>
          <g clipPath="url(#mo)" strokeWidth={8}><path d="M-110 -20Q-60 -76 0 -58Q70 -78 112 -20Z" fill="#ff7a8a" />{seq(5).map((i) => <path key={i} d={`M${-150 + i * 60} ${-100 - lip * 0.82}h60l-30 ${54 + (Math.abs(i - 2) ? 12 : 0)}z`} fill="#fff" />)}{seq(5).map((i) => <path key={i} d={`M${-150 + i * 60} -14h60l-30 -38z`} fill="#fff" />)}</g>
          <path d={`M-150 ${-26}V${-60 - lip * 0.62}Q-150 ${-90 - lip * 0.8} 0 ${-90 - lip * 0.8}T150 ${-60 - lip * 0.62}V-26Z`} fill="none" strokeWidth={13} /><rect x={-190} y={-28} width={380} height={30} fill="#8a4fc0" />
        </g>
        {seq(NC).map((i) => { const u = fr(t * 2 + i / NC) , a = 1 - u, v = Math.min(1, u / 0.86), x = 160 + (HX - 160) * v, y = 800 - Math.abs(Math.sin(Math.PI * (v * 2.5))) * (300 - v * 110) - v * 20, s = u > 0.86 ? 1 - (u - 0.86) / 0.06 : ss(0, 0.05, u), w = Math.cos(u * TAU * 5); void a; return s <= 0 ? null : <g key={i}><ellipse cx={x} cy={896} rx={44 * Math.max(0, s)} ry={9} fill={K} opacity={u > 0.8 ? 0 : 0.3} /><g transform={`translate(${x} ${y}) rotate(${u * 300}) scale(${s})`} stroke={K} strokeWidth={9}><ellipse rx={Math.max(14, 54 * Math.abs(w))} ry={54} fill="#ffc21f" />{Math.abs(w) > 0.35 && <><ellipse rx={34 * Math.abs(w)} ry={34} fill="none" strokeWidth={6} /><path d={`M${-30 * Math.abs(w)} -26q${8 * Math.abs(w)} -14 ${22 * Math.abs(w)} -18`} stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" /></>}</g></g>; })}
        {[-1, 1].map((s) => seq(3).map((i) => <path key={`${s}${i}`} d={`M${HX + s * (340 + i * 8)} ${600 + i * 70}l${s * (46 + op * 26)} ${-22 + i * 22}`} stroke={K} strokeWidth={12} strokeLinecap="round" opacity={ss(0.3, 0.8, op)} />))}
      </svg>
    </AbsoluteFill>
  );
};
