import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const r = mulberry32(160);
const F = Array.from({length: 15}, (_, i) => ({a: (i / 15) * TAU + r() * 0.3, q: 330 + r() * 190, p: r(), s: 0.62 + r() * 0.42, c: i % 3}));
const COL = [['#1f8a6d', '#ff8a3c'], ['#17705f', '#ffb04a'], ['#2aa37c', '#ff6b3c']];
const DOC = [[960, 520, 0], [560, 420, 0.33], [1400, 600, 0.66]];
const Fish: React.FC<{c: string[]; bite: number; tail: number}> = ({c, bite, tail}) => (
  <g strokeLinejoin="round"><path d={`M-88 0L-150 ${-52 + tail}L-128 ${tail * 0.5}L-150 ${52 + tail}Z`} fill={c[1]} /><path d="M-30 -66L10 -104L36 -62Z" fill={c[1]} /><path d="M-20 62L-4 98L24 60Z" fill={c[1]} />
    <path d={`M-96 0C-70 -72 40 -88 96 -30L112 ${-12 - bite * 14}L58 0L112 ${20 + bite * 30}L92 ${40 + bite * 26}C30 84 -66 72 -96 0Z`} fill={c[0]} /><path d={`M-70 26C-20 74 50 72 92 ${40 + bite * 26}L112 ${20 + bite * 30}L58 0C30 40 -30 40 -70 26Z`} fill={c[1]} />
    <path d={`M62 -2L74 ${8 - bite * 4}L82 ${-6 - bite * 6}L92 ${6 - bite * 8}L98 ${-10 - bite * 12}L108 ${2 - bite * 12}L112 ${-12 - bite * 14}Z`} fill="#fff" /><path d={`M64 3L76 ${-6 + bite * 6}L84 ${10 + bite * 10}L92 ${0 + bite * 16}L98 ${16 + bite * 22}L108 ${8 + bite * 24}L112 ${20 + bite * 30}Z`} fill="#fff" />
    <circle cx={42} cy={-36} r={15} fill="#fff" /><circle cx={46} cy={-35} r={9} fill="#d9232e" /><circle cx={47} cy={-35} r={4} fill="#1a0a0a" /><path d="M24 -56L62 -44" stroke="#0c3d33" strokeWidth={8} strokeLinecap="round" /><path d="M-60 -10q14 -12 0 -26M-36 -4q14 -14 0 -32M-10 0q14 -14 0 -34" stroke="#0c3d33" strokeWidth={4} fill="none" opacity={0.5} /></g>
);
/** Kawanan piranha berebut memakan dokumen digital yang tenggelam: gigitan hilang sedikit demi sedikit, serpihan terbang. */
export const Y060PiranhaFiles: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#0f7f74'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7fe0b8" /><stop offset="0.35" stopColor="#2aa08c" /><stop offset="1" stopColor="#0b4f55" /></linearGradient><linearGradient id="ry" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f4ffd6" stopOpacity="0.4" /><stop offset="1" stopColor="#f4ffd6" stopOpacity="0" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#w)" />
        {[200, 620, 1040, 1500].map((x, i) => <path key={x} d={`M${x} 0h${120 + i * 14}L${x - 60} 860h-240Z`} fill="url(#ry)" opacity={0.7 + 0.3 * wave(t, 1, i * 0.27)} transform={`translate(${wave(t, 1, i * 0.2) * 30} 0)`} />)}
        <path d={'M0 0' + Array.from({length: 25}, (_, i) => `L${i * 80} ${54 + Math.sin(i * 0.9 + TAU * t * 2) * 12}`).join('') + 'V0Z'} fill="#d8ffe6" opacity={0.6} />
        {/* akar bakau belakang */}
        {[60, 340, 1560, 1840].map((x, i) => <path key={x} d={`M${x - 26} -10C${x - 10} 300 ${x - 90} 560 ${x - 150} 900M${x} -10C${x + 6} 320 ${x + 20} 600 ${x + 10} 940M${x + 26} -10C${x + 20} 280 ${x + 110} 560 ${x + 170} 900`} stroke={i % 3 ? '#16766a' : '#125f58'} strokeWidth={34} fill="none" strokeLinecap="round" opacity={0.75} />)}
        <path d="M0 930C300 880 620 960 960 930C1300 900 1640 960 1920 910V1080H0Z" fill="#0a3f47" />
        {Array.from({length: 26}, (_, i) => { const x = i * 78 - 10, h = 90 + ((i * 61) % 170), s = wave(t, 2, i * 0.11) * 24; return <path key={i} d={`M${x - 14} 1080Q${x - 22 + s * 0.4} ${1000 - h * 0.4} ${x + s} ${1000 - h}Q${x + 26 + s * 0.4} ${1000 - h * 0.3} ${x + 16} 1080Z`} fill={i % 2 ? '#0f6d5f' : '#148a6b'} />; })}
        {/* dokumen dimakan */}
        {DOC.map(([x, y0, p], n) => {
          const u = (t + p) % 1, y = y0 - 260 * (1 - u) ** 2 + 90 * u, rot = 14 * wave(t, 2, p), k = Math.min(1, u * 8) * Math.min(1, (1 - u) * 12), B = 12;
          const rad = (i: number) => { const q = Math.min(1, Math.max(0, (u - 0.12 - ((i * 5) % 12) * 0.045) / 0.32)); return q * 78; };
          return <g key={n} transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}><defs><mask id={`m${n}`}><rect x={-140} y={-170} width={280} height={340} fill="#fff" />{Array.from({length: B}, (_, i) => { const a = (i / B) * TAU, q = rad(i); return <g key={i}>{[-0.6, 0, 0.6].map((d) => <circle key={d} cx={Math.cos(a) * (150 - q * 0.62) + Math.cos(a + d * 1.4) * q * 0.55 * Math.abs(d)} cy={Math.sin(a) * (175 - q * 0.7) + Math.sin(a + d * 1.4) * q * 0.55 * Math.abs(d)} r={q * 0.8} fill="#000" />)}</g>; })}</mask></defs>
            <g mask={`url(#m${n})`}><path d="M-110 -150H60L110 -100V150H-110Z" fill="#fffaf0" /><path d="M60 -150L110 -100H60Z" fill="#ffc98f" /><rect x={-78} y={-104} width={110} height={18} rx={9} fill="#ff8a3c" />{[-62, -30, 2, 34, 66, 98].map((yy, i) => <rect key={yy} x={-78} y={yy} width={[156, 130, 156, 96, 146, 110][i]} height={13} rx={6} fill="#9fd4c4" />)}</g>
            {Array.from({length: 9}, (_, i) => { const v = (t * 6 + i / 9 + p) % 1, a = i * 2.3; return u > 0.12 && u < 0.92 && <rect key={i} x={Math.cos(a) * (90 + 130 * v)} y={Math.sin(a) * (100 + 110 * v) + 30 * v} width={16 * (1 - v)} height={16 * (1 - v)} fill={i % 3 ? '#fffaf0' : '#ffc98f'} transform={`rotate(${v * 200} ${Math.cos(a) * (90 + 130 * v)} ${Math.sin(a) * (100 + 110 * v)})`} />; })}</g>;
        })}
        {/* ikan */}
        {F.map((f, i) => { const d = DOC[i % 3], u = (t + d[2]) % 1, busy = Math.min(1, Math.max(0, (u - 0.06) * 8)) * Math.min(1, (1 - u) * 6), dy = d[1] + busy * (90 * u - 260 * (1 - u) ** 2), dart = 0.5 + 0.5 * wave(t, 6, f.p), q = f.q * (1 - 0.42 * busy * dart), a = f.a + TAU * t * (i % 2 ? 1 : -1) * 1, x = d[0] + Math.cos(a) * q * 1.15, y = dy + Math.sin(a) * q * 0.62, face = d[0] - x > 0 ? 1 : -1, tilt = (Math.atan2(dy - y, Math.abs(d[0] - x) + 60) * 180) / Math.PI, fl = Math.max(-1, Math.min(1, (d[0] - x) / 70)) || face; return <g key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(f.s * (Math.abs(fl) < 0.15 ? 0.15 * face : fl)).toFixed(3)} ${f.s}) rotate(${tilt.toFixed(1)})`}><Fish c={COL[f.c]} bite={busy * (0.5 + 0.5 * wave(t, 12, f.p))} tail={wave(t, 10, f.p) * 22} /></g>; })}
        {Array.from({length: 30}, (_, i) => { const u = (i * 0.0713 + t * (1 + (i % 2))) % 1; return <circle key={i} cx={(i * 199) % 1920 + wave(u, 3, i * 0.2) * 14} cy={1000 - u * 960} r={5 + (i % 5) * 3} fill="#fff" fillOpacity={0.14} stroke="#e4fff2" strokeWidth={2.4} opacity={0.8 * Math.sin(Math.PI * u)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
