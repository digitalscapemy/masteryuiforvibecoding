import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Akrilik tebal: menara syiling di tepi pantai; ombak berulang menghakis pasir di tapak, menara senget dan tenggelam sedikit, kemudian tegak bila air surut. */
const r = mulberry32(191);
const TW = [[560, 640, 7], [760, 730, 10], [980, 660, 13], [1190, 760, 9], [1390, 680, 6]].map(([x, y, n], i) => ({x, y, n, p: i * 0.03, d: i % 2 ? 1 : -1, j: Array.from({length: n}, () => (r() - 0.5) * 11)}));
const BR = Array.from({length: 520}, () => { const y = r() * 1080; return {x: r() * W, y, w: 40 + r() * 130, a: (r() - 0.5) * 12, k: r(), h: 5 + r() * 12}; });
const SH = Array.from({length: 16}, () => ({x: r() * W, y: 850 + r() * 200, a: r() * 360, k: r() > 0.5, s: 0.7 + r() * 0.6}));
const wl = (x: number, L: number, t: number, o = 0) => L + 22 * Math.sin(x / 190 + TAU * t * 2 + o) + 11 * Math.sin(x / 83 - TAU * t * 3 + o * 2) + 26 * Math.sin(x / 460 + 1.2);
const edge = (L: number, t: number, o = 0) => Array.from({length: 49}, (_, i) => `${i * 40} ${wl(i * 40, L, t, o).toFixed(1)}`).join('L');
export const W091TideTowers: React.FC = () => {
  const t = useT(), c = (t * 2) % 1, tide = 0.5 - 0.5 * Math.cos(TAU * t), sg = 0.5 - 0.5 * Math.cos(TAU * c), L = 470 + 330 * sg * (0.55 + 0.45 * tide), wet = 470 + 330 * (0.55 + 0.45 * tide);
  return (
    <AbsoluteFill style={{background: '#efcf96'}}>
      <svg width={W} height={H}>
        <defs><linearGradient id="w91s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e0b673" /><stop offset="1" stopColor="#f8e0b0" /></linearGradient><linearGradient id="w91w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0f7f94" /><stop offset=".5" stopColor="#23aab0" /><stop offset="1" stopColor="#8fe0d2" /></linearGradient><linearGradient id="w91c" x1="0" x2="1"><stop offset="0" stopColor="#a8660f" /><stop offset=".3" stopColor="#ffe08a" /><stop offset=".6" stopColor="#efae35" /><stop offset="1" stopColor="#8f540c" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#w91s)" />{BR.map((b, i) => <path key={i} transform={`translate(${b.x} ${b.y}) rotate(${b.a})`} d={`M0 0q${b.w / 2} ${-b.h} ${b.w} 0q${-b.w / 2} ${b.h * 0.9} ${-b.w} 0Z`} fill={b.k > 0.66 ? '#fff0cc' : b.k > 0.33 ? '#d9a860' : '#ecc98c'} opacity={0.5} />)}
        <path d={`M0 0L${edge(wet + 26, 0)}L1920 0Z`} fill="#b98a52" opacity={0.55} />
        {SH.map((s, i) => <g key={i} transform={`translate(${s.x} ${s.y}) rotate(${s.a}) scale(${s.s})`}>{s.k ? <g><path d="M0 24C-30 14 -32 -18 0 -26C32 -18 30 14 0 24Z" fill="#f7b9a3" /><path d="M0 22L-18 -14M0 22V-24M0 22L18 -14" stroke="#d98a72" strokeWidth={4} /></g> : <path d="M0 -26L8 -8L27 -8L12 5L18 24L0 13L-18 24L-12 5L-27 -8L-8 -8Z" fill="#ef8f5a" stroke="#cf6d3c" strokeWidth={4} strokeLinejoin="round" />}</g>)}
        <path d={`M0 0L${edge(L + 16, t, 0.4)}L1920 0Z`} fill="#fff" opacity={0.4} /><path d={`M0 0L${edge(L, t)}L1920 0Z`} fill="url(#w91w)" opacity={0.86} />
        {[0, 1, 2, 3, 4, 5].map((i) => { const y = L * (0.12 + i * 0.145); return <path key={i} d={'M' + Array.from({length: 49}, (_, k) => `${k * 40} ${(y + (wl(k * 40, 0, t, i * 1.3)) * (0.35 + i * 0.1)).toFixed(1)}`).join('L')} fill="none" stroke={i % 2 ? '#d6fbf0' : '#0c6d84'} strokeWidth={6 + i * 2.4} strokeLinecap="round" strokeDasharray={`${90 + i * 26} ${70 - i * 4} ${30 + i * 8} 50`} strokeDashoffset={(i % 2 ? 1 : -1) * t * (240 + i * 30) * 2} opacity={0.5} />; })}
        <path d={'M' + edge(L, t)} fill="none" stroke="#fff" strokeWidth={26} strokeLinejoin="round" strokeLinecap="round" /><path d={'M' + edge(L - 26, t, 0.5)} fill="none" stroke="#fff" strokeWidth={11} strokeDasharray="46 30 12 26" strokeLinecap="round" opacity={0.85} />
        {Array.from({length: 54}, (_, i) => { const x = i * 36 + 10; return <circle key={i} cx={x} cy={wl(x, L, t) + 10 + 9 * Math.sin(i * 2.3)} r={6 + (i * 7) % 11} fill="#fff" />; })}
        {TW.map((w, i) => { const u = Math.max(0, Math.min(1, (wl(w.x, L, t) - (w.y - 90)) / 130)), er = 0.5 - 0.5 * Math.cos(TAU * ((t - 0.06 - w.p + 1) % 1)), sink = 34 * er + 8 * u, tilt = w.d * (3 + 1.3 * i) * er + 0.9 * u * wave(t, 6, w.p); return {w, i, u, sink, tilt}; }).sort((a, b) => a.w.y - b.w.y).map(({w, i, u, sink, tilt}) => <g key={i}>
          <ellipse cx={w.x + 70} cy={w.y + 26} rx={150} ry={30} fill="#7a5228" opacity={0.32} transform={`rotate(6 ${w.x} ${w.y})`} /><ellipse cx={w.x} cy={w.y + 14} rx={116 + 14 * u} ry={34} fill="#a87a44" opacity={0.8} />
          <clipPath id={'w91k' + i}><path d={`M${w.x - 400} -200H${w.x + 400}V${w.y}Q${w.x} ${w.y + 66} ${w.x - 400} ${w.y}Z`} /></clipPath>
          <g clipPath={`url(#w91k${i})`}><g transform={`translate(${w.x} ${w.y + sink}) rotate(${tilt})`}>{w.j.map((j, k) => { const y = -k * 33 + 8; return <g key={k} transform={`translate(${j + tilt * k * 0.35} ${y})`}><path d="M-86 -30V0A86 29 0 0 0 86 0V-30Z" fill="url(#w91c)" />{[-60, -36, -12, 12, 36, 60].map((x) => <path key={x} d={`M${x} ${-6 + 20 * Math.sqrt(1 - (x / 90) ** 2) - 22}v20`} stroke="#7a470a" strokeWidth={5} opacity={0.5} />)}<ellipse cy={-30} rx={86} ry={29} fill={k === w.n - 1 ? '#ffd768' : '#efae35'} /><path d="M-86 -30A86 29 0 0 0 86 -30" stroke="#fff3c0" strokeWidth={5} fill="none" opacity={0.8} />{k === w.n - 1 && <g><ellipse cy={-30} rx={62} ry={20} fill="none" stroke="#a8660f" strokeWidth={6} /><ellipse cy={-30} rx={22} ry={7} fill="#d98f22" /><path d="M-66 -36A72 24 0 0 1 -20 -53" stroke="#fffbe4" strokeWidth={8} strokeLinecap="round" fill="none" /></g>}</g>; })}</g></g>
          <path d={`M${w.x - 112} ${w.y + 4}Q${w.x - 50} ${w.y - 16 - 10 * u} ${w.x} ${w.y + 14}T${w.x + 112} ${w.y + 2}Q${w.x + 60} ${w.y + 52} ${w.x} ${w.y + 50}T${w.x - 112} ${w.y + 4}Z`} fill="#d9a860" />
          {u > 0.6 && <g opacity={(u - 0.6) / 0.4}><path d={`M${w.x - 120} ${w.y - 10}Q${w.x - 60} ${w.y + 12 + 6 * wave(t, 6, w.p)} ${w.x} ${w.y + 20}T${w.x + 120} ${w.y - 10}Q${w.x + 110} ${w.y + 66} ${w.x} ${w.y + 70}T${w.x - 120} ${w.y - 10}Z`} fill="#5cc6c4" opacity={0.92} /><path d={`M${w.x - 118} ${w.y - 8}Q${w.x - 60} ${w.y + 14 + 6 * wave(t, 6, w.p)} ${w.x} ${w.y + 22}T${w.x + 118} ${w.y - 8}`} fill="none" stroke="#fff" strokeWidth={13} strokeLinecap="round" /></g>}
        </g>)}
      </svg>
    </AbsoluteFill>
  );
};
