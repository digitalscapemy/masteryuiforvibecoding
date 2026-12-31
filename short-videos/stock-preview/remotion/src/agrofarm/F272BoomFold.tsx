import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Line art minimal: penyembur berlengan dari belakang membentangkan lengan seperti sayap, menyembur, kemudian melipat semula. */
const G = '#1e7a4c', LG = '#9bd3ae', DK = '#143b2a';
const ss = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * (3 - 2 * v); };
const rnd = mulberry32(272);
const DROP = Array.from({length: 12}, () => ({p: rnd(), dx: rnd() - 0.5}));
type Pt = [number, number];
const L1 = 330, L2 = 400;

export const F272BoomFold: React.FC = () => {
  const t0 = useT(), t = (t0 + 0.42) % 1;
  const open = ss((t - 0.04) / 0.2) * (1 - ss((t - 0.78) / 0.2)), open2 = ss((t - 0.16) / 0.2) * (1 - ss((t - 0.7) / 0.18)), spray = ss((t - 0.35) / 0.05) * (1 - ss((t - 0.66) / 0.05));
  const a1 = (-84 * (1 - open) - 1 + wave(t0, 4) * 0.5) * (Math.PI / 180), a2 = (172 * (1 - open2)) * (Math.PI / 180);
  const base: Pt = [150, 690];
  const j: Pt = [base[0] + Math.cos(a1) * L1, base[1] + Math.sin(a1) * L1], e: Pt = [j[0] + Math.cos(a1 + a2) * L2, j[1] + Math.sin(a1 + a2) * L2];
  const truss = (A: Pt, B: Pt, h: number, n: number, flip = 1) => { const dx = (B[0] - A[0]) / n, dy = (B[1] - A[1]) / n, l = Math.hypot(dx, dy), nx = (dy / l) * h * flip, ny = (-dx / l) * h * flip; let z = `M${A[0]} ${A[1]}`; for (let i = 0; i < n; i++) z += `L${A[0] + dx * (i + 0.5) + nx * (1 - (i / n) * 0.45)} ${A[1] + dy * (i + 0.5) + ny * (1 - (i / n) * 0.45)}L${A[0] + dx * (i + 1)} ${A[1] + dy * (i + 1)}`; return {z, top: `M${A[0] + nx} ${A[1] + ny}L${B[0] + nx * 0.55} ${B[1] + ny * 0.55}L${B[0]} ${B[1]}`}; };
  const T1 = truss(base, j, 46, 6), T2 = truss(j, e, 36, 7);
  const noz: Pt[] = [...[1, 2, 3, 4, 5].map((i): Pt => [base[0] + ((j[0] - base[0]) * i) / 5.3, base[1] + ((j[1] - base[1]) * i) / 5.3]), ...[1, 2, 3, 4, 5, 6].map((i): Pt => [j[0] + ((e[0] - j[0]) * i) / 6, j[1] + ((e[1] - j[1]) * i) / 6])];
  const Arm = () => (
    <g>
      <path d={T1.z} stroke={G} strokeWidth={4} fill="none" strokeLinejoin="round" /><path d={`M${base[0]} ${base[1]}L${j[0]} ${j[1]}${T1.top}`} stroke={DK} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={T2.z} stroke={G} strokeWidth={3.6} fill="none" strokeLinejoin="round" /><path d={`M${j[0]} ${j[1]}L${e[0]} ${e[1]}${T2.top}`} stroke={DK} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {noz.map(([x, y], i) => <g key={i}><path d={`M${x} ${y}v16`} stroke={DK} strokeWidth={6} /><path d={`M${x - 8} ${y + 16}h16l-3 12h-10Z`} fill={G} />
        {spray > 0.01 && <><path d={`M${x} ${y + 30}L${x - 40} ${y + 30 + 190 * spray}H${x + 40}Z`} fill={LG} opacity={0.26 * spray} />{DROP.map((d, k) => { const q = (t0 * 8 + d.p + i * 0.17) % 1; return <path key={k} d={`M${x + d.dx * 78 * q} ${y + 32 + q * 180}l${d.dx * 6} 15`} stroke={G} strokeWidth={3.4} strokeLinecap="round" opacity={spray * Math.min(1, q * 6, (1 - q) * 4) * 0.75} />; })}</>}</g>)}
      <circle cx={base[0]} cy={base[1]} r={15} fill="#fff" stroke={DK} strokeWidth={7} /><circle cx={j[0]} cy={j[1]} r={12} fill="#fff" stroke={DK} strokeWidth={6} />
      <path d={`M88 560L${base[0] + Math.cos(a1) * 150 + Math.sin(a1) * 30} ${base[1] + Math.sin(a1) * 150 - Math.cos(a1) * 30}`} stroke={G} strokeWidth={11} strokeLinecap="round" /><path d={`M88 560L${88 + (base[0] + Math.cos(a1) * 150 + Math.sin(a1) * 30 - 88) * 0.5} ${560 + (base[1] + Math.sin(a1) * 150 - Math.cos(a1) * 30 - 560) * 0.5}`} stroke={DK} strokeWidth={19} strokeLinecap="round" />
    </g>
  );
  return (
    <AbsoluteFill style={{background: '#f7faf4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="b272" cx=".5" cy=".62" r=".7"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#e3efdf" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#b272)" />
        {/* bulatan aksen + garis tanah */}
        <circle cx={960} cy={560} r={330} fill="#dcefdc" /><circle cx={960} cy={560} r={372} fill="none" stroke={LG} strokeWidth={3} strokeDasharray="4 18" strokeLinecap="round" transform={`rotate(${t0 * 60} 960 560)`} />
        <path d="M60 944H1860" stroke={DK} strokeWidth={6} strokeLinecap="round" />
        {/* tanaman garis */}
        {Array.from({length: 23}, (_, i) => { const x = 82 + i * 80, s = wave(t0, 2, -i * 0.06) * (4 + 8 * spray), near = Math.abs(x - 960) < 170; return !near && <g key={i}><path d={`M${x} 944Q${x} 900 ${x + s} 864`} stroke={G} strokeWidth={5} fill="none" strokeLinecap="round" /><path d={`M${x} 922C${x - 34} 920 ${x - 40} 896 ${x - 38 + s * 0.5} 880C${x - 14} 884 ${x} 900 ${x} 922ZM${x + s * 0.4} 902C${x + 32} 900 ${x + 38} 878 ${x + 36 + s} 860C${x + 12} 864 ${x} 880 ${x + s * 0.4} 902Z`} fill="#fff" stroke={G} strokeWidth={5} strokeLinejoin="round" /></g>; })}
        <g transform={`translate(960 ${wave(t0, 6) * 1.6})`}>
          {/* roda */}
          {[-1, 1].map((s) => <g key={s}><rect x={s * 158 - 38} y={690} width={76} height={254} rx={26} fill="#fff" stroke={DK} strokeWidth={8} />{Array.from({length: 8}, (_, i) => { const y = 716 + i * 28; return <path key={i} d={`M${s * 158 - 32} ${y + 12}L${s * 158} ${y}L${s * 158 + 32} ${y + 12}`} stroke={DK} strokeWidth={5} fill="none" strokeLinejoin="round" />; })}</g>)}
          <path d="M-120 800H120" stroke={DK} strokeWidth={12} /><path d="M-70 730V830M70 730V830" stroke={DK} strokeWidth={8} />
          {/* kabin di belakang tangki */}
          <path d="M-104 470L-92 300H92L104 470Z" fill="#fff" stroke={DK} strokeWidth={8} strokeLinejoin="round" /><path d="M-118 300C-110 268 110 268 118 300Z" fill={LG} stroke={DK} strokeWidth={8} strokeLinejoin="round" /><path d="M-66 440L-56 330M-40 440L-32 330" stroke={LG} strokeWidth={7} strokeLinecap="round" /><path d="M-90 262h26M64 262h26" stroke={G} strokeWidth={12} strokeLinecap="round" />
          {/* tangki */}
          <path d="M-128 730V520C-128 440 128 440 128 520V730Z" fill="#fff" stroke={DK} strokeWidth={8} strokeLinejoin="round" /><clipPath id="c272"><path d="M-120 726V522C-120 450 120 450 120 522V726Z" /></clipPath><g clipPath="url(#c272)"><path d={`M-140 ${566 + spray * 20}${Array.from({length: 15}, (_, i) => `L${-140 + i * 20} ${566 + 16 * ss((t - 0.35) / 0.35) * (1 - ss((t - 0.8) / 0.18)) * 3 + Math.sin(TAU * (t0 * 3 + i / 7)) * 5}`).join('')}V740H-140Z`} fill={LG} /></g>
          <path d="M-34 458V436H34V458" stroke={DK} strokeWidth={8} fill={LG} /><path d="M96 540V700M84 540h24M84 580h24M84 620h24M84 660h24M84 700h24" stroke={G} strokeWidth={5} strokeLinecap="round" />
          <Arm /><g transform="scale(-1 1)"><Arm /></g>
          <path d="M-150 690H150" stroke={DK} strokeWidth={13} strokeLinecap="round" /><path d="M-96 560H96" stroke={DK} strokeWidth={10} strokeLinecap="round" /><path d="M-60 560V690M60 560V690" stroke={DK} strokeWidth={8} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
