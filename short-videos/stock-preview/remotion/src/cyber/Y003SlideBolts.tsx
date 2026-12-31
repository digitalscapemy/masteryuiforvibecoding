import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * k * (k * (k * 6 - 15) + 10); };
const r = mulberry32(12);
const GRAIN = Array.from({length: 150}, () => { const p = Math.floor(r() * 7), x = p * 200 + 16 + r() * 168, y = r() * 900 - 100, l = 180 + r() * 620, b = (r() - 0.5) * 22; return {d: `M${x} ${y}C${x + b} ${y + l * 0.3} ${x - b} ${y + l * 0.7} ${x + b * 0.4} ${y + l}`, w: 1.5 + r() * 4, o: 0.12 + r() * 0.25, c: r() > 0.3 ? '#2a1307' : '#d79a5c'}; });
const KNOT = [[300, 240], [910, 700], [1290, 180], [110, 830], [710, 470]];

/** Tiga selak besi pada pintu kayu lama: menggelongsor masuk ke bingkai satu demi satu, cahaya di celah pintu. */
export const Y003SlideBolts: React.FC = () => {
  const t = useT();
  const k = [0, 1, 2].map((i) => ss(0.06 + i * 0.11, 0.18 + i * 0.11, t) - ss(0.56 + i * 0.11, 0.68 + i * 0.11, t));
  const open = 1 - (k[0] + k[1] + k[2]) / 3, X = 1400;
  return (
    <AbsoluteFill style={{background: '#2b170b'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="pk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#4a2711" /><stop offset="0.1" stopColor="#8a5227" /><stop offset="0.6" stopColor="#7a4520" /><stop offset="1" stopColor="#3c1e0c" /></linearGradient>
          <linearGradient id="st" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8f857a" /><stop offset="1" stopColor="#4c4640" /></linearGradient>
          <linearGradient id="ir" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8b9197" /><stop offset="0.16" stopColor="#c9d0d4" /><stop offset="0.4" stopColor="#50565b" /><stop offset="1" stopColor="#1a1d20" /></linearGradient>
          <linearGradient id="pl" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#5b6066" /><stop offset="0.5" stopColor="#34383c" /><stop offset="1" stopColor="#191b1e" /></linearGradient>
          <radialGradient id="kn" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#e8eef0" /><stop offset="0.35" stopColor="#7d858a" /><stop offset="1" stopColor="#17191b" /></radialGradient>
          <linearGradient id="gap" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ff9a2e" stopOpacity="0" /><stop offset="0.5" stopColor="#ffd27a" /><stop offset="1" stopColor="#ff9a2e" stopOpacity="0" /></linearGradient>
          <linearGradient id="dk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#120803" stopOpacity="0.72" /><stop offset="0.45" stopColor="#120803" stopOpacity="0.15" /><stop offset="1" stopColor="#120803" stopOpacity="0" /></linearGradient>
          <radialGradient id="lamp"><stop offset="0" stopColor="#ffd08a" stopOpacity="0.5" /><stop offset="1" stopColor="#ffb050" stopOpacity="0" /></radialGradient>
        </defs>
        {Array.from({length: 7}, (_, i) => <rect key={i} x={i * 200} y={0} width={200} height={H} fill="url(#pk)" />)}
        {GRAIN.map((g, i) => <path key={i} d={g.d} fill="none" stroke={g.c} strokeWidth={g.w} opacity={g.o} strokeLinecap="round" />)}
        {KNOT.map(([x, y], i) => <g key={i} fill="none" stroke="#2a1307">{[8, 18, 30, 44].map((q) => <ellipse key={q} cx={x} cy={y} rx={q * 0.55} ry={q} strokeWidth={4} opacity={0.6 - q * 0.01} />)}</g>)}
        {Array.from({length: 8}, (_, i) => <g key={i}><rect x={i * 200 - 4} y={0} width={8} height={H} fill="#170a03" /><rect x={i * 200 + 4} y={0} width={3} height={H} fill="#d59657" opacity={0.35} /></g>)}
        {/* bingkai batu */}
        <rect x={X + 20} y={0} width={520} height={H} fill="#2a2622" />
        <clipPath id="wall"><rect x={X + 20} y={0} width={520} height={H} /></clipPath><g clipPath="url(#wall)">{[0, 1, 2, 3].map((j) => [0, 1].map((i) => <g key={`${i}${j}`} transform={`translate(${X + 26 + i * 280 - (j % 2) * 120} ${j * 272})`}><rect width={272} height={264} rx={16} fill="url(#st)" /><path d="M10 250V18Q10 10 20 9H250" fill="none" stroke="#d6cbbd" strokeWidth={4} opacity={0.35} />{[0, 1, 2, 3, 4].map((q) => <ellipse key={q} cx={40 + ((q * 67 + j * 31) % 200)} cy={50 + ((q * 89 + i * 41) % 170)} rx={9 + q * 2} ry={5 + q} fill="#38332e" opacity={0.35} />)}</g>))}</g>
        <rect x={X - 6} y={0} width={30} height={H} fill="#0d0603" />
        <rect x={X - 150} y={0} width={320} height={H} fill="url(#gap)" opacity={0.1 + 0.4 * open + 0.04 * wave(t, 5)} /><rect x={X + 3} y={0} width={12} height={H} fill="#ffe3a4" opacity={0.25 + 0.75 * open} />
        {[190, 540, 890].map((y, i) => {
          const s = -205 * (1 - k[i]);
          return (
            <g key={i} transform={`translate(0 ${y})`}>
              <rect x={838} y={-62} width={520} height={150} rx={12} fill="#0b0402" opacity={0.5} /><rect x={1452} y={-56} width={146} height={140} rx={12} fill="#0b0402" opacity={0.5} />
              <rect x={824} y={-76} width={520} height={150} rx={12} fill="url(#pl)" /><path d="M832 66V-64Q832 -70 840 -70H1336" fill="none" stroke="#aeb6bb" strokeWidth={3} opacity={0.6} />
              <rect x={1440} y={-70} width={146} height={140} rx={12} fill="url(#pl)" />
              {[[850, -50], [850, 48], [1318, -50], [1318, 48], [1562, -46], [1562, 46]].map(([a, b], q) => <g key={q}><circle cx={a} cy={b} r={13} fill="#0c0d0e" /><circle cx={a - 1} cy={b - 1} r={11} fill="url(#kn)" /></g>)}
              <g transform={`translate(${s} 0)`}>
                <rect x={900} y={-14} width={640} height={48} rx={22} fill="#000" opacity={0.4} /><rect x={900} y={-25} width={640} height={50} rx={24} fill="url(#ir)" /><path d="M924 -14H1516" stroke="#fff" strokeWidth={5} opacity={0.5} strokeLinecap="round" />
                <rect x={1086} y={-12} width={34} height={92} rx={14} fill="url(#ir)" /><circle cx={1106} cy={96} r={36} fill="#000" opacity={0.45} /><circle cx={1102} cy={88} r={34} fill="url(#kn)" />
              </g>
              {[930, 1240, 1470].map((a) => <g key={a}><rect x={a} y={-46} width={62} height={92} rx={14} fill="url(#ir)" /><rect x={a + 5} y={-42} width={52} height={10} rx={5} fill="#eef3f5" opacity={0.5} /></g>)}
            </g>
          );
        })}
        <circle cx={1250} cy={420} r={900} fill="url(#lamp)" opacity={0.42 + 0.05 * wave(t, 3) + 0.04 * wave(t, 7, 0.3)} />
        <rect width={W} height={H} fill="url(#dk)" />
      </svg>
    </AbsoluteFill>
  );
};
