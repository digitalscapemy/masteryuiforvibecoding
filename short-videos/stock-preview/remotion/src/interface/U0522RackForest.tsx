// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const col = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join()})`; };
/** Cerah (k > 0) atau gelapkan (k < 0) warna. */
const sh = (c: string, k: number) => col(c, k > 0 ? '#ffffff' : '#000000', Math.abs(k));
const pts = (p: number[][], z = true) => 'M' + p.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L') + (z ? 'Z' : '');
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;

const LF = A(3, (l) => A(7 - l, (i) => { const r = mulberry32(l * 20 + i + 3); return [(i + 0.2 + r() * 0.6) / (7 - l) * 1920, r(), r()]; }));

/** hutan dengan batang pokok daripada rak | lampu batang berkelip, daun gugur, rusa | hutan senja | depan | papercut | ungu, jingga | atas */
export const U0522RackForest: React.FC = () => {
  const t = useT();
  const CT = ['#b9748f', '#7f4f80', '#452c5c'], CL2 = ['#f0937c', '#d9605f', '#a83b5a'], hd = 26 * ss(0.2, 0.34, t) * (1 - ss(0.62, 0.76, t));
  const tree = (l, x, a, b) => { const w = 62 + l * 34, base = 800 + l * 90, top = 330 - l * 30 + a * 60, sw = (2 + l) * wave(t, 1, b); return <g key={`${l}${x}`} transform={`translate(${x} 0)`}><g fill="#2c1a3c" opacity={0.18} transform="translate(12 12)"><rect x={-w / 2} y={top} width={w} height={base - top} /></g><path d={`M${-w / 2} ${base}V${top}H${w / 2}V${base}Q${w * 0.7} ${base + 20} ${w * 0.9} ${base + 34}H${-w * 0.9}Q${-w * 0.7} ${base + 20} ${-w / 2} ${base}Z`} fill={CT[l]} />{A(Math.floor((base - top - 40) / (44 + l * 8)), (j) => { const h = 44 + l * 8, y = top + 30 + j * h; return <g key={j}><rect x={-w / 2 + 9} y={y} width={w - 18} height={h - 12} rx={5} fill={['#8f5578', '#5e3966', '#2c1b40'][l]} /><path d={`M${-w / 2 + 18} ${y + 10}v${h - 32}M${-w / 2 + 27} ${y + 10}v${h - 32}`} stroke={CT[l]} strokeWidth={4} /><circle cx={w / 2 - 22} cy={y + h / 2 - 6} r={4 + l * 1.2} fill={j % 3 ? '#ffe08a' : '#8ff0c0'} opacity={0.35 + 0.65 * Math.max(0, wave(t, 2 + ((j + Math.round(a * 9)) % 4), b + j * 0.27))} /></g>; })}
    {[[0, -90, 1], [-0.62, -20, 0.8], [0.62, -26, 0.8], [0, -10, 0.9]].map(([dx, dy, s], j) => { const R = (96 + l * 42) * s, cx = dx * (130 + l * 50) + sw * (1 + j * 0.3), cy = top + dy; return <g key={j}><path d={pts(A(40, (k) => { const q = k / 40 * TAU, rr = R * (1 + 0.09 * Math.cos(q * 8 + j)); return [cx + 8 + rr * Math.cos(q), cy + 12 + rr * 0.8 * Math.sin(q)]; }))} fill="#2c1a3c" opacity={0.16} /><path d={pts(A(40, (k) => { const q = k / 40 * TAU, rr = R * (1 + 0.09 * Math.cos(q * 8 + j)); return [cx + rr * Math.cos(q), cy + rr * 0.8 * Math.sin(q)]; }))} fill={j === 3 ? sh(CL2[l], 0.14) : CL2[l]} /></g>; })}</g>; };
  return (
    <AbsoluteFill style={{background: '#f6b98a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="sk" c="#ffe2b0,#fbc08e,#ef9a86" /></defs><rect width={W} height={H} fill="url(#sk)" /><circle cx={980} cy={470} r={170} fill="#fff3cf" /><circle cx={980} cy={470} r={260} fill="#fff3cf" opacity={0.3} />
        <path d="M0 740Q480 660 960 730T1920 700V1080H0Z" fill="#e58f86" />{LF[0].map(([x, a, b]) => tree(0, x, a, b))}<path d="M0 820Q400 770 900 830T1920 800V1080H0Z" fill="#b9607a" />{LF[1].map(([x, a, b]) => tree(1, x, a, b))}
        <path d="M0 900Q500 850 1000 910T1920 880V1080H0Z" fill="#6f3d68" />
        <g transform="translate(980 905)"><g fill="#ffe6c4"><path d="M-90 -130Q-20 -152 60 -132L84 -120Q98 -96 78 -76L82 0H68L58 -68Q0 -56 -52 -68L-64 0H-78L-76 -72Q-108 -96 -90 -130Z" /><path d="M-90 -128l-22 22l8 6Z" /><g transform={`rotate(${hd} 66 -120)`}><path d="M52 -126L96 -206Q104 -226 126 -222L164 -206Q168 -192 148 -190L124 -184L92 -98Z" /><path d="M104 -218L90 -240L114 -226Z" /><path d="M116 -222Q104 -262 124 -290M118 -254L142 -276M122 -222Q134 -258 158 -270" stroke="#ffe6c4" strokeWidth={6} fill="none" strokeLinecap="round" /><circle cx={132} cy={-208} r={4} fill="#5b3350" /></g></g></g>
        {[LF[2][0], LF[2][4]].map(([, a, b], i) => tree(2, i ? 1700 : 210, a, b))}<path d="M0 1010Q480 960 960 1016T1920 990V1080H0Z" fill="#331f49" />{A(26, (i) => <path key={i} d={`M${i * 78 + 10} 1060q${-10 + 6 * wave(t, 1, i * 0.1)} -50 ${-4 + 14 * wave(t, 1, i * 0.1)} -${70 + (i * 37) % 40}q14 40 18 ${70 + (i * 37) % 40}Z`} fill="#452c5c" />)}
        {A(22, (i) => { const r = mulberry32(i + 50), u = fr(r() + t * (1 + (i % 2))); return <path key={i} d="M-15 0Q0 -14 17 0Q0 14 -15 0Z" fill={['#f0937c', '#ffd27a', '#d9605f'][i % 3]} transform={`translate(${r() * W + 80 * Math.sin(TAU * (u + r()))} ${-30 + u * 1130}) rotate(${360 * u + i * 50}) scale(1 ${0.35 + 0.65 * Math.abs(Math.cos(TAU * u * 2))})`} />; })}
      </svg>
    </AbsoluteFill>
  );
};
