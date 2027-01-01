// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const mx = (a: number, b: number, k: number) => a + (b - a) * k;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const col = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join()})`; };
/** Cerah (k > 0) atau gelapkan (k < 0) warna. */
const sh = (c: string, k: number) => col(c, k > 0 ? '#ffffff' : '#000000', Math.abs(k));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;
/** Bayang sentuh lembut. */
const Sh: any = ({x, y, rx, ry, o = 0.35, c = '#000'}: any) => { const id = `s${Math.round(x)}_${Math.round(y)}_${Math.round(rx)}`; return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.55" stopColor={c} stopOpacity={o * 0.55} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} /></>; };

/** butang bulat besar penyesuaian | butang ditekan bergilir oleh bola getah | meja | tiga suku | claymation | merah, biru, kuning | atas */
export const U0459BigButtons: React.FC = () => {
  const t = useT();
  const B = [[480, '#e8503f'], [960, '#3c78d8'], [1440, '#f4b72e']], Y = 800, q = fr(t) * 4, n = Math.floor(q + 1e-6) % 4, f = q - Math.floor(q + 1e-6), path = [0, 1, 2, 1, 0], xa = B[path[n]][0], xb = B[path[n + 1]][0], x = mx(xa, xb, f), z = 4 * 470 * f * (1 - f);
  const pr = (i) => cl((path[n] === i ? 1 - f / 0.14 : 0) + (path[n + 1] === i && f > 0.97 ? (f - 0.97) / 0.03 : 0)), dp = Math.max(pr(0), pr(1), pr(2)), sq = 0.26 * dp;
  return (
    <AbsoluteFill style={{background: '#cfe5ea'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="bg" c="#dff0f3,#b6d6de" /><RG id="tb" cx="0.5" cy="0.2" r="0.9" c="#f7ead2,#e3cfa9" />{B.map(([, c], i) => <RG key={i} id={`b${i}`} cx="0.4" cy="0.25" r="0.9" c={`${['#ff8a78', '#7cabf5', '#ffd970'][i]},${c},${['#b02f22', '#2453a3', '#c98a12'][i]}`} />)}<RG id="bl" cx="0.35" cy="0.3" r="0.85" c="#ffffff,#f7a8c4,#e0618f,#a83b65" /></defs>
        <rect width={W} height={H} fill="url(#bg)" /><circle cx={300} cy={260} r={130} fill="#fff" opacity={0.35} /><path d="M0 760Q960 690 1920 760V1080H0Z" fill="url(#tb)" />
        {B.map(([bx, c], i) => { const d = 34 * pr(i); return <g key={i}><Sh x={bx} y={Y + 110} rx={270} ry={60} o={0.4} c="#5f4a20" /><path d={`M${bx - 210} ${Y}V${Y + 50}A210 84 0 0 0 ${bx + 210} ${Y + 50}V${Y}Z`} fill="#3d4654" /><ellipse cx={bx} cy={Y} rx={210} ry={84} fill="#59647a" /><path d={`M${bx - 172} ${Y - 56 + d}V${Y - 4}A172 68 0 0 0 ${bx + 172} ${Y - 4}V${Y - 56 + d}Z`} fill={sh(c, -0.35)} /><ellipse cx={bx} cy={Y - 56 + d} rx={172} ry={68} fill={`url(#b${i})`} /><path d={`M${bx - 120} ${Y - 78 + d}Q${bx - 80} ${Y - 108 + d} ${bx} ${Y - 110 + d}`} stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.55} />{pr(i) > 0 && A(9, (k) => <path key={k} d={`M${bx + 225 * Math.cos(Math.PI + k * Math.PI / 8)} ${Y - 60 + 120 * Math.sin(Math.PI + k * Math.PI / 8)}l${44 * Math.cos(Math.PI + k * Math.PI / 8)} ${30 * Math.sin(Math.PI + k * Math.PI / 8)}`} stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={pr(i)} />)}</g>; })}
        <ellipse cx={x} cy={Y - 56} rx={70 - z * 0.06} ry={24 - z * 0.02} fill="#000" opacity={0.25 * (1 - z / 620)} />
        <g transform={`translate(${x} ${Y - 56 + 34 * dp - z}) scale(${1 + sq} ${1 - sq})`}><circle cy={-88} r={88} fill="url(#bl)" /><g transform={`rotate(${(n < 2 ? 1 : -1) * f * 180 + (n % 2) * 180} 0 -88)`}><path d="M-80 -120Q0 -70 80 -120M-80 -56Q0 -106 80 -56" stroke="#a83b65" strokeWidth={9} fill="none" opacity={0.5} /></g><ellipse cx={-30} cy={-124} rx={22} ry={14} fill="#fff" opacity={0.7} /></g>
      </svg>
    </AbsoluteFill>
  );
};
