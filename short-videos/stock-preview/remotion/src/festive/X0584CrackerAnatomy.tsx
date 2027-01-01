import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = clamp((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const f1 = (n: number) => Math.round(n * 100) / 100;
const poly = (p: number[][], close = true) => 'M' + p.map((q) => f1(q[0]) + ' ' + f1(q[1])).join('L') + (close ? 'Z' : '');
const star = (x: number, y: number, r: number, n = 5, k = 0.42, a = -90) => poly(ar(n * 2, (i) => { const q = ((a + (i * 180) / n) * Math.PI) / 180, R = i % 2 ? r * k : r; return [x + Math.cos(q) * R, y + Math.sin(q) * R]; }));
const Svg: React.FC<{bg?: string; children?: React.ReactNode}> = ({bg, children}) => (
  <AbsoluteFill style={{background: bg}}>
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <defs>
        <radialGradient id="hi" cx="0.34" cy="0.28" r="0.5"><stop offset="0" stopColor="#fff" stopOpacity="0.85" /><stop offset="0.25" stopColor="#fff" stopOpacity="0.3" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        <radialGradient id="sh" cx="0.4" cy="0.35" r="0.68"><stop offset="0.35" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#0a0620" stopOpacity="0.55" /></radialGradient>
        <radialGradient id="sd"><stop offset="0" stopColor="#05030f" stopOpacity="0.55" /><stop offset="0.6" stopColor="#05030f" stopOpacity="0.22" /><stop offset="1" stopColor="#05030f" stopOpacity="0" /></radialGradient>
      </defs>
      {children}
    </svg>
  </AbsoluteFill>
);
const Rg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} cx={a[0]} cy={a[1]} r={a[2]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</radialGradient>;
const Full: React.FC<{f: string; o?: number}> = ({f, o}) => <rect width={W} height={H} fill={f} opacity={o} />;

export const X0584CrackerAnatomy: React.FC = () => {
  const t = useT(), k = ss(0.06, 0.32, t) * (1 - ss(0.68, 0.94, t)), L = '#e6f2ff', Y = 560, d = mod(t) * 360, o = {stroke: L, strokeWidth: 4, fill: 'none', strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
  const tube = (x: number, w: number, r: number, f: string, k2: any, ch?: React.ReactNode) => <g key={k2}><path d={`M${f1(x)} ${Y - r}H${f1(x + w)}A${f1(r * 0.3)} ${r} 0 0 1 ${f1(x + w)} ${Y + r}H${f1(x)}A${f1(r * 0.3)} ${r} 0 0 1 ${f1(x)} ${Y - r}Z`} {...o} fill={f} /><ellipse cx={f1(x + w)} cy={Y} rx={f1(r * 0.3)} ry={r} {...o} fill="#1f5ab0" />{ch}</g>;
  return (
    <Svg bg="#174a9c">
      <defs><Rg id="bg" a={[0.4, 0.5, 0.8]} s={[[0, '#2460bc'], [1, '#103678']]} /><pattern id="g1" width={40} height={40} patternUnits="userSpaceOnUse"><path d="M40 0H0V40" stroke="#8fb8f0" strokeWidth={1.2} fill="none" opacity={0.28} /></pattern><pattern id="g2" width={200} height={200} patternUnits="userSpaceOnUse"><path d="M200 0H0V200" stroke="#8fb8f0" strokeWidth={2.4} fill="none" opacity={0.35} /></pattern><pattern id="ht" width={14} height={14} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 7H14" stroke={L} strokeWidth={2} opacity={0.55} /></pattern></defs><Full f="url(#bg)" /><Full f="url(#g1)" /><Full f="url(#g2)" />
      <path d={`M60 ${Y}H1330`} stroke="#8fd0ff" strokeWidth={2.6} strokeDasharray="34 10 6 10" strokeDashoffset={f1(-t * 180)} />
      {tube(lerp(330, 120, k), 560, 124, '#2460bc', 'a', <g><path d={`M${f1(lerp(330, 120, k) + 60)} ${Y - 124}V${Y + 124}M${f1(lerp(330, 120, k) + 90)} ${Y - 124}V${Y + 124}M${f1(lerp(330, 120, k) + 470)} ${Y - 124}V${Y + 124}M${f1(lerp(330, 120, k) + 500)} ${Y - 124}V${Y + 124}`} {...o} strokeWidth={3} />{[0, 1, 2].map((i) => <path key={i} d={star(lerp(330, 120, k) + 180 + i * 100, Y, 27, 8, 0.5, 0)} {...o} strokeWidth={3} />)}</g>)}
      {k > 0.02 && <g opacity={f1(Math.min(1, k * 3))}>{tube(lerp(340, 560, k), lerp(540, 360, k), 92, '#1b529f', 'b', <path d={`M${f1(lerp(340, 560, k) + 20)} ${Y - 92}H${f1(lerp(880, 920, k))}V${Y - 62}H${f1(lerp(340, 560, k) + 20)}ZM${f1(lerp(340, 560, k) + 20)} ${Y + 62}H${f1(lerp(880, 920, k))}V${Y + 92}H${f1(lerp(340, 560, k) + 20)}Z`} {...o} strokeWidth={3} fill="url(#ht)" />)}{tube(lerp(360, 850, k), lerp(500, 230, k), 56, '#2a6ac8', 'c', rng(5, 46, (r, i) => <circle key={i} cx={f1(lerp(360, 850, k) + 24 + r() * (lerp(500, 230, k) - 44))} cy={f1(Y - 42 + r() * 84)} r={f1(3 + r() * 4)} fill={L} opacity={0.75} />))}</g>}
      {(() => { const x = lerp(890, 1130, k); return <g><path d={`M${f1(x - 30)} ${Y}C${f1(x + 60)} ${Y - 50} ${f1(x + 110)} ${Y + 50} ${f1(x + 190)} ${Y - 10}S${f1(x + 250)} ${Y - 70} ${f1(x + 270)} ${Y - 90}`} {...o} strokeWidth={15} /><path d={`M${f1(x - 30)} ${Y}C${f1(x + 60)} ${Y - 50} ${f1(x + 110)} ${Y + 50} ${f1(x + 190)} ${Y - 10}S${f1(x + 250)} ${Y - 70} ${f1(x + 270)} ${Y - 90}`} stroke="#174a9c" strokeWidth={8} fill="none" strokeDasharray="5 9" />{ar(8, (i) => { const a = i * 0.785 + t * TAU, q = 20 + 9 * wave(t, 6, i * 0.3); return <path key={i} d={`M${f1(x + 272 + Math.cos(a) * 11)} ${f1(Y - 94 + Math.sin(a) * 11)}L${f1(x + 272 + Math.cos(a) * (q + 12))} ${f1(Y - 94 + Math.sin(a) * (q + 12))}`} {...o} stroke="#ffe08a" />; })}</g>; })()}
      {[[lerp(330, 120, k), lerp(890, 680, k), 250], [lerp(890, 850, k), lerp(890, 1080, k), 300]].map(([a, b, h], i) => b - a > 20 ? <g key={i} opacity={f1(i ? Math.min(1, k * 2) : 1)}><path d={`M${f1(a)} ${Y + 150}V${Y + h + 20}M${f1(b)} ${Y + 150}V${Y + h + 20}M${f1(a)} ${Y + h}H${f1(b)}`} {...o} strokeWidth={2.6} /><path d={`M${f1(a + 20)} ${Y + h - 9}L${f1(a)} ${Y + h}L${f1(a + 20)} ${Y + h + 9}M${f1(b - 20)} ${Y + h - 9}L${f1(b)} ${Y + h}L${f1(b - 20)} ${Y + h + 9}`} {...o} strokeWidth={2.6} /></g> : null)}
      {[[1560, 300, 0], [1560, 560, 1], [1560, 820, 2]].map(([x, y, m], i) => <g key={i}><circle cx={x} cy={y} r={104} {...o} strokeWidth={3} strokeDasharray="12 9" transform={`rotate(${f1(i % 2 ? -d / 2 * 2 : d)} ${x} ${y})`} />{[80, 58, 34].slice(0, 3).map((r, j) => <circle key={r} cx={x} cy={y} r={f1(j === m ? r + 3 * wave(t, 3) : r)} {...o} strokeWidth={j === m ? 7 : 3} fill={j === m ? 'url(#ht)' : 'none'} stroke={j === m ? '#ffe08a' : L} />)}<path d={`M${x - 124} ${y}H${x + 124}M${x} ${y - 124}V${y + 124}`} stroke="#8fd0ff" strokeWidth={2} strokeDasharray="14 6 3 6" /></g>)}<path d="M30 30H1890V1050H30Z" {...o} strokeWidth={4} /><path d="M1290 30V1050" {...o} strokeWidth={0} />{ar(4, (i) => <path key={i} d={`M${90} ${120 + i * 26}h${[260, 190, 230, 120][i]}`} {...o} strokeWidth={5} opacity={0.45} />)}
    </Svg>
  );
};
