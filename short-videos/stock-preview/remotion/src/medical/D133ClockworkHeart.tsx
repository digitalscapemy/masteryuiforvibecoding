import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Jantung mekanikal steampunk: gear berkait berputar, dua omboh mengepam, roda injap dan stim dari paip. */
const gear = (n: number, r: number, d: number) => { let p = ''; for (let i = 0; i < n; i++) for (const [o, q] of [[-0.3, r - d], [-0.17, r + d], [0.17, r + d], [0.3, r - d]]) { const a = ((i + o) / n) * TAU; p += `${p ? 'L' : 'M'}${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q).toFixed(1)}`; } return p + 'Z'; };
const hole = (n: number, r0: number, r1: number) => Array.from({length: n}, (_, i) => { const a = (i / n) * TAU + 0.2, b = ((i + 1) / n) * TAU - 0.2, f = (q: number, r: number) => `${(Math.cos(q) * r).toFixed(1)} ${(Math.sin(q) * r).toFixed(1)}`; return `M${f(a, r0)}L${f(a, r1)}A${r1} ${r1} 0 0 1 ${f(b, r1)}L${f(b, r0)}A${r0} ${r0} 0 0 0 ${f(a, r0)}Z`; }).join('');
const M = 7.2; // modul gigi: jejari = n * M / 2
const Gear: React.FC<{x: number; y: number; n: number; k: number; t: number; f: string; ph?: number; sp?: number}> = ({x, y, n, k, t, f, ph = 0, sp = 5}) => { const r = (n * M) / 2; return <g transform={`translate(${x} ${y})`}><g transform="translate(6 9)" opacity={0.45}><path transform={`rotate(${(360 * k * t) / 1 + ph})`} d={gear(n, r, 6.4)} fill="#0d0705" /></g><g transform={`rotate(${360 * k * t + ph})`}><path fillRule="evenodd" d={gear(n, r, 6.4) + hole(sp, r * 0.3, r * 0.74)} fill={`url(#${f})`} stroke="#2b160a" strokeWidth={2.5} /><circle r={r * 0.82} fill="none" stroke="#fff1c4" strokeWidth={2} opacity={0.35} /></g><circle r={r * 0.24} fill="url(#br)" stroke="#2b160a" strokeWidth={2.5} /><circle r={r * 0.09} fill="#2b160a" /></g>; };
const HRT = 'M-190 -190C-290 -160 -330 -30 -290 100C-250 230 -120 350 40 400C170 370 280 250 310 90C330 -40 290 -170 190 -200C120 -220 50 -210 0 -180C-50 -210 -120 -212 -190 -190Z';
const R = mulberry32(133);
const WALL = Array.from({length: 40}, () => [R() * W, R() * H, R()]);
export const D133ClockworkHeart: React.FC = () => {
  const t = useT(), p1 = wave(t, 6), p2 = wave(t, 6, 0.5), b = 1 + 0.012 * wave(t, 6, 0.1), rv = [[-190, -190], [-296, -60], [-262, 160], [-130, 320], [40, 392], [200, 300], [300, 120], [300, -70], [190, -196], [0, -176]];
  const pipe = (d: string, w: number, f = '#b8743a') => <g fill="none" strokeLinejoin="round"><path d={d} stroke="#1c0d06" strokeWidth={w + 8} /><path d={d} stroke="#7a4420" strokeWidth={w} /><path d={d} stroke={f} strokeWidth={w * 0.62} /><path d={d} stroke="#ffd9a0" strokeWidth={w * 0.16} opacity={0.75} transform={`translate(${-w * 0.14} ${-w * 0.14})`} /></g>;
  const steam = (x: number, y: number, k: number, ph: number) => Array.from({length: 9}, (_, i) => { const u = (i / 9 + t * 2 + ph) % 1; return <circle key={i} cx={x + k * u * 120 + 24 * Math.sin(u * 5 + i)} cy={y - u * 210} r={14 + u * 62} fill="#f3e3cb" opacity={0.2 * Math.sin(Math.PI * u) ** 0.8 * (1 - u * 0.4)} />; });
  return (
    <AbsoluteFill style={{background: '#2a1a12'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.34" cy="0.45" r="0.85"><stop offset="0" stopColor="#7a5230" /><stop offset="0.45" stopColor="#42291a" /><stop offset="1" stopColor="#150b07" /></radialGradient>
          <linearGradient id="br" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0b8" /><stop offset="0.35" stopColor="#d8a243" /><stop offset="1" stopColor="#7d5319" /></linearGradient>
          <linearGradient id="cu" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffc7a0" /><stop offset="0.4" stopColor="#c46a3a" /><stop offset="1" stopColor="#6b2d14" /></linearGradient>
          <linearGradient id="st" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#dfe6e6" /><stop offset="0.45" stopColor="#8a9797" /><stop offset="1" stopColor="#3c4646" /></linearGradient>
          <linearGradient id="cy" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5a3a14" /><stop offset="0.3" stopColor="#ffe7a6" /><stop offset="0.6" stopColor="#b9822f" /><stop offset="1" stopColor="#4c2e0f" /></linearGradient>
          <radialGradient id="in" cx="0.45" cy="0.4"><stop offset="0" stopColor="#5b1f17" /><stop offset="1" stopColor="#1d0a08" /></radialGradient>
          <radialGradient id="em"><stop offset="0" stopColor="#ffb35c" stopOpacity="0.9" /><stop offset="1" stopColor="#ff5a2a" stopOpacity="0" /></radialGradient>
          <clipPath id="hc"><path d={HRT} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {[0, 1, 2, 3, 4].map((i) => <g key={i}><path d={`M${i * 420} 0V1080`} stroke="#120904" strokeWidth={6} opacity={0.6} /><path d={`M${i * 420 + 5} 0V1080`} stroke="#c08a52" strokeWidth={2} opacity={0.25} />{Array.from({length: 11}, (_, q) => <circle key={q} cx={i * 420 + 24} cy={40 + q * 100} r={7} fill="#6b4526" stroke="#1d0f07" strokeWidth={2} />)}</g>)}
        {WALL.map((w, i) => <circle key={i} cx={w[0]} cy={w[1]} r={20 + w[2] * 90} fill="#0c0603" opacity={0.08} />)}
        {steam(420, 210, -1, 0)}{steam(960, 190, 1, 0.3)}
        <g transform="translate(680 560)">
          {pipe('M-150 -170C-170 -300 -200 -340 -262 -350', 66)}{pipe('M40 -170C20 -330 90 -420 190 -380C250 -350 250 -280 240 -190', 78, '#d08a42')}{pipe('M-40 -180V-420', 58)}{pipe('M280 -60H420V-240H620', 44)}{pipe('M-290 40H-420V300H-700', 44)}
          {[[-262, -350, 20], [-40, -424, 90], [420, -150, 90], [-420, 170, 90]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><rect x={-16} y={-50} width={32} height={100} rx={7} fill="url(#br)" stroke="#2b160a" strokeWidth={4} />{[-34, 34].map((q) => <circle key={q} cy={q} r={6} fill="#4c2e0f" />)}</g>)}
          <g transform={`scale(${b})`}>
            <path d={HRT} transform="translate(16 26)" fill="#050201" opacity={0.5} /><path d={HRT} fill="url(#cu)" stroke="#2b120a" strokeWidth={10} /><g transform="translate(4 14) scale(0.85)"><path d={HRT} fill="url(#in)" stroke="#2b120a" strokeWidth={8} /></g>
            {rv.map(([x, y], i) => <circle key={i} cx={x * 0.93} cy={y * 0.93 + 5} r={11} fill="url(#br)" stroke="#2b120a" strokeWidth={3} />)}
            <circle cx={30} cy={90} r={190} fill="url(#em)" opacity={0.32 + 0.2 * wave(t, 6)} />
            {/* rangkaian gear: nisbah tepat supaya gigi berkait: n1*k1 = n2*k2 */}
            <Gear x={-60} y={60} n={40} k={1} t={t} f="br" sp={6} /><Gear x={-60 + 60 * M / 2 * Math.cos(-0.5)} y={60 + 60 * M / 2 * Math.sin(-0.5)} n={20} k={-2} t={t} f="st" ph={9} sp={4} /><Gear x={-60 + 60 * M / 2 * Math.cos(1.05)} y={60 + 60 * M / 2 * Math.sin(1.05)} n={20} k={-2} t={t} f="cu" ph={0} sp={5} /><Gear x={-60 + 50 * M / 2 * Math.cos(-2.35)} y={60 + 50 * M / 2 * Math.sin(-2.35)} n={10} k={-4} t={t} f="cu" ph={12} sp={3} />
            {/* omboh kanan */}
            {[[196, 104, p1], [116, 236, p2]].map(([x, y, p], i) => i === 0 ? <g key={i} transform={`translate(${x} ${y})`}><rect x={-34} y={-40} width={68} height={130} rx={10} fill="url(#cy)" stroke="#2b120a" strokeWidth={5} /><rect x={-9} y={-104 + p * 26} width={18} height={80} fill="url(#st)" stroke="#1d1410" strokeWidth={3} /><rect x={-40} y={-50} width={80} height={18} rx={6} fill="url(#br)" stroke="#2b120a" strokeWidth={4} /><circle cy={-108 + p * 26} r={17} fill="url(#br)" stroke="#2b120a" strokeWidth={4} /></g> : null)}
            <g transform="translate(-196 176) rotate(28)"><rect x={-30} y={-30} width={60} height={104} rx={10} fill="url(#cy)" stroke="#2b120a" strokeWidth={5} /><rect x={-8} y={-84 + p2 * 22} width={16} height={64} fill="url(#st)" stroke="#1d1410" strokeWidth={3} /><rect x={-36} y={-40} width={72} height={16} rx={6} fill="url(#br)" stroke="#2b120a" strokeWidth={4} /><circle cy={-86 + p2 * 22} r={15} fill="url(#br)" stroke="#2b120a" strokeWidth={4} /></g>
          </g>
          {/* tolok kecil + roda injap */}
          <g transform="translate(420 -60)"><circle r={62} fill="url(#br)" stroke="#2b120a" strokeWidth={5} /><circle r={48} fill="#fbf0d3" />{Array.from({length: 9}, (_, i) => <path key={i} transform={`rotate(${-120 + i * 30})`} d="M0 -42V-32" stroke="#3b2210" strokeWidth={4} />)}<path transform={`rotate(${-50 + 60 * wave(t, 6, 0.1)})`} d="M-4 8L0 -36L4 8Z" fill="#b5301f" /><circle r={7} fill="#3b2210" /></g>
          <g transform={`translate(-420 230) rotate(${360 * t})`}>{[0, 1, 2, 3].map((i) => <path key={i} transform={`rotate(${i * 90})`} d="M0 0V-46" stroke="#a33424" strokeWidth={11} />)}<circle r={50} fill="none" stroke="#2b120a" strokeWidth={20} /><circle r={50} fill="none" stroke="#c4402c" strokeWidth={13} /><circle r={13} fill="url(#br)" /></g>
        </g>
        {steam(1300, 330, 1, 0.55)}
      </svg>
    </AbsoluteFill>
  );
};
