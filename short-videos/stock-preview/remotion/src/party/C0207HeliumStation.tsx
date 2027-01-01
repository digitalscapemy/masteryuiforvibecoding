import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT, wave} from '../lib';

/** tangki helium mengisi belon | jarum tolok naik, belon membesar lalu dilepas | kedai parti | sisi | vektor isometri hadapan | mint, koral | kanan */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ez = (v: number) => { const k = cl(v); return k * k * (3 - 2 * k); };
/** 0 ke 1 licin antara fasa a dan b. */
const seg = (t: number, a: number, b: number) => ez((t - a) / (b - a));
const md = (v: number) => ((v % 1) + 1) % 1;
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Lg: React.FC<{id: string; s: (string | number)[][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
/** Bayang sentuh. */
const Sh: React.FC<{x: number; y: number; r: number; k?: number; o?: number; c?: string}> = ({x, y, r, k = 0.16, o = 0.35, c = '#000000'}) => <g opacity={o}><radialGradient id={'sh' + c.slice(1)}><stop offset="0" stopColor={c} /><stop offset="0.5" stopColor={c} stopOpacity={0.6} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={r * k} fill={`url(#sh${c.slice(1)})`} /></g>;
/** Belon getah: asal di tengah, simpul di bawah. */
const Bal: React.FC<{x: number; y: number; r: number; c: string; a?: number; o?: number; sx?: number}> = ({x, y, r, c, a = 0, o = 1, sx = 1}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${(r * sx) / 100} ${r / 100})`}><radialGradient id={'bl' + c.slice(1)} cx={0.36} cy={0.28} r={0.8}><stop offset="0" stopColor={mix(c, '#ffffff', 0.5)} /><stop offset="0.3" stopColor={mix(c, '#ffffff', 0.12)} /><stop offset="0.68" stopColor={c} /><stop offset="1" stopColor={mix(c, '#1a0526', 0.42)} /></radialGradient><path d="M-9 128L9 128L4 113L-4 113Z" fill={mix(c, '#1a0526', 0.3)} /><path d="M0 -106C62 -106 98 -58 96 -4C94 54 40 100 0 117C-40 100 -94 54 -96 -4C-98 -58 -62 -106 0 -106Z" fill={`url(#bl${c.slice(1)})`} fillOpacity={o} /><path d="M-66 -18C-68 -56 -46 -80 -20 -86C-44 -68 -54 -46 -54 -18Q-60 -8 -66 -18Z" fill="#fff" opacity={0.62} /><path d="M78 24C70 54 44 78 18 92C46 68 62 46 70 22Z" fill="#fff" opacity={0.16} /></g>;


export const C0207HeliumStation: React.FC = () => {
  const t = useT();
const u = md(t * 2), r = 30 + 120 * seg(u, 0.05, 0.62), fly = Math.max(0, (u - 0.7) / 0.3), fy = fly * fly * 900, nw = seg(u, 0.86, 1), g = -120 + 230 * seg(u, 0.02, 0.3) - 230 * seg(u, 0.6, 0.72) + wave(t, 24) * 3, k = Math.floor(t * 2) % 2, cs = ['#ff6f61', '#ffb93b'];
  const col = cs[k], nx = cs[1 - k], bx = 760;
  return <AbsoluteFill><Svg>
    <defs><Lg id="tk" a={[0, 0, 1, 0]} s={[[0, '#2b9c97'], [0.25, '#7fe3d6'], [0.55, '#38b6ac'], [1, '#14706f']]} /></defs>
    <rect width={W} height={H} fill="#cdf3e6" /><rect y={850} width={W} height={230} fill="#8fd8c2" /><rect y={850} width={W} height={10} fill="#74c4ad" />
    {Array.from({length: 11}, (_, i) => <rect key={i} x={i * 190 - 20} width={95} height={850} fill="#bdebdc" />)}
    <rect x={40} y={330} width={330} height={20} rx={6} fill="#ff9d7e" />{[0, 1, 2, 3].map((i) => <g key={i}><rect x={62 + i * 76} y={262 - (i % 2) * 14} width={60} height={68 + (i % 2) * 14} rx={8} fill={['#ffd66b', '#ff8fa3', '#7cc6ff', '#fff'][i]} /><rect x={62 + i * 76} y={288} width={60} height={12} fill="#fff" opacity={0.6} /></g>)}
    {[[180, 560, 62, '#7cc6ff', 0], [90, 640, 52, '#ffb93b', 0.3], [270, 650, 58, '#ff8fa3', 0.6]].map((b, i) => { const X = (b[0] as number) + wave(t, 1, b[4] as number) * 12, Y = (b[1] as number) + wave(t, 2, b[4] as number) * 10; return <g key={i}><path d={`M${X} ${Y + 75}Q${X + 20} ${Y + 180} 185 905`} stroke="#4a8f80" strokeWidth={3} fill="none" /><Bal x={X} y={Y} r={b[2] as number} c={b[3] as string} /></g>; })}<path d="M140 905h90l-14 56h-62Z" fill="#ff6f61" />
    <Sh x={560} y={962} r={220} k={0.14} o={0.35} c="#0e4a42" />
    <rect x={440} y={430} width={240} height={530} rx={70} fill="url(#tk)" /><rect x={440} y={880} width={240} height={80} rx={18} fill="#14706f" /><rect x={440} y={600} width={240} height={110} fill="#fff6ec" /><g transform="translate(560 655)"><Bal x={0} y={-4} r={34} c="#ff6f61" /></g>
    <rect x={528} y={352} width={64} height={88} rx={8} fill="#e8b64a" /><rect x={500} y={322} width={120} height={34} rx={17} fill="#c8903a" /><path d={`M590 386H${bx - 10}V${372}`} stroke="#c8903a" strokeWidth={26} fill="none" strokeLinejoin="round" /><rect x={bx - 24} y={344} width={28} height={40} rx={5} fill="#8b5c22" />
    <g transform="translate(560 262)"><circle r={74} fill="#c8903a" /><circle r={62} fill="#fff" />{Array.from({length: 9}, (_, i) => { const a = ((-210 + i * 30) * Math.PI) / 180; return <path key={i} d={`M${Math.cos(a) * 44} ${Math.sin(a) * 44}L${Math.cos(a) * 55} ${Math.sin(a) * 55}`} stroke={i > 6 ? '#ff5b4d' : '#2b6b64'} strokeWidth={6} />; })}<path d="M-5 8L0 -48L5 8Z" fill="#ff5b4d" transform={`rotate(${g})`} /><circle r={9} fill="#2b6b64" /></g>
    {nw > 0 && <Bal x={bx - 10} y={344 - 36} r={30 * nw} c={nx} />}
    <g transform={`translate(${bx - 10 + Math.sin(fly * 9) * 34} ${344 - fy})`}><g transform={`translate(0 ${-r * 1.24}) rotate(${Math.sin(fly * 9) * 8 + (u < 0.62 ? wave(t, 40) * 0.8 : 0)})`}><Bal x={0} y={0} r={r} c={col} />{fly > 0 && <path d={`M0 ${r * 1.24}q${wave(t, 8) * 20} 70 0 140t0 120`} stroke="#4a8f80" strokeWidth={3.5} fill="none" />}</g></g>
  </Svg></AbsoluteFill>;
};
