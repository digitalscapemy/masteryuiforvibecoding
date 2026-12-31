import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Gulab jamun terapung dalam sirap mawar, mangkuk perak berukir. */
const CX = 960, SY = 640;
const B = [[-285, -44, 88], [-95, -82, 92], [110, -84, 90], [300, -40, 88], [-190, 34, 104], [205, 40, 106], [8, 62, 112]].map((b, i) => ({x: b[0], y: b[1], r: b[2], ph: i * 0.29}));
const PIS = (() => { const r = mulberry32(5); return Array.from({length: 34}, () => { const a = r() * TAU, d = Math.sqrt(r()); return {x: Math.cos(a) * d * 440, y: Math.sin(a) * d * 128, a: r() * 180, s: 0.7 + r() * 0.6, ph: r()}; }); })();
const PET = (() => { const r = mulberry32(15); return Array.from({length: 13}, () => ({x: r() * W, ph: r(), s: 0.7 + r() * 0.9, d: 60 + r() * 120, k: r() > 0.5 ? 1 : 2})); })();
const SP = (() => { const r = mulberry32(25); return Array.from({length: 46}, () => ({x: r() * W, y: r() * 560, r: 2 + r() * 4, ph: r(), k: 1 + Math.floor(r() * 3)})); })();

export const M065GulabJamun: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#4c0b22'}}>
      <svg viewBox={`0 0 ${W} ${H}`}>
        <defs>
          <radialGradient id="bg" cx="0.5" cy="0.42" r="0.75"><stop offset="0" stopColor="#b02a4c" /><stop offset="0.5" stopColor="#701433" /><stop offset="1" stopColor="#30061a" /></radialGradient>
          <linearGradient id="ag" x1="0" x2="1"><stop offset="0" stopColor="#6d6a78" /><stop offset="0.16" stopColor="#f6f4fa" /><stop offset="0.34" stopColor="#8d8a9a" /><stop offset="0.56" stopColor="#e9e6f0" /><stop offset="0.8" stopColor="#6a6678" /><stop offset="1" stopColor="#c9c5d6" /></linearGradient>
          <radialGradient id="sy" cx="0.45" cy="0.35" r="0.75"><stop offset="0" stopColor="#ffb867" /><stop offset="0.5" stopColor="#d9652c" /><stop offset="1" stopColor="#7a1f12" /></radialGradient>
          <radialGradient id="ba" cx="0.36" cy="0.26" r="0.85"><stop offset="0" stopColor="#f2a45c" /><stop offset="0.28" stopColor="#b5511f" /><stop offset="0.7" stopColor="#6d2110" /><stop offset="1" stopColor="#350b08" /></radialGradient>
          <linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a1c3e" /><stop offset="1" stopColor="#25040f" /></linearGradient>
          <radialGradient id="sh"><stop offset="0.4" stopColor="#120207" stopOpacity="0.75" /><stop offset="1" stopColor="#120207" stopOpacity="0" /></radialGradient>
          <linearGradient id="low" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffb45a" stopOpacity="0.5" /><stop offset="1" stopColor="#8a2a14" stopOpacity="0.92" /></linearGradient>
          {B.map((b, i) => <clipPath key={i} id={`c${i}`}><circle r={b.r} /></clipPath>)}
          <clipPath id="sur"><ellipse cx={CX} cy={SY} rx={500} ry={156} /><rect x={0} y={0} width={W} height={SY} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect y={880} width={W} height={200} fill="url(#tb)" />
        {SP.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r * (0.5 + 0.5 * wave(t, s.k, s.ph))} fill="#ffcf9a" opacity={0.4} />)}
        <ellipse cx={CX} cy={960} rx={560} ry={62} fill="url(#sh)" />
        {/* mangkuk */}
        <path d={`M${CX - 190} 900H${CX + 190}L${CX + 230} 966Q${CX} 1004 ${CX - 230} 966Z`} fill="url(#ag)" />
        <path d={`M${CX - 560} ${SY}C${CX - 540} 830 ${CX - 350} 930 ${CX} 930C${CX + 350} 930 ${CX + 540} 830 ${CX + 560} ${SY}Z`} fill="url(#ag)" />
        {Array.from({length: 17}, (_, i) => { const f = (i - 8) / 8.4, x = CX + f * 512, y = 790 - f * f * 62; return <g key={i} transform={`translate(${x} ${y}) rotate(${-f * 26}) scale(${1 - Math.abs(f) * 0.45} 1)`}><path d="M0 -66C34 -30 34 22 0 60C-34 22 -34 -30 0 -66Z" fill="none" stroke="#4c4859" strokeWidth={6} /><path d="M0 -36C16 -14 16 14 0 32C-16 14 -16 -14 0 -36Z" fill="#5d5869" /><circle cy={82} r={7} fill="#5d5869" /></g>; })}
        <ellipse cx={CX} cy={SY} rx={566} ry={184} fill="url(#ag)" /><ellipse cx={CX} cy={SY + 2} rx={536} ry={168} fill="#3b0d12" /><ellipse cx={CX} cy={SY + 8} rx={516} ry={156} fill="url(#sy)" />
        <g clipPath="url(#sur)">
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M${CX - 460} ${SY - 60 + i * 50}C${CX - 200} ${SY - 90 + i * 50 + wave(t, 1, i * 0.25) * 22} ${CX + 200} ${SY - 30 + i * 50 + wave(t, 1, i * 0.25 + 0.3) * 22} ${CX + 460} ${SY - 60 + i * 50}`} stroke="#ffe0a8" strokeWidth={7} opacity={0.32} fill="none" strokeLinecap="round" />)}
          {PIS.map((p, i) => <path key={i} transform={`translate(${CX + p.x + wave(t, 1, p.ph) * 12} ${SY + 6 + p.y + wave(t, 1, p.ph + 0.25) * 5}) scale(1 0.6) rotate(${p.a + wave(t, 1, p.ph) * 24}) scale(${p.s})`} d="M-17 0Q0 -10 17 0Q0 10 -17 0Z" fill={i % 3 ? '#9cc255' : '#c9e08a'} />)}
          {B.map((b, i) => { const bob = wave(t, 2, b.ph) * 27, y = b.y - 24 - bob, wl = 34 + bob + b.r * 0.1, hw = Math.sqrt(Math.max(0, b.r * b.r - wl * wl)); return (
            <g key={i} transform={`translate(${CX + b.x + wave(t, 1, b.ph) * 8} ${SY + 8 + y})`}>
              {[0, 0.5].map((q) => { const p = (2 * t + b.ph + q) % 1; return <ellipse key={q} cy={wl} rx={hw + 8 + p * 54} ry={(hw + 8 + p * 54) * 0.31} fill="none" stroke="#ffe6b8" strokeWidth={5} opacity={(1 - p) * 0.55} />; })}
              <circle r={b.r} fill="url(#ba)" />
              <g clipPath={`url(#c${i})`}><path d={`M${-b.r - 5} ${wl}Q0 ${wl + hw * 0.6} ${b.r + 5} ${wl}V${b.r + 10}H${-b.r - 5}Z`} fill="url(#low)" /><path d={`M${-hw} ${wl}Q0 ${wl + hw * 0.6} ${hw} ${wl}`} stroke="#ffe6b8" strokeWidth={5} fill="none" opacity={0.85} /></g>
              <ellipse cx={-b.r * 0.36} cy={-b.r * 0.46} rx={b.r * 0.25} ry={b.r * 0.14} fill="#fff6e6" opacity={0.92} transform={`rotate(-34 ${-b.r * 0.36} ${-b.r * 0.46})`} /><path d={`M${b.r * 0.5} ${-b.r * 0.62}A${b.r * 0.8} ${b.r * 0.8} 0 0 1 ${b.r * 0.79} ${b.r * 0.1}`} stroke="#ffb070" strokeWidth={6} fill="none" opacity={0.6} strokeLinecap="round" />
              {[[-8, -b.r * 0.66, 20], [16, -b.r * 0.55, -34], [2, -b.r * 0.44, 70]].map((q, k) => <path key={k} transform={`translate(${q[0]} ${q[1]}) rotate(${q[2]})`} d="M-14 0Q0 -9 14 0Q0 9 -14 0Z" fill={k % 2 ? '#c9e08a' : '#8db648'} />)}
            </g>); })}
        </g>
        <path d={`M${CX - 536} ${SY}A536 168 0 0 0 ${CX + 536} ${SY}A566 184 0 0 1 ${CX - 566} ${SY}Z`} fill="url(#ag)" /><path d={`M${CX - 500} ${SY + 66}A560 178 0 0 0 ${CX - 60} ${SY + 182}`} stroke="#fff" strokeWidth={6} fill="none" opacity={0.8} strokeLinecap="round" />
        {PET.map((p, i) => { const q = (t + p.ph) % 1; return <g key={i} transform={`translate(${p.x + Math.sin(q * TAU * 2 + i) * p.d * 0.6} ${-60 + q * 1200}) rotate(${q * 360 * p.k + i * 50}) scale(${p.s} ${p.s * (0.45 + 0.5 * Math.abs(Math.cos(q * TAU * 1.5)))})`} opacity={p.x > 420 && p.x < 1500 ? 0 : 0.95}><path d="M0 -34C34 -40 44 -2 22 24Q0 40 -22 24C-44 -2 -34 -40 0 -34Z" fill="#e24a76" /><path d="M0 -26C10 -8 8 14 0 30" stroke="#ff9ab4" strokeWidth={4} fill="none" /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
