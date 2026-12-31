import React from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Ukiran kayu: dua pedang litar beradu, percikan bergerigi, sinar ukir berpusing. */
const INK = '#17120f', CR = '#f3e7cf', RD = '#c9301f', CX = 960, CY = 430, r0 = mulberry32(31);
const RB = Array.from({length: 12}, () => ({w: 1.2 + r0() * 1.6, i0: 250 + r0() * 120, l: 500 + r0() * 900})), RAY = Array.from({length: 84}, (_, i) => ({a: (i / 84) * 360, ...RB[i % 12]}));
const CUT = Array.from({length: 46}, () => ({y: 130 + r0() * 560, l: 8 + r0() * 16, s: r0() > 0.5}));
const Saber: React.FC<{c: string; k: number; t: number}> = ({c, k, t}) => (
  <g>
    <path d="M-34 0L-30 -690Q0 -790 30 -690L34 0Z" fill={INK} stroke={CR} strokeWidth={9} strokeLinejoin="round" /><path d="M-6 -10L-6 -716L6 -716L6 -10Z" fill={CR} /><path d="M10 -10L12 -690Q22 -700 26 -680L28 -10Z" fill={c} />
    {CUT.map((q, i) => <path key={i} d={`M-26 ${-q.y}l${q.l} ${-q.l * 0.5}`} stroke={CR} strokeWidth={3.4} />)}
    {/* litar atas bilah */}
    {[-140, -270, -400, -530, -630].map((y, i) => { const s = (i + k) % 2 ? 1 : -1, e = (((t * 3 - i / 5) % 1) + 1) % 1; return <g key={y}><path d={`M0 ${y}L${s * 30} ${y - 34}H${s * 74}`} stroke={INK} strokeWidth={19} fill="none" /><path d={`M0 ${y}L${s * 30} ${y - 34}H${s * 74}`} stroke={e < 0.3 ? RD : CR} strokeWidth={8} fill="none" /><circle cx={s * 82} cy={y - 34} r={14} fill={e < 0.3 ? RD : INK} stroke={CR} strokeWidth={6} /></g>; })}
    <path d="M-170 0C-150 -34 -80 -26 -40 -30H40C80 -26 150 -34 170 0C150 30 80 26 40 26H-40C-80 26 -150 30 -170 0Z" fill={c} stroke={CR} strokeWidth={9} /><path d="M-140 0H-60M60 0H140M-120 10H-50M50 10H120" stroke={INK} strokeWidth={6} />{[-150, 150].map((x) => <circle key={x} cx={x} r={17} fill={INK} stroke={CR} strokeWidth={6} />)}
    <rect x={-25} y={26} width={50} height={190} rx={10} fill={INK} stroke={CR} strokeWidth={8} />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M-22 ${62 + i * 27}L22 ${46 + i * 27}`} stroke={c} strokeWidth={10} />)}<path d="M0 206L46 240L30 286H-30L-46 240Z" fill={c} stroke={CR} strokeWidth={8} /><circle cy={250} r={12} fill={CR} />
  </g>);
export const Y471SaberDuel: React.FC = () => {
  const t = useT(), e = (t * 5) % 1, hit = Math.exp(-(((e > 0.5 ? e - 1 : e) / 0.075) ** 2)), op = 0.5 - 0.5 * Math.cos(TAU * e), sh = hit * 7;
  const star = (n: number, a: number, b: number) => 'M' + Array.from({length: n * 2}, (_, i) => { const r = i % 2 ? a : b * (0.78 + 0.22 * Math.sin(i * 5.3)), q = (i / (n * 2)) * TAU; return `${r * Math.cos(q)} ${r * Math.sin(q)}`; }).join('L') + 'Z';
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: CR}}>
      <rect width={W} height={H} fill={CR} />
      <g transform={`translate(${CX} ${CY}) rotate(${(360 / 84) * 12 * t})`}>{RAY.map((r, i) => <path key={i} d={`M${r.i0} 0L${r.i0 + 80} ${-r.w * 5}L${r.i0 + r.l} 0L${r.i0 + 80} ${r.w * 5}Z`} fill={i % 6 === 0 ? RD : INK} transform={`rotate(${r.a})`} />)}</g>
      <circle cx={CX} cy={CY} r={300 + 16 * hit} fill={RD} /><circle cx={CX} cy={CY} r={300 + 16 * hit} fill="none" stroke={INK} strokeWidth={13} />{Array.from({length: 23}, (_, i) => { const y = -264 + i * 24, w = Math.sqrt(300 * 300 - y * y) - 22; return <path key={i} d={`M${CX - w} ${CY + y}H${CX + w}`} stroke={i % 2 ? '#a3210f' : '#e0573f'} strokeWidth={5} strokeDasharray={`${60 + (i * 37) % 70} ${20 + (i * 13) % 26}`} />; })}
      {/* bukit/tanah ukir */}
      <path d="M-10 900L160 846L330 884L520 830L760 876L960 840L1180 880L1400 832L1600 880L1780 842L1930 880V1090H-10Z" fill={INK} />{Array.from({length: 9}, (_, i) => <path key={i} d={`M-10 ${926 + i * 19}H1930`} stroke={CR} strokeWidth={5 - i * 0.3} strokeDasharray={`${90 + (i * 47) % 120} ${26 + (i * 19) % 40}`} strokeDashoffset={i * 53} />)}
      <g transform={`translate(${CX - 10 + sh} ${CY + 14}) rotate(${-46 - 13 * op})`}><g transform="translate(0 400)"><Saber c={RD} k={0} t={t} /></g></g>
      <g transform={`translate(${CX + 10 - sh} ${CY + 14}) rotate(${46 + 13 * op}) scale(-1 1)`}><g transform="translate(0 400)"><Saber c="#d99a2b" k={1} t={t} /></g></g>
      {/* percikan */}
      <g transform={`translate(${CX} ${CY - 6}) scale(${0.35 + 0.95 * hit}) rotate(${(Math.floor(t * 5 + 0.5) % 5) * 31})`} opacity={hit > 0.06 ? 1 : 0}><path d={star(11, 66, 190)} fill={INK} /><path d={star(11, 50, 158)} fill={CR} /><path d={star(11, 26, 84)} fill={RD} /></g>
      {Array.from({length: 20}, (_, i) => { const a = (i / 20) * TAU + 0.4, d = 90 + 420 * e, o = e < 0.75; return o && <path key={i} transform={`translate(${CX + d * Math.cos(a)} ${CY + d * Math.sin(a) * 0.85 + 150 * e * e}) rotate(${(a * 360) / TAU})`} d={`M${-30 * (1 - e)} 0L0 ${-7 * (1 - e)}L${20 * (1 - e)} 0L0 ${7 * (1 - e)}Z`} fill={i % 3 ? INK : RD} stroke={CR} strokeWidth={2.5} />; })}
      <rect x={24} y={24} width={W - 48} height={H - 48} fill="none" stroke={INK} strokeWidth={13} /><rect x={44} y={44} width={W - 88} height={H - 88} fill="none" stroke={INK} strokeWidth={4} />
    </svg>
  );
};
