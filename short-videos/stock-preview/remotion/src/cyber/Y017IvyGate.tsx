import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const r = mulberry32(21);
const STONE = Array.from({length: 104}, (_, i) => { const y = Math.floor(i / 13), x = i % 13; return {x: x * 156 - (y % 2) * 78 - 20 + r() * 10, y: y * 122 - 10 + r() * 8, w: 142 + r() * 12, h: 108 + r() * 8, c: ['#b9b7ae', '#a7aaa6', '#c9c1b0', '#9ea6a6', '#bdb3a6'][Math.floor(r() * 5)], q: r()}; });
const WASH = Array.from({length: 46}, () => ({x: r() * W, y: r() * H, a: 60 + r() * 190, b: 40 + r() * 120, c: ['#6b86a0', '#d9b98a', '#7d9a7a', '#e8dcc4'][Math.floor(r() * 4)], o: 0.05 + r() * 0.1}));
type L = {x: number; y: number; s: number; a: number; p: number; c: number};
const leaves = (n: number, f: (u: number) => [number, number], sp: number): L[] => Array.from({length: n}, (_, i) => { const [x, y] = f((i + r()) / n); return {x: x + (r() - 0.5) * sp, y: y + (r() - 0.5) * sp, s: 0.65 + r() * 0.8, a: r() * 360, p: r(), c: Math.floor(r() * 5)}; });
const arch = (u: number): [number, number] => { const a = Math.PI * (1.04 + u * 0.92); return [640 + Math.cos(a) * 440, 520 + Math.sin(a) * 440]; };
const LV = [...leaves(80, (u) => [150 + 40 * Math.sin(u * 9), u * 1080], 130), ...leaves(130, arch, 120), ...leaves(46, (u) => [1106 + 36 * Math.sin(u * 7), 460 + u * 560], 100), ...leaves(60, (u) => [1100 + u * 860, 60 + 60 * Math.sin(u * 8)], 130)];
const GR = ['#4d7a48', '#6d9a55', '#35603f', '#8fb468', '#a9c47a'];
const LEAF = 'M0 24C-8 14 -26 18 -30 4C-20 2 -22 -8 -28 -18C-14 -18 -8 -14 0 -34C8 -14 14 -18 28 -18C22 -8 20 2 30 4C26 18 8 14 0 24Z';

/** Pintu taman lama dililit ivy: angin menggerakkan daun, cahaya hangat berdenyut di lubang kunci, kelopak melayang. */
export const Y017IvyGate: React.FC = () => {
  const t = useT(), g = 0.6 + 0.4 * wave(t, 2);
  return (
    <AbsoluteFill style={{background: '#efe6d3'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {STONE.slice(0, 5).map((_, i) => <radialGradient key={i} id={`s${i}`} cx={0.3 + i * 0.1} cy="0.35" r="0.85"><stop offset="0" stopColor={['#dcd8cc', '#c9ccc6', '#e6ddca', '#bec7c8', '#d9cfc0'][i]} /><stop offset="0.75" stopColor={['#b5b3a9', '#9fa39f', '#c4bba8', '#949d9e', '#b5ab9d'][i]} /><stop offset="1" stopColor={['#8e8d86', '#7e8480', '#9c9484', '#727c7f', '#8f877b'][i]} /></radialGradient>)}
          <linearGradient id="bl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6fa3b8" /><stop offset="0.5" stopColor="#4a8099" /><stop offset="1" stopColor="#335f7a" /></linearGradient>
          <radialGradient id="kh"><stop offset="0" stopColor="#fffbe0" /><stop offset="0.25" stopColor="#ffdf8a" stopOpacity="0.8" /><stop offset="1" stopColor="#ffc75a" stopOpacity="0" /></radialGradient>
          {['#6b86a0', '#d9b98a', '#7d9a7a', '#e8dcc4'].map((c) => <radialGradient key={c} id={'w' + c.slice(1)}><stop offset="0" stopColor={c} /><stop offset="0.8" stopColor={c} stopOpacity="0.8" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient>)}
          <clipPath id="ar"><path d="M280 1010V520A360 360 0 0 1 1000 520V1010Z" /></clipPath>
          <linearGradient id="ph" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#f6efdf" stopOpacity="0" /><stop offset="1" stopColor="#f6efdf" stopOpacity="0.82" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="#8d8b82" />
        {STONE.map((s, i) => <path key={i} d={`M${s.x + 14} ${s.y}Q${s.x + s.w / 2} ${s.y - 5 + s.q * 8} ${s.x + s.w - 12} ${s.y + 2}Q${s.x + s.w + 3} ${s.y + s.h / 2} ${s.x + s.w - 8} ${s.y + s.h - 6}Q${s.x + s.w / 2} ${s.y + s.h + 4} ${s.x + 10} ${s.y + s.h - 3}Q${s.x - 4} ${s.y + s.h / 2} ${s.x + 14} ${s.y}Z`} fill={`url(#s${i % 5})`} />)}
        {WASH.map((w, i) => <ellipse key={i} cx={w.x} cy={w.y} rx={w.a} ry={w.b} fill={`url(#w${w.c.slice(1)})`} opacity={w.o * 1.8} />)}
        {/* gerbang */}
        <path d="M232 1010V520A408 408 0 0 1 1048 520V1010H1000V520A360 360 0 0 0 280 520V1010Z" fill="#cfc6b2" />
        {Array.from({length: 17}, (_, i) => { const a = Math.PI * (1 + i / 16); return <path key={i} d={`M${640 + Math.cos(a) * 360} ${520 + Math.sin(a) * 360}L${640 + Math.cos(a) * 408} ${520 + Math.sin(a) * 408}`} stroke="#7d776b" strokeWidth={5} opacity={0.7} />; })}
        <g clipPath="url(#ar)">
          <rect x={280} y={150} width={720} height={870} fill="url(#bl)" />
          {Array.from({length: 8}, (_, i) => <g key={i}><rect x={280 + i * 90} y={150} width={90} height={870} fill={['#8fc0cf', '#2c5a74', '#b5d3d6', '#3f7088'][i % 4]} opacity={0.2} /><path d={`M${280 + i * 90} 150Q${276 + i * 90 + (i % 3) * 4} 600 ${281 + i * 90} 1020`} stroke="#1f4359" strokeWidth={6} fill="none" opacity={0.75} />{[0, 1, 2].map((k) => <path key={k} d={`M${300 + i * 90 + k * 22} ${230 + ((i * 97 + k * 130) % 400)}q${6 - k * 5} 120 0 ${220 + k * 40}`} stroke="#22495f" strokeWidth={3} fill="none" opacity={0.3} />)}</g>)}
          <path d="M280 1010V520A360 360 0 0 1 1000 520" fill="none" stroke="#173648" strokeWidth={34} opacity={0.35} />
          {[430, 830].map((y) => <g key={y}><path d={`M280 ${y}H760Q800 ${y - 40} 822 ${y - 6}Q800 ${y + 6} 812 ${y + 28}Q790 ${y + 74} 750 ${y + 42}H280Z`} fill="#3d3a3c" /><path d={`M284 ${y + 7}H752`} stroke="#9a9896" strokeWidth={4} opacity={0.6} />{[330, 460, 590, 720].map((x) => <circle key={x} cx={x} cy={y + 21} r={11} fill="#8d8a88" />)}</g>)}
        </g>
        {/* kotak kunci */}
        <g transform="translate(872 660)"><rect x={-66} y={-104} width={132} height={216} rx={14} fill="#2f2c2e" /><rect x={-58} y={-97} width={116} height={200} rx={10} fill="#5b5552" /><path d="M-52 96V-86H46" fill="none" stroke="#b4aca4" strokeWidth={4} opacity={0.6} />
          <circle cy={-48} r={34} fill="none" stroke="#c89b4e" strokeWidth={13} transform={`rotate(${wave(t, 2, 0.1) * 5} 0 -78)`} /><circle cy={-80} r={11} fill="#8a6428" />
          <circle cy={42} r={190} fill="url(#kh)" opacity={0.3 + 0.4 * g} /><circle cy={34} r={19} fill="#fff3bf" /><path d="M-9 40L-17 82H17L9 40Z" fill="#fff3bf" /></g>
        <path d="M200 1010H1080L1130 1080H150Z" fill="#c9bfa9" /><path d="M200 1010H1080" stroke="#8d8676" strokeWidth={6} />
        {/* ivy */}
        {LV.map((l, i) => { const sw = wave(t, 2, -l.x / 1400 + l.p * 0.18) * 9 + wave(t, 5, l.p) * 3; return <g key={i} transform={`translate(${l.x.toFixed(1)} ${l.y.toFixed(1)}) rotate(${(l.a + sw).toFixed(1)}) scale(${(l.s * 1.25).toFixed(2)})`}><path d={LEAF} fill="#22402f" opacity={0.28} transform="translate(6 8)" /><path d={LEAF} fill={GR[l.c]} opacity={0.94} /><path d="M0 20V-24M0 4L-18 -8M0 4L18 -8" stroke="#e3efc0" strokeWidth={1.8} opacity={0.55} /></g>; })}
        <rect x={1060} width={860} height={H} fill="url(#ph)" />
        {/* kelopak */}
        {Array.from({length: 16}, (_, i) => { const u = (i * 0.0817 + t * (1 + (i % 2))) % 1, x = 1960 - u * 1700 + 60 * Math.sin(TAU * (u * 2 + i * 0.3)), y = 120 + ((i * 131) % 700) + u * 260; return <path key={i} transform={`translate(${x} ${y}) rotate(${u * 720 + i * 40}) scale(${Math.sin(Math.PI * u) * 1.1})`} d="M0 -16C14 -14 14 8 0 16C-10 8 -12 -10 0 -16Z" fill={i % 3 ? '#e79aa6' : '#f6cdb8'} />; })}
        <rect width={W} height={H} fill="none" stroke="#f8f1e2" strokeWidth={36} opacity={0.75} />
      </svg>
    </AbsoluteFill>
  );
};
