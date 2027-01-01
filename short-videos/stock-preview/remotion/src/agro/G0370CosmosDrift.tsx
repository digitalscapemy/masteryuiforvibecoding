import React from 'react';
import {H, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const h = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), p = h(a), q = h(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const Rg: React.FC<{id: string; c: (string | [string, number])[]; x?: number; y?: number; r?: number; o?: number[]}> = ({id, c, x = 0.5, y = 0.5, r = 0.5, o}) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</radialGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0370CosmosDrift: React.FC = () => {
  const t = useT();
  const C = [['#ff8fc4', '#e0559c'], ['#ffc4de', '#f08fbc'], ['#ffffff', '#e9d3e6'], ['#e0458c', '#b32468']];
  const Co = ({x, y, s, c, a, ph, x0}: {x: number; y: number; s: number; c: number; a: number; ph: number; x0: number}) => { const dx = wave(t, 1, ph) * 46 * s, dy = wave(t, 1, ph + 0.22) * 20 * s, X = x + dx, Y = y + dy; return <g><path d={`M${x0} 1130C${x0} ${(1130 + Y) / 2 + 120} ${X + (x0 - X) * 0.2} ${Y + 260 * s} ${X} ${Y}`} stroke="#4f9a4c" strokeWidth={13 * s} fill="none" strokeLinecap="round" /><path d={`M${x0 - 3} 1130C${x0 - 3} ${(1130 + Y) / 2 + 120} ${X + (x0 - X) * 0.2 - 3} ${Y + 260 * s} ${X - 2} ${Y}`} stroke="#b9e88a" strokeWidth={4 * s} fill="none" opacity={0.8} />
    <g transform={`translate(${X} ${Y}) rotate(${a + wave(t, 1, ph) * 9}) scale(${s} ${s * (0.86 + 0.08 * wave(t, 1, ph + 0.3))})`}>{R(8).map((i) => <g key={i} transform={`rotate(${i * 45})`}><path d="M0 0C-40 -50 -66 -130 -50 -186L-32 -172L-18 -196L0 -178L18 -196L32 -172L50 -186C66 -130 40 -50 0 0Z" fill={`url(#c${c})`} opacity={0.84} /><path d="M0 -20V-172M-9 -30C-24 -80 -30 -130 -26 -168M9 -30C24 -80 30 -130 26 -168" stroke={C[c][1]} strokeWidth={3} opacity={0.6} fill="none" /></g>)}{R(8).map((i) => <path key={i} d="M0 0C-15 -22 -13 -50 0 -72C13 -50 15 -22 0 0Z" transform={`rotate(${i * 45 + 22})`} fill="#5fae4c" stroke="#3f8a3c" strokeWidth={2.4} />)}<circle r={23} fill="#8fce5c" stroke="#3f8a3c" strokeWidth={3} /><circle r={10} fill="#4f9a4c" /></g></g>; };
  return (
    <Svg>
      <defs><Rg id="s" c={['#dff5ff', '#7cc8f2', '#2f86d6']} x={0.3} y={0.2} r={1} />{C.map((c, i) => <Rg key={i} id={`c${i}`} c={[c[1], c[0], mix(c[0], '#ffffff', 0.35)]} x={0.5} y={1} r={1} />)}<Rg id="su" c={['#fff', '#fff8d6', '#fff8d6']} o={[1, 0.5, 0]} /></defs><rect width={W} height={H} fill="url(#s)" /><circle cx={560} cy={210} r={420} fill="url(#su)" /><circle cx={560} cy={210} r={78} fill="#fffef4" />{R(8).map((i) => <path key={i} d="M0 0L-26 -1300H26Z" transform={`translate(560 210) rotate(${i * 45 + t * 45})`} fill="#fff" opacity={0.08} />)}
      {R(5).map((i) => <g key={i} transform={`translate(${fr(i / 5 + t) * 2900 - 500} ${150 + (i * 263) % 760}) scale(${1.2 + (i % 3) * 0.5})`} opacity={0.78}>{[[-120, 20, 56], [-50, -14, 76], [40, -6, 68], [120, 22, 50], [0, 34, 70]].map(([x, y, r], j) => <ellipse key={j} cx={x} cy={y} rx={r * 1.25} ry={r * 0.72} fill="#fff" />)}</g>)}
      <g opacity={0.72}><Co x={960} y={170} s={0.48} c={1} a={10} ph={0.15} x0={880} /><Co x={210} y={430} s={0.5} c={2} a={30} ph={0.5} x0={330} /><Co x={1740} y={520} s={0.46} c={0} a={0} ph={0.8} x0={1650} /><Co x={1330} y={470} s={0.44} c={3} a={20} ph={0.35} x0={1250} /><Co x={700} y={560} s={0.42} c={0} a={40} ph={0.66} x0={720} /></g>
      <Co x={1560} y={230} s={0.94} c={2} a={14} ph={0.3} x0={1440} /><Co x={330} y={180} s={0.86} c={3} a={6} ph={0.72} x0={470} /><Co x={1180} y={270} s={0.9} c={0} a={30} ph={0.05} x0={1100} /><Co x={140} y={800} s={0.98} c={0} a={22} ph={0.42} x0={230} /><Co x={1790} y={820} s={1.0} c={1} a={8} ph={0.6} x0={1700} /><Co x={690} y={440} s={1.32} c={1} a={12} ph={0.9} x0={780} /><Co x={1330} y={780} s={1.16} c={3} a={36} ph={0.2} x0={1290} /><Co x={760} y={930} s={0.9} c={2} a={0} ph={0.55} x0={800} />
      {R(12).map((i) => { const q = fr(t + i / 12), x = (i * 347) % 1920; return <path key={i} d="M0 0C-14 -20 -20 -44 -14 -60L0 -54L14 -60C20 -44 14 -20 0 0Z" transform={`translate(${x + q * 300 + Math.sin(q * 9 + i) * 40} ${-60 + q * 1240}) rotate(${q * 540 + i * 40})`} fill={C[i % 4][0]} opacity={0.9} />; })}
    </Svg>
  );
};
