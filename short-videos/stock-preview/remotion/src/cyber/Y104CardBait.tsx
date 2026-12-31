import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Papercut dari atas: ikan kertas mengelilingi kad bank yang jadi umpan di tengah lubang berlapis. */
const CX = 760, CY = 560;
const blob = (r: number, seed: number, n = 14) => {
  const q = mulberry32(seed), p = Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, d = r * (0.93 + q() * 0.14); return [CX + Math.cos(a) * d * 1.12, CY + Math.sin(a) * d]; });
  return 'M' + p.map((_, i) => { const a = p[i], b = p[(i + 1) % n], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; return i ? `Q${a[0]} ${a[1]} ${m[0]} ${m[1]}` : `${m[0]} ${m[1]}`; }).join('') + `Q${p[0][0]} ${p[0][1]} ${(p[0][0] + p[1][0]) / 2} ${(p[0][1] + p[1][1]) / 2}Z`;
};
const LAYERS = [[880, '#f7e3c8'], [745, '#8fd6cd'], [610, '#4fb4b3'], [480, '#2b8b95'], [350, '#1a6275'], [225, '#0f4256']] as const;
const FISH = [[300, 0, 1, 0.95, '#ff7a59', '#ffb199'], [300, 0.25, 1, 0.9, '#f9c74f', '#ffe6a3'], [300, 0.5, 1, 1, '#ff7a59', '#ffb199'], [300, 0.75, 1, 0.92, '#f3f0e4', '#d8cdb4'],
  [455, 0.08, -1, 1.15, '#f3f0e4', '#d8cdb4'], [455, 0.28, -1, 1.05, '#ff7a59', '#ffb199'], [455, 0.48, -1, 1.2, '#f9c74f', '#ffe6a3'], [455, 0.68, -1, 1.1, '#ef476f', '#ff9db2'], [455, 0.88, -1, 1.05, '#ff7a59', '#ffb199']] as const;

const Fish: React.FC<{s: number; t: number; p: number; c: string; l: string}> = ({s, t, p, c, l}) => {
  const k = wave(t, 8, p) * 14;
  const body = 'M70 0C52 -30 6 -40 -40 -10L-46 0L-40 10C6 40 52 30 70 0Z';
  const tail = `M-38 0L-92 ${-30 + k}Q-78 ${k} -92 ${30 + k}Z`;
  return (
    <g transform={`scale(${s})`}>
      <g transform="translate(9 13)" fill="#06212e" opacity={0.3}><path d={body} /><path d={tail} /></g>
      <path d={tail} fill={l} /><path d={`M6 -30L-16 -56L-24 -22Z M6 30L-16 56L-24 22Z`} fill={l} /><path d={body} fill={c} />
      <path d="M30 -26Q16 0 30 26" stroke={l} strokeWidth={5} fill="none" /><path d="M8 -20Q-4 0 8 20M-12 -16Q-22 0 -12 16" stroke={l} strokeWidth={4} fill="none" opacity={0.7} />
      <circle cx={48} cy={-9} r={5} fill="#17323c" /><circle cx={48} cy={9} r={5} fill="#17323c" />
    </g>
  );
};

export const Y104CardBait: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#fbeedb'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="g"><stop offset="0" stopColor="#ffe9a8" stopOpacity=".75" /><stop offset="1" stopColor="#ffe9a8" stopOpacity="0" /></radialGradient>
          <linearGradient id="cd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ff6b6b" /><stop offset="1" stopColor="#c9184a" /></linearGradient>
        </defs>
        {Array.from({length: 40}, (_, i) => <path key={i} d={`M${(i * 211) % W} ${(i * 137) % H}l${20 + (i % 5) * 12} ${(i % 3) * 4 - 4}`} stroke="#e8d3b3" strokeWidth={2} opacity={0.6} />)}
        {LAYERS.map(([r, c], i) => {
          const d = blob(r, 40 + i), a = wave(t, 1, i * 0.12) * (1.6 + i * 0.5);
          return <g key={i} transform={`rotate(${a} ${CX} ${CY})`}><path d={d} fill="#0a2a38" opacity={0.2} transform="translate(-12 -16)" /><path d={d} fill={c} /><path d={d} fill="none" stroke="#fff" strokeWidth={3} opacity={0.28} /></g>;
        })}
        {[0, 1, 2].map((k) => { const u = (t * 2 + k / 3) % 1; return <circle key={k} cx={CX} cy={CY} r={90 + u * 330} fill="none" stroke="#d8fff4" strokeWidth={5 * (1 - u)} opacity={0.6 * (1 - u)} />; })}
        <circle cx={CX} cy={CY} r={300} fill="url(#g)" opacity={0.8 + 0.2 * wave(t, 2)} />
        {FISH.map(([r, p, dir, s, c, l], i) => {
          const a = TAU * (p + t * dir), rr = r + wave(t, 2, p) * 16;
          return <g key={i} transform={`translate(${CX + Math.cos(a) * rr * 1.1} ${CY + Math.sin(a) * rr}) rotate(${(Math.atan2(Math.cos(a) * dir, -Math.sin(a) * 1.1 * dir) * 180) / Math.PI})`}><Fish s={s} t={t} p={p} c={c} l={l} /></g>;
        })}
        {/* kad pada kail */}
        <g transform={`translate(${CX} ${CY}) rotate(${-16 + wave(t, 2) * 7}) scale(${1 + 0.03 * wave(t, 2, 0.25)})`}>
          <rect x={-140} y={-88} width={280} height={176} rx={20} fill="#041a24" opacity={0.42} transform="translate(16 24)" />
          <rect x={-140} y={-88} width={280} height={176} rx={20} fill="url(#cd)" /><rect x={-140} y={-56} width={280} height={34} fill="#5b0a24" />
          <rect x={-112} y={-4} width={52} height={40} rx={7} fill="#ffd166" /><path d="M-112 16H-60M-86 -4V36" stroke="#c98b1c" strokeWidth={3} />
          {[0, 1, 2, 3].map((i) => <rect key={i} x={-112 + i * 48} y={54} width={36} height={11} rx={5} fill="#ffd9df" />)}
          <circle cx={92} cy={20} r={22} fill="#ffd166" opacity={0.95} /><circle cx={66} cy={20} r={22} fill="#fff" opacity={0.7} />
        </g>
        <g transform={`rotate(${wave(t, 2) * 2} ${CX} ${CY})`}>
          <path d={`M${CX + 70} ${CY - 40}C${CX + 250} ${CY - 180} ${CX + 420} ${CY - 330} ${CX + 1260} ${CY - 640}`} stroke="#06212e" strokeWidth={8} fill="none" opacity={0.22} transform="translate(16 26)" />
          <path d={`M${CX + 86} ${CY - 60}C${CX + 260} ${CY - 190} ${CX + 420} ${CY - 330} ${CX + 1260} ${CY - 640}`} stroke="#3d2c24" strokeWidth={5} fill="none" />
          <path d={`M${CX + 100} ${CY - 72}L${CX + 34} ${CY - 6}C${CX - 10} ${CY + 40} ${CX - 74} ${CY - 12} ${CX - 40} ${CY - 62}L${CX - 62} ${CY - 44}`} fill="none" stroke="#fff6e6" strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" />
          <circle cx={CX + 106} cy={CY - 78} r={13} fill="none" stroke="#fff6e6" strokeWidth={9} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
