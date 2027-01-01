import React, {useMemo} from 'react';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const mix = (a: string, b: string, k: number) => { const h = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), p = h(a), q = h(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const Rg: React.FC<{id: string; c: (string | [string, number])[]; x?: number; y?: number; r?: number; o?: number[]}> = ({id, c, x = 0.5, y = 0.5, r = 0.5, o}) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</radialGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0231RainbowChard: React.FC = () => {
  const t = useT();
  const bg = useMemo(() => { const q = mulberry32(17), nx = 16, ny = 9, P = R((nx + 1) * (ny + 1)).map((i) => { const x = i % (nx + 1), y = Math.floor(i / (nx + 1)); return [x * 120 + (x % nx ? (q() - 0.5) * 70 : 0), y * 120 + (y % ny ? (q() - 0.5) * 70 : 0)]; }); return R(nx * ny).map((i) => { const x = i % nx, y = Math.floor(i / nx), a = y * (nx + 1) + x; return {d: `M${P[a]}L${P[a + 1]}L${P[a + nx + 2]}L${P[a + nx + 1]}Z`, x, y, k: q()}; }); }, []);
  const C = [['#ff3f8e', '#c2155c'], ['#ffc928', '#e08a00'], ['#ff7a2e', '#d2430f'], ['#fff1c9', '#e6c67a'], ['#e5234f', '#8f0f33']], lead = '#151a22';
  const Ch = ({x, s, a, c, ph, z}: {x: number; s: number; a: number; c: string[]; ph: number; z: number}) => { const E = (m: number) => R(7).map((i) => [m * [30, 128, 176, 186, 160, 104, 0][i] * (1 + 0.06 * (i % 2 ? 1 : -1)), [-330, -390, -500, -620, -740, -840, -905][i]]), gr = ['#1f8a4c', '#36b05c', '#157246', '#67cf68', '#0f5f45', '#8fdd6a'];
    return <g transform={`translate(${x} 1120) rotate(${a + wave(t, 1, ph) * 1.6}) scale(${s})`}>{[-1, 1].map((m) => { const e = E(m); return <g key={m}>{R(6).map((i) => { const v0 = -330 - i * 92, v1 = -330 - (i + 1) * 92, gl = pulse(t * 2, ph + i * 0.07, 0.12); return <g key={i}><path d={`M${m * (26 - i * 4)} ${v0}L${e[i]}Q${(e[i][0] + e[i + 1][0]) / 2 + m * 24} ${(e[i][1] + e[i + 1][1]) / 2} ${e[i + 1]}L${m * Math.max(0, 22 - i * 4)} ${v1}Z`} fill={mix(gr[(i + (m > 0 ? 2 : 0) + z) % 6], '#e9ffb8', gl * 0.5)} stroke={lead} strokeWidth={9} strokeLinejoin="round" /><path d={`M${m * 14} ${v0 - 20}Q${m * 60} ${v0 - 40} ${e[i + 1][0] * 0.72} ${e[i + 1][1] + 40}`} stroke={c[0]} strokeWidth={9} fill="none" /></g>; })}</g>; })}
      {R(8).map((i) => { const y0 = -i * 113, w0 = 46 - i * 5.2, gl = pulse(t * 2, ph - 0.28 + i * 0.05, 0.1); return <path key={i} d={`M${-w0} ${y0}L${w0} ${y0}L${w0 - 5.2} ${y0 - 113}L${-w0 + 5.2} ${y0 - 113}Z`} fill={mix(i % 2 ? c[0] : c[1], '#fffbe0', gl * 0.8)} stroke={lead} strokeWidth={8} strokeLinejoin="round" />; })}</g>; };
  return (
    <Svg bg={lead}>
      <defs><Rg id="v" c={['#000', '#000']} o={[0, 0.45]} r={0.75} /></defs>
      {bg.map((q, i) => <path key={i} d={q.d} fill={mix(['#1a3f77', '#2b62a5', '#3f8fc4', '#5b4b9c', '#8ac4de'][Math.floor(q.k * 5)], '#fff3c0', 0.34 * (0.5 + 0.5 * wave(t, 1, -(q.x + q.y) / 20 + q.k * 0.15)))} stroke={lead} strokeWidth={8} strokeLinejoin="round" />)}
      {[[120, 0.86, -8, 1, 0.1], [520, 0.92, -4, 3, 0.45], [960, 0.96, 1, 2, 0.8], [1400, 0.92, 5, 4, 0.25], [1800, 0.86, 8, 0, 0.6]].map((v, i) => <Ch key={i} x={v[0]} s={v[1]} a={v[2]} c={C[v[3]]} ph={v[4]} z={i} />)}
      {[[320, 0.74, -6, 0, 0.3], [740, 0.72, -2, 4, 0.0], [1180, 0.74, 3, 1, 0.55], [1610, 0.72, 6, 2, 0.9]].map((v, i) => <Ch key={i} x={v[0]} s={v[1]} a={v[2]} c={C[v[3]]} ph={v[4]} z={i + 3} />)}
      <rect width={W} height={H} fill="url(#v)" /><rect x={10} y={10} width={1900} height={1060} fill="none" stroke={lead} strokeWidth={26} />
    </Svg>
  );
};
