import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT, wave} from '../lib';

/** kapal lanun berhias bunting | berayang ombak, layar mengembang | laut kertas | sisi | teater kertas lapis | biru, merah, krem | kanan */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const md = (v: number) => ((v % 1) + 1) % 1;
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const star = (R: number, r = R * 0.45, n = 5) => pl(Array.from({length: n * 2}, (_, i) => { const a = (i / n) * Math.PI - Math.PI / 2, k = i % 2 ? r : R; return [Math.cos(a) * k, Math.sin(a) * k]; }));
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Wv: React.FC<{y: number; c: string; t: number; n: number; p: number; k: number}> = ({y, c, t, n, p, k}) => { const P = 240, off = (md(t * n * k) - 1) * P + p * P; const d = `M${-P * 2} ${y}` + Array.from({length: 12}, () => `q${P * 0.28} -58 ${P * 0.56} -18q${P * 0.06} 34 -${P * 0.1} 26q${P * 0.3} 20 ${P * 0.54} -8`).join('') + `V1100H${-P * 2}Z`; return <g transform={`translate(${off} ${wave(t, 2, p) * 9})`}><path d={d} fill="#0a2440" opacity={0.22} transform="translate(0 -12)" /><path d={d} fill={c} /></g>; };

export const C0322PirateBuntingShip: React.FC = () => {
  const t = useT();
const a = wave(t, 2) * 5, by = wave(t, 2, 0.25) * 20, sl = 22 + wave(t, 3) * 12;
  const S = ({d, c}: {d: string; c: string}) => <g><path d={d} fill="#0a2440" opacity={0.2} transform="translate(8 10)" /><path d={d} fill={c} /></g>;
  const Fl = ({x0, y0, x1, y1, n, sg}: {x0: number; y0: number; x1: number; y1: number; n: number; sg: number}) => { const p = (u: number) => [x0 + (x1 - x0) * u, y0 + (y1 - y0) * u + sg * 4 * u * (1 - u)]; return <g><path d={pl(Array.from({length: 17}, (_, i) => p(i / 16)), false)} stroke="#4a2a1a" strokeWidth={4} fill="none" />{Array.from({length: n}, (_, i) => { const q = p((i + 0.12) / n), r = p((i + 0.88) / n); return <path key={i} d={pl([q, r, [(q[0] + r[0]) / 2 + wave(t, 4, i * 0.13) * 5, (q[1] + r[1]) / 2 + 40]])} fill={['#e8453e', '#ffcf4a', '#ffffff', '#3fa8c8'][i % 4]} />; })}</g>; };
  return <AbsoluteFill><Svg>
    <rect width={W} height={H} fill="#bfe6ee" />{[420, 320, 220].map((r, i) => <circle key={r} cx={1500} cy={360} r={r} fill={['#d4eff0', '#e9f6ec', '#fff3cf'][i]} />)}
    {[[250, 170, 1, 0], [1100, 120, 0.9, 0.4], [1760, 210, 1.1, 0.7]].map((c, i) => <g key={i} transform={`translate(${c[0] + wave(t, 1, c[3]) * 50} ${c[1]}) scale(${c[2]})`}><path d="M0 -170V-40" stroke="#8a9aa8" strokeWidth={3} /><S d="M-120 20a44 44 0 0 1 40 -56a60 60 0 0 1 112 -8a46 46 0 0 1 78 64Z" c="#fff" /></g>)}
    <Wv y={740} c="#5fb8cc" t={t} n={1} p={0.2} k={-1} /><Wv y={810} c="#3f9ab8" t={t} n={2} p={0.6} k={1} />
    <g transform={`translate(700 ${780 + by}) rotate(${a})`}>
      <path d="M-170 -60V-560M70 -60V-640M260 -60V-470" stroke="#6b4226" strokeWidth={20} /><path d="M330 -60L560 -210" stroke="#6b4226" strokeWidth={18} strokeLinecap="round" />
      <S d={`M-280 -500H-60Q${-50 + sl} -400 -56 -300Q-170 -270 -286 -300Q${-276 + sl} -400 -280 -500Z`} c="#fff4dc" /><S d={`M-290 -280H-50Q${-38 + sl} -200 -46 -110Q-170 -84 -296 -110Q${-284 + sl} -200 -290 -280Z`} c="#fff4dc" /><path d={`M-284 -440H${-56 + sl * 0.5}V-400H-278ZM-284 -230H${-46 + sl * 0.5}V-190H-284Z`} fill="#e8453e" />
      <S d={`M-50 -580H190Q${204 + sl} -470 196 -350Q70 -320 -56 -350Q${-44 + sl} -470 -50 -580Z`} c="#fff4dc" /><S d={`M-60 -330H200Q${214 + sl} -230 204 -120Q70 -90 -68 -120Q${-54 + sl} -230 -60 -330Z`} c="#fff4dc" /><path d={star(56, 26)} transform={`translate(${74 + sl * 0.5} -466) rotate(${a * 2})`} fill="#3fa8c8" /><path d={`M-56 -260H${196 + sl * 0.5}V-214H-56Z`} fill="#e8453e" />
      <S d={`M170 -420H350Q${362 + sl} -320 354 -220Q260 -196 164 -220Q${176 + sl} -320 170 -420Z`} c="#fff4dc" /><path d={`M70 -640Q${130} ${-670 + wave(t, 4) * 9} 190 ${-640 + wave(t, 4, 0.2) * 12}V${-580 + wave(t, 4, 0.2) * 12}Q130 ${-606 + wave(t, 4) * 9} 70 -580Z`} fill="#ffcf4a" />
      <Fl x0={-360} y0={-150} x1={-170} y1={-560} n={6} sg={50} /><Fl x0={-170} y0={-560} x1={70} y1={-640} n={5} sg={50} /><Fl x0={70} y0={-640} x1={260} y1={-470} n={5} sg={46} /><Fl x0={260} y0={-470} x1={550} y1={-205} n={7} sg={56} />
      <S d="M-400 -150H-250V-70H300L360 -60C350 40 300 110 220 130H-250C-340 110 -390 0 -400 -150Z" c="#a8642e" /><path d="M-396 -90H-250V-50H352L346 -20H-384Z" fill="#8a4c20" /><path d="M-376 30H328M-350 76H290" stroke="#8a4c20" strokeWidth={8} /><path d="M-410 -160H-240V-136H-410ZM-250 -84H330V-60H-250Z" fill="#ffcf4a" />{[-170, -60, 50, 160].map((x, i) => <g key={i}><rect x={x - 24} y={-10} width={48} height={42} rx={6} fill="#5a2f16" /><circle cx={x} cy={11} r={15} fill={['#e8453e', '#3fa8c8', '#ffcf4a', '#fff'][i]} /></g>)}{[-360, -310].map((x) => <rect key={x} x={x - 14} y={-130} width={30} height={34} rx={4} fill="#ffe9a0" opacity={0.7 + 0.3 * wave(t, 4, x)} />)}</g>
    <Wv y={910} c="#2f7fa8" t={t} n={2} p={0.1} k={-1} /><Wv y={985} c="#1f6490" t={t} n={3} p={0.5} k={1} />
    {[[1500, 900, 0], [300, 1000, 0.5]].map((q, i) => { const u = md(t * 2 + q[2]), v = cl(u / 0.45); return v < 1 ? <g key={i} transform={`translate(${q[0] + (v - 0.5) * 260} ${q[1] - Math.sin(v * Math.PI) * 190}) rotate(${-60 + v * 120})`}><path d="M-60 0C-30 -34 30 -34 64 -4C80 -2 84 4 62 8C20 24 -30 18 -60 0Z" fill="#7fa8c8" /><path d="M-60 0L-92 -20L-84 2L-96 20ZM0 -26L-14 -50L24 -22Z" fill="#5f8aae" /><circle cx={44} cy={-6} r={4} fill="#12304a" /></g> : null; })}<Wv y={1040} c="#154a72" t={t} n={2} p={0.8} k={-1} />
  </Svg></AbsoluteFill>;
};
