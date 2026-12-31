import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Peta topografi: gunung berbentuk hati, garis kontur merebak keluar dari puncak ke lembah berliku. */
const N = 34, HP = (a: number) => [16 * Math.sin(a) ** 3, -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) + 2.5];
const R = mulberry32(137);
const TREE = Array.from({length: 150}, () => { const a = R() * TAU, r = 24 + R() * 34; return {x: 960 + Math.cos(a) * r * 26, y: 540 + Math.sin(a) * r * 17, s: 0.7 + R() * 0.7, p: R()}; }).filter((q) => q.y > 40 && q.y < 1060 && q.x > 30 && q.x < 1890 && Math.hypot((q.x - 960) / 520, (q.y - 540) / 440) > 1).sort((a, b) => a.y - b.y);
const ring = (k: number, t: number) => { // k 0 pusat .. 1 tepi; bentuk hati melebur jadi bulatan bergelombang
  const s = 1.2 + k ** 1.12 * 62, m = Math.min(1, Math.max(0, (k - 0.36) / 0.5)), pts: string[] = [];
  for (let i = 0; i <= 120; i++) { const a = (i / 120) * TAU, [hx, hy] = HP(a), an = Math.atan2(hy, hx || 1e-6), w = 1 + m * 0.13 * (Math.sin(3 * an + 1.2 + 2.2 * k) + 0.7 * Math.sin(5 * an - 2.4 * k + 0.4) + 0.05 * wave(t, 1, k)); const l = Math.hypot(hx, hy), cx = (hx / l) * 15, cy = (hy / l) * 12; pts.push(`${(960 + (hx + (cx - hx) * m) * s * 0.98 * w).toFixed(1)} ${(530 + (hy + (cy - hy) * m) * s * 0.98 * w).toFixed(1)}`); }
  return `M${pts.join('L')}Z`;
};
const RAMP = [[250, 240, 220], [224, 122, 92], [204, 84, 70], [226, 160, 112], [234, 208, 152], [206, 212, 158], [170, 196, 150], [140, 178, 144], [120, 162, 140]];
const col = (k: number) => { const u = Math.min(0.9999, k ** 0.75) * (RAMP.length - 1), i = Math.floor(u), f = u - i; return RAMP[i].map((v, j) => Math.round(v + (RAMP[i + 1][j] - v) * f)); };
export const D137ContourHeart: React.FC = () => {
  const t = useT(), sh = (t * 6) % 1, L = Array.from({length: N + 1}, (_, i) => ({k: (N - i + sh) / N, id: N - i - Math.floor(t * 6)})).filter((q) => q.k <= 1.02).sort((a, b) => b.k - a.k);
  return (
    <AbsoluteFill style={{background: 'rgb(120,162,140)'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="lt" cx="0.3" cy="0.2" r="0.95"><stop offset="0" stopColor="#fff6dc" stopOpacity="0.42" /><stop offset="0.5" stopColor="#fff6dc" stopOpacity="0" /><stop offset="1" stopColor="#1c3b34" stopOpacity="0.45" /></radialGradient></defs>
        <rect width={W} height={H} fill="rgb(120,162,140)" />
        {L.map(({k, id}) => { const kk = Math.max(0.004, k), c = col(Math.min(1, kk)), maj = ((id % 6) + 6) % 6 === 0, o = Math.min(1, k * 14), d = ring(kk, t); return <g key={id} opacity={o}><path d={d} fill="#23443a" opacity={0.16} transform="translate(5 8)" /><path d={d} fill={`rgb(${c.join()})`} stroke={k < 0.34 ? '#8c3a34' : '#3f6658'} strokeWidth={maj ? 5 : 2.2} strokeOpacity={maj ? 0.9 : 0.55} /></g>; })}
        {/* sungai dari lereng ke tepi peta */}
        {['M700 760C640 830 560 800 500 860C430 930 330 900 260 980C220 1030 180 1060 150 1120', 'M1290 300C1360 250 1400 290 1470 230C1540 170 1640 200 1700 120C1740 60 1790 40 1810 -40'].map((d, i) => <g key={i} fill="none" strokeLinecap="round"><path d={d} stroke="#3f7f8c" strokeWidth={19} opacity={0.6} /><path d={d} stroke="#7cc3cc" strokeWidth={13} /><path d={d} stroke="#e4fafa" strokeWidth={4} strokeDasharray="26 44" strokeDashoffset={-70 * 10 * t} /></g>)}
        {TREE.map((q, i) => <g key={i} transform={`translate(${q.x} ${q.y}) scale(${q.s}) rotate(${wave(t, 2, q.p) * 3})`}><ellipse cx={7} cy={3} rx={13} ry={5} fill="#1f3d33" opacity={0.35} /><path d="M0 -34L12 -8H-12ZM0 -22L15 4H-15Z" fill="#2f6250" /><path d="M0 -34L0 4H-15L-6 -10H-12Z" fill="#4b8068" /></g>)}
        {/* laluan pendakian putus-putus dan bendera puncak */}
        <path d="M300 420C420 380 500 470 620 440C740 410 700 560 820 540C880 530 900 500 958 520" stroke="#fff8e6" strokeWidth={8} strokeDasharray="4 20" strokeLinecap="round" strokeDashoffset={-24 * 6 * t} fill="none" /><circle cx={300} cy={420} r={15} fill="#fff8e6" stroke="#8c3a34" strokeWidth={6} />
        <g transform="translate(960 522)"><ellipse cx={8} cy={2} rx={20} ry={7} fill="#5c2320" opacity={0.4} /><path d="M0 0V-108" stroke="#4a2320" strokeWidth={8} strokeLinecap="round" /><path d={`M3 -106Q34 ${-122 + 9 * wave(t, 4)} 62 ${-104 + 8 * wave(t, 4, 0.2)}Q90 ${-90 + 9 * wave(t, 4, 0.35)} 104 ${-98 + 11 * wave(t, 4, 0.5)}L98 ${-52 + 11 * wave(t, 4, 0.5)}Q80 ${-44 + 8 * wave(t, 4, 0.35)} 60 ${-58 + 8 * wave(t, 4, 0.2)}Q34 ${-74 + 9 * wave(t, 4)} 3 -56Z`} fill="#fff8e6" /><path d="M0 14C-20 0 -18 -16 -8 -16C-3 -16 0 -11 0 -8C0 -11 3 -16 8 -16C18 -16 20 0 0 14Z" fill="#cc5446" transform={`translate(48 ${-84 + 6 * wave(t, 4, 0.18)})`} /></g>
        <rect width={W} height={H} fill="url(#lt)" />
      </svg>
    </AbsoluteFill>
  );
};
