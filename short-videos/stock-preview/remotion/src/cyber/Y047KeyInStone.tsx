import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

const r = mulberry32(58), CX = 720;
const TREE = Array.from({length: 26}, (_, i) => ({x: -40 + i * 82 + r() * 40, w: 34 + r() * 46, d: i % 3, s: r()})).sort((a, b) => a.d - b.d);
const LEAF = Array.from({length: 30}, () => ({x: r() * W, p: r(), s: 9 + r() * 12, c: Math.floor(r() * 3), k: 1 + Math.floor(r() * 1.4)}));
const MOTE = Array.from({length: 46}, () => ({x: 420 + r() * 620, p: r(), k: 1 + Math.floor(r() * 2), s: 2 + r() * 4}));
/** Kunci emas tertanam dalam batu di hutan low-poly: sinar cahaya bernafas, kilau naik di bilah, daun luruh. */
export const Y047KeyInStone: React.FC = () => {
  const t = useT(), g = 0.5 + 0.5 * wave(t, 1), sh = (t * 2) % 1;
  return (
    <AbsoluteFill style={{background: '#5f8a72'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#dff0c9" /><stop offset="0.5" stopColor="#a4c9a4" /><stop offset="1" stopColor="#4f7f6c" /></linearGradient>
          <linearGradient id="ry" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fffbd6" stopOpacity="0.8" /><stop offset="1" stopColor="#fff3b0" stopOpacity="0" /></linearGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#fff6c0" stopOpacity="0.95" /><stop offset="0.35" stopColor="#ffe27a" stopOpacity="0.4" /><stop offset="1" stopColor="#ffd34a" stopOpacity="0" /></radialGradient>
          <linearGradient id="ms" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e9f6dc" stopOpacity="0" /><stop offset="0.5" stopColor="#e9f6dc" stopOpacity="0.55" /><stop offset="1" stopColor="#e9f6dc" stopOpacity="0" /></linearGradient>
          <clipPath id="kc"><path d={`M${CX - 26} 330H${CX}V640H${CX - 26}Z`} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {TREE.map((a, i) => { const c = [['#a9c9a2', '#93b793'], ['#6f9b7c', '#5a876c'], ['#3c6654', '#2c5244']][a.d], y = 800 + a.d * 50, w = a.w * (0.6 + a.d * 0.35), skip = a.d === 2 && a.x > 330 && a.x < 1500; return !skip && <g key={i}><path d={`M${a.x} -10H${a.x + w * 0.45}L${a.x + w * 0.3} ${y}H${a.x - w * 0.3}Z`} fill={c[0]} /><path d={`M${a.x + w * 0.45} -10H${a.x + w}L${a.x + w * 1.25} ${y}H${a.x + w * 0.3}Z`} fill={c[1]} />{a.d < 2 && [0, 1, 2].map((k) => { const s = k % 2 ? 1 : -1, yy = 90 + k * 110 + a.s * 80, sw = wave(t, 1, a.s + k * 0.2) * 6; return <path key={k} d={`M${a.x + w / 2} ${yy}L${a.x + w / 2 + s * (90 + a.s * 40)} ${yy - 60 + sw}L${a.x + w / 2 + s * (150 + a.s * 40)} ${yy - 10 + sw}L${a.x + w / 2 + s * 100} ${yy + 40 + sw}Z`} fill={c[k % 2]} />; })}</g>; })}
        {[-210, -90, 40, 170, 300].map((d, i) => <path key={i} d={`M${CX + 260 + d * 0.5} -20H${CX + 340 + d * 0.5 + i * 8}L${CX + d + 90} 900H${CX + d - 60}Z`} fill="url(#ry)" opacity={0.3 + 0.3 * g + 0.12 * wave(t, 2, i * 0.21)} />)}
        <rect y={640} width={W} height={260} fill="url(#ms)" transform={`translate(0 ${10 * wave(t, 1)})`} />
        {/* tanah */}
        {[['M0 830L300 800L520 850L240 930L0 900Z', '#7fae78'], ['M300 800L720 790L820 860L520 850Z', '#93bf83'], ['M720 790L1200 800L1100 880L820 860Z', '#86b47c'], ['M1200 800L1600 780L1700 860L1100 880Z', '#78a773'], ['M1600 780L1920 800V900L1700 860Z', '#6b9a6b'], ['M0 900L240 930L200 1080H0Z', '#4f7f5b'], ['M240 930L520 850L820 860L760 1080H200Z', '#5f9168'], ['M820 860L1100 880L1240 1080H760Z', '#578a62'], ['M1100 880L1700 860L1640 1080H1240Z', '#4b7b58'], ['M1700 860L1920 900V1080H1640Z', '#3f6c4e']].map(([d, c]) => <path key={d} d={d} fill={c} stroke={c} strokeWidth={1.5} />)}
        <circle cx={CX} cy={470} r={420} fill="url(#gl)" opacity={0.45 + 0.4 * g} />
        {/* kunci: kepala atas, batang masuk ke batu */}
        <g strokeLinejoin="round">
          {[[`M${CX - 26} 330H${CX}V650H${CX - 26}Z`, '#ffe48a'], [`M${CX} 330H${CX + 26}V650H${CX}Z`, '#c98a1e'], [`M${CX - 56} 330L${CX - 40} 300H${CX}V356H${CX - 56}Z`, '#fff0b0'], [`M${CX} 300H${CX + 40}L${CX + 56} 330V356H${CX}Z`, '#dba02c']].map(([d, c]) => <path key={d} d={d} fill={c} stroke={c} strokeWidth={1} />)}
          {Array.from({length: 10}, (_, i) => { const a0 = (i / 10) * TAU + TAU / 20, a1 = ((i + 1) / 10) * TAU + TAU / 20, p = (a: number, q: number) => `${CX + Math.cos(a) * q} ${200 + Math.sin(a) * q}`, m = (a0 + a1) / 2, l = 0.5 - 0.5 * Math.cos(m - 0.8 + Math.PI * 0); return <g key={i}><path d={`M${p(a0, 112)}L${p(a1, 112)}L${p(m, 82)}Z`} fill={`rgb(${255 - 70 * (1 - l)},${225 - 85 * (1 - l)},${130 - 90 * (1 - l)})`} stroke="#e8b440" strokeWidth={0.8} /><path d={`M${p(a0, 112)}L${p(m, 82)}L${p(a0, 54)}L${p(m - TAU / 10, 82)}Z`} fill={`rgb(${250 - 80 * (1 - l)},${200 - 80 * (1 - l)},${90 - 60 * (1 - l)})`} stroke="#e8b440" strokeWidth={0.8} /><path d={`M${p(a0, 54)}L${p(a1, 54)}L${p(m, 82)}Z`} fill={`rgb(${215 - 70 * l},${150 - 50 * l},${40})`} /></g>; })}
          <g clipPath="url(#kc)"><path d={`M${CX - 40} ${680 - sh * 460}l80 -50v50l-80 50Z`} fill="#fff" opacity={0.85 * Math.sin(Math.PI * sh)} /></g>
        </g>
        {/* batu */}
        <ellipse cx={CX} cy={900} rx={440} ry={36} fill="#1f3d30" opacity={0.45} />
        {[['M400 880L470 720L600 760L560 900Z', '#8a94a0'], ['M470 720L590 620L690 640L600 760Z', '#c9d1d6'], ['M690 640L760 636L720 780L600 760Z', '#e2e7e6'], ['M760 636L880 650L900 770L720 780Z', '#aab4bb'], ['M880 650L980 750L900 770Z', '#7f8a96'], ['M980 750L1050 890L880 900L900 770Z', '#5c6875'], ['M560 900L600 760L720 780L700 914Z', '#9fa9b1'], ['M700 914L720 780L900 770L880 900Z', '#76828e'], ['M590 620L650 590L690 640Z', '#dfe5e6'], ['M760 636L800 600L880 650Z', '#939eaa']].map(([d, c]) => <path key={d} d={d} fill={c} stroke={c} strokeWidth={1.5} strokeLinejoin="round" />)}
        <path d={`M${CX - 34} 652L${CX - 6} 636L${CX + 36} 650L${CX + 10} 668Z`} fill="#3b4652" />
        {[['M690 640L650 690L664 730', 5], ['M760 640L800 700L784 750L820 790', 5], ['M650 690L610 706', 4]].map(([d, w]) => <path key={d} d={d as string} fill="none" stroke="#fff0a8" strokeWidth={w as number} opacity={0.45 + 0.5 * g} strokeLinejoin="round" />)}
        {[['M400 880L470 850L560 900Z', '#7fae5a'], ['M470 720L540 668L560 704L510 740Z', '#8fbe64'], ['M880 650L980 750L930 742Z', '#79a856'], ['M940 890L1050 890L1000 846Z', '#6b9a4c']].map(([d, c]) => <path key={d} d={d} fill={c} />)}
        {/* pakis */}
        {[[330, 930, -1], [380, 960, 1], [1090, 930, 1], [1140, 970, -1], [560, 990, 1]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y})`}>{[-52, -26, 0, 26, 52].map((a, k) => <g key={a} transform={`rotate(${a + wave(t, 2, i * 0.2 + k * 0.07) * 4})`}><path d="M0 0L-15 -60L0 -132Z" fill={k % 2 ? '#5fa05c' : '#4a8a50'} /><path d="M0 0L15 -60L0 -132Z" fill={s > 0 ? '#2f6b44' : '#3a7a4a'} /></g>)}</g>)}
        {MOTE.map((m, i) => { const u = (m.p + t * m.k) % 1; return <circle key={i} cx={m.x + wave(u, 2, m.p) * 24} cy={880 - u * 720} r={m.s} fill="#fff3b0" opacity={0.85 * Math.sin(Math.PI * u)} />; })}
        {LEAF.map((l, i) => { const u = (l.p + t * l.k) % 1, x = l.x + Math.sin(TAU * (u * 2 + l.p)) * 80 - u * 120, y = -30 + u * 1140; return <g key={i} transform={`translate(${x} ${y}) rotate(${u * 540 + i * 50}) scale(1 ${0.35 + 0.65 * Math.abs(Math.cos(TAU * (u * 2 + l.p)))})`}><path d={`M${-l.s} 0L0 ${-l.s * 0.6}L${l.s} 0Z`} fill={['#ffd45c', '#e9a93a', '#f7ec9a'][l.c]} /><path d={`M${-l.s} 0L0 ${l.s * 0.6}L${l.s} 0Z`} fill={['#dba02c', '#b8741f', '#cfc05c'][l.c]} /></g>; })}
        <circle cx={CX} cy={644} r={110} fill="url(#gl)" opacity={0.5 * g + 0.4 * pulse(t, 0.5, 0.05)} />
      </svg>
    </AbsoluteFill>
  );
};
