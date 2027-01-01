// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';


const SG = 260, WA = 190;
/** Robot panjat memasang menara kekuda segmen demi segmen, lukisan garis. */
export const Z0242TrussBuilders: React.FC = () => {
  const t = useT();
  const N = 3, T = t * N, k = Math.floor(T), u = T - k, e = (q) => { q = Math.min(1, Math.max(0, q)); return q * q * (3 - 2 * q); }, cam = T * SG, TY = 300, CX = 1240, top = TY + ((T % 1) * SG), y0 = (i) => top + i * SG;
  const bar = (q0, x0, y00, x1, y1) => { const q = e((u - q0) / 0.14); return q > 0 && <path d={`M${x0} ${y00}L${x0 + (x1 - x0) * q} ${y00 + (y1 - y00) * q}`} />; };
  const yt = top - SG;
  const Bot = ({x, y, s, ph, ca}) => { const st = wave(t, 18, ph) * 13; return <g transform={`translate(${x} ${y}) scale(${s} 1)`}><path d={`M0 -46L-38 ${-60 + st}M0 40L-38 ${54 - st}`} strokeWidth={11} /><path d={`M-38 ${-70 + st}v22M-38 ${44 - st}v22`} strokeWidth={17} stroke="#f26b1d" /><rect x={-12} y={-58} width={78} height={112} rx={20} fill="#ffc933" strokeWidth={6} /><path d="M6 24H48M6 38H34" strokeWidth={5} /><circle cx={30} cy={-22} r={19} fill="#fff" strokeWidth={5} /><circle cx={34} cy={-24} r={7} fill="#1c1a17" /><path d="M36 -58V-84" strokeWidth={5} /><circle cx={36} cy={-90} r={8} fill="#f26b1d" strokeWidth={4} />{ca && <path d="M52 -6L120 -40M104 -150L142 72" strokeWidth={10} />}</g>; };
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<rect width={W} height={H} fill="#ffe9a8" /><circle cx={560} cy={420} r={270} fill="#ffd75e" />
<g fill="none" stroke="#1c1a17" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round">{[0, 1, 2, 3, 4].map((i) => { const y = ((i * 260 + t * 1300) % 1300 + 1300) % 1300 - 110, x = [180, 700, 1560, 420, 1700][i]; return <path key={i} d={`M${x - 130} ${y}H${x + 130}M${x - 110} ${y}q-34 -44 20 -54q10 -56 72 -38q50 -48 94 6q62 -6 50 46q22 12 2 40`} fill="#fff" />; })}
{[0, 1, 2].map((i) => { const u2 = (t * 2 + i / 3) % 1; return <path key={i} d={`M${-60 + u2 * 2040} ${200 + i * 90 - u2 * 120}q18 ${-18 - 9 * wave(t, 20, i * 0.3)} 32 0q14 ${-18 - 9 * wave(t, 20, i * 0.3)} 32 0`} strokeWidth={5} />; })}
<g strokeWidth={9}>{[0, 1, 2, 3].map((i) => { const a = y0(i), b = a + SG; return <g key={i}><path d={`M${CX - WA} ${b}L${CX + WA} ${a}M${CX - WA} ${a}L${CX + WA} ${b}`} strokeWidth={6} opacity={0.75} /><path d={`M${CX - WA} ${a}V${b}M${CX + WA} ${a}V${b}M${CX - WA} ${a}H${CX + WA}`} strokeWidth={13} /><path d={`M${CX - WA + 70} ${a + 24}V${b - 24}M${CX + WA - 70} ${a + 24}V${b - 24}`} strokeWidth={3} opacity={0.45} />{[-1, 1].map((s) => <circle key={s} cx={CX + s * WA} cy={a} r={15} fill="#f26b1d" strokeWidth={5} />)}<circle cx={CX} cy={(a + b) / 2} r={12} fill="#ffe9a8" strokeWidth={5} /></g>; })}
<g strokeWidth={13}>{bar(0.12, CX - WA, top, CX - WA, yt)}{bar(0.12, CX + WA, top, CX + WA, yt)}{bar(0.32, CX - WA, yt, CX + WA, yt)}</g><g strokeWidth={6} opacity={0.75}>{bar(0.54, CX - WA, top, CX + WA, yt)}{bar(0.68, CX + WA, top, CX - WA, yt)}</g>{u > 0.28 && [-1, 1].map((s) => <circle key={s} cx={CX + s * WA} cy={yt} r={15 * e((u - 0.28) / 0.06)} fill="#f26b1d" strokeWidth={5} />)}{u > 0.8 && <circle cx={CX} cy={yt + SG / 2} r={12 * e((u - 0.8) / 0.06)} fill="#ffe9a8" strokeWidth={5} />}</g>
<path d={`M${CX - WA} ${TY + 620}V-20`} strokeWidth={2} opacity={0} /><Bot x={CX + WA + 42} y={TY + 110 - 50 * Math.cos(TAU * u) + 40} s={1} ph={0} ca /><Bot x={CX - WA - 42} y={TY + 150 + 50 * Math.cos(TAU * u)} s={-1} ph={0.5} ca={u < 0.5} /><Bot x={CX + WA + 42} y={TY + 560 + 40 * wave(t, 3, 0.2)} s={1} ph={0.25} /></g>
{[0.26, 0.46, 0.66, 0.8].map((q, i) => { const v = (u - q) / 0.1; return v > 0 && v < 1 && <g key={i} transform={`translate(${[CX - WA, CX + WA, CX + WA, CX - WA][i]} ${yt})`}>{Array.from({length: 8}, (_, j) => <path key={j} transform={`rotate(${j * 45})`} d={`M0 ${-20 - v * 30}V${-32 - v * 44}`} stroke="#f26b1d" strokeWidth={7} strokeLinecap="round" opacity={1 - v} />)}</g>; })}
    </svg></AbsoluteFill>
  );
};
