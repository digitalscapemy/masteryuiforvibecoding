import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Makro: biji tasbih ambar lutsinar menggelongsor pada tali sutera, gelembung dan serpih di dalamnya berpusing. */
const R = mulberry32(5150), SP = 452, RB = 206, NV = 3;
const INC = Array.from({length: NV}, () => ({b: Array.from({length: 15}, () => ({x: (R() - 0.5) * 1.2, a: R() * TAU, d: 0.2 + R() * 0.55, r: 3 + R() * 12})), f: Array.from({length: 7}, () => ({x: (R() - 0.5) * 1.1, a: R() * TAU, d: 0.15 + R() * 0.5, l: 26 + R() * 60, q: R() * 180})), h: R()}));
const BK = Array.from({length: 34}, () => ({x: R() * W, y: R() * H, r: 30 + R() * 120, c: ['#ffb84d', '#ff8a3c', '#ffd98a', '#c9562a'][Math.floor(R() * 4)], p: R(), o: 0.05 + R() * 0.12}));
const CYc = (x: number, t: number) => 560 + 46 * Math.sin((x / W) * Math.PI * 1.1 + 0.3) + 7 * wave(t, 1, -x / 2400);
export const M435AmberBeadMacro: React.FC = () => {
  const t = useT(), sh = t * NV * SP, cord = 'M' + Array.from({length: 50}, (_, i) => { const x = -60 + i * 42; return `${x} ${CYc(x, t).toFixed(1)}`; }).join('L');
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5a2a12" /><stop offset="0.5" stopColor="#8f4a1c" /><stop offset="1" stopColor="#2c1208" /></linearGradient>
          <radialGradient id="bk"><stop offset="0.7" stopColor="#fff" /><stop offset="0.92" stopColor="#fff" stopOpacity={0.8} /><stop offset="1" stopColor="#fff" stopOpacity={0} /></radialGradient><mask id="none" />
          <radialGradient id="am" cx="0.42" cy="0.36" r="0.72"><stop offset="0" stopColor="#ffdf7e" /><stop offset="0.35" stopColor="#f5a52c" /><stop offset="0.72" stopColor="#c55d0e" /><stop offset="1" stopColor="#5e2006" /></radialGradient>
          <radialGradient id="ca" cx="0.6" cy="0.76" r="0.5"><stop offset="0" stopColor="#fff3b0" stopOpacity={0.95} /><stop offset="0.5" stopColor="#ffc84d" stopOpacity={0.45} /><stop offset="1" stopColor="#ffc84d" stopOpacity={0} /></radialGradient>
          <radialGradient id="rm" cx="0.5" cy="0.5" r="0.5"><stop offset="0.8" stopColor="#ffb347" stopOpacity={0} /><stop offset="0.95" stopColor="#ffb347" stopOpacity={0.55} /><stop offset="1" stopColor="#ffe6a8" stopOpacity={0.25} /></radialGradient>
          <radialGradient id="cs"><stop offset="0" stopColor="#fff0a8" stopOpacity={0.9} /><stop offset="0.35" stopColor="#ffb23c" stopOpacity={0.55} /><stop offset="1" stopColor="#ff8a1f" stopOpacity={0} /></radialGradient>
          <linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a200d" stopOpacity={0} /><stop offset="0.35" stopColor="#3a170a" stopOpacity={0.9} /><stop offset="1" stopColor="#1c0a05" /></linearGradient>
          <radialGradient id="soft"><stop offset="0" stopColor="#e8932c" stopOpacity={0.6} /><stop offset="0.55" stopColor="#b9601a" stopOpacity={0.42} /><stop offset="1" stopColor="#6d2f0e" stopOpacity={0} /></radialGradient>
          <clipPath id="bc"><circle r={RB - 3} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {BK.map((b, i) => <circle key={i} cx={b.x + wave(t, 1, b.p) * 26} cy={b.y * 0.8} r={b.r} fill={b.c} opacity={b.o * (0.8 + 0.3 * wave(t, 2, b.p))} />)}
        {/* baris belakang kabur */}
        {Array.from({length: 10}, (_, i) => { const x = i * 250 - 260 - ((t * 2) % 1) * 250; return <circle key={i} cx={x} cy={210 + 40 * Math.sin(x / 400)} r={150} fill="url(#soft)" />; })}
        <rect y={640} width={W} height={H - 640} fill="url(#tb)" />
        {/* kaustik di permukaan + bayang */}
        {Array.from({length: 8}, (_, i) => { const x = (i - 2) * SP + 120 + (sh % SP), y = CYc(x, t) + RB + 92; return <g key={i}><ellipse cx={x + 20} cy={y} rx={250} ry={46} fill="#120603" opacity={0.6} /><ellipse cx={x + 70} cy={y + 12} rx={170} ry={30} fill="url(#cs)" /><path d={`M${x - 20} ${y + 16}Q${x + 80} ${y - 14 + 8 * wave(t, 2, i * 0.0)} ${x + 200} ${y + 14}Q${x + 90} ${y + 24} ${x - 20} ${y + 16}Z`} fill="#fff3b8" opacity={0.55} /></g>; })}
        <path d={cord} stroke="#4a0f16" strokeWidth={26} fill="none" /><path d={cord} stroke="#a3283a" strokeWidth={18} fill="none" /><path d={cord} stroke="#e8697a" strokeWidth={14} fill="none" strokeDasharray="9 13" strokeDashoffset={-sh} opacity={0.8} />
        {Array.from({length: 9}, (_, i) => {
          const k = i - 3, x = k * SP + 120 + sh, X = x, v = INC[(((k % NV) + NV) % NV)], y = CYc(X, t), roll = TAU * t * 2 + v.h * TAU;
          const xx = X > W + SP ? null : X; if (xx === null) return null;
          return (
            <g key={i} transform={`translate(${xx} ${y})`}>
              <circle r={RB} fill="url(#am)" />
              <g clipPath="url(#bc)">
                {/* tali di dalam lubang */}
                <rect x={-RB} y={-13} width={RB * 2} height={26} fill="#7c2410" opacity={0.45} /><path d={`M${-RB} -11H${RB}`} stroke="#ffdf8a" strokeWidth={3} opacity={0.35} />
                {v.f.map((f, j) => { const a = f.a + roll, yy = Math.sin(a) * f.d * RB, z = Math.cos(a); return <path key={j} transform={`translate(${f.x * RB} ${yy}) rotate(${f.q}) scale(1 ${0.3 + 0.5 * Math.abs(z)})`} d={`M0 0C${f.l * 0.3} -16 ${f.l * 0.8} -12 ${f.l} 4C${f.l * 0.6} 14 ${f.l * 0.2} 14 0 0Z`} fill={z > 0 ? '#ffe9a0' : '#a34a0c'} opacity={0.4 + 0.2 * z} />; })}
                {v.b.map((b, j) => { const a = b.a + roll, yy = Math.sin(a) * b.d * RB, z = Math.cos(a), r = b.r * (0.85 + 0.25 * z); return <g key={j} transform={`translate(${b.x * RB} ${yy})`} opacity={0.6 + 0.35 * z}><circle r={r} fill="#ffcf66" opacity={0.35} /><circle r={r} fill="none" stroke="#7a2f08" strokeWidth={2} opacity={0.6} /><circle cx={-r * 0.35} cy={-r * 0.35} r={r * 0.28} fill="#fffbe0" /></g>; })}
                <circle r={RB} fill="url(#ca)" /><circle r={RB} fill="url(#rm)" />
              </g>
              <path d={`M${-RB * 0.7} ${-RB * 0.34}A${RB * 0.8} ${RB * 0.8} 0 0 1 ${-RB * 0.12} ${-RB * 0.78}`} stroke="#fffbe8" strokeWidth={26} strokeLinecap="round" fill="none" opacity={0.85} /><circle cx={RB * 0.1} cy={-RB * 0.8} r={9} fill="#fffbe8" opacity={0.8} />
              <path d={`M${RB * 0.74} ${RB * 0.36}A${RB * 0.84} ${RB * 0.84} 0 0 1 ${RB * 0.3} ${RB * 0.78}`} stroke="#ffe29a" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.55} />
              <ellipse cx={-RB + 7} rx={9} ry={22} fill="#4a1a06" /><ellipse cx={RB - 7} rx={9} ry={22} fill="#4a1a06" />
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
void H;
