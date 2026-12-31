import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Manggis plastisin: tudung kulit terangkat, ulas putih mengembang keluar, tutup semula. Ruang teks kanan. */
const R = 270;
const dots = (() => { const r = mulberry32(4); return Array.from({length: 90}, () => ({a: r() * TAU, d: Math.sqrt(r()), l: 10 + r() * 26, o: 0.05 + r() * 0.1, k: r() > 0.5})); })();
const Prints: React.FC<{rx: number; ry: number}> = ({rx, ry}) => (
  <g>{dots.map((q, i) => { const x = Math.cos(q.a) * q.d * rx, y = Math.sin(q.a) * q.d * ry; return <path key={i} d={`M${x} ${y}q${q.l * 0.5} ${-q.l * 0.35} ${q.l} 2`} stroke={q.k ? '#ffd9f1' : '#2a0820'} strokeWidth={3.4} strokeLinecap="round" fill="none" opacity={q.o} />; })}</g>
);
const Calyx: React.FC = () => (
  <g>
    {[[-150, 10, 14], [-86, 44, -26], [0, 58, 0], [92, 42, 26], [154, 6, -12]].map(([x, y, a], i) => (
      <g key={i} transform={`translate(${x * 0.52} ${y * 0.5}) rotate(${a})`}>
        <ellipse rx={74} ry={36} cy={6} fill="#22380f" opacity={0.5} /><ellipse rx={74} ry={36} fill="url(#gr)" /><path d="M-48 -8Q-10 -26 40 -14" stroke="#d6eb97" strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.6} />
      </g>
    ))}
    <path d="M-17 8C-14 -30 -20 -56 -8 -78C2 -90 24 -84 22 -68C14 -46 20 -16 20 8Z" fill="url(#gr)" /><path d="M-6 -4C-6 -30 -8 -48 0 -66" stroke="#e3f3ae" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.7} />
  </g>
);
const Whole: React.FC<{x: number; y: number; s: number; rot: number}> = ({x, y, s, rot}) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={30 * s} cy={R * 0.86 * s} rx={R * 1.15 * s} ry={R * 0.24 * s} fill="url(#sh)" />
    <g transform={`rotate(${rot}) scale(${s})`}>
      <ellipse rx={R} ry={R * 0.93} fill="url(#sk)" /><g><Prints rx={R * 0.9} ry={R * 0.84} /></g>
      <g transform={`translate(0 ${-R * 0.76})`}><Calyx /></g>
      <ellipse cx={-110} cy={-70} rx={46} ry={26} transform="rotate(-38 -110 -70)" fill="#ffd3ee" opacity={0.45} />
    </g>
  </g>
);

export const F102MangosteenLid: React.FC = () => {
  const t = useT();
  const c = 0.5 + 0.5 * Math.cos(TAU * t), up = c * c * (3 - 2 * c), pop = Math.min(1, up * 1.35);
  const SEG = 6, lift = up * 330, by = 700;
  const segs = Array.from({length: SEG}, (_, i) => { const a = (i / SEG) * TAU + 0.3 + wave(t, 1) * 0.12; return {a, x: Math.cos(a) * 112, y: Math.sin(a) * 50, w: i === 2 ? 1.2 : 0.92 + 0.12 * Math.sin(i * 2.4), i}; }).sort((a, b) => a.y - b.y);
  return (
    <AbsoluteFill style={{background: '#b48ad6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.3" cy="0.28" r="1"><stop offset="0" stopColor="#ecd3fb" /><stop offset="0.5" stopColor="#c49ae2" /><stop offset="1" stopColor="#8a5cb5" /></radialGradient>
          <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d5adee" /><stop offset="1" stopColor="#a475cb" /></linearGradient>
          <radialGradient id="sk" cx="0.32" cy="0.24" r="0.85"><stop offset="0" stopColor="#a63d7c" /><stop offset="0.45" stopColor="#6f1f58" /><stop offset="1" stopColor="#320a2b" /></radialGradient>
          <radialGradient id="gr" cx="0.35" cy="0.2" r="0.9"><stop offset="0" stopColor="#b7d463" /><stop offset="0.6" stopColor="#769b35" /><stop offset="1" stopColor="#3f5e1c" /></radialGradient>
          <radialGradient id="rim" cx="0.5" cy="0.5" r="0.5"><stop offset="0.6" stopColor="#7d1548" /><stop offset="0.82" stopColor="#c23a76" /><stop offset="1" stopColor="#e2719d" /></radialGradient>
          <radialGradient id="wh" cx="0.36" cy="0.2" r="0.9"><stop offset="0" stopColor="#ffffff" /><stop offset="0.55" stopColor="#fbf1ee" /><stop offset="0.85" stopColor="#e5c7d6" /><stop offset="1" stopColor="#c094b2" /></radialGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#3c1560" stopOpacity="0.6" /><stop offset="0.6" stopColor="#3c1560" stopOpacity="0.28" /><stop offset="1" stopColor="#3c1560" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <path d={`M0 640C500 590 1300 590 ${W} 650V${H}H0Z`} fill="url(#fl)" />
        <path d={`M0 640C500 590 1300 590 ${W} 650`} stroke="#f0dcff" strokeWidth={5} fill="none" opacity={0.5} />
        <Whole x={190} y={610} s={0.52} rot={-16} />
        <Whole x={1090} y={640} s={0.42} rot={12} />
        {/* mangkuk bawah */}
        <g transform={`translate(640 ${by})`}>
          <ellipse cx={40} cy={R * 0.86} rx={R * 1.35} ry={R * 0.27} fill="url(#sh)" />
          <path d={`M${-R} 0C${-R} ${R * 1.18} ${R} ${R * 1.18} ${R} 0Z`} fill="url(#sk)" />
          <g transform="translate(0 110)"><Prints rx={R * 0.8} ry={R * 0.45} /></g>
          <path d={`M${-R + 26} 60C${-R + 50} 140 -140 196 -70 214`} stroke="#f2a4d3" strokeWidth={16} strokeLinecap="round" fill="none" opacity={0.28} />
          <ellipse rx={R + 4} ry={112} fill="url(#rim)" /><ellipse rx={R - 48} ry={86} cy={4} fill="#5a0f38" />
          {segs.map((s) => (
            <g key={s.i} transform={`translate(${s.x} ${s.y - 20 - pop * 46}) scale(${s.w})`}>
              <ellipse rx={86} ry={96} cx={0} cy={14} fill="#7d1548" opacity={0.35} />
              <path d="M-80 26C-92 -40 -44 -98 4 -96C54 -96 92 -34 78 28C66 82 -66 84 -80 26Z" fill="url(#wh)" />
              <path d={`M-10 -88C${-22 + s.i * 6} -40 ${-14 + s.i * 4} 10 -6 60M22 -84C34 -40 34 10 24 52`} stroke="#d9b2c8" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.6} />
              <ellipse cx={-34} cy={-50} rx={18} ry={10} transform="rotate(-42 -34 -50)" fill="#fff" />
            </g>
          ))}
          <path d={`M${-R - 4} 0C${-R} 148 ${R} 148 ${R + 4} 0C${R - 60} 104 ${-R + 60} 104 ${-R - 4} 0Z`} fill="url(#sk)" /><path d={`M${-R + 6} 22C${-R + 90} 122 ${R - 90} 122 ${R - 6} 22`} stroke="#d96a9f" strokeWidth={11} fill="none" strokeLinecap="round" />
        </g>
        {/* tudung */}
        <g transform={`translate(${640 + up * 40} ${by - lift}) rotate(${up * 13 + wave(t, 2) * up * 1.6})`}>
          <path d={`M${-R - 4} 0C${-R} ${-R * 1.22} ${R} ${-R * 1.22} ${R + 4} 0C${R - 20} 128 ${-R + 20} 128 ${-R - 4} 0Z`} fill="url(#sk)" />
          <g transform="translate(0 -92)"><Prints rx={R * 0.78} ry={R * 0.4} /></g>
          <path d={`M${-R + 4} 20C${-R + 80} 122 ${R - 80} 122 ${R - 4} 20`} stroke="#c23a76" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.75} />
          <ellipse cx={-126} cy={-104} rx={58} ry={30} transform="rotate(-40 -126 -104)" fill="#ffd3ee" opacity={0.5} />
          <g transform={`translate(0 ${-R * 0.88})`}><Calyx /></g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
