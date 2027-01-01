import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const pol = (r: number, a: number): [number, number] => [r * Math.cos(a), r * Math.sin(a)];
const sm = (p: number[][], z = false) => {
  const n = p.length, q = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]), f = (v: number) => v.toFixed(1);
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; }
  return z ? d + 'Z' : d;
};
const mix = (a: string, b: string, k: number) => { const h = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), p = h(a), q = h(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const Lg: React.FC<{id: string; c: (string | [string, number])[]; h?: boolean; o?: number[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</linearGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0362ProteaCrown: React.FC = () => {
  const t = useT(), k = 0.5 - 0.5 * Math.cos(TAU * t);
  const mt = (y: number, h: number, sd: number, a: string, b: string) => { const r = mulberry32(sd), P = [[-60, y]]; let x = -60; while (x < 2000) { x += 110 + r() * 130; P.push([x, y - r() * h]); x += 90 + r() * 110; P.push([x, y - r() * h * 0.3]); } return <g>{P.slice(0, -1).map((p, i) => <path key={i} d={`M${p[0]} ${p[1]}L${P[i + 1][0]} ${P[i + 1][1]}V1080H${p[0]}Z`} fill={i % 2 ? a : b} />)}</g>; };
  const Br = ({r0, n, L, w, op, c, off}: {r0: number; n: number; L: number; w: number; op: number; c: string[]; off: number}) => <g>{R(n).map((i) => { const u = (i + 0.5) / n, a = (u - 0.5) * 2, an = a * (op + k * 22) + off, z = Math.abs(a), gl = 0.5 + 0.5 * wave(t, 1, i * 0.11 + r0); return {z, el: <g key={i} transform={`rotate(${an})`}><path d={`M0 ${-r0 * 0.3}L${-w} ${-L * 0.5}L0 ${-L}L${-w * 0.14} ${-L * 0.5}Z`} fill={mix(c[0], '#ffe0e6', gl * 0.35)} /><path d={`M0 ${-r0 * 0.3}L${w} ${-L * 0.5}L0 ${-L}L${-w * 0.14} ${-L * 0.5}Z`} fill={mix(c[1], '#ffc4d0', gl * 0.2)} /><path d={`M${-w * 0.5} ${-L * 0.76}L0 ${-L}L${w * 0.44} ${-L * 0.78}L0 ${-L * 0.84}Z`} fill={c[2]} /></g>}; }).sort((p, q) => q.z - p.z).map((o) => o.el)}</g>;
  return (
    <Svg>
      <defs><Lg id="s" c={['#4a4a78', '#a8708c', '#f0a58c', '#fbd8a8']} /></defs><rect width={W} height={H} fill="url(#s)" /><path d={sm(R(9).map((i) => pol(112, i * TAU / 9)), true).replace(/C[^C]*?(-?[\d.]+ -?[\d.]+)(?=C|Z)/g, 'L$1')} transform={`translate(1420 560) rotate(${t * 40})`} fill="#fff0cf" />
      {mt(760, 300, 4, '#7f6088', '#927098')}{mt(860, 210, 9, '#5c4670', '#6b527c')}{mt(960, 120, 14, '#3f3258', '#4a3b64')}
      {R(22).map((i) => { const x = 20 + i * 92, y = 1090; return <g key={i} transform={`translate(${x} ${y}) rotate(${(i % 5 - 2) * 8 + wave(t, 1, i * 0.1) * 3}) scale(${0.8 + (i % 3) * 0.24})`}>{R(7).map((j) => <g key={j} transform={`translate(0 ${-20 - j * 22}) rotate(${(j % 2 ? 1 : -1) * 52})`}><path d="M0 0L-13 -38L0 -84Z" fill="#6f8a7a" /><path d="M0 0L13 -38L0 -84Z" fill="#4a6a62" /></g>)}</g>; })}
      <g transform={`translate(640 1110) rotate(${wave(t, 1) * 1.2})`}><path d="M-26 0L-20 -420L0 -430V0Z" fill="#8a7a5c" /><path d="M26 0L20 -420L0 -430V0Z" fill="#5f5548" />
        {R(10).map((i) => { const m = i % 2 ? 1 : -1, y = -40 - i * 36; return <g key={i} transform={`translate(${m * 14} ${y}) rotate(${m * (70 - i * 3) + wave(t, 1, i * 0.13) * 3})`}><path d="M0 0L-58 -90L-40 -210L0 -262L-6 -120Z" fill={['#7f9c80', '#8fae8c'][i % 2 ^ 0]} /><path d="M0 0L54 -84L42 -200L0 -262L-6 -120Z" fill="#4f7264" /><path d="M0 -6V-250" stroke="#d9c98f" strokeWidth={4} /></g>; })}
        <g transform="translate(0 -470)"><Br r0={60} n={13} L={430} w={62} op={92} c={['#c9788c', '#a5566e', '#f5c9cc']} off={0} /><Br r0={50} n={12} L={390} w={60} op={68} c={['#e290a2', '#c26a82', '#fbdcdc']} off={wave(t, 1) * 2} /><Br r0={40} n={10} L={330} w={54} op={44} c={['#f0a8b4', '#d47e94', '#fdeae6']} off={0} />
          {R(6).map((j) => R(11 - j).map((i) => { const n = 11 - j, x = (i - (n - 1) / 2) * 33, y = -60 - j * 40 - Math.cos((x / 190) * 1.4) * 34 * 1, w = 19, g0 = 0.5 + 0.5 * wave(t, 2, i * 0.1 + j * 0.15); return <g key={`${i}${j}`} transform={`translate(${x} ${y})`}><path d={`M${-w} 22L0 ${-26 - g0 * 9}L0 32Z`} fill={mix('#f6e3d3', '#ffffff', g0 * 0.5)} /><path d={`M${w} 22L0 ${-26 - g0 * 9}L0 32Z`} fill={mix('#d3b3a8', '#f0cfc0', g0 * 0.5)} /></g>; }))}<path d="M-26 -322L0 -372L26 -322L0 -300Z" fill="#fff0e2" />
          {R(9).map((i) => <g key={i} transform={`rotate(${(i - 4) * (17 + k * 5)})`}><path d="M0 40L-50 -60L0 -190L-5 -60Z" fill="#dc8499" /><path d="M0 40L48 -60L0 -190L-5 -60Z" fill="#b25a74" /><path d="M-22 -130L0 -190L22 -130L0 -150Z" fill="#fbdcdc" /></g>)}</g></g>
    </Svg>
  );
};
