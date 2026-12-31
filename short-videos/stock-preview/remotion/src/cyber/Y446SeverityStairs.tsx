import React from 'react';
import {H, useT, W, wave} from '../lib';

/** Bauhaus: bola melompat naik lima anak tangga tahap insiden, kemudian lif geometri menurunkannya semula. */
const N = 5, SX = 560, SW = 200, SY = 860, SH = 116, COL = ['#2f8f5b', '#8fb43a', '#f4b81f', '#ee7a26', '#d9302a'], INK = '#1b1a19', CR = '#f2ead9';
const top = (i: number) => SY - (i + 1) * SH, cx = (i: number) => SX + i * SW + SW / 2;
const sm = (x: number) => { const c = Math.max(0, Math.min(1, x)); return c * c * (3 - 2 * c); };
export const Y446SeverityStairs: React.FC = () => {
  const t = (useT() + 0.33) % 1, U = 0.6, LX = SX + N * SW + 110, floor = SY - 6;
  let x: number, y: number, sq = 1, lift = floor;
  const e = (t / U) * (N + 1);
  if (t < U) { const i = Math.floor(e), f = e - i, a = i === 0 ? [SX - 130, floor] : [cx(i - 1), top(i - 1)], b = i < N ? [cx(i), top(i)] : [LX, top(N - 1)]; x = a[0] + (b[0] - a[0]) * f; y = a[1] + (b[1] - a[1]) * f - 210 * 4 * f * (1 - f) * 0.62; sq = 1 - 0.3 * Math.exp(-((Math.min(f, 1 - f) / 0.07) ** 2)); lift = i === N ? top(N - 1) : top(N - 1) + (floor - top(N - 1)) * (1 - sm((t - 0.02) / 0.3)); }
  else if (t < 0.84) { const k = sm((t - U) / 0.24); x = LX; y = top(N - 1) + (floor - top(N - 1)) * k; lift = y; }
  else { const k = (t - 0.84) / 0.16; x = LX + (SX - 130 - LX) * sm(k); y = floor + 126; lift = floor; sq = 1; if (k < 0.12) { x = LX; y = floor + 126 * (k / 0.12); } if (k > 0.9) { y = floor + 126 * (1 - (k - 0.9) / 0.1); x = SX - 130; } }
  const lit = (i: number) => (t < U ? Math.max(0, 1 - Math.abs(e - (i + 1)) * 1.7) : 0), done = t < U ? Math.min(N, Math.floor(e + 0.04)) : t < 0.84 ? N * (1 - (t - U) / 0.24) : 0;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: CR}}>
      <rect width={W} height={H} fill={CR} /><rect width={420} height={H} fill="#e5dac2" />
      <circle cx={210} cy={250} r={150} fill="#d9302a" /><path d="M210 100A150 150 0 0 1 210 400Z" fill={INK} /><g transform={`rotate(${360 * t} 210 250)`}><path d="M210 250L210 120" stroke={CR} strokeWidth={15} /><circle cx={210} cy={250} r={24} fill="#f4b81f" /></g>
      {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={60 + i * 52} y={500} width={30} height={60 + 90 * (1 + wave(t, 1, i / 6))} fill={i % 2 ? INK : '#24539e'} />)}
      <path d="M60 480H372" stroke={INK} strokeWidth={9} />
      <path d="M560 70H1120M560 104H1000M560 138H1060" stroke={INK} strokeWidth={7} /><rect x={1180} y={60} width={92} height={92} fill="#24539e" transform={`rotate(${90 * sm(t * 2) + 90 * sm(t * 2 - 1)} 1226 106)`} />
      {/* tangga */}
      {COL.map((c, i) => <g key={i}><rect x={SX + i * SW} y={top(i)} width={SW + 1} height={SY - top(i)} fill={c} /><path d={`M${SX + i * SW} ${top(i)}h${SW}v${SH * 0.5}Z`} fill="#fff" opacity={0.16 + 0.5 * lit(i)} /><rect x={SX + i * SW} y={top(i)} width={SW + 1} height={13} fill={INK} />{Array.from({length: i + 1}, (_, k) => <rect key={k} x={SX + i * SW + 30} y={top(i) + 40 + k * SH * 0.86} width={Math.max(24, 140 * (i < done ? 1 : 0.28))} height={13} fill={i > 2 ? CR : INK} opacity={0.75} />)}</g>)}
      <rect x={SX - 230} y={SY} width={230 + N * SW + 226} height={18} fill={INK} />
      {/* laluan bawah tanah */}
      <rect x={SX - 190} y={SY + 58} width={N * SW + 366} height={124} rx={62} fill={INK} /><rect x={SX - 178} y={SY + 70} width={N * SW + 342} height={100} rx={50} fill="#e5dac2" />{Array.from({length: 12}, (_, i) => <path key={i} d={`M${SX + 1040 - i * 92 - ((t * 92 * 6) % 92)} ${SY + 100}l-20 20l20 20`} stroke="#c9ba97" strokeWidth={9} fill="none" />)}
      <rect x={SX - 170} y={SY + 14} width={80} height={60} fill="#e5dac2" /><rect x={LX - 40} y={SY + 14} width={80} height={60} fill="#e5dac2" />
      {/* lif */}
      <path d={`M${LX - 78} ${top(N - 1) - 150}V${SY}M${LX + 78} ${top(N - 1) - 150}V${SY}`} stroke={INK} strokeWidth={13} /><path d={`M${LX - 100} ${top(N - 1) - 150}H${LX + 100}`} stroke={INK} strokeWidth={26} /><circle cx={LX} cy={top(N - 1) - 190} r={42} fill="#f4b81f" stroke={INK} strokeWidth={10} /><g transform={`rotate(${lift} ${LX} ${top(N - 1) - 190})`}><path d={`M${LX - 30} ${top(N - 1) - 190}H${LX + 30}M${LX} ${top(N - 1) - 220}V${top(N - 1) - 160}`} stroke={INK} strokeWidth={8} /></g>
      <path d={`M${LX} ${top(N - 1) - 148}V${lift - 110}`} stroke={INK} strokeWidth={5} /><path d={`M${LX - 60} ${lift + 6}V${lift - 60}L${LX} ${lift - 112}L${LX + 60} ${lift - 60}V${lift + 6}`} stroke="#24539e" strokeWidth={13} fill="none" /><rect x={LX - 72} y={lift} width={144} height={20} fill="#24539e" />
      {/* bola */}
      {t < U && [1, 2, 3].map((k) => { const q = e - k * 0.09, i = Math.floor(q), f = q - i; if (q < 0) return null; const a = i === 0 ? [SX - 130, floor] : [cx(i - 1), top(i - 1)], b = i < N ? [cx(i), top(i)] : [LX, top(N - 1)]; return <circle key={k} cx={a[0] + (b[0] - a[0]) * f} cy={a[1] + (b[1] - a[1]) * f - 520.8 * f * (1 - f) - 44} r={38 - k * 6} fill={INK} opacity={0.2 - k * 0.04} />; })}
      <g transform={`translate(${x} ${y}) scale(${2 - sq} ${sq})`}><circle cy={-44} r={44} fill={INK} /><path d="M0 -88A44 44 0 0 1 0 0Z" fill="#fff" /><circle cy={-44} r={44} fill="none" stroke={INK} strokeWidth={6} /></g>
    </svg>
  );
};
