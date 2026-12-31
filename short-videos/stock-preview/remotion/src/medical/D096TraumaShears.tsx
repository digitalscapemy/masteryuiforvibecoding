import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const L = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
/** Palang tumpul: pusat x,y, separuh lebar r, separuh tebal w. */
const plus = (x: number, y: number, r: number, w = r * 0.36) => `M${x - w} ${y - r}h${2 * w}v${r - w}h${r - w}v${2 * w}h${w - r}v${r - w}h${-2 * w}v${w - r}h${w - r}v${-2 * w}h${r - w}z`;

/** Stop motion kertas (12 fps): gunting trauma memotong jalur kain kasa yang bergerak ke kiri. */
export const D096TraumaShears: React.FC = () => {
  const t0 = useT(), t = Math.floor(t0 * 120 + 1e-6) / 120, op = 17 * (0.5 - 0.5 * Math.cos(TAU * mod(t * 10))), cx = 1010, cy = 500, sh = mod(t * 5) * 240, jt = (k: number) => 1.5 * Math.sin(k * 12.9898 + Math.floor(t0 * 120 + 1e-6) * 78.233);
  const Bl: React.FC<{s: number}> = ({s}) => <g transform={`rotate(${s * op})`}>
    {[[8, 13, 0.25], [0, 0, 1]].map(([dx, dy, o], q) => <g key={q} transform={`translate(${dx} ${dy})`} opacity={o}><path d={`M20 ${s * -10}L-${s > 0 ? 440 : 470} ${s * -2}Q-${s > 0 ? 452 : 486} ${s * 12} -${s > 0 ? 430 : 456} ${s * 22}L-60 ${s * 52}L30 ${s * 34}Z`} fill={q ? (s > 0 ? '#aebcc4' : '#d5dfe4') : '#3a2f1a'} /><path d={`M0 ${s * 6}Q120 ${s * -12} 210 ${s * -62}Q300 ${s * -150} 440 ${s * -120}Q560 ${s * -90} 540 ${s * 10}Q520 ${s * 60} 420 ${s * 40}Q320 ${s * 30} 250 ${s * 30}Q120 ${s * 60} 0 ${s * 40}ZM330 ${s * -60}Q400 ${s * -104} 470 ${s * -70}Q506 ${s * -30} 470 ${s * -14}Q400 ${s * -2} 330 ${s * -18}Q300 ${s * -36} 330 ${s * -60}Z`} fillRule="evenodd" fill={q ? (s > 0 ? '#2b2f36' : '#3d434c') : '#3a2f1a'} /></g>)}
    {N(9).map((i) => <path key={i} d={`M${-100 - i * 36} ${s * 2}l9 ${s * 9}l9 ${s * -9}`} stroke="#7f919b" strokeWidth={3} fill="none" />)}</g>;
  const strip = (y0: number, y1: number, up: number) => `M${cx - 330} ${y0}Q${cx - 560} ${y0 + up * 0.35} ${cx - 760} ${y0 + up}T-60 ${y0 + up * 1.5}V${y1 + up * 1.5}Q${cx - 900} ${y1 + up * 1.150} ${cx - 760} ${y1 + up}T${cx - 330} ${y1}Z`;
  return (
    <Sv bg="#f7c948">
      <defs><pattern id="gz" width={24} height={24} patternUnits="userSpaceOnUse" patternTransform={`translate(${-sh} 0)`}><path d="M0 4H24M0 16H24M4 0V24M16 0V24" stroke="#b9ccd2" strokeWidth={3} opacity={0.55} /></pattern><pattern id="gr" width={200} height={200} patternUnits="userSpaceOnUse">{L(110, 6, (r, i) => <path key={i} d={`M${r() * 200} ${r() * 200}l${r() * 9 - 4} ${r() * 5}`} stroke={r() > 0.5 ? '#fff' : '#7a5a10'} strokeWidth={1.500} opacity={0.18} />)}</pattern></defs>
      <rect width={W} height={H} fill="#f7c948" /><path d="M1240 -20L1960 -20V520Z" fill="#f2a93c" /><path d="M-20 1100V820L560 1100Z" fill="#fbdc82" />{[[330, 180, 76], [1650, 250, 96], [1560, 900, 66]].map(([x, y, r], i) => <g key={i} transform={`translate(${x + jt(i)} ${y + jt(i + 5)}) rotate(${Math.floor(t0 * 24 + 1e-6) * 15})`}><path d={plus(0, 0, r)} fill="#8a6414" opacity={0.2} transform="translate(5 9)" /><path d={plus(0, 0, r)} fill={['#fff6da', '#3fae93', '#fff6da'][i]} /></g>)}
      <path d={`M${cx - 330} ${cy - 130}H1990V${cy + 150}H${cx - 330}Z`} fill="#6b4c0c" opacity={0.22} transform="translate(9 18)" /><path d={strip(cy - 130, cy, -70 - 5 * op * 0.4) + strip(cy + 6, cy + 150, 90 + 5 * op * 0.4)} fill="#6b4c0c" opacity={0.22} transform="translate(9 18)" />
      <path d={`M${cx - 340} ${cy - 130}H1990V${cy + 150}H${cx - 340}Z`} fill="#fdfefe" /><path d={`M${cx - 340} ${cy - 130}H1990V${cy + 150}H${cx - 340}Z`} fill="url(#gz)" /><path d={strip(cy - 130, cy, -70 - 2 * op)} fill="#ffffff" /><path d={strip(cy - 130, cy, -70 - 2 * op)} fill="url(#gz)" /><path d={strip(cy + 6, cy + 150, 90 + 2 * op)} fill="#eef4f5" /><path d={strip(cy + 6, cy + 150, 90 + 2 * op)} fill="url(#gz)" />
      {N(9).map((i) => <path key={i} d={`M${cx - 240 + i * 240 - sh} ${cy + 3}h110`} stroke="#3fae93" strokeWidth={6} opacity={cx - 240 + i * 240 - sh > cx - 330 ? 0.8 : 0} strokeLinecap="round" />)}
      <g transform={`translate(${cx + 40 + jt(9) * 0.6} ${cy + 4 + jt(3) * 0.6})`}><Bl s={1} /><Bl s={-1} /><circle r={27} fill="#d5dfe4" stroke="#7f919b" strokeWidth={5} /><path d="M-13 -8L13 8" stroke="#7f919b" strokeWidth={6} strokeLinecap="round" /></g>
      {N(10).map((i) => { const p = mod(i / 10 + t * 5), a = i * 2.400; return <path key={i} transform={`translate(${cx - 360 + Math.cos(a) * 170 * p} ${cy + 100 * Math.sin(a) * p + 260 * p * p}) rotate(${p * 240 + i * 40}) scale(${1 - p * 0.6})`} d="M-14 -5L10 -9L14 6L-9 9Z" fill={i % 3 ? '#fff' : '#3fae93'} opacity={p < 0.92 ? 1 : 0} />; })}
      <rect width={W} height={H} fill="url(#gr)" />
    </Sv>
  );
};
