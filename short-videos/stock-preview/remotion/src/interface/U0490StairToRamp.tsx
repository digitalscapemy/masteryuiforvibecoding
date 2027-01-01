// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const mx = (a: number, b: number, k: number) => a + (b - a) * k;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

/** tangga bertukar jadi tanjakan untuk robot roda | anak tangga rata jadi cerun, robot naik | plaza | sisi | flat vektor | terakota, biru | atas */
export const U0490StairToRamp: React.FC = () => {
  const t = (useT() + 0.47) % 1;
  const k = ss(0.16, 0.32, t) - ss(0.8, 0.94, t), N = 7, x0 = 760, sw = 104, st = 58, y0 = 890, top = y0 - N * st, mv = cl((t - 0.32) / 0.34), e = mv * mv * (3 - 2 * mv);
  const rx0 = mx(-120, 640, ss(0, 0.24, t)), L = x0 + N * sw, path = (s) => { const a = 640, x = a + s * (L + 330 - a), y = x < x0 - 30 ? y0 : x < L ? y0 - (x - x0 + 30) * (N * st) / (N * sw + 30) : top; return [x, y]; };
  const [px, py] = t < 0.32 ? [rx0, y0] : path(e), an = t >= 0.32 && px > x0 - 50 && px < L + 10 ? -Math.atan2(N * st, N * sw + 30) * 360 / TAU * Math.min(1, (px - x0 + 60) / 60, (L + 30 - px) / 60) : 0, out = t > 0.66 ? ss(0.66, 0.78, t) : 0, X = px + out * 620;
  return (
    <AbsoluteFill style={{background: '#bfe0f0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <rect width={W} height={H} fill="#bfe0f0" /><circle cx={330} cy={250} r={90} fill="#fff3c9" />{[0, 1, 2].map((i) => { const u = fr(i / 3 + t); return <g key={i} transform={`translate(${-200 + u * 2320} ${190 + i * 90})`} fill="#fff" opacity={0.9}><circle cx={-46} r={34} /><circle cy={-18} r={46} /><circle cx={50} cy={-2} r={36} /><rect x={-80} width={166} height={34} rx={17} /></g>; })}
        {[[0, 300, 180], [190, 420, 150], [350, 260, 200], [1450, 330, 170], [1630, 480, 150], [1790, 380, 170]].map(([x, h, w], i) => <g key={i}><rect x={x} y={y0 - h} width={w} height={h} fill="#9ccbe0" />{A(Math.floor(h / 70), (j) => <path key={j} d={`M${x + 24} ${y0 - h + 40 + j * 66}h${w - 48}`} stroke="#bfe0f0" strokeWidth={16} strokeDasharray="22 16" />)}</g>)}
        <path d={`M${L} ${top}H1930V${y0 + 10}H${L}Z`} fill="#c9633f" /><path d={`M${L} ${top}H1930V${top + 22}H${L}Z`} fill="#e9855c" />{A(4, (i) => <path key={i} d={`M${L + 20} ${top + 90 + i * 84}H1930`} stroke="#b25432" strokeWidth={6} />)}<rect y={y0} width={W} height={200} fill="#7d4a3a" /><rect y={y0} width={W} height={20} fill="#9a6150" />
        {A(N, (i) => { const x = x0 + i * sw, yl = y0 - (i + 1) * st, a = y0 - i * st, yA = mx(yl, a, k), yB = yl; return <g key={i}><path d={`M${x - 1} ${y0}V${yA}L${x + sw + 1} ${yB}V${y0}Z`} fill={i % 2 ? '#c9633f' : '#d06b46'} /><path d={`M${x - 2} ${yA}L${x + sw + 2} ${yB}V${yB + 20}L${x - 2} ${yA + 20}Z`} fill="#f2a07a" /></g>; })}<path d={`M${x0 - 46 * k} ${y0}L${x0} ${y0 - 4}V${y0}Z`} fill="#f2a07a" />
        <path d={`M${x0 + 20} ${y0 - 30}V${y0 - 190}L${L + 30} ${top - 160}H1920M${L + 30} ${top}V${top - 160}M${x0 + 380} ${y0 - 220}V${y0 - 370}`} stroke="#2f5f86" strokeWidth={13} fill="none" strokeLinejoin="round" opacity={0.9} />{[1690, 1850].map((x) => <path key={x} d={`M${x} ${top}V${top - 160}`} stroke="#2f5f86" strokeWidth={13} />)}
        <g transform={`translate(${X} ${py}) rotate(${an})`}><ellipse cy={2} rx={84} ry={9} fill="#3a1f16" opacity={0.3} /><rect x={-66} y={-122} width={132} height={84} rx={28} fill="#fff" /><path d="M-66 -70H66V-66Q66 -38 38 -38H-38Q-66 -38 -66 -66Z" fill="#2f7fd0" /><rect x={-34} y={-196} width={92} height={66} rx={28} fill="#fff" /><rect x={-16} y={-182} width={66} height={38} rx={18} fill="#1f3550" /><circle cx={6} cy={-163} r={8} fill="#7df0ff" /><circle cx={32} cy={-163} r={8} fill="#7df0ff" /><path d="M10 -196V-222" stroke="#2f7fd0" strokeWidth={7} /><circle cx={10} cy={-226} r={10} fill="#ffb02e" opacity={0.7 + 0.3 * wave(t, 6)} />{[-42, 42].map((x) => <g key={x} transform={`translate(${x} -24) rotate(${(X / 24) * 57.3})`}><circle r={26} fill="#22324a" /><path d="M0 -17V17M-17 0H17" stroke="#8fb6d6" strokeWidth={6} /></g>)}</g>
      </svg>
    </AbsoluteFill>
  );
};
