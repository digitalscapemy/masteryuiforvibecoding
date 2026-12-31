import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const iso = (x: number, y: number, z = 0): [number, number] => [(x - y) * 0.866, (x + y) * 0.5 - z];
const P = (pts: [number, number][]) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + 'Z';
/** Kotak isometrik: sudut x,y,z, saiz w (x), d (y), h (z); c = [atas, kiri, kanan]. */
const Bx: React.FC<{x: number; y: number; z?: number; w: number; d: number; h: number; c: string[]; o?: number}> = ({x, y, z = 0, w, d, h, c, o}) => (
  <g opacity={o}>
    <path d={P([iso(x, y + d, z), iso(x + w, y + d, z), iso(x + w, y + d, z + h), iso(x, y + d, z + h)])} fill={c[1]} stroke={c[1]} strokeWidth={0.7} />
    <path d={P([iso(x + w, y, z), iso(x + w, y + d, z), iso(x + w, y + d, z + h), iso(x + w, y, z + h)])} fill={c[2]} stroke={c[2]} strokeWidth={0.7} />
    <path d={P([iso(x, y, z + h), iso(x + w, y, z + h), iso(x + w, y + d, z + h), iso(x, y + d, z + h)])} fill={c[0]} stroke={c[0]} strokeWidth={0.7} />
  </g>
);

/** Diorama isometrik bilik ICU: monitor, ventilator, pam infusi dan tirai hidup dalam satu bilik terpotong. */
export const D079IcuRoom: React.FC = () => {
  const t = useT(), S = 560, HT = 330;
  const wall = (x: number, y: number, z: number) => iso(x, y, z).join(' ');
  return (
    <Sv bg="#cfe3f2">
      <defs><R id="bg" cx={0.5} cy={0.42} r={0.85} s="0 #f2f9fd, .55 #c9dff0, 1 #8fb3d0" /><R id="sh" s="0 #2f5475 .45, 1 #2f5475 0" /><G id="gl" v s="0 #fff .6, 1 #fff .1" /></defs>
      <rect width={W} height={H} fill="url(#bg)" /><ellipse cx={960} cy={900} rx={720} ry={150} fill="url(#sh)" />
      <g transform={`translate(960 ${330 + 6 * wave(t, 1)}) scale(1.13)`}>
        <Bx x={-20} y={-20} z={-34} w={S + 40} d={S + 40} h={34} c={['#f6fafc', '#9fbdd3', '#7fa2bd']} /><path d={P([iso(0, 0), iso(S, 0), iso(S, S), iso(0, S)])} fill="#d3e6ee" />{N(8).map((i) => <path key={i} d={`M${iso(i * 70, 0).join(' ')}L${iso(i * 70, S).join(' ')}M${iso(0, i * 70).join(' ')}L${iso(S, i * 70).join(' ')}`} stroke="#b4d0de" strokeWidth={2} />)}
        <Bx x={-20} y={-20} w={20} d={S + 40} h={HT} c={['#fff', '#a9c4d6', '#e4f0f6']} /><Bx x={0} y={-20} w={S + 20} d={20} h={HT} c={['#fff', '#f3f9fc', '#a9c4d6']} />
        <path d={P([iso(0, 0, 0), iso(0, S, 0), iso(0, S, 90), iso(0, 0, 90)])} fill="#8fc7d6" opacity={0.6} /><path d={P([iso(0, 0, 0), iso(S, 0, 0), iso(S, 0, 90), iso(0, 0, 90)])} fill="#a3d3df" opacity={0.6} />
        <path d={P([iso(0, 330, 130), iso(0, 510, 130), iso(0, 510, 280), iso(0, 330, 280)])} fill="#fff" /><path d={P([iso(0, 340, 140), iso(0, 500, 140), iso(0, 500, 270), iso(0, 340, 270)])} fill="#8fd0f0" /><path d={P([iso(0, 340, 140), iso(0, 420, 140), iso(0, 480, 270), iso(0, 400, 270)])} fill="#fff" opacity={0.35} /><path d={`M${wall(0, 420, 140)}L${wall(0, 420, 270)}`} stroke="#fff" strokeWidth={6} />
        <path d={P([iso(110, 0, 150), iso(420, 0, 150), iso(420, 0, 190), iso(110, 0, 190)])} fill="#f7fbfd" stroke="#8fb3c6" strokeWidth={2} />{N(6).map((i) => { const [a, b] = iso(140 + i * 50, 0, 170); return <ellipse key={i} cx={a} cy={b} rx={8} ry={10} fill={['#2fa87a', '#f2b53a', '#4a8fd0'][i % 3]} />; })}
        <path d={P([iso(300, 0, 210), iso(400, 0, 210), iso(400, 0, 290), iso(300, 0, 290)])} fill="#1f3a52" /><g transform={`translate(${wall(304, 0, 252)}) skewY(30) scale(.87 1)`}>{['#5dffb0', '#5fd4ff', '#ffd24f'].map((c, i) => <path key={i} d={N(40).map((k) => { const x = k / 39, v = i === 0 ? 17 * Math.exp(-(((mod(x * 3 - t * 5) - 0.5) / 0.05) ** 2)) : 7 * Math.sin(TAU * (x * (3 - i) - t * (5 - i))); return `${k ? 'L' : 'M'}${x * 104} ${-16 + i * 22 - v}`; }).join('')} stroke={c} strokeWidth={3.500} fill="none" />)}</g>
        {/* ventilator di kiri belakang */}
        <Bx x={60} y={60} z={10} w={80} d={70} h={120} c={['#fff', '#dbe8ef', '#b7cedb']} /><Bx x={56} y={64} z={130} w={84} d={16} h={66} c={['#fff', '#23425a', '#8fb3c6']} />{N(6).map((i) => <path key={i} d={P([iso(66 + i * 12, 81, 138), iso(74 + i * 12, 81, 138), iso(74 + i * 12, 81, 138 + 48 * (0.5 + 0.4 * wave(t, 3, i / 6))), iso(66 + i * 12, 81, 138 + 48 * (0.5 + 0.4 * wave(t, 3, i / 6)))])} fill="#5fd4ff" />)}{(() => { const b = 0.5 + 0.5 * wave(t, 3); return <g><Bx x={78} y={76} z={196} w={44} d={40} h={26 + 34 * b} c={['#8fe6da', '#3fb6a8', '#2f988c']} /><path d={P([iso(74, 72, 196), iso(126, 72, 196), iso(126, 120, 196), iso(74, 120, 196)])} fill="none" stroke="#2f988c" strokeWidth={3} /></g>; })()}
        {/* katil */}
        {[[190, 180], [190, 300], [440, 180], [440, 300]].map(([x, y], i) => <Bx key={i} x={x} y={y} w={14} d={14} h={54} c={['#8fa9ba', '#6f8b9e', '#5b7689']} />)}<Bx x={170} y={170} z={54} w={310} d={156} h={16} c={['#dfeaf0', '#a9c0ce', '#8fa9ba']} /><Bx x={176} y={176} z={70} w={298} d={144} h={24} c={['#ffffff', '#e3edf3', '#c5d6e0']} /><Bx x={186} y={200} z={94} w={58} d={96} h={18} c={['#ffffff', '#e9f1f5', '#cddbe4']} /><Bx x={270} y={174} z={94} w={206} d={148} h={11} c={['#63b7d8', '#3f93b5', '#357f9d']} /><Bx x={262} y={174} z={96} w={28} d={148} h={12} c={['#fff', '#dfeaf0', '#c5d6e0']} /><Bx x={160} y={170} z={54} w={12} d={156} h={96} c={['#fff', '#c5d6e0', '#dfeaf0']} /><Bx x={478} y={170} z={54} w={12} d={156} h={66} c={['#fff', '#c5d6e0', '#dfeaf0']} />
        <path d={`M${wall(290, 326, 96)}L${wall(290, 326, 140)}L${wall(410, 326, 140)}L${wall(410, 326, 96)}M${wall(350, 326, 140)}L${wall(350, 326, 96)}`} stroke="#fff" strokeWidth={8} fill="none" strokeLinejoin="round" />
        {/* tiang infusi + pam */}
        {(() => { const [a, b] = iso(200, 386), sw = 3 * wave(t, 3); return <g><path d={`M${a - 30} ${b + 12}L${a} ${b}L${a + 30} ${b + 12}M${a} ${b}V${b - 250}M${a - 26} ${b - 250}H${a + 26}`} stroke="#8fa9ba" strokeWidth={7} fill="none" strokeLinecap="round" /><rect x={a - 22} y={b - 150} width={44} height={50} rx={8} fill="#fff" stroke="#8fb3c6" strokeWidth={3} /><circle cx={a} cy={b - 126} r={9} fill={mix('#1f6a4a', '#6dffb8', 0.5 + 0.5 * wave(t, 5))} /><g transform={`translate(${a + 24} ${b - 248}) rotate(${sw})`}><path d="M-16 0h32v48q-16 18 -32 0z" fill="#bfeaf7" stroke="#fff" strokeWidth={3} /><path d="M-15 24h30v24q-15 16 -30 0z" fill="#63c4e6" /></g><path d={`M${a + 24} ${b - 190}Q${a + 40} ${b - 130} ${a + 100} ${b - 150}`} stroke="#63c4e6" strokeWidth={4} fill="none" /><circle cx={a + 24} cy={b - 182 + 34 * mod(t * 10)} r={4} fill="#63c4e6" /></g>; })()}
        {/* tirai kanan */}
        <path d={`M${wall(520, 120, 300)}L${wall(520, 540, 300)}`} stroke="#8fa9ba" strokeWidth={8} strokeLinecap="round" />{N(11).map((i) => { const y0 = 330 + i * 18.500, k = 9 * wave(t, 2, i / 6), A0 = iso(520 + (i % 2 ? 9 : -9) + k * 0.4, y0, 296), A1 = iso(520 + (i % 2 ? -9 : 9) + k * 0.4, y0 + 18.500, 296), B1 = iso(520 + (i % 2 ? -9 : 9) + k, y0 + 18.500 + k * 0.6, 30), B0 = iso(520 + (i % 2 ? 9 : -9) + k, y0 + k * 0.6, 30); return <path key={i} d={P([A0, A1, B1, B0])} fill={i % 2 ? '#8fd3c4' : '#6cbcab'} />; })}
        {/* kerusi + troli hadapan */}
        <Bx x={330} y={420} z={36} w={80} d={76} h={12} c={['#ffcf7a', '#e0a54a', '#c98f38']} /><Bx x={330} y={486} z={48} w={80} d={12} h={76} c={['#ffdf9f', '#f0b75c', '#d69c44']} />{[[334, 424], [400, 424], [334, 486], [400, 486]].map(([x, y], i) => <Bx key={i} x={x} y={y} w={7} d={7} h={36} c={['#8fa9ba', '#6f8b9e', '#5b7689']} />)}
        {(() => { const [a, b] = iso(330, 250, 318); return <g opacity={0.5 + 0.08 * wave(t, 2)}><path d={`M${a - 46} ${b}L${a - 190} ${b + 260}H${a + 190}L${a + 46} ${b}Z`} fill="#fffbe0" opacity={0.3} /></g>; })()}<Bx x={270} y={210} z={322} w={120} d={80} h={9} c={['#fff', '#fff6cf', '#efe2ad']} />
      </g>
    </Sv>
  );
};
