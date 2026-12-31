import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Kilang: penekan hidraulik meremukkan cakera keras di atas tali sawat, serpihan jatuh ke corong. */
const ss = (u: number) => { const x = Math.min(1, Math.max(0, u)); return x * x * (3 - 2 * x); };
const R = mulberry32(236), PX = 1000, STEP = 420, BY = 760;
const CH = Array.from({length: 40}, () => ({a: -Math.PI * R(), v: 180 + R() * 420, s: 8 + R() * 20, r: R() * 360, c: R()}));
const Hdd: React.FC = () => (
  <g><rect x={-118} y={-74} width={236} height={74} rx={9} fill="url(#hd)" /><rect x={-118} y={-74} width={236} height={9} rx={4} fill="#fff" opacity={0.7} /><rect x={-104} y={-52} width={92} height={38} rx={4} fill="#2e3b45" /><rect x={-92} y={-42} width={46} height={6} fill="#ffc52e" /><rect x={-92} y={-30} width={64} height={5} fill="#7d909e" /><circle cx={56} cy={-36} r={24} fill="#8ea0ad" /><circle cx={56} cy={-36} r={16} fill="#dfe7ec" /><circle cx={56} cy={-36} r={5} fill="#4d5c67" /><path d="M96 -58v42" stroke="#5d6e7a" strokeWidth={6} strokeDasharray="6 5" /></g>
);
const Flat: React.FC = () => (
  <g><path d="M-136 0L-128 -22L-94 -16L-70 -28L-38 -14L-4 -26L22 -12L58 -27L88 -14L124 -24L138 0Z" fill="url(#hd)" /><path d="M-128 -22L-94 -16L-70 -28L-38 -14L-4 -26L22 -12L58 -27L88 -14L124 -24" stroke="#fff" strokeWidth={4} fill="none" opacity={0.7} /><path d="M-60 -24L-44 -46L-26 -20M40 -20L60 -44L72 -18M-104 -14L-112 -34L-90 -18" fill="#8ea0ad" stroke="#4d5c67" strokeWidth={3} /><path d="M-90 -6h40M10 -6h30" stroke="#ffc52e" strokeWidth={6} /></g>
);

export const Y236DriveCrusher: React.FC = () => {
  const t = useT(), n = 3, c = (t * n) % 1;
  // 0-.34 sawat bergerak, .4-.52 omboh turun, .52-.66 tekan, .66-.9 naik
  const mv = ss(c / 0.34), dn = ss((c - 0.4) / 0.11) ** 1.6 - ss((c - 0.66) / 0.24), py = 470 + dn * 262, hit = Math.exp(-(((c - 0.515) / 0.03) ** 2)), shake = hit * 7 * Math.sin(c * 300);
  const belt = (Math.floor(t * n + 1e-9) + mv) * STEP;
  return (
    <AbsoluteFill style={{background: '#26323b'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#33434e" /><stop offset="0.7" stopColor="#4b606d" /><stop offset="1" stopColor="#1d272e" /></linearGradient>
          <linearGradient id="hd" x1="0" x2="1"><stop offset="0" stopColor="#8b9ba7" /><stop offset="0.35" stopColor="#e6edf1" /><stop offset="0.6" stopColor="#b4c1cb" /><stop offset="1" stopColor="#74848f" /></linearGradient>
          <linearGradient id="yl" x1="0" x2="1"><stop offset="0" stopColor="#c98a06" /><stop offset="0.35" stopColor="#ffd34a" /><stop offset="1" stopColor="#b97b04" /></linearGradient>
          <linearGradient id="ch" x1="0" x2="1"><stop offset="0" stopColor="#5d6b75" /><stop offset="0.3" stopColor="#ffffff" /><stop offset="0.5" stopColor="#a9b7c1" /><stop offset="1" stopColor="#4a5761" /></linearGradient>
          <linearGradient id="st" x1="0" x2="1"><stop offset="0" stopColor="#1c262d" /><stop offset="0.4" stopColor="#5b6d79" /><stop offset="1" stopColor="#161e24" /></linearGradient>
          <pattern id="hz" width="60" height="60" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="30" height="60" fill="#ffc52e" /><rect x="30" width="30" height="60" fill="#1c242a" /></pattern>
          <linearGradient id="lt" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#fff2c4" stopOpacity="0.32" /><stop offset="1" stopColor="#fff2c4" stopOpacity="0" /></linearGradient>
          <radialGradient id="vg" cx="0.52" cy="0.55" r="0.75"><stop offset="0.45" stopColor="#0b1013" stopOpacity="0" /><stop offset="1" stopColor="#0b1013" stopOpacity="0.72" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 9}, (_, i) => <g key={i}><path d={`M${i * 240} 0V800`} stroke="#25313a" strokeWidth={14} /><path d={`M${i * 240 + 10} 0V800`} stroke="#6f8795" strokeWidth={3} opacity={0.5} /></g>)}
        {[150, 230].map((y, i) => <g key={y}><path d={`M0 ${y}H1920`} stroke="#1c262d" strokeWidth={36} /><path d={`M0 ${y - 7}H1920`} stroke={i ? '#8d6a2a' : '#7d929f'} strokeWidth={9} /></g>)}
        {[320, 1580].map((x, i) => <g key={x}><path d={`M${x - 60} 0L${x - 300} 860H${x + 300}L${x + 60} 0Z`} fill="url(#lt)" opacity={0.9 + 0.1 * wave(t, 5, i * 0.3)} /></g>)}
        {/* rangka penekan belakang */}
        <g transform={`translate(0 ${shake * 0.4})`}>
          {[PX - 290, PX + 230].map((x) => <g key={x}><rect x={x} y={150} width={60} height={960} fill="url(#ch)" /></g>)}
          <rect x={PX - 350} y={90} width={700} height={170} rx={16} fill="url(#yl)" /><rect x={PX - 350} y={222} width={700} height={38} fill="url(#hz)" /><path d={`M${PX - 336} 104H${PX + 336}`} stroke="#fff2b8" strokeWidth={8} strokeLinecap="round" />
          <rect x={PX - 92} y={60} width={184} height={230} rx={14} fill="url(#st)" />{[90, 130, 170].map((y) => <path key={y} d={`M${PX - 82} ${y}H${PX + 82}`} stroke="#0f161b" strokeWidth={8} />)}
          {[-300, 300].map((x) => <circle key={x} cx={PX + x} cy={150} r={20} fill="#6e4b05" stroke="#ffe58f" strokeWidth={5} />)}
          <g transform={`translate(${PX + 210} 158)`}><circle r={44} fill="#1c242a" stroke="#dfe7ec" strokeWidth={6} />{[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} transform={`rotate(${-120 + i * 40})`} d="M0 -36V-26" stroke={i > 4 ? '#ff5a4a' : '#dfe7ec'} strokeWidth={5} />)}<path transform={`rotate(${-120 + 215 * Math.max(0, Math.min(1, dn + 0.06 * wave(t, 20) * dn))})`} d="M0 6V-32" stroke="#ff5a4a" strokeWidth={6} strokeLinecap="round" /><circle r={6} fill="#dfe7ec" /></g>
        </g>
        {/* sawat */}
        <rect x={0} y={BY} width={W} height={34} fill="#12181d" /><path d={`M0 ${BY + 5}H1920`} stroke="#6f8795" strokeWidth={5} strokeDasharray="54 16" strokeDashoffset={-belt} /><rect x={0} y={BY + 34} width={W} height={70} fill="#ffc52e" /><rect x={0} y={BY + 34} width={W} height={10} fill="#ffe58f" /><rect x={0} y={BY + 92} width={W} height={14} fill="#8f6204" />
        {Array.from({length: 14}, (_, i) => <g key={i} transform={`translate(${60 + i * 140} ${BY + 70}) rotate(${belt * 2 * (360 / 420) })`}><circle r={24} fill="#1c242a" /><circle r={16} fill="#8ea0ad" /><path d="M-15 0H15M0 -15V15" stroke="#1c242a" strokeWidth={5} /></g>)}
        {[180, 700, 1300, 1780].map((x) => <path key={x} d={`M${x - 22} ${BY + 106}V1080H${x + 22}V${BY + 106}Z`} fill="url(#st)" />)}
        {/* cakera pada sawat */}
        {[-3, -2, -1, 0, 1, 2].map((k) => { const x = PX + (k + mv) * STEP, crushed = k >= 0 || (k === -1 && c > 0.505), sq = k === -1 && c > 0.44 && c <= 0.505 ? 1 : 1; return <g key={k} transform={`translate(${x} ${BY}) scale(1 ${sq})`}>{crushed ? <Flat /> : <Hdd />}</g>; })}
        {/* omboh */}
        <g transform={`translate(${shake * 0.3} 0)`}><rect x={PX - 54} y={250} width={108} height={py - 290} fill="url(#ch)" /><path d={`M${PX - 190} ${py - 70}H${PX + 190}V${py - 10}L${PX + 168} ${py + 4}H${PX - 168}L${PX - 190} ${py - 10}Z`} fill="url(#st)" /><rect x={PX - 190} y={py - 70} width={380} height={28} fill="url(#hz)" /><path d={`M${PX - 80} ${py - 104}H${PX + 80}L${PX + 108} ${py - 70}H${PX - 108}Z`} fill="#8ea0ad" /><path d={`M${PX - 182} ${py - 74}H${PX + 182}`} stroke="#fff" strokeWidth={4} opacity={0.6} /></g>
        {/* serpihan + hentakan */}
        {CH.map((q, i) => { const u = (c - 0.505) / 0.42; if (u < 0 || u > 1) return null; const x = PX + Math.cos(q.a) * q.v * u * 1.3, y = BY - 20 + Math.sin(q.a) * q.v * u + 420 * u * u, s = q.s * (1 - u * u); return <path key={i} transform={`translate(${x} ${y}) rotate(${q.r + 500 * u})`} d={`M${-s} ${-s * 0.4}L${s * 0.5} ${-s * 0.7}L${s} ${s * 0.4}L${-s * 0.3} ${s * 0.7}Z`} fill={q.c > 0.8 ? '#ffc52e' : q.c > 0.4 ? '#dfe7ec' : '#8ea0ad'} />; })}
        {hit > 0.03 ? [-1, 1].map((s) => [0, 1, 2].map((i) => <path key={`${s}${i}`} d={`M${PX + s * 210} ${BY - 16 - i * 22}l${s * (50 + 60 * hit)} ${-8 - i * 26}`} stroke="#fff2b8" strokeWidth={9} opacity={hit} strokeLinecap="round" />)) : null}
        {[PX - 320, PX + 320].map((x, i) => <g key={x}><rect x={x - 20} y={56} width={40} height={36} rx={8} fill={Math.sin(c * 6.2832 * 2 + i * 3.14) > 0 ? '#ff6a3c' : '#7a2a18'} /></g>)}
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
