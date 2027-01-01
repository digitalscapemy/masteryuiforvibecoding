import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** 0 -> 1 (a..b), kekal, 1 -> 0 (c..d). */
const hold = (t: number, a: number, b: number, c: number, d: number) => ss(a, b, t) - ss(c, d, t);
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const Snow: React.FC<{t: number; n?: number; s?: number; c?: string; r?: number[]; o?: number; w?: number}> = ({t, n = 120, s = 5, c = '#ffffff', r = [1.5, 5], o = 0.9, w = 26}) => <g fill={c}>{rg(s, n, (q, i) => {
  const a = q(), b = q(), d = q(), k = d > 0.6 ? 2 : 1;
  return <circle key={i} cx={a * W + wave(t, 1 + (i % 2), q()) * w} cy={mod(b + k * t) * (H + 40) - 20} r={r[0] + d * d * (r[1] - r[0])} opacity={o * (0.45 + 0.55 * q())} />;
})}</g>;

const HH = [{x: 60, c: '#a85a42', d: '#8a4434', dr: '#2f6a5a'}, {x: 420, c: '#8f4a3a', d: '#74382e', dr: '#b8332f'}, {x: 780, c: '#b87054', d: '#995842', dr: '#2f4a6e'}];
export const X0156BrownstoneSteps: React.FC = () => {
  const t = useT();

  const on = (i: number) => { const p = mod(t + i * 0.381); return hold(p, 0, 0.03, 0.55 + 0.2 * Math.sin(i), 0.58 + 0.2 * Math.sin(i)); };
  const Wi = (x: number, y: number, h: number, i: number) => { const k = on(i), w = 76; return <g key={i}><rect x={x - 9} y={y - 20} width={w + 18} height={20} rx={3} fill="#d9a88c" /><rect x={x} y={y} width={w} height={h} fill={mix('#26304c', '#ffcf72', k)} />{i % 3 === 0 && <path d={`M${x} ${y}h${w}v10Q${x + w * 0.72} ${y + h * 0.5} ${x + w} ${y + h}V${y}M${x} ${y}Q${x + w * 0.3} ${y + h * 0.5} ${x} ${y + h}Z`} fill={mix('#39456a', '#f7e6c0', k)} />}{i % 3 === 1 && <g transform={`translate(${x + w / 2} ${y + h})`}><path d="M0 -84L30 -8H-30Z" fill={mix('#1a2a3a', '#3f8a5e', k)} />{seq(5).map((j) => <circle key={j} cx={(j % 2 ? 1 : -1) * (4 + j * 4)} cy={-60 + j * 11} r={4} fill={mix('#39456a', wave(t, 4, j * 0.3) > 0 ? '#ff6a4a' : '#fff3b0', k)} />)}</g>}{i % 3 === 2 && <path d={`M${x + 14} ${y + h}v-40q14 -20 26 0v40ZM${x + 46} ${y + h}v-26h20v26Z`} fill={mix('#1c2540', '#c98a4a', k)} />}<path d={`M${x + w / 2} ${y}v${h}M${x} ${y + h * 0.45}h${w}`} stroke="#f0dcc8" strokeWidth={6} /><rect x={x} y={y} width={w} height={h} fill="none" stroke="#f0dcc8" strokeWidth={6} /><path d={`M${x - 14} ${y + h + 4}q${w / 2 + 14} -16 ${w + 28} 0v12h${-w - 28}Z`} fill="#fff" /></g>; };
  return (
    <Svg bg="#2d3a66">
      <defs><LG id="s" c={['#1f2a54', '#4a5590 .6', '#a87f9c']} /></defs><rect width={W} height={H} fill="url(#s)" />{rg(3, 50, (r, i) => <circle key={i} cx={r() * W} cy={r() * 460} r={1.4 + r() * 2} fill="#fff" opacity={0.4 + 0.5 * wave(t, 1 + (i % 3), r()) ** 2} />)}
      {[[1140, 430, 190], [1330, 520, 150], [1480, 390, 180], [1660, 500, 140], [1800, 440, 140]].map(([x, y, w], i) => <g key={i}><rect x={x} y={y} width={w} height={500} fill={i % 2 ? '#3a4678' : '#34406f'} /><path d={`M${x - 4} ${y}h${w + 8}v-10h${-w - 8}Z`} fill="#dfe6f6" />{seq(12).map((j) => <rect key={j} x={x + 18 + (j % 3) * (w / 3)} y={y + 40 + Math.floor(j / 3) * 84} width={20} height={34} fill={mix('#2a3460', '#e9b06a', on(j * 7 + i * 3) * 0.75)} />)}</g>)}
      {HH.map((h, k) => <g key={k}><rect x={h.x} y={190} width={360} height={720} fill={h.c} />{seq(17).map((j) => <path key={j} d={`M${h.x} ${226 + j * 40}h360`} stroke={h.d} strokeWidth={2.4} opacity={0.55} />)}<path d={`M${h.x - 8} 190h376v-38h-376Z`} fill={h.d} />{seq(12).map((j) => <rect key={j} x={h.x + 8 + j * 30} y={176} width={14} height={24} fill={h.d} />)}<path d={`M${h.x - 14} 154q90 -26 190 -8q100 -20 198 8v10h-388Z`} fill="#fff" />
        {[0, 1, 2].map((j) => Wi(h.x + 32 + j * 112, 250, 132, k * 9 + j))}{[0, 1, 2].map((j) => Wi(h.x + 32 + j * 112, 456, 132, k * 9 + j + 4))}{[1, 2].map((j) => Wi(h.x + 32 + j * 112, 660, 140, k * 9 + j + 11))}
        {seq(13).map((j) => { const u = j / 12, x = h.x + 10 + u * 340, y = 634 + 26 * Math.sin(u * Math.PI * 3) ** 2; return <circle key={j} cx={x} cy={y} r={7} fill={mix(['#e5483a', '#4fb07a', '#f7c84a', '#4f9ae0'][j % 4], '#ffffff', 0.35 + 0.35 * wave(t, 3, j * 0.25))} />; })}
        <g transform={`translate(${h.x + 72} 800)`}><path d="M-52 0V-176Q0 -222 52 -176V0Z" fill="#f0dcc8" /><path d="M-40 0V-160H40V0Z" fill={h.dr} /><path d="M-36 -164Q0 -198 36 -164Z" fill={mix('#39456a', '#ffdf94', on(k * 5 + 2))} /><path d="M-28 -62H28V-14H-28ZM-28 -146H28V-76H-28Z" fill="none" stroke="#fff" strokeOpacity={0.3} strokeWidth={4} /><circle cx={0} cy={-112} r={24} fill="none" stroke="#3f8a5e" strokeWidth={13} />{seq(6).map((j) => <circle key={j} cx={24 * Math.cos(j * 1.05)} cy={-112 + 24 * Math.sin(j * 1.05)} r={4} fill="#e5483a" />)}<path d="M0 -88l-14 20h10l4 -8l4 8h10Z" fill="#e5483a" /><circle cx={30} cy={-70} r={5} fill="#f7d35a" />
          {seq(6).map((j) => <g key={j}><rect x={-62 - j * 7} y={j * 24} width={124 + j * 14} height={26} fill={mix('#d9a88c', '#8f5a48', j / 7)} /><path d={`M${-64 - j * 7} ${j * 24 + 2}q${62 + j * 7} -14 ${128 + j * 14} 0v9h${-128 - j * 14}Z`} fill="#fff" /></g>)}{[-1, 1].map((s) => <g key={s}><path d={`M${s * 62} -40L${s * 106} 90V150M${s * 62} -40V10`} stroke="#1f2436" strokeWidth={7} fill="none" />{seq(5).map((j) => <path key={j} d={`M${s * (68 + j * 9)} ${-22 + j * 26}v46`} stroke="#1f2436" strokeWidth={4} />)}{seq(5).map((j) => <circle key={`l${j}`} cx={s * (64 + j * 10)} cy={-36 + j * 30} r={5.5} fill={mix('#f2953f', '#fff6c0', 0.5 + 0.5 * wave(t, 4, j * 0.3))} />)}</g>)}</g></g>)}
      <rect y={942} width={W} height={140} fill="#aebbe0" /><path d="M0 936C300 914 700 950 1100 928C1400 916 1700 940 1920 926V986C1500 996 600 976 0 996Z" fill="#fff" /><path d="M0 1036C400 1020 1000 1050 1920 1030V1080H0Z" fill="#e6ecfa" />
      <g transform="translate(1236 944)"><path d="M0 0V-470" stroke="#1f2436" strokeWidth={14} /><path d="M0 -460Q0 -520 60 -516" stroke="#1f2436" strokeWidth={10} fill="none" /><path d="M36 -520H92L80 -490H48Z" fill="#1f2436" /><circle cx={64} cy={-482} r={17} fill="#fff3c0" /><path d="M44 -484L-90 0H230L84 -484Z" fill="#ffe29a" opacity={0.15 + 0.04 * wave(t, 2)} /><path d="M32 -522q32 -20 64 0Z" fill="#fff" /></g>
      {[1440, 1800].map((x, i) => <g key={x} transform={`translate(${x} 946) rotate(${0.8 * wave(t, 2, i * 0.4)})`}><path d="M0 0V-190M0 -100L-60 -190M0 -130L54 -220M0 -190L-26 -270M0 -190L30 -280M-36 -154L-80 -170M34 -186L76 -200" stroke="#2a2440" strokeWidth={11} strokeLinecap="round" fill="none" /><path d="M-4 -106L-60 -196M4 -136L54 -228M0 -196L-26 -276M0 -196L30 -286" stroke="#fff" strokeWidth={6} strokeLinecap="round" />{seq(12).map((j) => { const a = j * 2.4; return <circle key={j} cx={Math.sin(a) * (14 + j * 5)} cy={-120 - j * 13} r={5} fill={mix('#f2953f', '#fffbd0', 0.5 + 0.5 * wave(t, 3, j * 0.3))} />; })}</g>)}<Snow t={t} n={160} s={7} r={[3, 7]} />
    </Svg>
  );
};
