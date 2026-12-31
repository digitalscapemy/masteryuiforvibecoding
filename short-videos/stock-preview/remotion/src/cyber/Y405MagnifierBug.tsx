import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Papercut: kanta menyusur grid fail kertas; dalam kanta fail diperbesar, satu fail merah menyimpan pepijat. */
const CARDS = (() => { const r = mulberry32(12), o = []; for (let y = 0; y < 5; y++) for (let x = 0; x < 6; x++) o.push({x: 850 + x * 186, y: 130 + y * 208, a: (r() - 0.5) * 7, c: ['#f7efe0', '#cfe4dd', '#8fc4bb', '#f2d9b4'][Math.floor(r() * 4)], k: Math.floor(r() * 3), bad: x === 2 && y === 2}); return o; })();
const Card: React.FC<{q: (typeof CARDS)[number]; t: number}> = ({q, t}) => (
  <g transform={`translate(${q.x} ${q.y}) rotate(${q.a + (q.bad ? wave(t, 6) * 2.4 : 0)})`}>
    <path d="M-58 -72H34L66 -38V88H-58Z" fill="#1f4a4a" opacity={0.28} transform="translate(9 12)" />
    <path d="M-66 -80H26L58 -46V80H-66Z" fill={q.bad ? '#e2483d' : q.c} /><path d="M26 -80V-46H58Z" fill={q.bad ? '#a82a26' : '#fff'} opacity={0.75} /><path d="M26 -46H58L34 -38Z" fill="#1f4a4a" opacity={0.2} />
    {q.bad ? <g transform={`translate(-4 20) rotate(${wave(t, 4) * 8})`}>
      {[-1, 1].map((s) => [-1, 0, 1].map((k) => <path key={s + k * 3} d={`M${s * 16} ${k * 13}L${s * 34} ${k * 17 - 5 + s * wave(t, 8, k * 0.3) * 4}L${s * 42} ${k * 22 + 6}`} stroke="#3c0f12" strokeWidth={5} fill="none" strokeLinejoin="round" />))}
      <ellipse rx={21} ry={29} fill="#3c0f12" /><path d="M0 -26V28" stroke="#e2483d" strokeWidth={3} /><circle cy={-30} r={13} fill="#3c0f12" /><path d="M-6 -40L-15 -54M6 -40L15 -54" stroke="#3c0f12" strokeWidth={4} /><circle cx={-9} cy={-4} r={5} fill="#ffb09a" /><circle cx={9} cy={8} r={5} fill="#ffb09a" />
    </g> : <g fill="#2d6a68" opacity={0.8}>
      {q.k === 0 && [0, 1, 2, 3, 4].map((i) => <rect key={i} x={-48} y={-34 + i * 21} width={[84, 62, 78, 46, 70][i]} height={9} rx={2} />)}
      {q.k === 1 && <><path d="M-48 56L-18 6L4 34L20 14L44 56Z" /><circle cx={20} cy={-20} r={12} /></>}
      {q.k === 2 && [0, 1, 2, 3].map((i) => <rect key={i} x={-46 + i * 24} y={56 - [40, 70, 54, 86][i]} width={16} height={[40, 70, 54, 86][i]} />)}
    </g>}
  </g>
);
const LAYERS = ['#e9dcc2', '#d8e4d6', '#a9cfc6', '#72aaa4', '#3f7f7e'];
export const Y405MagnifierBug: React.FC = () => {
  const t = useT();
  // laluan tertutup: berlegar perlahan di fail merah
  const lx = 1222 + 330 * wave(t, 1) * (0.55 + 0.45 * Math.cos(TAU * t) ** 2) , ly = 546 + 235 * wave(t, 2, 0), Z = 1.75, R = 196;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#f4ead6'}}>
      <defs>
        <clipPath id="lens"><circle cx={lx} cy={ly} r={R} /></clipPath>
        <radialGradient id="gl" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#fff" stopOpacity="0.5" /><stop offset="0.35" stopColor="#fff" stopOpacity="0.06" /><stop offset="1" stopColor="#0f3b3c" stopOpacity="0.22" /></radialGradient>
        <linearGradient id="hd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f0a24a" /><stop offset="0.5" stopColor="#d97b2c" /><stop offset="1" stopColor="#a95419" /></linearGradient>
      </defs>
      {LAYERS.map((c, i) => { const b = 700 - i * 118 + wave(t, 1, i * 0.17) * 9; const d = `M-20 -20H${b + 40}C${b + 120} 160 ${b - 110} 300 ${b - 10} 520S${b + 70} 860 ${b - 60} 1100H-20Z`; return <g key={c}><path d={d} fill="#1f4a4a" opacity={0.16} transform="translate(14 10)" /><path d={d} fill={LAYERS[i]} /></g>; }).reverse().reverse()}
      <g>{Array.from({length: 26}, (_, i) => <circle key={i} cx={30 + ((i * 97) % 190)} cy={40 + ((i * 151) % 1000)} r={4 + (i % 3) * 3} fill="#8fc4bb" opacity={0.35} />)}</g>
      {CARDS.map((q, i) => <Card key={i} q={q} t={t} />)}
      <circle cx={lx + 26} cy={ly + 36} r={R + 24} fill="#1f4a4a" opacity={0.26} />
      <g transform={`rotate(-38 ${lx + 26} ${ly + 36})`}><rect x={lx - 8} y={ly + 240} width={60} height={330} rx={30} fill="#1f4a4a" opacity={0.24} /></g>
      <g clipPath="url(#lens)">
        <circle cx={lx} cy={ly} r={R} fill="#f9f1e0" />
        <g transform={`translate(${lx} ${ly}) scale(${Z}) translate(${-lx} ${-ly})`}>{CARDS.filter((q) => Math.hypot(q.x - lx, q.y - ly) < 250).map((q, i) => <Card key={i} q={q} t={t} />)}</g>
      </g>
      <circle cx={lx} cy={ly} r={R} fill="url(#gl)" />
      <g transform={`rotate(-38 ${lx} ${ly})`}>
        <rect x={lx - 17} y={ly + R + 8} width={34} height={64} fill="#c9d6d2" /><rect x={lx - 17} y={ly + R + 8} width={12} height={64} fill="#fff" opacity={0.7} />
        <rect x={lx - 30} y={ly + R + 56} width={60} height={320} rx={30} fill="url(#hd)" transform={`rotate(0)`} /><rect x={lx - 18} y={ly + R + 80} width={12} height={250} rx={6} fill="#ffd79a" opacity={0.8} />
        <rect x={lx - 34} y={ly + R + 66} width={68} height={22} rx={6} fill="#1f4a4a" />
      </g>
      <circle cx={lx} cy={ly} r={R + 9} stroke="#1f4a4a" strokeWidth={30} fill="none" /><circle cx={lx} cy={ly} r={R + 13} stroke="#4f8f8c" strokeWidth={8} fill="none" /><path d={`M${lx - 130} ${ly - 70}A150 150 0 0 1 ${lx - 40} ${ly - 143}`} stroke="#fff" strokeWidth={16} strokeLinecap="round" fill="none" opacity={0.8} />
    </svg>
  );
};
