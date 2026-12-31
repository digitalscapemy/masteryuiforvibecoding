import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Rak gelendong kapas pastel berputar di kilang pintal; benang ditarik ke satu mata pandu. */
const COL = [['#ffd3c4', '#f49a86', '#c9604f'], ['#d6ecd9', '#8cc9a4', '#4b8f6d'], ['#fff0bf', '#f6cc62', '#c98f26'], ['#d5e2fb', '#90afe8', '#5273b8'], ['#f6d5ea', '#dd93c0', '#a4558a'], ['#ffffff', '#dfe3ea', '#a3abba']];
const EYE = [1650, 520];
const SP = [[190, 235, 0.8], [520, 215, 0.84], [860, 200, 0.88], [190, 560, 0.94], [530, 556, 0.98], [890, 552, 1.02], [180, 905, 1.08], [560, 912, 1.12], [950, 920, 1.16]].map(([x, y, s], i) => ({x, y, s, i, c: [0, 5, 1, 2, 3, 5, 4, 0, 2][i], k: i % 2 ? 6 : 5}));
const LAY = 15;
const Spool: React.FC<{c: string[]; t: number; k: number; id: number}> = ({c, t, k, id}) => { // kon benang tegak, tinggi ±120
  const rx = (v: number) => 74 + (v + 1) * 17; // v -1 atas, 1 bawah
  return (
    <g>
      <ellipse cx={26} cy={142} rx={140} ry={26} fill="#4b3f63" opacity={0.25} />
      <ellipse cy={132} rx={122} ry={25} fill="#7a5a48" /><ellipse cy={124} rx={122} ry={25} fill="#c99a76" /><ellipse cy={122} rx={100} ry={19} fill="#a87855" />
      <path d={`M${-rx(-1)} -112L${-rx(1)} 112A${rx(1)} 24 0 0 0 ${rx(1)} 112L${rx(-1)} -112Z`} fill={`url(#sp${id})`} />
      <clipPath id={`cp${id}`}><path d={`M${-rx(-1)} -112L${-rx(1)} 112A${rx(1)} 24 0 0 0 ${rx(1)} 112L${rx(-1)} -112A${rx(-1)} 17 0 0 1 ${-rx(-1)} -112Z`} /></clipPath>
      <g clipPath={`url(#cp${id})`} fill="none">
        {Array.from({length: LAY + 4}, (_, i) => { const v = -1.2 + (i / LAY) * 2.2, y = v * 112, r = rx(v); return <path key={i} d={`M${-r} ${y - 14}Q0 ${y + 30} ${r} ${y + 12}`} stroke={i % 2 ? c[2] : '#fff'} strokeWidth={i % 2 ? 2.4 : 3.2} opacity={i % 2 ? 0.5 : 0.55} />; })}
        {Array.from({length: LAY + 4}, (_, i) => { const v = -1.2 + (i / LAY) * 2.2, y = v * 112, r = rx(v); return <path key={i} d={`M${-r} ${y + 12}Q0 ${y + 30} ${r} ${y - 14}`} stroke={c[2]} strokeWidth={1.8} opacity={0.35} />; })}
        {Array.from({length: 7}, (_, i) => { const a = TAU * (t * k + i / 7), s = Math.sin(a), z = Math.cos(a); return z > 0 ? <path key={i} d={`M${s * rx(-1)} -118C${s * rx(-0.3) + 8} -40 ${s * rx(0.3) - 8} 40 ${s * rx(1)} 138`} stroke={i === 0 ? '#fff' : c[2]} strokeWidth={i === 0 ? 7 : 4} opacity={z * (i === 0 ? 0.75 : 0.34)} /> : null; })}
      </g>
      <ellipse cy={-112} rx={rx(-1)} ry={17} fill={c[0]} stroke={c[2]} strokeWidth={2} />{[0.78, 0.6].map((q) => <ellipse key={q} cy={-112} rx={rx(-1) * q} ry={17 * q} fill="none" stroke={c[2]} strokeWidth={2} opacity={0.55} />)}
      <path d="M-26 -112L-19 -160A19 6 0 0 1 19 -160L26 -112A26 7 0 0 1 -26 -112Z" fill="#c99a76" /><ellipse cy={-160} rx={19} ry={6} fill="#7a5a48" />{(() => { const a = TAU * t * k, z = Math.cos(a); return z > 0 ? <path d={`M${Math.sin(a) * 19} -157L${Math.sin(a) * 25} -108`} stroke="#fff3df" strokeWidth={6} opacity={z * 0.8} /> : null; })()}
    </g>
  );
};

export const F197CottonSpools: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#dcd5ee" /><stop offset="0.5" stopColor="#ece4f3" /><stop offset="1" stopColor="#f8e9e6" /></linearGradient>
          {SP.map((s) => <linearGradient key={s.i} id={`sp${s.i}`} x1="0" x2="1"><stop offset="0" stopColor={COL[s.c][1]} /><stop offset="0.3" stopColor={COL[s.c][0]} /><stop offset="0.62" stopColor={COL[s.c][1]} /><stop offset="1" stopColor={COL[s.c][2]} /></linearGradient>)}
          <linearGradient id="sh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#c8bddb" /></linearGradient><radialGradient id="gl"><stop offset="0" stopColor="#fff" stopOpacity="0.9" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
          <linearGradient id="mt" x1="0" x2="1"><stop offset="0" stopColor="#f2f0f8" /><stop offset="0.5" stopColor="#a49bbd" /><stop offset="1" stopColor="#6d648a" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><circle cx={1650} cy={520} r={620} fill="url(#gl)" opacity={0.75} />
        {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={i * 230 - 40} y={-10} width={90} height={1100} fill="#fff" opacity={0.16} />)}
        {[[372, 0.84], [704, 0.98], [1062, 1.12]].map(([y, s], i) => <g key={i}><rect x={-20} y={y - 6} width={1130 + i * 60} height={26 * s} rx={8} fill="#7f7399" opacity={0.35} transform="translate(10 16)" /><rect x={-20} y={y - 10} width={1130 + i * 60} height={26 * s} rx={8} fill="url(#sh)" /><rect x={-20} y={y - 10} width={1130 + i * 60} height={5} rx={2} fill="#fff" /></g>)}
        {[28, 1090].map((x, i) => <rect key={i} x={x} y={-10} width={24} height={1100} fill="url(#mt)" />)}
        {SP.map((s) => (
          <g key={s.i} transform={`translate(${s.x + 40} ${s.y}) scale(${s.s})`}><Spool c={COL[s.c]} t={t} k={s.k} id={s.i} /></g>
        ))}
        {/* benang */}
        {SP.map((s) => { const sx = s.x + 40, sy = s.y - 160 * s.s, a = TAU * t * s.k, ox = Math.sin(a) * 20 * s.s, oy = Math.cos(a) * 6 * s.s, ey = EYE[1] - 104 + s.i * 26, vib = wave(t, 10, s.i * 0.13) * 4, d = `M${sx + ox} ${sy + oy}Q${(sx + EYE[0]) / 2} ${(sy + ey) / 2 - 50 + vib} ${EYE[0]} ${ey}`; return <g key={s.i} fill="none" strokeLinecap="round"><path d={d} stroke="#5b4d7a" strokeWidth={3} opacity={0.18} transform="translate(8 16)" /><path d={d} stroke={COL[s.c][1]} strokeWidth={6} /><path d={d} stroke="#fff" strokeWidth={2.6} strokeDasharray="34 26" strokeDashoffset={-t * 60 * 22} opacity={0.95} /></g>; })}
        <g><rect x={EYE[0] - 24} y={EYE[1] - 190} width={48} height={760} rx={14} fill="#5b4d7a" opacity={0.2} transform="translate(16 18)" /><rect x={EYE[0] - 24} y={EYE[1] - 190} width={48} height={760} rx={14} fill="url(#mt)" />{SP.map((s) => { const y = EYE[1] - 104 + s.i * 26; return <g key={s.i}><circle cx={EYE[0]} cy={y} r={11} fill="#4a4066" /><circle cx={EYE[0]} cy={y} r={11} fill="none" stroke="#fff" strokeWidth={3.4} /><circle cx={EYE[0]} cy={y} r={4} fill={COL[s.c][1]} /></g>; })}</g>
        {SP.map((s) => { const y = EYE[1] - 104 + s.i * 26, y2 = 470 + s.i * 9, d = `M${EYE[0] + 11} ${y}C${EYE[0] + 100} ${y} ${EYE[0] + 150} ${y2} 1960 ${y2}`; return <g key={s.i} fill="none"><path d={d} stroke={COL[s.c][1]} strokeWidth={6} /><path d={d} stroke="#fff" strokeWidth={2.6} strokeDasharray="34 26" strokeDashoffset={-t * 60 * 22} /></g>; })}
        {Array.from({length: 26}, (_, i) => { const u = (t + i * 0.618) % 1; return <circle key={i} cx={((i * 389) % 1900) + wave(t, 1, i * 0.21) * 50} cy={H + 20 - u * (H + 40)} r={4 + (i % 4) * 2.4} fill="#fff" opacity={0.75 * Math.sin(Math.PI * u)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
