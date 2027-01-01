import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;
const star = (x: number, y: number, R: number, r: number, n = 5, a = -Math.PI / 2) => poly(seq(n * 2).map((i) => { const q = i % 2 ? r : R, b = a + (i * Math.PI) / n; return [x + Math.cos(b) * q, y + Math.sin(b) * q]; }));

const CX = 660, R = ([[300, 66, '#7fc4a4'], [262, 62, '#9bd3b5'], [224, 58, '#f4b6ae'], [186, 54, '#8fcbb0'], [148, 50, '#f7d58c'], [110, 46, '#a8dcc2']] as [number, number, string][]).map(([w, h, c]) => [w, +h * 1.5, c]) as [number, number, string][];
const YS = (() => { let y = 872; return R.map(([, h]) => { y -= h; const q = y; return q; }); })();
export const X0043StackingRings: React.FC = () => {
  const t = useT();

  const u = mod(t + 0.64);
  const fall = (i: number) => { const s = 0.06 + i * 0.072, d = (u - s) / 0.11, e = 0.8 + (5 - i) * 0.016, up = ss(e, e + 0.1, u); if (d <= 0) return {y: -900, sq: 0}; if (d < 1) { const k = d * d; return {y: -900 * (1 - k), sq: -0.08 * k}; } const q = (d - 1) / 1.1, b = q < 1 ? Math.abs(Math.sin(q * Math.PI * 2)) * Math.exp(-q * 3.4) * 46 : 0, sq = q < 1 ? Math.cos(q * Math.PI * 4) * Math.exp(-q * 4) * 0.2 : 0; return {y: -b - up * up * 950, sq: sq * (1 - up)}; };
  const st = fall(6), ground = 872;
  return (
    <Svg bg="#f9e5dc">
      <defs><RG id="b" c={['#fff8f1', '#f9e2d8 .55', '#e9bfb2']} x={0.4} y={0.4} r={0.85} /><LG id="fl" c={['#f6d8cb', '#edc4b4']} /><RG id="s" c={['#a8655a 0 .5', '#a8655a .6 .15', '#a8655a 1 0']} /><LG id="pg" h c={['#d9a878', '#f6d9b0 .4', '#c48f5e']} />{R.map(([, , c], i) => <LG key={i} id={`r${i}`} h c={[mix(c, '#5b6b7a', 0.35), mix(c, '#ffffff', 0.55) + ' .27', c + ' .55', mix(c, '#4a4f6a', 0.42)]} />)}</defs>
      <rect width={W} height={H} fill="url(#b)" /><rect y={850} width={W} height={230} fill="url(#fl)" opacity={0.9} /><circle cx={CX} cy={500} r={430} fill="#fff" opacity={0.35} />
      {[[1230, 905, 60, '#f7d58c'], [1740, 930, 78, '#9bd3b5'], [1420, 1000, 44, '#f4b6ae']].map(([x, y, r, c], i) => <g key={i} transform={`translate(${+x + 22 * wave(t, 1, i * 0.3)} ${y})`}><ellipse cx={12} cy={r as number} rx={+r * 1.1} ry={+r * 0.22} fill="url(#s)" /><circle r={r as number} fill={c as string} /><circle cx={+r * 0.24} cy={+r * 0.24} r={+r * 0.76} fill={mix(c as string, '#6a4a5a', 0.16)} opacity={0.5} /><ellipse cx={-+r * 0.36} cy={-+r * 0.42} rx={+r * 0.26} ry={+r * 0.17} fill="#fff" opacity={0.75} transform={`rotate(-35 ${-+r * 0.36} ${-+r * 0.42})`} /><path transform={`rotate(${((22 * wave(t, 1, i * 0.3)) / +r) * 57})`} d={star(0, 0, +r * 0.5, +r * 0.24)} fill="#fff" opacity={0.5} stroke="#fff" strokeWidth={6} strokeLinejoin="round" /></g>)}
      <ellipse cx={CX + 20} cy={ground + 64} rx={430} ry={50} fill="url(#s)" />
      <path d={`M${CX - 330} ${ground + 8}Q${CX - 344} ${ground + 66} ${CX - 290} ${ground + 68}H${CX + 290}Q${CX + 344} ${ground + 66} ${CX + 330} ${ground + 8}Z`} fill="url(#pg)" /><ellipse cx={CX} cy={ground + 8} rx={330} ry={32} fill="#f3d2a6" /><ellipse cx={CX} cy={ground + 6} rx={290} ry={24} fill="#dcae7c" opacity={0.5} />
      <rect x={CX - 20} y={376} width={40} height={504} rx={18} fill="url(#pg)" />
      {R.map(([w, h], i) => { const f = fall(i), y = YS[i] + f.y, sx = 1 + f.sq, sy = 1 - f.sq; return f.y > -890 && <g key={i} transform={`translate(${CX} ${y + h}) scale(${sx} ${sy}) translate(0 ${-h})`}><rect x={-w} y={0} width={w * 2} height={h} rx={h / 2} fill={`url(#r${i})`} /><ellipse cx={0} cy={h * 0.2} rx={w * 0.7} ry={h * 0.12} fill="#fff" opacity={0.28} /><ellipse cx={-w * 0.55} cy={h * 0.32} rx={w * 0.2} ry={h * 0.1} fill="#fff" opacity={0.6} /><path d={`M${-w + h * 0.4} ${h * 0.9}Q0 ${h * 1.04} ${w - h * 0.4} ${h * 0.9}`} stroke="#6a4a5a" strokeWidth={5} fill="none" opacity={0.16} />{seq(5).map((k) => <circle key={k} cx={(k - 2) * w * 0.34} cy={h * 0.58} r={6} fill="#fff" opacity={i % 2 ? 0.75 : 0} />)}</g>; })}
      {st.y > -890 && <g transform={`translate(${CX} ${YS[5] - 44 + st.y}) rotate(${st.y * 0.06}) scale(${1 + st.sq} ${1 - st.sq})`}><path d={star(0, 0, 66, 34)} fill="#f2b84b" stroke="#f2b84b" strokeWidth={34} strokeLinejoin="round" /><path d={star(-4, -5, 52, 27)} fill="#ffd57a" stroke="#ffd57a" strokeWidth={20} strokeLinejoin="round" /><ellipse cx={-22} cy={-24} rx={15} ry={9} fill="#fff" opacity={0.8} transform="rotate(-35 -22 -24)" /></g>}
      {seq(7).map((i) => { const s = 0.06 + i * 0.072 + 0.11, k = (u - s) / 0.07; if (k <= 0 || k >= 1) return null; const y = i < 6 ? YS[i] + R[i][1] : YS[5], w = i < 6 ? R[i][0] : 60; return [-1, 1].map((q) => <g key={`${i}${q}`} opacity={1 - k}><circle cx={CX + q * (w + 20 + k * 60)} cy={y - 10 - k * 20} r={8 + k * 16} fill="#fff" /><circle cx={CX + q * (w + 6 + k * 90)} cy={y - k * 46} r={5 + k * 8} fill="#fff" /></g>); })}
    </Svg>
  );
};
