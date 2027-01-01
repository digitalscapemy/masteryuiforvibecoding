// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, mulberry32, useT, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const mx = (a: number, b: number, k: number) => a + (b - a) * k;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const col = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join()})`; };
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

/** gerhana mengubah palet landskap | bulan melintas matahari, warna bertukar | bukit | depan | poster retro | jingga, ungu | bawah */
export const U0462EclipsePalette: React.FC = () => {
  const t = useT();
  const mxp = mx(1560, 400, t), d = Math.abs(mxp - 980), k = 1 - ss(20, 330, d), ky = 1 - ss(0, 60, d), q = (a, b) => col(a, b, k), X = 980, Y = 330, fd = Math.min(1, t * 9, (1 - t) * 9);
  const hill = (y, a, n, p) => 'M-10 1090V' + A(40, (i) => `${i ? 'L' + (i * 50 - 10) + ' ' : ''}${(y + a * Math.sin(i / n + p) + a * 0.4 * Math.sin(i / n * 2.3 + p)).toFixed(1)}`).join('') + 'V1090Z';
  return (
    <AbsoluteFill style={{background: '#ffb35a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="co" c={`#fff4cf,#ffe3a0${'aa'},#ffb06a33,#ffb06a00`} /><clipPath id="sk"><rect width={W} height={700} /></clipPath></defs>
        {A(8, (i) => <rect key={i} y={i * 90} width={W} height={91} fill={q(['#f26a3d', '#f47f44', '#f6944c', '#f8a856', '#fabb63', '#fccb74', '#fdd987', '#fee49b'][i], ['#150d3a', '#1d1248', '#271858', '#331f68', '#412778', '#523086', '#673a90', '#7f4796'][i])} />)}
        <g opacity={0.9}>{A(36, (i) => { const r = mulberry32(i + 6); return <circle key={i} cx={r() * W} cy={r() * 480} r={2 + r() * 3} fill="#fff" opacity={k * (0.6 + 0.4 * wave(t, 3, r()))} />; })}</g>
        {A(24, (i) => <path key={i} d="M-9 -150L0 -330L9 -150Z" fill="#fff1c4" opacity={0.25 + 0.5 * k} transform={`translate(${X} ${Y}) rotate(${i * 15 + 15 * t}) scale(${1 + 0.25 * (i % 2) * k})`} />)}<circle cx={X} cy={Y} r={330} fill="url(#co)" opacity={0.4 + 0.6 * k} /><circle cx={X} cy={Y} r={138} fill="#fff6da" /><circle cx={mxp} cy={Y} r={136} fill={q('#f8a856', '#120a33')} opacity={fd} /><circle cx={X} cy={Y} r={138} fill="none" stroke="#fff8e0" strokeWidth={7} opacity={ky} />
        {[[640, 60, 7, 0.3, '#e8785a', '#4b2a78'], [730, 54, 5, 2, '#c9503f', '#37205f'], [830, 50, 6, 4, '#8f3140', '#25164a'], [940, 36, 4, 1, '#561f38', '#150c31']].map(([y, a, n, p, c, e], i) => <g key={i}><path d={hill(y, a, n, p)} fill={q(c, e)} />{i > 1 && A(i === 2 ? 9 : 6, (j) => { const x = (i === 2 ? 130 : 60) + j * (i === 2 ? 215 : 340) + (j % 3) * 30, u = (x + 10) / 50, yy = y + a * Math.sin(u / n + p) + a * 0.4 * Math.sin(u / n * 2.3 + p), h = (i === 2 ? 120 : 210) * (1 + 0.2 * (j % 2)); return <path key={j} d={`M${x} ${yy - h}Q${x + h * 0.16} ${yy - h * 0.3} ${x + h * 0.08} ${yy + 12}H${x - h * 0.08}Q${x - h * 0.16} ${yy - h * 0.3} ${x} ${yy - h}Z`} fill={q(i === 2 ? '#561f38' : '#35122a', i === 2 ? '#150c31' : '#0b0620')} />; })}</g>)}
      </svg>
    </AbsoluteFill>
  );
};
