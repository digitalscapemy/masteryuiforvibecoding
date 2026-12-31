import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Isometrik keratan: bunker sandaran di bawah bukit hijau; lif menurunkan kiub data ke rak bawah tanah. */
const OX = 760, OY = 330, S = 1;
const I = (x: number, y: number, z = 0) => [OX + (x - y) * 0.866 * S, OY + (x + y) * 0.5 * S - z * S];
const P = (p: number[][]) => 'M' + p.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z';
const Box: React.FC<{x: number; y: number; z: number; w: number; d: number; h: number; c: [string, string, string]; st?: string}> = ({x, y, z, w, d, h, c, st}) => (
  <g stroke={st} strokeWidth={st ? 2.5 : 0} strokeLinejoin="round"><path d={P([I(x, y, z + h), I(x + w, y, z + h), I(x + w, y + d, z + h), I(x, y + d, z + h)])} fill={c[0]} /><path d={P([I(x, y + d, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x, y + d, z + h)])} fill={c[1]} /><path d={P([I(x + w, y, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x + w, y, z + h)])} fill={c[2]} /></g>
);
const R = mulberry32(221);
const ss = (u: number) => { const x = Math.min(1, Math.max(0, u)); return x * x * (3 - 2 * x); };
const TREE = Array.from({length: 26}, () => ({x: 20 + R() * 560, y: 20 + R() * 560, s: 0.7 + R() * 0.6, p: R()})).filter((q) => !(q.x > 170 && q.x < 370 && q.y > 140)).sort((a, b) => a.x + a.y - b.x - b.y);
const OR: [string, string, string] = ['#ffc98a', '#f28a35', '#c9621b'], CON: [string, string, string] = ['#e3e6e2', '#b7bfbf', '#8d9a9e'];
const D = 600, Z = -430;

export const Y221BackupBunker: React.FC = () => {
  const t = useT(), c2 = (t * 2) % 1;
  const lift = -20 - 330 * (ss(c2 / 0.42) - ss((c2 - 0.58) / 0.42)), load = c2 < 0.5;
  const slide = ss((c2 - 0.5) / 0.4);
  const stack = (x: number, y: number, n: number, k: number) => Array.from({length: n}, (_, i) => <Box key={`${k}${i}`} x={x} y={y} z={Z + 8 + i * 62} w={64} d={64} h={54} c={i % 3 === 1 ? ['#ffe1b5', '#ffb262', '#df8231'] : OR} />);
  return (
    <AbsoluteFill style={{background: '#cfe6d8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#e6f3e4" /><stop offset="1" stopColor="#9fcbb8" /></linearGradient>
          <linearGradient id="e1" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#8a6547" /><stop offset="1" stopColor="#4f3a30" /></linearGradient><linearGradient id="e2" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#6d4f3a" /><stop offset="1" stopColor="#3c2c27" /></linearGradient>
          <linearGradient id="lt" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#fff3cf" stopOpacity="0.55" /><stop offset="1" stopColor="#fff3cf" stopOpacity="0.02" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {[[1500, 220, 1.1, 0.1], [1740, 420, 0.8, 0.6], [150, 180, 0.7, 0.3]].map(([x, y, s, p], i) => <g key={i} transform={`translate(${x + 34 * wave(t, 1, p)} ${y}) scale(${s})`} fill="#fff" opacity={0.75}><rect x={-120} y={-10} width={240} height={46} rx={23} /><circle cx={-34} cy={-10} r={46} /><circle cx={36} cy={-18} r={58} /></g>)}
        <g transform="translate(30 -96) scale(0.8)">
        <path d={P([I(-40, D + 40, Z - 60), I(D + 40, D + 40, Z - 60), I(D + 40, -40, Z - 60), I(-40, -40, Z - 60)])} fill="#5f9c86" opacity={0.35} transform="translate(0 46)" />
        {/* dinding tanah luar */}
        <path d={P([I(0, D, 0), I(D, D, 0), I(D, D, Z - 40), I(0, D, Z - 40)])} fill="url(#e1)" /><path d={P([I(D, D, 0), I(D, 0, 0), I(D, 0, Z - 40), I(D, D, Z - 40)])} fill="url(#e2)" />
        {Array.from({length: 34}, (_, i) => { const q = I((i * 173) % 590, D, -30 - ((i * 97) % 420)), w = 7 + (i % 4) * 5; return <ellipse key={i} cx={q[0]} cy={q[1]} rx={w} ry={w * 0.6} fill={i % 2 ? '#a88262' : '#5b4335'} />; })}
        {Array.from({length: 24}, (_, i) => { const q = I(D, (i * 191) % 590, -30 - ((i * 113) % 420)), w = 7 + (i % 4) * 5; return <ellipse key={i} cx={q[0]} cy={q[1]} rx={w} ry={w * 0.6} fill={i % 2 ? '#8a674f' : '#45322a'} />; })}
        {/* ruang bunker (bukaan pada kedua-dua muka) */}
        <path d={P([I(60, D, -90), I(D, D, -90), I(D, D, Z), I(60, D, Z)])} fill="#33464e" /><path d={P([I(D, D, -90), I(D, 60, -90), I(D, 60, Z), I(D, D, Z)])} fill="#2a3b43" />
        <path d={P([I(60, 60, Z), I(D, 60, Z), I(D, D, Z), I(60, D, Z)])} fill="#78898c" />
        <clipPath id="rm"><path d={P([I(60, D, -90), I(D, D, -90), I(D, 60, -90), I(D, 60, Z), I(D, D, Z), I(60, D, Z)])} /></clipPath>
        <g clipPath="url(#rm)">
          <path d={P([I(60, 60, Z), I(D, 60, Z), I(D, 60, 0), I(60, 60, 0)])} fill="#4a6069" /><path d={P([I(60, 60, Z), I(60, D, Z), I(60, D, 0), I(60, 60, 0)])} fill="#5b737c" />
          {[1, 2, 3, 4].map((i) => <g key={i}><path d={`M${I(60, 60 + i * 108, Z)}L${I(60, 60 + i * 108, 0)}M${I(60 + i * 108, 60, Z)}L${I(60 + i * 108, 60, 0)}`} stroke="#3b4e57" strokeWidth={5} /><path d={`M${I(60 + i * 108, 60, Z)}L${I(60 + i * 108, D, Z)}M${I(60, 60 + i * 108, Z)}L${I(D, 60 + i * 108, Z)}`} stroke="#92a3a5" strokeWidth={2.5} /></g>)}
          {[[84, 300], [84, 400], [84, 500], [400, 84], [500, 84]].map(([x, y], i) => <g key={i}><Box x={x - 8} y={y - 8} z={Z} w={80} d={80} h={8} c={CON} />{stack(x, y, 1 + (i % 3 === 0 ? 1 : i % 2), i)}</g>)}
          {/* aci lif */}
          {[[230, 330], [320, 330], [230, 420]].map(([x, y], i) => <path key={i} d={`M${I(x, y, Z)}L${I(x, y, 0)}`} stroke="#d3dcdb" strokeWidth={8} />)}
          <Box x={230} y={330} z={lift - 60} w={90} d={90} h={10} c={CON} />{load ? <Box x={243} y={343} z={lift - 50} w={64} d={64} h={54} c={OR} /> : <g opacity={1 - ss((c2 - 0.88) / 0.1)}><Box x={243 + slide * 170} y={343 + slide * 150} z={-400} w={64} d={64} h={54} c={OR} /></g>}
          <path d={`M${I(320, 420, Z)}L${I(320, 420, 0)}`} stroke="#eef3f0" strokeWidth={8} />
          {[[430, 500], [500, 430], [500, 510]].map(([x, y], i) => <Box key={i} x={x} y={y} z={Z + 4} w={64} d={64} h={54} c={i ? OR : ['#ffe1b5', '#ffb262', '#df8231']} />)}
          <Box x={500} y={510} z={Z + 60} w={64} d={64} h={54} c={['#ffe1b5', '#ffb262', '#df8231']} />
          {[180, 400].map((x, i) => { const q = I(x, 440, -96); return <path key={i} d={`M${q[0] - 26} ${q[1]}h52l90 330h-232z`} fill="url(#lt)" opacity={0.8 + 0.15 * wave(t, 3, i * 0.4)} />; })}
        </g>
        <path d={P([I(60, D, -90), I(D, D, -90), I(D, D, Z), I(60, D, Z)])} fill="none" stroke="#dfe5e2" strokeWidth={13} strokeLinejoin="round" /><path d={P([I(D, D, -90), I(D, 60, -90), I(D, 60, Z), I(D, D, Z)])} fill="none" stroke="#b7c2c2" strokeWidth={13} strokeLinejoin="round" />
        {/* permukaan rumput */}
        <Box x={0} y={0} z={-34} w={D} d={D} h={34} c={['#8ccb74', '#5fa354', '#4b8a49']} />
        <path d={P([I(216, 340, 0), I(324, 340, 0), I(324, D, 0), I(216, D, 0)])} fill="#d9d3bb" /><path d={`M${I(312, 350, 0)}L${I(312, D, 0)}`} stroke="#fff" strokeWidth={5} strokeDasharray="22 18" />
        {TREE.map((q, i) => { const p = I(q.x, q.y, 0), s = q.s; return <g key={i} transform={`translate(${p[0]} ${p[1]}) scale(${s})`}><ellipse cx={12} cy={4} rx={30} ry={12} fill="#3f7d45" opacity={0.6} /><path d="M-5 0h10v-22h-10z" fill="#7c5638" /><g transform={`rotate(${2.4 * wave(t, 1, q.p)})`}><path d="M0 -104L34 -22Q0 -6 -34 -22Z" fill="#3f8a52" /><path d="M0 -104L34 -22Q14 -12 0 -14Z" fill="#2c6b43" /></g></g>; })}
        {/* rumah lif di atas */}
        <Box x={210} y={230} z={0} w={120} d={110} h={96} c={['#f4f6ef', '#d9dfd9', '#a9b6b6']} /><path d={P([I(232, 340, 0), I(308, 340, 0), I(308, 340, 70), I(232, 340, 70)])} fill="#33464e" /><path d={P([I(232, 340, 70 - 62 * (load ? ss((0.12 - c2) / 0.1) : ss((c2 - 0.9) / 0.1))), I(308, 340, 70 - 62 * (load ? ss((0.12 - c2) / 0.1) : ss((c2 - 0.9) / 0.1))), I(308, 340, 70), I(232, 340, 70)])} fill="#f28a35" />
        <circle cx={I(270, 285, 96)[0]} cy={I(270, 285, 112)[1]} r={9} fill={wave(t, 5) > 0 ? '#ff5a4a' : '#8c2f2a'} />
        {/* kiub menuju lif */}
        {[0, 0.5].map((p) => { const u = (t * 2 + p * 0) % 1; return p ? null : <g key={p} opacity={Math.min(1, u * 8, (1 - u) * 9)}><Box x={244} y={545 - u * 205} z={2} w={52} d={52} h={44} c={OR} /></g>; })}
      </g></svg>
    </AbsoluteFill>
  );
};
