import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const L = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const seg = (t: number, a: number, b: number) => { const k = Math.min(1, Math.max(0, (t - a) / (b - a))); return k * k * (3 - 2 * k); };
/** Naik a..b, tahan, turun c..d. */
const win = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
/** Palang tumpul: pusat x,y, separuh lebar r, separuh tebal w. */
const plus = (x: number, y: number, r: number, w = r * 0.36) => `M${x - w} ${y - r}h${2 * w}v${r - w}h${r - w}v${2 * w}h${w - r}v${r - w}h${-2 * w}v${w - r}h${w - r}v${-2 * w}h${r - w}z`;

/** Turniket gaya risograph: batang pemulas berpusing, tali tertarik masuk dan jalur mengetat. */
export const D077Tourniquet: React.FC = () => {
  const t = useT(), a = win(t, 0.06, 0.44, 0.56, 0.94), rot = 540 * a, sq = 1 - 0.12 * a, K = '#1d1f24', O = '#f2662b', cx = 1190, cy = 540;
  return (
    <Sv bg="#f4ead6">
      <defs><pattern id="d1" width={14} height={14} patternUnits="userSpaceOnUse" patternTransform="rotate(25)"><circle cx={7} cy={7} r={3.600} fill="#1d1f24" /></pattern><pattern id="d2" width={12} height={12} patternUnits="userSpaceOnUse" patternTransform="rotate(-15)"><circle cx={6} cy={6} r={2.600} fill="#f2662b" /></pattern><pattern id="wv" width={16} height={16} patternUnits="userSpaceOnUse"><path d="M0 0L8 8L16 0M0 8L8 16L16 8" stroke="#f4ead6" strokeWidth={2} fill="none" opacity={0.25} /></pattern><pattern id="gr" width={170} height={170} patternUnits="userSpaceOnUse">{L(80, 5, (r, i) => <circle key={i} cx={r() * 170} cy={r() * 170} r={0.8 + r() * 1.700} fill="#f4ead6" />)}</pattern></defs>
      <circle cx={cx} cy={cy} r={440} fill={O} opacity={0.18} /><circle cx={cx + 14} cy={cy + 10} r={440} fill="url(#d2)" opacity={0.55} />
      {N(16).map((i) => { const q = (i / 16) * TAU, r0 = 476 + 18 * wave(t, 4, i / 8); return <path key={i} d={`M${cx + r0 * Math.cos(q)} ${cy + r0 * Math.sin(q)}L${cx + (r0 + 40) * Math.cos(q)} ${cy + (r0 + 40) * Math.sin(q)}`} stroke={O} strokeWidth={13} strokeLinecap="round" opacity={0.3 + 0.7 * a} />; })}
      <g transform={`translate(${cx} ${cy})`}>
        <path d={`M-1300 ${-86 * sq}H-700Q-460 ${-92 * sq} -260 ${-104 * sq}H300Q560 ${-92 * sq} 780 ${-86 * sq}V${86 * sq}Q560 ${92 * sq} 300 ${104 * sq}H-260Q-460 ${92 * sq} -700 ${86 * sq}H-1300Z`} fill={K} /><path d={`M-1300 ${-86 * sq}H-700Q-460 ${-92 * sq} -260 ${-104 * sq}H300Q560 ${-92 * sq} 780 ${-86 * sq}V${86 * sq}Q560 ${92 * sq} 300 ${104 * sq}H-260Q-460 ${92 * sq} -700 ${86 * sq}H-1300Z`} fill="url(#wv)" /><path d={`M-1300 ${-66 * sq}H780M-1300 ${66 * sq}H780`} stroke="#f4ead6" strokeWidth={5} strokeDasharray="20 12" strokeDashoffset={-a * 96} opacity={0.65} />
        <rect x={-600} y={-128} width={110} height={256} rx={24} fill={O} /><rect x={-600} y={-128} width={110} height={256} rx={24} fill="url(#d1)" opacity={0.28} /><rect x={-566} y={-88} width={42} height={176} rx={14} fill="#f4ead6" /><rect x={-556} y={-88} width={20} height={176} fill={K} />
        <rect x={-300} y={-140} width={620} height={280} rx={38} fill={O} /><rect x={-300} y={20} width={620} height={120} rx={38} fill="url(#d1)" opacity={0.3} /><rect x={-262} y={-52} width={544} height={104} rx={26} fill={K} /><path d={`M-262 ${-24}H${-70 * (1 - a * 0.4)}L-30 0L${-70 * (1 - a * 0.4)} 24H-262ZM282 ${-24}H${70 * (1 - a * 0.4)}L30 0L${70 * (1 - a * 0.4)} 24H282Z`} fill="#f4ead6" />
        <g transform="translate(222 0)"><path d="M-26 -190V-72M-26 190V72" stroke={K} strokeWidth={0} /><path d="M-54 -176Q-54 -206 -24 -206H24Q54 -206 54 -176V-120H26V-172H-26V-120H-54Z" fill={K} opacity={0.96} /></g>
        <g transform="translate(16 20)" opacity={0.3}><g transform={`rotate(${rot})`}><rect x={-250} y={-24} width={500} height={48} rx={24} fill={K} /></g></g>
        <g transform={`rotate(${rot})`}><rect x={-250} y={-24} width={500} height={48} rx={24} fill={K} stroke="#f4ead6" strokeWidth={5} />{[-1, 1].map((s) => N(6).map((i) => <rect key={`${s}${i}`} x={s * (104 + i * 23) - 5} y={-18} width={10} height={36} rx={4} fill="#f4ead6" opacity={0.55} />))}<circle cx={-232} r={13} fill={O} /><circle cx={232} r={13} fill={O} /></g>
        {N(3).map((i) => <path key={i} d={`M${-26 + i * 6} ${-30 + i * 24}Q0 ${-16 + i * 24} ${26 - i * 6} ${-26 + i * 24}`} stroke="#f4ead6" strokeWidth={13} fill="none" opacity={a} strokeLinecap="round" transform={`rotate(${rot})`} />)}<circle r={31} fill={O} stroke={K} strokeWidth={8} /><path d={plus(0, 0, 15)} fill="#f4ead6" />
      </g>
      <g transform="translate(300 250)">{N(40).map((i) => { const on = i / 40 < a, q = ((i / 40) * 360 - 90) * 0.0174533; return <path key={i} d={`M${100 * Math.cos(q)} ${100 * Math.sin(q)}L${128 * Math.cos(q)} ${128 * Math.sin(q)}`} stroke={on ? O : K} strokeWidth={9} strokeLinecap="round" opacity={on ? 1 : 0.25} />; })}<circle r={72} fill={K} /><path d={`M0 0V-48`} stroke="#f4ead6" strokeWidth={9} strokeLinecap="round" transform={`rotate(${360 * a})`} /><circle r={10} fill={O} /></g>
      <rect width={W} height={H} fill="url(#gr)" opacity={0.5} />
    </Sv>
  );
};
