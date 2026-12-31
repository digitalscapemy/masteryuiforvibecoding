import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Makro daun keladi dalam hujan: titisan bergolek mengikut urat ke hujung, terkumpul dan menitis. */
const Drop: React.FC<{x: number; y: number; r: number; sx?: number; sy?: number; o?: number}> = ({x, y, r, sx = 1, sy = 1, o = 1}) => r < 0.4 ? null : (
  <g transform={`translate(${x} ${y}) scale(${sx} ${sy})`} opacity={o}><ellipse cx={r * 0.18} cy={r * 0.3} rx={r * 1.08} ry={r * 1.0} fill="#04271c" opacity={0.42} /><circle r={r} fill="url(#dr)" /><path d={`M${-r * 0.74} ${r * 0.34}A${r * 0.82} ${r * 0.82} 0 0 0 ${r * 0.78} ${r * 0.2}A${r * 1.3} ${r * 1.3} 0 0 1 ${-r * 0.74} ${r * 0.34}Z`} fill="#eaffd8" opacity={0.75} /><ellipse cx={-r * 0.34} cy={-r * 0.42} rx={r * 0.3} ry={r * 0.19} transform={`rotate(-32 ${-r * 0.34} ${-r * 0.42})`} fill="#fff" /><circle cx={r * 0.36} cy={-r * 0.3} r={r * 0.07} fill="#fff" /></g>
);
// daun: pangkal (1560,170), hujung (560,860). Koordinat daun u sepanjang tulang, v sisi
const B = [1590, 150], T = [560, 850], ang = Math.atan2(T[1] - B[1], T[0] - B[0]), LEN = Math.hypot(T[0] - B[0], T[1] - B[1]);
const pt = (u: number, v: number): [number, number] => { const x = u * LEN, y = v; return [B[0] + x * Math.cos(ang) - y * Math.sin(ang), B[1] + x * Math.sin(ang) + y * Math.cos(ang) + 60 * Math.sin(Math.PI * Math.min(1, Math.max(0, u))) - 0.00012 * v * v]; };
const half = (u: number) => (u < 0 ? 0 : 460 * Math.sin(Math.PI * Math.min(1, u * 0.86 + 0.16)) ** 0.8 * (1 - u ** 4) + 0);
export const M342MonsoonLeaf: React.FC = () => {
  const t = useT(), r = mulberry32(13), bob = wave(t, 2) * 7 + 10 * Math.exp(-((((t * 2 + 0.12) % 1) / 0.12) ** 2)), rot = wave(t, 1) * 0.8;
  const edge = (s: number) => Array.from({length: 61}, (_, i) => { const u = -0.2 + (i / 60) * 1.2, w = u < 0 ? 250 * Math.sqrt(Math.max(0, 1 - ((u + 0.0) / 0.2) ** 2)) + 60 * (1 + u / 0.2) + (u < -0.19 ? -50 : 0) : half(u) * 1.0 + 0; const w0 = Math.max(u < 0 ? w : Math.max(half(u), 310 * (1 - u / 0.12)), 0); return pt(u, s * (w0 + 7 * Math.sin(i * 0.9)) * (s > 0 ? 0.92 : 1.04)); });
  const outline = 'M' + [...edge(1), ...edge(-1).reverse()].map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + 'Z';
  const veins = Array.from({length: 9}, (_, i) => 0.02 + i * 0.095).flatMap((u0) => [-1, 1].map((s) => ({u0, s})));
  const vein = (u0: number, s: number) => Array.from({length: 12}, (_, i) => { const k = i / 11; return pt(u0 + k * k * 0.16 + k * 0.05, s * k * half(u0 + 0.16) * (s > 0 ? 0.84 : 0.95)); });
  const beads = Array.from({length: 54}, () => { const u = -0.08 + r() * 0.98, v = (r() * 2 - 1) * (u < 0 ? 150 : half(u) * 0.74), s = 4 + r() * r() * 22; return {p: pt(u, v), s, ph: r()}; });
  // titisan bergolek: 6 titis, lintasan sisi -> tulang -> hujung
  const roll = Array.from({length: 7}, (_, i) => { const a = (t * 2 + i / 7) % 1, s = i % 2 ? 1 : -1, u0 = 0.1 + ((i * 3) % 7) * 0.07, k = a * a * (3 - 2 * a), m = Math.min(1, k / 0.4), v = s * (1 - m) ** 1.5 * half(u0 + 0.1) * 0.7, u = u0 + m * 0.12 + Math.max(0, k - 0.3) / 0.7 * (0.985 - u0 - 0.12); return {p: pt(u, v), r: (10 + a * 15) * Math.min(1, a * 9) * Math.min(1, (1 - a) * 16)}; });
  // hujung: membesar dan jatuh, 2 kitaran
  const f = (t * 2) % 1, tip = pt(1, 0), grow = f < 0.72 ? 9 + 25 * (f / 0.72) ** 1.4 : 9 * Math.min(1, (f - 0.72) * 9), fall = f >= 0.72 ? (f - 0.72) / 0.28 : 0;
  return (
    <AbsoluteFill style={{background: '#0c3b2c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2f7a58" /><stop offset="0.5" stopColor="#14503a" /><stop offset="1" stopColor="#062419" /></linearGradient>
          <radialGradient id="bk"><stop offset="0" stopColor="#c9f0a0" stopOpacity="0.6" /><stop offset="0.75" stopColor="#8fd68a" stopOpacity="0.28" /><stop offset="1" stopColor="#8fd68a" stopOpacity="0" /></radialGradient>
          <linearGradient id="lf" gradientUnits="userSpaceOnUse" x1="900" y1="60" x2="1300" y2="1000"><stop offset="0" stopColor="#a5e06a" /><stop offset="0.35" stopColor="#4fae52" /><stop offset="0.75" stopColor="#1f7a46" /><stop offset="1" stopColor="#0c4a33" /></linearGradient>
          <radialGradient id="dr" cx="0.4" cy="0.34" r="0.75"><stop offset="0" stopColor="#dff7e0" stopOpacity="0.55" /><stop offset="0.5" stopColor="#4fae6a" stopOpacity="0.5" /><stop offset="0.86" stopColor="#0c5a3a" stopOpacity="0.82" /><stop offset="1" stopColor="#d9ffd0" stopOpacity="0.95" /></radialGradient>
          <linearGradient id="wt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1f6b52" stopOpacity="0" /><stop offset="0.5" stopColor="#1f6b52" stopOpacity="0.8" /><stop offset="1" stopColor="#0c3b30" /></linearGradient>
          <clipPath id="lc"><path d={outline} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 26}, (_, i) => <circle key={i} cx={r() * W + wave(t, 1, r()) * 26} cy={r() * 860 + wave(t, 1, r()) * 18} r={30 + r() * 95} fill="url(#bk)" opacity={0.26 + 0.16 * wave(t, 1 + (i % 2), r())} />)}
        {/* daun kabur belakang */}
        <g>{[[210, 1010, -36, 1.2], [420, 1130, -8, 1], [1800, 1080, 24, 1.35], [120, 90, 128, 0.9]].map(([x, y, a, s], i) => [0, 1, 2, 3, 4, 5, 6].map((j) => { const c = i % 2 ? '#2f8a56' : '#1c6a45'; return <path key={`${i}-${j}`} transform={`translate(${x} ${y}) rotate(${a + wave(t, 1, i * 0.24) * 4}) scale(${s})`} d="M0 0C-120 -90 -150 -260 0 -440C150 -260 120 -90 0 0Z" fill={c} fillOpacity={j ? 0 : 0.72} stroke={c} strokeWidth={4 + j * 6} strokeOpacity={j ? 0.13 : 0} strokeLinejoin="round" />; }))}</g>
        {/* hujan jauh */}
        {Array.from({length: 90}, (_, i) => { const k = 6 + (i % 4), u = (r() + t * k) % 1, x = r() * (W + 200) - 50, l = 60 + r() * 90; return <path key={i} d={`M${x - u * 70} ${-140 + u * (H + 240)}l-7 ${l}`} stroke="#dffbe8" strokeWidth={1.4 + r() * 2} opacity={0.32} strokeLinecap="round" />; })}
        {/* tangkai */}
        <g transform={`translate(0 ${bob}) rotate(${rot} ${B[0]} ${B[1]})`}>
          <path d={`M${B[0] - 10} ${B[1] + 24}C${B[0] + 120} ${B[1] + 200} ${B[0] + 190} 620 ${B[0] + 130} 1120`} stroke="#0c4a33" strokeWidth={44} fill="none" /><path d={`M${B[0] - 10} ${B[1] + 24}C${B[0] + 114} ${B[1] + 200} ${B[0] + 184} 620 ${B[0] + 124} 1120`} stroke="#4fae52" strokeWidth={25} fill="none" /><path d={`M${B[0] - 14} ${B[1] + 24}C${B[0] + 106} ${B[1] + 200} ${B[0] + 176} 620 ${B[0] + 116} 1120`} stroke="#b9ea86" strokeWidth={6} fill="none" opacity={0.7} />
          <path d={outline} transform="translate(14 36)" fill="#03190f" opacity={0.38} /><path d={outline} fill="url(#lf)" />
          <g clipPath="url(#lc)">
            {veins.map(({u0, s}, i) => { const a = vein(u0, s), b = vein(u0 + 0.095, s); return <path key={i} d={`M${a.map((q) => q.join(' ')).join('L')}L${b.reverse().map((q) => q.join(' ')).join('L')}Z`} fill={s > 0 ? '#062f20' : '#e9ffb0'} opacity={(i >> 1) % 2 ? 0.05 : 0.14} />; })}
            {veins.map(({u0, s}, i) => { const d = `M${vein(u0, s).map((q) => q.map((z) => z.toFixed(1)).join(' ')).join('L')}`; return <g key={i} fill="none" strokeLinecap="round"><path d={d} stroke="#0c4a33" strokeWidth={11} opacity={0.4} transform="translate(3 5)" /><path d={d} stroke="#c9f08a" strokeWidth={5} opacity={0.85} /></g>; })}
            {Array.from({length: 70}, (_, i) => { const u = -0.05 + ((i * 0.137) % 0.95), s = i % 2 ? 1 : -1, v = s * (0.15 + ((i * 0.31) % 0.75)) * half(u + 0.05), a = pt(u, v), b = pt(u + 0.05, v * 0.98 + s * 6); return <path key={i} d={`M${a.join(' ')}L${b.join(' ')}`} stroke="#dff7a0" strokeWidth={2} opacity={0.3} />; })}
            <path d={`M${pt(-0.03, 0).join(' ')}${Array.from({length: 20}, (_, i) => `L${pt(-0.03 + ((i + 1) / 20) * 1.03, 0).join(' ')}`).join('')}`} stroke="#0c4a33" strokeWidth={22} fill="none" opacity={0.4} transform="translate(4 8)" /><path d={`M${pt(-0.03, 0).join(' ')}${Array.from({length: 20}, (_, i) => `L${pt(-0.03 + ((i + 1) / 20) * 1.03, 0).join(' ')}`).join('')}`} stroke="#d4f59a" strokeWidth={12} fill="none" strokeLinecap="round" />
          </g>
          <path d={outline} fill="none" stroke="#d9f7a0" strokeWidth={4} opacity={0.75} />
          {beads.map((q, i) => <Drop key={i} x={q.p[0]} y={q.p[1]} r={q.s} sx={1 + 0.05 * wave(t, 4, q.ph)} sy={1 - 0.05 * wave(t, 4, q.ph)} />)}
          {roll.map((q, i) => <Drop key={i} x={q.p[0]} y={q.p[1]} r={q.r} />)}
          {/* percik hujan pada daun */}
          {Array.from({length: 12}, (_, i) => { const a = (t * 4 + i * 0.31) % 1, p = pt(0.04 + ((i * 0.317) % 0.74), (i % 2 ? 1 : -1) * (0.15 + ((i * 0.38) % 0.55)) * half(0.04 + ((i * 0.317) % 0.74))); return <g key={i} transform={`translate(${p[0]} ${p[1]})`} opacity={(1 - a) * Math.min(1, a * 12)}><ellipse rx={8 + a * 44} ry={4 + a * 20} fill="none" stroke="#f3ffe0" strokeWidth={3.4} />{[-2.5, -2, -1.57, -1.1, -0.6].map((b) => <circle key={b} cx={Math.cos(b) * a * 62} cy={Math.sin(b) * a * 74 + a * a * 66} r={4.4 * (1 - a) + 1} fill="#fff" />)}</g>; })}
          <Drop x={tip[0] - 4} y={tip[1] + grow * 0.9} r={grow} sx={0.88} sy={1.14} />
        </g>
        {/* air di bawah */}
        <rect y={940} width={W} height={140} fill="url(#wt)" />
        {fall > 0 && fall < 0.62 && <Drop x={tip[0] - 4} y={tip[1] + 30 + (fall / 0.62) ** 2 * 150} r={27} sx={0.9} sy={1.12} />}
        {[0, 0.12, 0.24].map((d) => { const a = ((t * 2 - 0.9 - d + 2) % 1) / 0.7; return a < 1 ? <ellipse key={d} cx={tip[0] - 4} cy={1030} rx={14 + a * 330} ry={4 + a * 44} fill="none" stroke="#c9f7d0" strokeWidth={5 * (1 - a) + 1} opacity={(1 - a) * Math.min(1, a * 9)} /> : null; })}
        {Array.from({length: 26}, (_, i) => { const a = (t * 4 + i * 0.37) % 1, x = (i * 397) % W, y = 990 + ((i * 53) % 80); return <ellipse key={i} cx={x} cy={y} rx={a * 56} ry={a * 9} fill="none" stroke="#c9f7d0" strokeWidth={2.4} opacity={0.6 * (1 - a) * Math.min(1, a * 9)} />; })}
        {Array.from({length: 26}, (_, i) => { const k = 5 + (i % 3), u = (r() + t * k) % 1, x = r() * W; return <path key={i} d={`M${x - u * 80} ${-240 + u * (H + 460)}l-12 ${150 + r() * 90}`} stroke="#f3fff2" strokeWidth={3.6} opacity={0.34} strokeLinecap="round" />; })}
      </svg>
    </AbsoluteFill>
  );
};
