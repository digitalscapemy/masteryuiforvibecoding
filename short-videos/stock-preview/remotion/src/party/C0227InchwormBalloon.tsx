import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, mulberry32, useT, wave} from '../lib';

/** ulat jengkal belon pilin | badan melengkung dan merayap maju | daun gergasi | sisi | render lembut 3D-look | hijau limau, biru | atas */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ez = (v: number) => { const k = cl(v); return k * k * (3 - 2 * k); };
const md = (v: number) => ((v % 1) + 1) % 1;
const many = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T) => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Lg: React.FC<{id: string; s: (string | number)[][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
/** Bayang sentuh. */
const Sh: React.FC<{x: number; y: number; r: number; k?: number; o?: number; c?: string}> = ({x, y, r, k = 0.16, o = 0.35, c = '#000000'}) => <g opacity={o}><radialGradient id={'sh' + c.slice(1)}><stop offset="0" stopColor={c} /><stop offset="0.5" stopColor={c} stopOpacity={0.6} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={r * k} fill={`url(#sh${c.slice(1)})`} /></g>;
/** Laluan tebal berlorek seperti tiub belon berkilat. */
const Tube: React.FC<{d: string; w: number; c: string; hi?: number}> = ({d, w, c, hi = 0.75}) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={mix(c, '#200818', 0.34)} strokeWidth={w} /><path d={d} stroke={mix(c, '#200818', 0.12)} strokeWidth={w * 0.88} transform={`translate(${-w * 0.03} ${-w * 0.04})`} /><path d={d} stroke={c} strokeWidth={w * 0.72} transform={`translate(${-w * 0.06} ${-w * 0.08})`} /><path d={d} stroke={mix(c, '#ffffff', 0.25)} strokeWidth={w * 0.46} transform={`translate(${-w * 0.1} ${-w * 0.14})`} /><path d={d} stroke="#ffffff" strokeOpacity={hi} strokeWidth={w * 0.1} transform={`translate(${-w * 0.16} ${-w * 0.24})`} /></g>;


export const C0227InchwormBalloon: React.FC = () => {
  const t = useT();
const u = md(t * 3), ar = Math.sin(Math.PI * u) ** 1.2, sc = -(md(t * 3) + Math.floor(md(t) * 3)) * 200, off = -t * 600;
  const hx = 1180 + (u < 0.5 ? 0 : ez((u - 0.5) * 2) * 200) - u * 200, tx = 700 + (u < 0.5 ? ez(u * 2) * 200 : 200) - u * 200;
  const n = 9, P = Array.from({length: n}, (_, i) => { const k = i / (n - 1); return [tx + (hx - tx) * k, 716 - Math.sin(Math.PI * k) ** 1.15 * ar * 290]; });
  const C = ['#b8e637', '#8fd42e'];
  return <AbsoluteFill><Svg>
    <defs><Lg id="bg" s={[[0, '#38a8ee'], [0.7, '#a9e4ff'], [1, '#dff7ff']]} /><Lg id="lf" s={[[0, '#4cc06a'], [0.3, '#239a52'], [1, '#0c5f38']]} /></defs><rect width={W} height={H} fill="url(#bg)" />
    {many(13, 5, (r) => [r() * W, 120 + r() * 500, 40 + r() * 100, r()]).map((b, i) => <circle key={i} cx={b[0]} cy={b[1] + wave(t, 1, b[3]) * 22} r={b[2]} fill={i % 2 ? '#fff' : '#d4f5a8'} opacity={0.3} />)}
    <path d="M0 790Q500 730 960 770T1920 760V1080H0Z" fill="#0c5f38" /><path d="M0 774Q500 720 960 756T1920 744V1000Q900 1080 0 980Z" fill="url(#lf)" /><path d="M0 776Q500 722 960 758T1920 746" stroke="#a6f0a8" strokeWidth={9} fill="none" />
    <g transform={`translate(${off} 0)`}>{Array.from({length: 15}, (_, i) => <g key={i} transform={`translate(${i * 200} 0)`}><path d="M0 900Q70 840 90 776" stroke="#9be89b" strokeWidth={7} fill="none" opacity={0.6} /><path d="M0 900Q80 960 110 1040" stroke="#0a5230" strokeWidth={7} fill="none" opacity={0.5} /></g>)}</g><path d="M0 894Q900 920 1920 880" stroke="#a6f0a8" strokeWidth={14} fill="none" opacity={0.85} />
    <g transform={`translate(${off} 0)`}>{[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${i * 600 + 190} ${846 + (i % 2) * 0})`}><ellipse cx={4} cy={10} rx={34} ry={22} fill="#063f24" opacity={0.4} /><ellipse rx={33} ry={23} fill="#d8fff0" opacity={0.75} /><ellipse cx={-10} cy={-8} rx={9} ry={5} fill="#fff" /></g>)}</g>
    <Sh x={(hx + tx) / 2} y={770} r={(hx - tx) * 0.62 + 90} k={0.1} o={0.5} c="#063a22" />
    {P.slice(0, -1).map((p, i) => { const q = P[i + 1]; return <Tube key={i} d={`M${p[0] + (q[0] - p[0]) * 0.1} ${p[1] + (q[1] - p[1]) * 0.1}L${p[0] + (q[0] - p[0]) * 0.8} ${p[1] + (q[1] - p[1]) * 0.8}`} w={96 - Math.abs(i - 3.5) * 3} c={C[i % 2]} />; })}
    {[[P[0][0] - 6, 766], [P[1][0], 758], [P[7][0], 758], [P[8][0], 766]].map((f, i) => <Tube key={i} d={`M${f[0]} ${Math.min(764, (i < 2 ? P[i][1] : P[i + 5][1]) + 46)}v8`} w={30} c="#2f7df0" />)}
    <g transform={`translate(${hx + 52} ${640 + wave(t, 6) * 5}) rotate(${-ar * 14 + 6})`}><Tube d="M-20 -62L-44 -142" w={14} c="#2f7df0" /><Tube d="M26 -64L44 -146" w={14} c="#2f7df0" /><circle cx={-46} cy={-150} r={20} fill="#ffd23c" /><circle cx={46} cy={-154} r={20} fill="#ffd23c" /><Tube d="M0 0h2" w={164} c="#b8e637" /><circle cx={-16} cy={-8} r={27} fill="#fff" /><circle cx={44} cy={-8} r={27} fill="#fff" /><circle cx={-8} cy={-6} r={14} fill="#17324a" /><circle cx={52} cy={-6} r={14} fill="#17324a" /><path d="M-8 36Q18 60 44 34" stroke="#2a6b1c" strokeWidth={8} fill="none" strokeLinecap="round" /><circle cx={-44} cy={28} r={13} fill="#ff8ab0" opacity={0.6} /></g>
  </Svg></AbsoluteFill>;
};
