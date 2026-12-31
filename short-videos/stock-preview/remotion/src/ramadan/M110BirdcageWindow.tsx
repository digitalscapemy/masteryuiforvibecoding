import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Sidi Bou Said: tingkap besi sangkar burung biru pada dinding kapur putih; daun tingkap terbuka, bunga kertas berayun, kelopak gugur. */
const X = 1190, Y = 210, BW = 420, BH = 620, B = '#1264c8', BD = '#0a3f8c', BL = '#4b9bf0';
const r = mulberry32(44);
const BUNCH = Array.from({length: 150}, (_, i) => { const a = r() * TAU, d = Math.sqrt(r()); return {x: 1770 + Math.cos(a) * d * 210 - (i % 3) * 60, y: 90 + Math.sin(a) * d * 150 + (i % 5) * 34, s: 0.7 + r() * 0.7, a: r() * 360, c: ['#e5218c', '#f0469f', '#c0136f', '#ff77b8'][i % 4], p: r()}; });
const LEAVES = Array.from({length: 60}, () => ({x: 1560 + r() * 390, y: -20 + r() * 330, a: r() * 360, s: 0.8 + r() * 0.8, p: r(), c: r() > 0.5 ? '#2f7d45' : '#4e9f55'}));
const PET = Array.from({length: 14}, (_, i) => ({x: 1500 + r() * 400, p: i / 14, w: 40 + r() * 90, k: 1 + (i % 2), s: 0.6 + r() * 0.5}));
const FLOW = 'M0 0C-20 -8 -26 -30 0 -40C26 -30 20 -8 0 0Z';
const BUL = Array.from({length: 9}, (_, i) => i);
const scroll = 'M0 0C0 -26 30 -30 34 -10C36 4 18 8 16 -4M0 0C0 -26 -30 -30 -34 -10C-36 4 -18 8 -16 -4';
const NAIL = (x: number, y: number, w: number, h: number) => Array.from({length: 3}, (_, i) => Array.from({length: 7}, (_, j) => [x + (w * (i + 0.5)) / 3, y + (h * (j + 0.5)) / 7])).flat();

export const M110BirdcageWindow: React.FC = () => {
  const t = useT();
  const o = (1 - Math.cos(TAU * t)) / 2, open = 0.12 + 0.76 * (o * o * (3 - 2 * o)); // 0 tutup .. 1 buka
  const c = Math.cos(open * Math.PI * 0.5), pw = (BW / 2) * c, sk = 46 * (1 - c * c);
  const shutter = (side: number) => { // engsel di tepi luar
    const hx = side < 0 ? X : X + BW, ex = hx - side * pw, q = (x: number, y: number) => { const k = (x - hx) / (ex - hx); return `${x.toFixed(1)} ${(y + (y > Y + BH / 2 ? 1 : -1) * sk * k).toFixed(1)}`; };
    const poly = (a: number, b: number, y0: number, y1: number) => { const xa = hx + (ex - hx) * a, xb = hx + (ex - hx) * b; return `M${q(xa, y0)}L${q(xb, y0)}L${q(xb, y1)}L${q(xa, y1)}Z`; };
    return (
      <g>
        <path d={poly(0, 1, Y, Y + BH)} fill={side < 0 ? B : '#0f58b4'} stroke={BD} strokeWidth={5} strokeLinejoin="round" />
        {[0, 1, 2].map((i) => <g key={i}><path d={poly(0.14, 0.86, Y + 24 + i * 200, Y + 200 + i * 200 - 20)} fill={BD} opacity={0.6} />{Array.from({length: 8}, (_, j) => <path key={j} d={poly(0.17, 0.83, Y + 32 + i * 200 + j * 19, Y + 44 + i * 200 + j * 19)} fill={j % 2 ? B : BL} />)}</g>)}
        <path d={poly(0, 1, Y, Y + BH)} fill="#04245c" opacity={0.42 * (1 - c)} />
      </g>
    );
  };
  return (
    <AbsoluteFill style={{background: '#f7f4ee'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="wl" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#dfe6f0" /><stop offset="0.45" stopColor="#f8f5ee" /><stop offset="1" stopColor="#fffdf6" /></linearGradient>
          <linearGradient id="inn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2c1c33" /><stop offset="0.6" stopColor="#7a3f2f" /><stop offset="1" stopColor="#d98a3c" /></linearGradient>
          <radialGradient id="lm"><stop offset="0" stopColor="#fff0b8" /><stop offset="0.3" stopColor="#ffc65a" stopOpacity="0.7" /><stop offset="1" stopColor="#ff9d3a" stopOpacity="0" /></radialGradient>
          <pattern id="pl" width="220" height="170" patternUnits="userSpaceOnUse"><path d="M20 30q40 -12 80 4M130 110q30 10 70 -4M40 140q20 6 44 0" stroke="#b9c3d4" strokeWidth="3" fill="none" opacity="0.28" strokeLinecap="round" /></pattern>
        </defs>
        <rect width={W} height={H} fill="url(#wl)" /><rect width={W} height={H} fill="url(#pl)" />
        {/* jalur biru bawah + lantai */}
        <rect y={930} width={W} height={150} fill={B} /><rect y={930} width={W} height={9} fill={BL} /><rect y={1040} width={W} height={40} fill={BD} />
        {/* bayang serong bunga pada dinding */}
        <g transform="translate(-150 120)" fill="#9fb2d6" opacity={0.35}>{BUNCH.map((b, i) => <circle key={i} cx={b.x + wave(t, 1, 0.1) * 9} cy={b.y + 30} r={24 * b.s} />)}</g>
        <path d={`M${X - 60} ${Y - 40}H${X + BW + 40}V${Y + BH + 140}H${X - 150}Z`} fill="#8ea4cd" opacity={0.35} transform="translate(-60 40)" />
        {/* bukaan */}
        <rect x={X - 26} y={Y - 26} width={BW + 52} height={BH + 52} fill="#e6b45a" /><rect x={X - 26} y={Y - 26} width={BW + 52} height={BH + 52} fill="none" stroke="#b27c2c" strokeWidth={3} />
        <rect x={X} y={Y} width={BW} height={BH} fill="url(#inn)" />
        <g transform={`translate(${X + BW / 2} ${Y}) rotate(${wave(t, 2) * 3})`}><path d="M0 0V200" stroke="#2a1710" strokeWidth={4} /><circle cy={250} r={190} fill="url(#lm)" /><path d="M-30 206H30L44 262L0 306L-44 262Z" fill="#ffd879" stroke="#7a451a" strokeWidth={5} /><path d="M-30 206L0 306M30 206L0 306M-44 262H44" stroke="#7a451a" strokeWidth={4} /><path d="M-32 206Q0 168 32 206Z" fill="#a8672a" /></g>
        {shutter(-1)}{shutter(1)}
        {/* sangkar besi menonjol */}
        <g fill="none" stroke={B} strokeWidth={8} strokeLinecap="round">
          {BUL.map((i) => { const u = i / 8, x = X - 14 + u * (BW + 28), bx = X + BW / 2 + (x - X - BW / 2) * 1.2; return <path key={i} d={`M${x} ${Y - 6}V${Y + 300}C${x} ${Y + 380} ${bx} ${Y + 400} ${bx} ${Y + 500}C${bx} ${Y + 580} ${x} ${Y + 600} ${x} ${Y + BH + 14}`} />; })}
          {[0, 150, 300].map((y) => <path key={y} d={`M${X - 24} ${Y + y}H${X + BW + 24}`} strokeWidth={11} />)}<path d={`M${X - 60} ${Y + 495}Q${X + BW / 2} ${Y + 530} ${X + BW + 60} ${Y + 495}`} strokeWidth={11} /><path d={`M${X - 24} ${Y + BH + 14}H${X + BW + 24}`} strokeWidth={13} />
          {[0, 1, 2, 3].map((i) => <g key={i} strokeWidth={6}><path d={scroll} transform={`translate(${X + 52 + i * 106} ${Y + 122})`} /><path d={scroll} transform={`translate(${X + 52 + i * 106} ${Y + 180}) scale(1 -1)`} /></g>)}
        </g>
        <g fill={BL}>{BUL.map((i) => <circle key={i} cx={X - 14 + (i / 8) * (BW + 28)} cy={Y + 300} r={9} />)}</g>
        <path d={`M${X - 40} ${Y - 26}Q${X + BW / 2} ${Y - 150} ${X + BW + 40} ${Y - 26}Z`} fill={B} /><path d={`M${X - 40} ${Y - 26}Q${X + BW / 2} ${Y - 150} ${X + BW + 40} ${Y - 26}`} fill="none" stroke={BL} strokeWidth={7} />{NAIL(X + 60, Y - 88, BW - 120, 60).filter((p) => p[1] > Y - 70).map((p, i) => <circle key={i} cx={p[0]} cy={p[1] - 2} r={5} fill="#f2d28a" />)}
        {/* bunga kertas */}
        <g fill="none" stroke="#7a5a3a" strokeWidth={9} strokeLinecap="round"><path d="M1930 420C1860 300 1760 240 1560 170" /><path d="M1930 200C1840 120 1700 90 1600 40" /></g>
        {LEAVES.map((l, i) => <path key={i} d="M0 0C14 -14 14 -34 0 -48C-14 -34 -14 -14 0 0Z" fill={l.c} transform={`translate(${l.x} ${l.y}) rotate(${l.a + wave(t, 2, l.p) * 8}) scale(${l.s})`} />)}
        {BUNCH.map((b, i) => <g key={i} transform={`translate(${b.x + wave(t, 1, b.x / 900) * 9} ${b.y + wave(t, 2, b.p) * 4}) rotate(${b.a + wave(t, 2, b.p) * 7}) scale(${b.s})`}>{[0, 120, 240].map((a) => <path key={a} d={FLOW} fill={b.c} transform={`rotate(${a})`} stroke="#8f0c52" strokeOpacity={0.25} strokeWidth={1.5} />)}<circle r={4} fill="#fff3c4" /></g>)}
        {PET.map((p, i) => { const q = (t * p.k + p.p) % 1; return <g key={i} transform={`translate(${p.x - q * 260 + Math.sin(q * TAU * 2 + i) * p.w} ${250 + q * 780}) rotate(${q * 720 + i * 40}) scale(${p.s * Math.min(1, q * 8) * Math.min(1, (1 - q) * 8)} ${p.s * (0.35 + 0.65 * Math.abs(Math.cos(q * TAU * 2 + i))) * Math.min(1, (1 - q) * 8)})`}><path d={FLOW} fill={i % 2 ? '#e5218c' : '#ff77b8'} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
