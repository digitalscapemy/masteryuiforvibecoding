import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Kerusi muzikal dari atas: bulatan berpusing dan kerusi lenyap satu demi satu sehingga tinggal satu, kemudian kembali penuh. */
const ss = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * (3 - 2 * v); };
const N = 10, CO = ['#1c2a57', '#e94f64', '#1c2a57', '#f7b538', '#1c2a57', '#e94f64', '#1c2a57', '#f7b538', '#1c2a57', '#e94f64'];
const Chair: React.FC<{c: string; a: number}> = ({c, a}) => { const sx = 34 * Math.cos(a), sy = 34 * Math.sin(a); return <g>
  <g transform={`translate(${sx} ${sy})`} fill="#a84a63" opacity={0.38}><rect x={-62} y={-54} width={124} height={118} rx={22} /><path d="M-72 -62C-72 -98 72 -98 72 -62V-42H-72Z" /></g>
  {[[-50, -44], [50, -44], [-50, 52], [50, 52]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={12} fill="#f7d9c4" />)}<rect x={-62} y={-54} width={124} height={118} rx={22} fill={c} /><rect x={-48} y={-38} width={96} height={90} rx={16} fill="#fff" opacity={0.14} /><path d="M-74 -58C-74 -96 74 -96 74 -58C74 -46 60 -44 50 -50C20 -64 -20 -64 -50 -50C-60 -44 -74 -46 -74 -58Z" fill="#fbe7d6" /><path d="M-66 -66C-50 -84 50 -84 66 -66" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" /></g>; };
export const W323MusicalChairs: React.FC = () => {
  const t = useT(), rot = t * 360;
  return (
    <AbsoluteFill style={{background: '#ffb3b8'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="b323" cx=".4" cy=".35" r=".85"><stop offset="0" stopColor="#ffd2cf" /><stop offset=".6" stopColor="#ffb0b8" /><stop offset="1" stopColor="#ee8b9d" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#b323)" />
      {/* piring hitam latar: alur berputar */}
      <g transform="translate(960 540)"><circle r={505} fill="#ff9fab" opacity={0.6} /><circle r={505} fill="none" stroke="#fff" strokeWidth={4} opacity={0.6} />{[478, 300, 270].map((q, i) => <circle key={q} r={q} fill="none" stroke="#fff" strokeWidth={3} strokeDasharray={`${(TAU * q) / 60} ${(TAU * q) / 60}`} opacity={0.5} transform={`rotate(${(i % 2 ? -1 : 1) * t * 360})`} />)}
        <circle r={238} fill="#ffc6c6" /><circle r={238} fill="none" stroke="#fff" strokeWidth={6} opacity={0.7} />
        {Array.from({length: N}, (_, i) => { const n = (i * 3) % N, base = (i / N) * 360 + rot, last = n === 9, k = last ? 1 : 1 - ss((t - 0.06 - n * 0.062) / 0.04) * (1 - ss((t - 0.78 - i * 0.016) / 0.05)), a = (base * TAU) / 360, bump = 1 + 0.03 * wave(t, 4, i / N); return <g key={i} transform={`rotate(${base}) translate(0 -388)`}><g transform="rotate(0)">
          <circle r={56 * (1 - k)} fill="none" stroke="#fff" strokeWidth={6 * k + 3} opacity={k > 0.02 && k < 0.98 ? 0.9 : 0.35 * (1 - k)} strokeDasharray={k < 0.02 ? '14 12' : undefined} />{k > 0.01 && <g transform={`scale(${k * bump * 1.16}) rotate(${(1 - k) * 120})`}><Chair c={CO[i]} a={0.7 - a} /></g>}</g></g>; })}
      </g>
      {/* not muzik di sudut */}
      {[[210, 260, 1.2, 0], [330, 840, 0.9, 0.3], [1690, 230, 1, 0.55], [1600, 860, 1.25, 0.8], [130, 560, 0.7, 0.15], [1800, 560, 0.75, 0.45]].map(([x, y, s, p], i) => <g key={i} transform={`translate(${x} ${y + 26 * wave(t, 1, p)}) rotate(${12 * wave(t, 2, p)}) scale(${s})`} fill="#1c2a57">{i % 2 ? <g><ellipse cx={-34} cy={44} rx={24} ry={18} transform="rotate(-20 -34 44)" /><ellipse cx={48} cy={30} rx={24} ry={18} transform="rotate(-20 48 30)" /><path d="M-22 42V-52L70 -68V28H60V-38L-12 -26V42Z" /></g> : <g><ellipse cx={-6} cy={46} rx={26} ry={19} transform="rotate(-20 -6 46)" /><path d="M8 44V-60C20 -30 50 -28 44 14C40 -8 26 -14 18 -16V44Z" /></g>}</g>)}
    </svg></AbsoluteFill>
  );
};
