import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * k * (k * (k * 6 - 15) + 10); };
const S = {fill: '#0f3f86', stroke: '#eaf4ff', strokeWidth: 4, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const hat = (w: number, h: number) => Array.from({length: Math.floor((w + h) / 16)}, (_, i) => { const k = i * 16 + 8, x0 = Math.max(0, k - h), y0 = Math.min(k, h), x1 = Math.min(k, w), y1 = Math.max(0, k - w); return `M${x0} ${y0}L${x1} ${y1}`; }).join('');
const Spring: React.FC<{h: number; x: number}> = ({h, x}) => <path d={'M' + Array.from({length: 13}, (_, i) => `${x + (i % 2 ? 18 : -18)} ${(h * i) / 12}`).join('L')} fill="none" stroke="#ffd76a" strokeWidth={5} strokeLinejoin="round" />;

/** Pelan biru mangga: gelung, bola pengunci, silinder, spring, badan dan plat terpisah sepanjang paksi lalu bercantum. */
export const Y018PadlockExploded: React.FC = () => {
  const t = useT(), e = ss(0.08, 0.36, (t + 0.5) % 1) - ss(0.6, 0.9, (t + 0.5) % 1), X = 640;
  const dim = (y0: number, y1: number, x: number) => <g stroke="#8fc3ff" strokeWidth={2.5} fill="none"><path d={`M${x} ${y0}V${y1}M${x - 14} ${y0}h28M${x - 14} ${y1}h28`} /><path d={`M${x - 7} ${y0 + 16}L${x} ${y0}L${x + 7} ${y0 + 16}M${x - 7} ${y1 - 16}L${x} ${y1}L${x + 7} ${y1 - 16}`} /></g>;
  const ys = 330 - 128 * e, yb = 480 - 105 * e, yc = 600 - 20 * e, yp = 700 + 60 * e, yq = 846 + 130 * e;
  return (
    <AbsoluteFill style={{background: '#0d3a7d'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.35" cy="0.45" r="0.9"><stop offset="0" stopColor="#1a59ae" /><stop offset="0.6" stopColor="#0f438f" /><stop offset="1" stopColor="#082a61" /></radialGradient>
          <pattern id="g1" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" fill="none" stroke="#8fc3ff" strokeWidth="1" opacity="0.2" /></pattern><pattern id="g2" width="150" height="150" patternUnits="userSpaceOnUse"><path d="M150 0H0V150" fill="none" stroke="#a9d2ff" strokeWidth="2" opacity="0.28" /></pattern>
          <clipPath id="bdc"><path d={`M${X - 190} 470H${X + 190}V846H${X - 190}Z`} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#g1)" /><rect width={W} height={H} fill="url(#g2)" />
        <rect x={34} y={34} width={W - 68} height={H - 68} fill="none" stroke="#cfe6ff" strokeWidth={4} />
        <path d={`M${X} 60V1020`} stroke="#ffd76a" strokeWidth={2.5} strokeDasharray="34 10 6 10" strokeDashoffset={-t * 120} />
        {/* gelung */}
        <g transform={`translate(${X} ${ys})`}><path d="M-128 200V-20A128 128 0 0 1 128 -20V120H72V-20A72 72 0 0 0 -72 -20V200Z" {...S} /><path d="M-114 180V-20A114 114 0 0 1 60 -112" fill="none" stroke="#8fc3ff" strokeWidth={3} /><path d="M-128 150H-104V172H-128M72 90H92V108H72" {...S} fill="#0a2f68" /></g>
        {/* bola */}
        {[-1, 1].map((s) => <g key={s}><circle cx={X + s * (58 + 96 * e)} cy={yb + 56} r={21} {...S} fill="#2563b8" /><path d={`M${X + s * (58 + 96 * e) - 9} ${yb + 48}a12 12 0 0 1 9 -6`} stroke="#fff" strokeWidth={3} fill="none" />{e > 0.1 && <path d={`M${X + s * 60} ${yb + 56}H${X + s * (32 + 96 * e)}`} stroke="#ffd76a" strokeWidth={2.5} strokeDasharray="8 8" opacity={e} />}</g>)}
        {/* badan (terpisah kiri/kanan) */}
        {[-1, 1].map((s) => <g key={s} transform={`translate(${s * 190 * e} ${60 * e})`}><path d={s < 0 ? `M${X - 190} 510Q${X - 190} 480 ${X - 160} 480H${X - 62}V846H${X - 160}Q${X - 190} 846 ${X - 190} 816Z` : `M${X + 190} 510Q${X + 190} 480 ${X + 160} 480H${X + 62}V846H${X + 160}Q${X + 190} 846 ${X + 190} 816Z`} {...S} /><g transform={`translate(${s < 0 ? X - 186 : X + 64} 486)`} opacity={0.35 + 0.5 * e}><path d={hat(122, 354)} stroke="#8fc3ff" strokeWidth={2} /></g></g>)}
        {/* silinder */}
        <g transform={`translate(${X} ${yc})`}><rect x={-54} y={-64} width={108} height={150} rx={8} {...S} fill="#1c55a6" /><path d="M-54 -34H54M-54 58H54" stroke="#eaf4ff" strokeWidth={3} />{[-30, -10, 10, 30].map((x, i) => <g key={x}><rect x={x - 6} y={-20 + (i % 2) * 8} width={12} height={36} fill="#ffd76a" /><rect x={x - 6} y={20 + (i % 2) * 8} width={12} height={22} fill="#eaf4ff" /></g>)}</g>
        <g transform={`translate(${X} ${yp})`}><Spring x={0} h={56 + 34 * e} /></g>
        <g transform={`translate(${X} ${yq - 40})`}><path d="M-54 -30H54V6H-54Z" {...S} fill="#1c55a6" /><circle cy={-12} r={9} {...S} fill="#0a2f68" /></g>
        <g transform={`translate(${X} ${yq})`}><path d="M-176 0H176L160 34H-160Z" {...S} /><path d="M-9 8h18v18h-18Z" {...S} fill="#0a2f68" /></g>
        {dim(ys - 148, ys + 200, 250)}{dim(480 + 60 * e, 846 + 60 * e, 180)}
        <g stroke="#8fc3ff" strokeWidth={2.5} fill="none">{[[X + 130, ys - 30, 1040, 170], [X + 78 + 96 * e, yb + 56, 1090, 330], [X + 54, yc + 10, 1130, 500], [X + 20, yp + 40, 1090, 690], [X + 170, yq + 16, 1040, 880]].map(([x, y, a, b], i) => <g key={i}><path d={`M${x} ${y}L${a} ${b}H${a + 80}`} strokeDasharray="600" strokeDashoffset={600 * (1 - e)} /><circle cx={x} cy={y} r={6} fill="#ffd76a" stroke="none" opacity={e} /><circle cx={a + 104} cy={b} r={22} opacity={e} stroke="#eaf4ff" /><circle cx={a + 104} cy={b} r={6 + 3 * wave(t, 3, i * 0.2)} fill="#ffd76a" stroke="none" opacity={e} />{[0, 1].map((k) => <rect key={k} x={a + 142} y={b - 15 + k * 18} width={(150 - k * 50 - i * 8) * e} height={9} fill="#8fc3ff" stroke="none" opacity={0.6 - k * 0.2} />)}</g>)}</g>
        <g transform="translate(1660 900)" fill="none" stroke="#cfe6ff" strokeWidth={3}><rect x={-180} y={-60} width={380} height={160} /><path d="M-180 -10H200M10 -60V100M-180 45H10" /><circle cx={104} cy={45} r={36} /><path d="M104 -2V92M58 45H150" strokeDasharray="12 5 3 5" /></g>
        <g transform={`translate(1500 300) rotate(${t * 60})`} opacity={0.32} fill="none" stroke="#8fc3ff" strokeWidth={2.5}><circle r={150} /><circle r={96} strokeDasharray="14 8" />{[0, 60, 120].map((a) => <path key={a} d="M-172 0H172" transform={`rotate(${a})`} strokeDasharray="30 8 6 8" />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
