import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;

/** puding jeli acuan tinggi | bergoyang kenyal, beri di dalam | pinggan kaca | depan | lutsinar berkilau | merah, hijau | kiri */
export const X0249JellyWobble: React.FC = () => {
  const t = useT();
  const cx = 1290, by = 860, Hh = 560, lean = (k: number) => 46 * k * k * (wave(t, 4) * 0.8 + 0.4 * wave(t, 6, 0.2)) + 10 * Math.sin(k * 6) * wave(t, 8), sq = 1 + 0.025 * wave(t, 8, 0.1);
  const rad = (k: number) => lp(300, 120, k ** 1.25) + 16 * Math.sin(k * 20), pt = (k: number, s: number) => [cx + lean(k) + s * rad(k), by - k * Hh * sq];
  const body = (a: number, b: number, m = 1) => P([...N(31).map((i) => pt(lp(a, b, i / 30), -m)), ...N(31).map((i) => pt(lp(b, a, i / 30), m))]);
  const lay = [[0, 0.3, '#c3122f', '#f0485c'], [0.3, 0.4, '#fff1ea', '#ffffff'], [0.4, 0.7, '#118a4a', '#4cc878'], [0.7, 0.78, '#fff1ea', '#ffffff'], [0.78, 1, '#c3122f', '#f0485c']] as [number, number, string, string][];
  return <Sv bg="#f9e3d3"><defs><R id="b" x={0.67} y={0.5} r={0.8} s="0 #fffaf2, .6 #f9e1cd, 1 #e5b596" /><R id="gs" s="0 #ff6a7c .5, 1 #ff6a7c 0" /></defs><rect width={W} height={H} fill="url(#b)" />{N(6).map((i) => <circle key={i} cx={1290} cy={520} r={300 + i * 130} fill="none" stroke="#fff" strokeWidth={26} opacity={0.3} />)}
    <rect y={890} width={W} height={190} fill="#8a2f3e" /><rect y={890} width={W} height={12} fill="#b9505f" /><ellipse cx={cx + lean(1) * 0.4} cy={930} rx={430} ry={40} fill="url(#gs)" /><ellipse cx={cx} cy={916} rx={440} ry={34} fill="#4f1521" opacity={0.4} /><ellipse cx={cx} cy={886} rx={430} ry={54} fill="#eaf7f8" opacity={0.85} stroke="#fff" strokeWidth={6} /><ellipse cx={cx} cy={878} rx={340} ry={34} fill="#ffb9bf" opacity={0.6} />
    {lay.map(([a, b, c, d], i) => <g key={i}><path d={body(a, b)} fill={c} opacity={i % 2 ? 1 : 0.9} /><path d={body(a, b, 0.72)} fill={d} opacity={0.35} /></g>)}<path d={`M${pt(0, -1).join(' ')}Q${cx} ${by + 60} ${pt(0, 1).join(' ')}Z`} fill="#c3122f" opacity={0.9} /><path d={`M${pt(1, -1).join(' ')}Q${cx + lean(1)} ${by - Hh * sq - 54} ${pt(1, 1).join(' ')}Q${cx + lean(1)} ${by - Hh * sq + 40} ${pt(1, -1).join(' ')}Z`} fill="#f0485c" />
    {[-0.66, -0.3, 0.06, 0.42, 0.74].map((s) => <path key={s} d={P(N(25).map((i) => { const k = 0.02 + (i / 24) * 0.95, p = pt(k, s); return p; }), false)} stroke="#fff" strokeWidth={s < 0 ? 12 : 7} opacity={s === -0.66 ? 0.6 : 0.2} fill="none" strokeLinecap="round" />)}
    {[[0.12, -0.4, 0], [0.16, 0.2, 1], [0.1, 0.62, 0], [0.22, -0.1, 2], [0.5, -0.35, 2], [0.56, 0.3, 0], [0.62, -0.05, 1], [0.86, 0.15, 0], [0.88, -0.35, 2]].map(([k, s, c], i) => { const p = pt(k, s + 0.05 * wave(t, 4, i / 9)); return <g key={i} transform={tr(p[0], p[1], 1, 20 * wave(t, 4, i / 7))}><circle r={25} fill={['#7d0a22', '#27356f', '#f6c445'][c]} opacity={0.85} /><circle cx={-8} cy={-9} r={7} fill="#fff" opacity={0.6} /></g>; })}
    <g transform={tr(cx + lean(1), by - Hh * sq - 40, 1, lean(1) * 0.3)}><circle r={44} fill="#d21536" /><circle cx={-14} cy={-15} r={11} fill="#ffb3bb" /><path d="M4 -42Q20 -110 70 -120" stroke="#3f7a3a" strokeWidth={8} fill="none" strokeLinecap="round" /><path d="M70 -120Q110 -140 138 -108Q100 -90 70 -120Z" fill="#4fa04f" /></g>
    {[[-380, 0], [370, 4], [300, 26]].map(([x, y], i) => <g key={i} transform={tr(cx + x, 874 + y)}><circle r={28} fill={i % 2 ? '#27356f' : '#d21536'} /><circle cx={-9} cy={-9} r={7} fill="#fff" opacity={0.7} /></g>)}
  </Sv>;
};
