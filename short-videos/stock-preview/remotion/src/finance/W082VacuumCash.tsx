import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Vektor rata: penyedot hampagas menyedut wang kertas generik di atas permaidani ruang tamu; hos berombak dan beg mengembung. */
const r = mulberry32(182), NX = 820, NY = 890;
const NT = Array.from({length: 15}, (_, i) => ({p: i / 15, x: 1080 + r() * 780, y: 800 + r() * 220, a: r() * 90 - 45, w: 60 + r() * 170, c: ['#7fb98a', '#9ccf9c', '#5f9d78'][i % 3]}));
const FL = Array.from({length: 9}, (_, i) => ({x: 1010 + (i % 5) * 190 + r() * 60, y: 860 + Math.floor(i / 5) * 110 + r() * 40, a: r() * 60 - 30, c: ['#7fb98a', '#9ccf9c'][i % 2], p: r()}));
const Note: React.FC<{c: string; b?: number}> = ({c, b = 0}) => { const q = (y: number) => `M-74 ${y}Q-37 ${y - b} 0 ${y}T74 ${y}`; return <g><path d={`${q(-36)}V36Q37 ${36 + b} 0 36T-74 36Z`} fill={c} stroke="#2f5f4b" strokeWidth={5} strokeLinejoin="round" /><path d={`M-60 -23Q-30 ${-23 - b} 0 -23T60 -23V23Q30 ${23 + b} 0 23T-60 23Z`} fill="none" stroke="#eaf5dc" strokeWidth={4} /><circle r={15} fill="#eaf5dc" /></g>; };
export const W082VacuumCash: React.FC = () => {
  const t = useT(), pu = 0.5 + 0.5 * wave(t, 5), vb = 2.4 * wave(t, 60), sw = 26 * wave(t, 1);
  const nx = NX + sw, hose = Array.from({length: 41}, (_, i) => { const u = i / 40, x = 470 + (560 - 470) * u + 260 * Math.sin(u * Math.PI) * 0.4 + (nx - 120 - 560) * u ** 2, y = 610 - 300 * Math.sin(u * Math.PI) * 1.05 + (330 - 610) * u; return [x, y + 7 * Math.sin(TAU * (u * 4 - t * 5)) * Math.sin(u * Math.PI)]; });
  const hd = 'M' + hose.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L'), hE = hose[40];
  return (
    <AbsoluteFill style={{background: '#efc75e'}}>
      <svg width={W} height={H}>
        {Array.from({length: 17}, (_, i) => <path key={i} d={`M${i * 120} 0V700`} stroke="#e8b94a" strokeWidth={46} />)}
        <rect y={690} width={W} height={40} fill="#fff4d9" /><rect y={724} width={W} height={360} fill="#2f7f7d" /><path d="M0 724H1920" stroke="#d9a53a" strokeWidth={7} />
        <path d="M120 800H1990L2060 1090H40Z" fill="#e2684a" /><path d="M176 830H1990L2030 1050H122Z" fill="none" stroke="#fff4d9" strokeWidth={10} strokeDasharray="36 22" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M${330 + i * 200} 930l46 -40l46 40l-46 44Z`} fill="#f3956e" />)}
        <g transform="translate(1500 0)"><rect x={-20} y={420} width={420} height={250} rx={40} fill="#3f9d9a" /><rect x={-60} y={520} width={90} height={190} rx={36} fill="#2f7f7d" /><rect x={30} y={580} width={400} height={110} rx={28} fill="#56b6b0" /><path d="M-20 700v40M380 700v40" stroke="#7a4a24" strokeWidth={20} strokeLinecap="round" /></g>
        <g transform="translate(1230 0)"><path d="M0 700V330" stroke="#7a4a24" strokeWidth={14} /><path d="M-64 700h128" stroke="#7a4a24" strokeWidth={18} strokeLinecap="round" /><path d="M-90 340L-56 200H56L90 340Z" fill="#fff4d9" /><path d="M-90 340H90L170 700H-170Z" fill="#fff4d9" opacity={0.25 + 0.04 * wave(t, 3)} /></g>
        <rect x={980} y={150} width={130} height={170} rx={8} fill="#fff4d9" stroke="#7a4a24" strokeWidth={13} /><path d="M1008 200L1036 240L1056 222L1086 280" stroke="#e2684a" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        {FL.map((f, i) => <g key={i} transform={`translate(${f.x} ${f.y}) rotate(${f.a + 4 * wave(t, 6, f.p)}) scale(1 .62)`}><Note c={f.c} b={6 * wave(t, 6, f.p)} /></g>)}
        {NT.map((n, i) => { const u = (t * 3 + n.p) % 1, g = u ** 2.1, x = n.x + (nx + 60 - n.x) * g, y = n.y + (NY + 26 - n.y) * g - n.w * Math.sin(g * Math.PI), s = Math.min(1, u * 7) * (1 - 0.72 * g ** 3), st = 1 + 0.9 * g ** 4; return <g key={'n' + i} transform={`translate(${x} ${y}) rotate(${n.a * (1 - g) + 360 * g * (i % 2 ? 1 : -1) * 0.5}) scale(${s * st} ${s / st})`}><Note c={n.c} b={12 * wave(t, 9, n.p)} /></g>; })}
        {[0, 1, 2, 3, 4].map((i) => { const u = (t * 6 + i / 5) % 1; return <path key={i} d={`M${nx + 420 - 330 * u} ${830 + i * 40}q-40 ${(i - 2) * -8} -90 ${(i - 2) * -9}`} stroke="#fff4d9" strokeWidth={9} strokeLinecap="round" fill="none" opacity={Math.sin(u * Math.PI) * 0.8} />; })}
        <ellipse cx={360} cy={984} rx={300} ry={20} fill="#1f4f4e" opacity={0.5} />
        <path d={hd} fill="none" stroke="#2b3a44" strokeWidth={62} strokeLinejoin="round" strokeLinecap="round" /><path d={hd} fill="none" stroke="#5c717e" strokeWidth={46} strokeLinejoin="round" /><path d={hd} pathLength={400} fill="none" stroke="#2b3a44" strokeWidth={46} strokeDasharray="4 6" />
        {[0, 1, 2].map((i) => { const u = 1 - ((t * 3 + i / 3) % 1), p = hose[Math.floor(u * 40)]; return <circle key={i} cx={p[0]} cy={p[1]} r={37 * Math.sin(u * Math.PI) ** 0.4} fill="#7a919e" stroke="#2b3a44" strokeWidth={6} opacity={0.9} />; })}
        <g><path d={`M${hE[0]} ${hE[1]}L${nx - 20} ${NY - 30}`} stroke="#2b3a44" strokeWidth={48} strokeLinecap="round" /><path d={`M${hE[0]} ${hE[1]}L${nx - 20} ${NY - 30}`} stroke="#dfe6ea" strokeWidth={32} strokeLinecap="round" /><path d={`M${nx - 70} ${NY - 40}H${nx + 40}L${nx + 120} ${NY + 34}Q${nx + 124} ${NY + 58} ${nx + 100} ${NY + 58}H${nx - 90}Q${nx - 110} ${NY + 58} ${nx - 104} ${NY + 34}Z`} fill="#e2684a" stroke="#2b3a44" strokeWidth={9} strokeLinejoin="round" /><rect x={nx - 100} y={NY + 44} width={226} height={17} rx={8} fill="#2b3a44" /><path d={`M${nx - 56} ${NY - 22}H${nx + 24}`} stroke="#ffb59c" strokeWidth={9} strokeLinecap="round" /></g>
        <g transform={`translate(${vb} 0)`}>
          <path d={`M170 640Q${330} ${560 - 16 * pu} 500 640L540 900H140Z`} fill="#e2684a" stroke="#2b3a44" strokeWidth={10} strokeLinejoin="round" /><path d={`M${206 - 14 * pu} 780C${150 - 34 * pu} ${640 - 26 * pu} ${250 - 10 * pu} ${520 - 34 * pu} 340 ${520 - 36 * pu}S${520 + 30 * pu} ${630 - 26 * pu} ${470 + 14 * pu} 780Z`} fill="#fff4d9" stroke="#2b3a44" strokeWidth={10} strokeLinejoin="round" /><path d={`M${240 - 16 * pu} 700Q${238 - 14 * pu} ${600 - 24 * pu} 300 ${566 - 32 * pu}`} stroke="#fff" strokeWidth={17} strokeLinecap="round" fill="none" />
          <path d="M306 640l34 40l34 -40M340 600v72" stroke="#e2684a" strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <rect x={116} y={776} width={450} height={150} rx={54} fill="#3f9d9a" stroke="#2b3a44" strokeWidth={10} /><path d="M160 812H380" stroke="#8fd6cf" strokeWidth={13} strokeLinecap="round" /><circle cx={490} cy={846} r={26} fill="#fff4d9" stroke="#2b3a44" strokeWidth={7} /><path d={`M490 846l${16 * Math.cos(-0.8 + 0.5 * wave(t, 5))} ${16 * Math.sin(-0.8 + 0.5 * wave(t, 5))}`} stroke="#e2684a" strokeWidth={7} strokeLinecap="round" />{[210, 450].map((x) => <g key={x} transform={`translate(${x} 934)`}><circle r={46} fill="#2b3a44" /><circle r={22} fill="#dfe6ea" /></g>)}
          <path d={`M120 850C40 ${850 + 10 * wave(t, 2)} 60 ${990} -30 980`} stroke="#2b3a44" strokeWidth={13} fill="none" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
