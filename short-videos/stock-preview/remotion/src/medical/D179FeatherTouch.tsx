import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Keratan kulit lembut: bulu pelepah menyapu permukaan, reseptor sentuhan di bawahnya menyala dan isyarat turun ke saraf. */
const R = mulberry32(179);
const TOP = (x: number) => 560 + 12 * Math.sin(x / 90) + 7 * Math.sin(x / 37 + 1);
const RC = [{x: 300, k: 0}, {x: 560, k: 1}, {x: 800, k: 2}, {x: 1060, k: 0}, {x: 1310, k: 1}, {x: 1570, k: 2}];
const CEL = Array.from({length: 130}, (_, i) => ({x: (i % 33) * 60 + (Math.floor(i / 33) % 2) * 30 - 20, r: Math.floor(i / 33), p: R()})), DOT = Array.from({length: 90}, () => [R() * W, 800 + R() * 280, 5 + R() * 12, R()]);
export const D179FeatherTouch: React.FC = () => {
  const t = useT(), fx = 960 + 640 * Math.sin(TAU * t), dir = Math.cos(TAU * t), near = (x: number) => Math.exp(-(((x - fx) / 130) ** 2)), dent = (x: number) => TOP(x) + 13 * near(x), lean = -dir * 13;
  const surf = (o: number) => { let d = ''; for (let x = -20; x <= W + 20; x += 20) d += `${x < 0 ? 'M' : 'L'}${x} ${(dent(x) + o).toFixed(1)}`; return d; };
  const path = (x: number) => `M${x} 742C${x + 10} 820 ${x + (960 - x) * 0.2} 860 ${x + (960 - x) * 0.5} 940C${x + (960 - x) * 0.8} 1000 ${960 + (x - 960) * 0.08} 1020 ${960 + (x - 960) * 0.06} 1100`;
  const barbs = Array.from({length: 34}, (_, i) => { const u = i / 33, y = -40 - u * 420, l = 78 * Math.sin(Math.PI * Math.min(1, 0.12 + u * 0.92)) ** 0.7 * (1 - u * 0.2), s = 4 * wave(t, 4, -u * 0.6); return [y, l, s]; });
  return (
    <AbsoluteFill style={{background: '#fdeee4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#eef6fb" /><stop offset="0.55" stopColor="#fdf0e6" /></linearGradient>
          <linearGradient id="ep" x1="0" y1="550" x2="0" y2="700" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#fbd6be" /><stop offset="1" stopColor="#f2b598" /></linearGradient><linearGradient id="de" x1="0" y1="690" x2="0" y2="1080" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#f6bdae" /><stop offset="1" stopColor="#e08f8d" /></linearGradient>
          <linearGradient id="fe" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5f9fd0" /><stop offset="1" stopColor="#a9d6ee" /></linearGradient><radialGradient id="gl"><stop offset="0" stopColor="#fff6cf" stopOpacity="0.95" /><stop offset="0.35" stopColor="#ffd76a" stopOpacity="0.5" /><stop offset="1" stopColor="#ffd76a" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={180 + i * 400} cy={170 + (i % 2) * 130 + wave(t, 1, i / 5) * 16} r={70 + (i % 3) * 34} fill="#fff" opacity={0.45} />)}
        <path d={`${surf(0)}V1100H-20Z`} fill="url(#ep)" /><path d={`M-20 690${Array.from({length: 49}, (_, i) => `Q${i * 40} ${i % 2 ? 730 : 664} ${i * 40 + 20} ${694}`).join('')}V1100H-20Z`} fill="url(#de)" />
        {CEL.map((c, i) => { const y = dent(c.x) + 32 + c.r * 33; return y > 690 ? null : <g key={i} transform={`translate(${c.x} ${y})`}><rect x={-27} y={-12} width={54} height={24} rx={11} fill="#fbe3d2" opacity={0.65 - c.r * 0.12} /><ellipse rx={7} ry={4} fill="#d98f74" opacity={0.6} /></g>; })}
        <path d={surf(0)} stroke="#fff" strokeWidth={11} fill="none" opacity={0.7} /><path d={surf(9)} stroke="#e8a282" strokeWidth={3} fill="none" opacity={0.6} />
        {DOT.map((d, i) => <circle key={i} cx={d[0]} cy={d[1]} r={d[2]} fill={d[3] > 0.5 ? '#f9d2c4' : '#cf7a7c'} opacity={0.22} />)}
        {/* saraf */}
        {RC.map((r, i) => { const n = near(r.x), late = Math.exp(-(((r.x - (960 + 640 * Math.sin(TAU * (t - 0.03)))) / 130) ** 2)); return <g key={i} fill="none" strokeLinecap="round"><path d={path(r.x)} stroke="#3d78b8" strokeWidth={15} opacity={0.35} /><path d={path(r.x)} stroke="#6aa8dc" strokeWidth={9} /><path d={path(r.x)} stroke="#fff3b8" strokeWidth={9} strokeDasharray="26 64" strokeDashoffset={-90 * 16 * t} opacity={Math.max(n, late)} /></g>; })}
        <path d="M960 1010V1100" stroke="#3d78b8" strokeWidth={64} opacity={0.3} strokeLinecap="round" /><path d="M960 1016V1100" stroke="#6aa8dc" strokeWidth={46} strokeLinecap="round" />
        {/* reseptor: cakera, bawang berlapis, hujung bebas */}
        {RC.map((r, i) => { const n = near(r.x); return <g key={i} transform={`translate(${r.x} ${724 + 6 * n})`}><circle r={130} fill="url(#gl)" opacity={n} />{r.k === 0 ? <g transform={`scale(1 ${1 - 0.14 * n})`}>{[46, 35, 24, 13].map((q, k) => <ellipse key={q} rx={q * 0.8} ry={q} fill={['#4d8fca', '#74b0e0', '#a5d0f0', n > 0.3 ? '#ffe27a' : '#e4f3fd'][k]} stroke="#2f6aa6" strokeWidth={2.5} />)}</g> : r.k === 1 ? <g stroke="#2f6aa6" strokeWidth={3}>{[-30, -10, 10, 30].map((x) => <path key={x} d={`M0 18Q${x * 0.6} 6 ${x} -8`} fill="none" stroke="#4d8fca" strokeWidth={6} />)}{[-34, -11, 11, 34].map((x) => <ellipse key={x} cx={x} cy={-18} rx={13} ry={9} fill={n > 0.3 ? '#ffe27a' : '#a5d0f0'} />)}</g> : <g fill="none" stroke={n > 0.3 ? '#ffd24d' : '#4d8fca'} strokeWidth={6} strokeLinecap="round"><path d="M0 18C0 -6 -20 -14 -30 -44M0 10C2 -14 2 -30 -2 -62M0 16C4 -4 24 -14 32 -46M-18 -16L-40 -22M20 -16L42 -20" /></g>}</g>; })}
        {/* riak sentuhan di permukaan */}
        {[0, 1, 2].map((i) => { const u = (i / 3 + t * 6) % 1; return <ellipse key={i} cx={fx} cy={dent(fx) + 2} rx={26 + u * 150} ry={5 + u * 15} fill="none" stroke="#fff" strokeWidth={5} opacity={0.75 * (1 - u)} />; })}
        {/* bulu pelepah */}
        <g transform={`translate(${fx} ${dent(fx) - 4}) rotate(${18 + lean})`}><g opacity={0.13} transform="translate(24 20)"><ellipse cy={-250} rx={70} ry={230} fill="#3a5d7a" /></g>
          {[-1, 1].map((s) => barbs.map(([y, l, w], i) => <path key={`${s}${i}`} d={`M0 ${y}Q${s * l * 0.55} ${y - 8} ${s * (l + w)} ${y - 46 - l * 0.25}Q${s * l * 0.4} ${y - 34} 0 ${y - 17}Z`} fill={i % 7 === 3 ? '#e8f5fc' : s < 0 ? '#6fb0dc' : '#93c8e8'} stroke="#4a86b8" strokeWidth={1.2} strokeOpacity={0.5} />))}
          <path d={`M0 4C-3 -120 3 -300 ${6 + 3 * wave(t, 4)} -516`} stroke="#fdf6e6" strokeWidth={7} fill="none" strokeLinecap="round" />{Array.from({length: 7}, (_, i) => <path key={i} d={`M0 ${-22 - i * 7}q${(i % 2 ? 1 : -1) * 26} ${-4 + 3 * wave(t, 4, i / 7)} ${(i % 2 ? 1 : -1) * 34} ${12}`} stroke="#d6ecf8" strokeWidth={4} fill="none" strokeLinecap="round" />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
