import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cat air: wang kertas generik dalam air cetek; dakwat hijau luntur keluar sebagai awan, corak pudar, kemudian pekat semula. */
const r = mulberry32(170), CX = 1230, CY = 560;
const BL = Array.from({length: 46}, () => { const e = Math.floor(r() * 4), u = r() * 2 - 1, x = e < 2 ? u * 430 : (e === 2 ? -1 : 1) * 430, y = e < 2 ? (e ? 1 : -1) * 215 : u * 215; return {x: x * 0.92, y: y * 0.9, dx: x * 0.75 + (r() - 0.5) * 220, dy: y * 0.95 + (r() - 0.5) * 160, s: 90 + r() * 170, p: r(), k: 1, c: Math.floor(r() * 3), w: Array.from({length: 11}, () => 0.72 + r() * 0.5)}; });
const DROP = Array.from({length: 15}, () => ({x: r() * W, y: r() * H, p: r(), k: 1 + Math.floor(r() * 3), s: 40 + r() * 100}));
const PAP = Array.from({length: 170}, () => ({x: r() * W, y: r() * H, s: 40 + r() * 170, o: 0.03 + r() * 0.06, c: r() > 0.5}));
const shape = (w: number[], s: number, q: number) => { const n = w.length, p = w.map((v, i) => { const a = (i / n) * TAU + q, R = s * v; return [R * Math.cos(a), R * 0.82 * Math.sin(a)]; }); return `M${((p[n - 1][0] + p[0][0]) / 2).toFixed(1)} ${((p[n - 1][1] + p[0][1]) / 2).toFixed(1)}` + p.map((v, i) => { const m = p[(i + 1) % n]; return `Q${v[0].toFixed(1)} ${v[1].toFixed(1)} ${((v[0] + m[0]) / 2).toFixed(1)} ${((v[1] + m[1]) / 2).toFixed(1)}`; }).join('') + 'Z'; };
export const W070InkBleedNote: React.FC = () => {
  const t = useT(), fade = 0.5 - 0.5 * Math.cos(TAU * t), ink = 0.95 - 0.55 * fade;
  const G = ['#3f8f6a', '#2f7f86', '#6fae72'];
  return (
    <AbsoluteFill style={{background: 'linear-gradient(130deg, #e4eef0 0%, #cfe0e5 55%, #b4cdd6 100%)'}}>
      <svg width={W} height={H}>
        <defs>
          {G.map((c, i) => <radialGradient key={i} id={'w70' + i}><stop offset="0" stopColor={c} stopOpacity=".62" /><stop offset=".7" stopColor={c} stopOpacity=".42" /><stop offset=".9" stopColor={c} stopOpacity=".62" /><stop offset="1" stopColor={c} stopOpacity=".15" /></radialGradient>)}
          <radialGradient id="w70p"><stop offset="0" stopColor="#8fb3c0" /><stop offset=".85" stopColor="#8fb3c0" stopOpacity=".7" /><stop offset="1" stopColor="#8fb3c0" stopOpacity="0" /></radialGradient>
          <linearGradient id="w70n" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#eaf2e2" /><stop offset="1" stopColor="#c6dbc6" /></linearGradient>
        </defs>
        {PAP.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={p.s} fill={p.c ? 'url(#w70p)' : '#fff'} opacity={p.o * 1.5} />)}
        {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M-20 ${120 + i * 180 + 14 * wave(t, 1, i * 0.2)}q240 ${-50 + 20 * wave(t, 2, i * 0.3)} 480 0t480 0t480 0t480 0`} fill="none" stroke="#fff" strokeWidth={13} opacity={0.4} strokeLinecap="round" strokeDasharray="190 130 60 100" strokeDashoffset={-t * 480 * (i % 2 ? 1 : -1)} />)}
        <g transform={`translate(${CX} ${CY}) rotate(-11)`}>
          {BL.map((b, i) => { const u = (t * b.k + b.p) % 1, e = 1 - (1 - u) ** 2; return <g key={i} transform={`translate(${b.x + b.dx * e} ${b.y + b.dy * e})`} opacity={Math.min(1, u * 5) * (1 - u) ** 1.1}><path d={shape(b.w, b.s * (0.25 + 1.05 * e), u * 0.8 + i)} fill={`url(#w70${b.c})`} /></g>; })}
        </g>
        <g transform={`translate(${CX} ${CY}) rotate(${-11 + 1.4 * wave(t, 1)})`}>
          <path d="M-440 -214Q-220 -234 0 -218T440 -222Q452 -100 440 0T446 216Q220 236 0 220T-442 222Q-454 100 -440 0T-440 -214Z" fill="#2f5d70" opacity={0.28} transform="translate(16 22)" />
          <path d="M-440 -214Q-220 -234 0 -218T440 -222Q452 -100 440 0T446 216Q220 236 0 220T-442 222Q-454 100 -440 0T-440 -214Z" fill="url(#w70n)" />
          <g opacity={ink}>
            <path d="M-404 -182H404V184H-404Z" fill="none" stroke="#2c7355" strokeWidth={11} /><path d="M-384 -162H384V164H-384Z" fill="#8fc09a" opacity={0.42} /><path d="M-384 -162H384V164H-384Z" fill="none" stroke="#2c7355" strokeWidth={4} />
            <ellipse rx={128} ry={146} fill="#d6e8d0" stroke="#2c7355" strokeWidth={7} />{Array.from({length: 9}, (_, i) => <ellipse key={i} rx={104} ry={36} transform={`rotate(${i * 20 + t * 20})`} fill="none" stroke="#3f8f6a" strokeWidth={3.5} />)}
            {[[-300, -96], [300, -96], [-300, 98], [300, 98]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><circle r={44} fill="#6fae8a" opacity={0.6} /><circle r={44} fill="none" stroke="#2c7355" strokeWidth={5} /><path d="M0 -26L26 0L0 26L-26 0Z" fill="#2c7355" opacity={0.8} /></g>)}
            {[-250, 170].map((x) => <g key={x} fill="#2c7355" opacity={0.7}><rect x={x} y={-22} width={86} height={9} rx={4} /><rect x={x} y={-2} width={64} height={9} rx={4} /><rect x={x} y={18} width={78} height={9} rx={4} /></g>)}
          </g>
          {[[-190, 120, 150], [150, -90, 190], [250, 130, 120], [-330, -30, 110]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y})`} opacity={0.75 * fade}><path d={shape(BL[i].w, s * (0.4 + 0.7 * fade), i)} fill={`url(#w70${i % 3})`} /></g>)}
          <path d="M-420 -196Q-200 -214 40 -202" stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.8} />
        </g>
        {DROP.map((d, i) => { const u = (t * d.k + d.p) % 1; return <g key={i} fill="none" stroke="#fff">{[0, 0.16].map((o) => { const v = u - o; return v > 0 && <ellipse key={o} cx={d.x} cy={d.y} rx={d.s * v} ry={d.s * v * 0.7} strokeWidth={6 * (1 - v) + 1} opacity={(1 - v) * 0.85} />; })}</g>; })}
      </svg>
    </AbsoluteFill>
  );
};
