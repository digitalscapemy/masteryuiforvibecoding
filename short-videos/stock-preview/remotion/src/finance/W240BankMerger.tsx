import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Bauhaus: dua bank geometri menggelongsor, bercantum menjadi satu bangunan besar kemudian berpisah semula. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const fr = (x: number) => ((x % 1) + 1) % 1;
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const R = '#e23d2e', B = '#1f56a8', Y = '#f7c52b', K = '#17161a', CR = '#f4ecdc';
const DT = many(4, 500, (r) => ({x: r() * W, y: r() * H, s: 0.8 + r() * 1.7}));

export const W240BankMerger: React.FC = () => {
  const t = (useT() + 0.5) % 1;
  const m = ss(0.12, 0.4, t) - ss(0.66, 0.92, t), dx = 470 * (1 - m), sq = Math.exp(-(((t - 0.4) / 0.022) ** 2)) * 14, gr = ss(0.38, 0.5, t) - ss(0.6, 0.68, t);
  const Half = ({s, c1, c2, c3}: {s: number; c1: string; c2: string; c3: string}) => <g transform={`translate(${960 + s * (dx + 0)} 0) scale(${s} 1)`}>
    <rect x={0} y={850} width={390 - sq} height={44} fill={K} /><rect x={0} y={812} width={350 - sq} height={38} fill={c2} /><rect x={0} y={470} width={320 - sq} height={342} fill={c1} />
    {[24, 122, 220].map((x, i) => <g key={x}><rect x={x} y={500} width={62} height={312} fill={i % 2 ? c3 : CR} /><path d={`M${x} 500a31 31 0 0 1 62 0Z`} fill={K} /><rect x={x + 40} y={500} width={22} height={312} fill={K} opacity={0.14} /></g>)}
    <rect x={0} y={420} width={350 - sq} height={50} fill={K} /><path d="M0 420V210L370 420Z" fill={c2} /><path d="M0 210A150 150 0 0 1 150 296L0 420Z" fill={c3} opacity={0} /><path d="M0 390V270L212 390Z" fill={c1} />
  </g>;
  return (
    <AbsoluteFill style={{background: '#f4ecdc'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill={CR} />
        <g transform={`rotate(${wave(t, 1) * 4} 960 540)`}><circle cx={330} cy={250} r={190} fill={Y} /><path d="M330 60A190 190 0 0 1 330 440Z" fill={R} /><circle cx={330} cy={250} r={66} fill={CR} /></g>
        <g transform={`translate(1620 230) rotate(${t * 360})`}><rect x={-120} y={-120} width={240} height={240} fill={B} /><path d="M-120 -120L120 120H-120Z" fill={K} /><circle r={58} fill={Y} /></g>
        {seq(7).map((i) => <rect key={i} x={60 + i * 34} y={600} width={14} height={180 + 60 * wave(t, 1, i * 0.12)} fill={i % 3 ? K : R} />)}{seq(5).map((i) => seq(4).map((j) => <circle key={`${i}-${j}`} cx={1660 + i * 46} cy={600 + j * 46} r={9 + 6 * wave(t, 1, (i + j) * 0.11)} fill={(i + j) % 3 ? B : R} />))}
        <path d="M0 894H1920V1080H0Z" fill={B} /><path d="M0 894H1920V912H0Z" fill={K} /><path d={`M${960 - 700 * (0.5 + m / 2)} 1080L960 912L${960 + 700 * (0.5 + m / 2)} 1080Z`} fill={Y} /><path d={`M${960 - 340 * (0.5 + m / 2)} 1080L960 912L${960 + 340 * (0.5 + m / 2)} 1080Z`} fill={R} />
        <g transform={`translate(960 894) scale(${1 + gr * 0.1}) translate(-960 -894)`}><Half s={-1} c1={R} c2={Y} c3={Y} /><Half s={1} c1={B} c2={R} c3={Y} /><g transform={`translate(960 330) rotate(${m * 180}) scale(${gr})`}><circle r={64} fill={K} /><path d="M-64 0A64 64 0 0 1 64 0Z" fill={Y} /><circle r={24} fill={CR} /></g>
          {dx > 1 && [-1, 1].map((s) => <circle key={s} cx={960 + s * (dx + 66)} cy={340} r={24} fill={K} opacity={0} />)}</g>
        {(() => { const u = (t - 0.4) / 0.12; return u > 0 && u < 1 ? seq(12).map((i) => <path key={i} transform={`translate(960 560) rotate(${i * 30 + 15})`} d={`M${430 + u * 260} -7H${430 + u * 260 + 90 * (1 - u)}V7H${430 + u * 260}Z`} fill={[R, B, K][i % 3]} />) : null; })()}
        {dx > 80 && [-1, 1].map((s) => seq(3).map((i) => { const u = fr(t * 6 + i / 3), dir = t < 0.5 ? -s : s; return <path key={`${s}${i}`} transform={`translate(${960 + dir * -1 * (40 + 0) + dir * u * 90 - dir * 60} 640) scale(${dir} 1)`} d="M-20 -34L18 0L-20 34" stroke={K} strokeWidth={13} fill="none" opacity={Math.sin(u * Math.PI) * ss(80, 200, dx) * ss(0, 0.03, t) * (1 - ss(0.96, 0.995, t)) * (i === 1 ? 1 : 0.6)} />; }))}
        {DT.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r={d.s} fill={i % 2 ? K : '#fff'} opacity={0.16} />)}
      </svg>
    </AbsoluteFill>
  );
};
