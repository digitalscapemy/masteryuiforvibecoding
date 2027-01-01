// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

/** rumah api dengan tingkap pelayan | pancaran berputar, ombak | tebing laut | sisi | papercut | navy, kuning | kanan */
export const U0565LighthouseNode: React.FC = () => {
  const t = useT();
  const a = TAU * t * 2, c = Math.cos(a), s = Math.sin(a), LX = 560, LY = 250, wv = (y, am, n, sp, col2, k) => { const d = `M-20 1100V${y}` + A(50, (i) => `L${i * 40 - 20} ${(y + am * Math.abs(Math.sin(TAU * (i / 49 * n * 0.5) + TAU * 0.5 * t * sp)) * -1 + am * 0.4).toFixed(1)}`).join('') + 'V1100Z'; return <g key={k}><path d={d} fill="#050c20" opacity={0.3} transform="translate(0 -12)" /><path d={d} fill={col2} /></g>; };
  const beam = (dir) => { const e = dir > 0 ? c : -c, w = Math.abs(e), L = 1900 * e, fr1 = dir > 0 ? s : -s, o = 0.5 * (0.35 + 0.65 * Math.max(0, fr1 * 0.5 + 0.5)); return <path d={`M${LX} ${LY - 14}L${LX + L} ${LY - 40 - 190 * w}V${LY + 60 + 210 * w}L${LX} ${LY + 14}Z`} fill="url(#bm)" opacity={o} />; };
  return (
    <AbsoluteFill style={{background: '#12234a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><radialGradient id="bm" gradientUnits="userSpaceOnUse" cx={LX} cy={LY} r={1500}><stop offset="0" stopColor="#ffe58a" stopOpacity="0.95" /><stop offset="1" stopColor="#ffe58a" stopOpacity="0" /></radialGradient><RG id="gl" c="#fff3c0ee,#ffe58a66,#ffe58a00" /><LG id="sk" c="#0c1838,#1b3468,#2f5690" /></defs>
        <rect width={W} height={H} fill="url(#sk)" />{A(50, (i) => { const r = mulberry32(i + 6); return <path key={i} d="M0 -7L2 -2L7 0L2 2L0 7L-2 2L-7 0L-2 -2Z" fill="#fff3d0" opacity={0.5 + 0.5 * wave(t, 1 + (i % 3), r())} transform={`translate(${r() * W} ${r() * 560}) scale(${0.5 + r() * 1.1})`} />; })}
        {[[1180, 190, 1.2], [1560, 330, 0.9]].map(([x, y, q], i) => <g key={i} transform={`translate(${x + 30 * wave(t, 1, i * 0.3)} ${y}) scale(${q})`}><path d="M-120 30a34 34 0 0 1 8 -66a62 62 0 0 1 114 -16a46 46 0 0 1 72 40a26 26 0 0 1 -4 42Z" fill="#050c20" opacity={0.3} transform="translate(6 12)" /><path d="M-120 30a34 34 0 0 1 8 -66a62 62 0 0 1 114 -16a46 46 0 0 1 72 40a26 26 0 0 1 -4 42Z" fill="#48699c" /></g>)}
        {s < 0 && <>{beam(1)}{beam(-1)}</>}{wv(700, 30, 9, 1, '#34598f', 0)}{wv(770, 36, 7, -2, '#274a80', 1)}
        <path d="M180 900L260 780L380 740H740L830 800L960 860L1010 1000H120Z" fill="#050c20" opacity={0.3} transform="translate(8 -10)" /><path d="M180 900L260 780L380 740H740L830 800L960 860L1010 1000H120Z" fill="#5b4a58" /><path d="M260 780L380 740L420 800L340 860ZM740 740L830 800L760 850L690 790Z" fill="#756273" />
        <path d="M455 760L490 330H630L665 760Z" fill="#050c20" opacity={0.3} transform="translate(12 10)" /><path d="M455 760L490 330H630L665 760Z" fill="#fdf6e6" />{[0, 1].map((i) => <path key={i} d={`M${482.7 - i * 17.1 - 0} ${420 + i * 210}L${637.3 + i * 17.1} ${420 + i * 210}L${643.8 + i * 17.1} ${500 + i * 210}H${476.2 - i * 17.1}Z`} fill="#e0503f" />)}<path d="M600 330H630L665 760H610Z" fill="#14264a" opacity={0.14} />
        {[0, 1, 2].map((i) => { const y = 350 + i * 0 + [0, 168, 378][i] - (i ? 14 : -4), w = [84, 96, 104][i]; return <g key={i}><rect x={LX - w / 2} y={y} width={w} height={i ? 90 : 52} rx={9} fill="#14264a" />{A(i ? 3 : 2, (j) => <g key={j}><rect x={LX - w / 2 + 8} y={y + 8 + j * 26} width={w - 16} height={19} rx={4} fill="#2b4678" />{[0, 1, 2].map((k) => <circle key={k} cx={LX + w / 2 - 50 + k * 14} cy={y + 17.5 + j * 26} r={4.5} fill={['#ffe06a', '#7dffc0', '#ff8f7a'][k]} opacity={0.25 + 0.75 * Math.max(0, wave(t, 2 + ((i + j + k) % 3), i * 0.3 + j * 0.2 + k * 0.37))} />)}</g>)}</g>; })}
        <path d="M470 326H650V344H470Z" fill="#14264a" /><path d="M476 326V296M506 326V296M536 326V296M584 326V296M614 326V296M644 326V296M470 296H650" stroke="#14264a" strokeWidth={6} /><rect x={508} y={202} width={104} height={100} fill="#ffe99a" /><path d="M508 202V302M543 202V302M577 202V302M612 202V302" stroke="#14264a" strokeWidth={6} /><path d="M494 204L560 142L626 204Z" fill="#e0503f" /><circle cx={560} cy={136} r={11} fill="#14264a" /><circle cx={LX} cy={LY} r={170 + 40 * Math.abs(s)} fill="url(#gl)" opacity={0.65 + 0.35 * Math.abs(s)} />
        {s >= 0 && <>{beam(1)}{beam(-1)}</>}{wv(860, 42, 6, 2, '#1d3c70', 2)}{wv(950, 46, 5, -1, '#15305c', 3)}{wv(1030, 40, 6, 2, '#0e2347', 4)}
        <g transform={`translate(1420 ${800 + 10 * wave(t, 2)}) rotate(${4 * wave(t, 2, 0.2)})`}><path d="M-70 0H74L50 34H-52Z" fill="#e0503f" /><path d="M-4 -6V-120L64 -6ZM-14 -6V-96L-58 -6Z" fill="#fdf6e6" /></g>
      </svg>
    </AbsoluteFill>
  );
};
