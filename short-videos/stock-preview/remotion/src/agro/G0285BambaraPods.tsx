import React, {useMemo} from 'react';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const h = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), p = h(a), q = h(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const Lg: React.FC<{id: string; c: (string | [string, number])[]; h?: boolean; o?: number[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</linearGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0285BambaraPods: React.FC = () => {
  const t = useT();
  const soil = useMemo(() => { const q = mulberry32(83), nx = 22, ny = 8, P = R((nx + 1) * (ny + 1)).map((i) => { const x = i % (nx + 1), y = Math.floor(i / (nx + 1)); return [x * 87.3 + (x % nx ? (q() - 0.5) * 50 : 0), 470 + y * 77 + (y && y < ny ? (q() - 0.5) * 44 : 0)]; }), o: {d: string; x: number; y: number; k: number}[] = []; for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) { const a = P[y * (nx + 1) + x], b = P[y * (nx + 1) + x + 1], c = P[(y + 1) * (nx + 1) + x], d = P[(y + 1) * (nx + 1) + x + 1]; for (const T of (x + y) % 2 ? [[a, b, c], [b, d, c]] : [[a, b, d], [a, d, c]]) o.push({d: `M${T[0]}L${T[1]}L${T[2]}Z`, x: (T[0][0] + T[1][0] + T[2][0]) / 3, y: (T[0][1] + T[1][1] + T[2][1]) / 3, k: q()}); } return o; }, []);
  const pods = [[250, 700, 1, 0], [470, 790, 1.15, 0.2], [700, 720, 1.25, 0.42], [920, 830, 1.05, 0.6], [370, 940, 0.95, 0.75], [660, 950, 1.1, 0.33], [1130, 720, 0.95, 0.9], [1180, 930, 0.9, 0.1]];
  const Pod = ({x, y, s, ph, n}: {x: number; y: number; s: number; ph: number; n: number}) => { const k = s * (0.72 + 0.3 * (0.5 + 0.5 * wave(t, 1, ph))), N = 9, O = R(N).map((i) => { const a = (i / N) * TAU + n; return [Math.cos(a) * 84, Math.sin(a) * 70]; }), M = R(N).map((i) => { const a = ((i + 0.5) / N) * TAU + n; return [Math.cos(a) * 46 - 8, Math.sin(a) * 38 - 8]; }), sh = (px0: number, py: number) => 0.5 - (px0 * 0.5 + py * 0.9) / 150, C = [['#8a3a1c', '#ffd9a0'], ['#9a6b3c', '#fff0cc'], ['#6b2433', '#f0a08c']][n % 3]; return <g transform={`translate(${x} ${y}) scale(${k})`}><path d={'M' + O.map((p) => [p[0] * 1.1 + 6, p[1] * 1.1 + 12]).join('L') + 'Z'} fill="#1c0b08" opacity={0.4} />{O.map((p, i) => { const q = O[(i + 1) % N], m = M[i], m2 = M[(i + 1) % N]; return <g key={i}><path d={`M${p}L${q}L${m}Z`} fill={mix(C[0], C[1], sh((p[0] + q[0]) / 2, (p[1] + q[1]) / 2))} /><path d={`M${q}L${m2}L${m}Z`} fill={mix(C[0], C[1], sh(q[0] * 0.8, q[1] * 0.8) + 0.06)} /><path d={`M${m}L${m2}L-14 -14Z`} fill={mix(C[0], C[1], 0.74 + (i % 3) * 0.08 - m[1] * 0.003)} /></g>; })}<path d="M-16 -64L0 -50L14 -66L6 -76L-8 -76Z" fill="#fff6e0" /></g>; };
  return (
    <Svg>
      <defs><Lg id="s" c={['#ffc98a', '#ffe7bf', '#fff3dc']} /></defs><rect width={W} height={H} fill="url(#s)" />
      <path d="M1420 250L1500 190L1590 220L1610 310L1540 370L1450 350Z" fill="#fff" opacity={0} /><path d="M0 470L160 400L330 440L560 390L800 430L1010 384L1280 436L1560 392L1760 430L1920 400V480H0Z" fill="#eab26c" /><path d="M0 470L160 400L240 470ZM560 390L700 470H480ZM1010 384L1150 470H900ZM1560 392L1700 470H1440Z" fill="#d99a54" />
      {[[1420, 430, 0.8], [1760, 440, 1]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-9 10L-5 -90L-40 -130L-30 -134L0 -104L22 -140L32 -136L7 -88L10 10Z" fill="#8a5a34" /><path d="M-96 -130L-40 -176L30 -180L90 -142L60 -124L-60 -120Z" fill="#7a9a4a" /><path d="M-40 -176L30 -180L10 -140Z" fill="#9cba5c" /></g>)}
      {soil.map((q, i) => { const d = (q.y - 470) / 610, w = pulse(t, fr(q.x / 2600 + d * 0.3), 0.14); return <path key={i} d={q.d} fill={mix(mix('#c9713a', '#4b1f1c', d * 1.05 + (q.k - 0.5) * 0.24), '#f0a860', w * 0.2)} />; })}
      {R(9).map((i) => { const x = 90 + i * 222, o = 5 + 6 * (0.5 + 0.5 * wave(t, 1, i * 0.15)); return <path key={i} d={`M${x - o} 468L${x - 12} 520L${x + 10} 560L${x - 4} 610L${x + 20} 560L${x + 2} 520L${x + o} 468Z`} fill="#331311" />; })}
      {pods.map(([x, y], i) => <path key={i} d={`M690 474L${lerp(690, x, 0.45)} ${lerp(474, y, 0.3) + 20}L${x} ${y - 50}`} stroke="#e9cfa0" strokeWidth={6} strokeLinejoin="round" fill="none" />)}{R(5).map((i) => <path key={i} d={`M690 474L${690 + (i - 2) * 40} 620L${690 + (i - 2) * 90} ${820 + (i % 2) * 90}L${690 + (i - 2) * 110} 1060`} stroke="#d9b886" strokeWidth={4} fill="none" opacity={0.7} />)}
      {pods.map((p, i) => <Pod key={i} x={p[0]} y={p[1]} s={p[2]} ph={p[3]} n={i} />)}
      <g transform="translate(690 478)">{R(11).map((i) => { const a = (i - 5) * 13 + wave(t, 1, i * 0.09) * 4, l = 200 + (i % 3) * 50; return <g key={i} transform={`rotate(${a})`}><path d={`M-4 0L-2 -${l}H2L4 0Z`} fill="#7fa64a" />{[-34, 0, 34].map((z, j) => <g key={z} transform={`translate(0 ${-l}) rotate(${z})`}><path d="M0 0L-24 -50L0 -118Z" fill={j % 2 ? '#4f9a50' : '#3d8546'} /><path d="M0 0L24 -50L0 -118Z" fill={j % 2 ? '#8ccb62' : '#6fb556'} /></g>)}</g>; })}</g>
    </Svg>
  );
};
