import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const pa = (p: number[][], z = 'Z') => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + z;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** X-ray: tulang belakang mengikut gelombang badan; rusuk, sirip jejari dan tengkorak lut sinar. */
const r = mulberry32(46), DS = R(160, () => [r() * W, r() * H, r()]);
export const G0746XrayFish: React.FC = () => {
  const t = useT();
  const L = 1180, X0 = 360, sp = (u: number) => { const A = 10 + 92 * Math.max(0, 1 - u) ** 1.9; return [X0 + u * L, 610 + A * Math.sin(TAU * (3 * t + u * 0.95))]; }, nr = (u: number) => { const a = sp(u - 0.01), b = sp(u + 0.01), l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; }, at = (u: number, o: number) => { const p = sp(u), n = nr(u); return [p[0] + n[0] * o, p[1] + n[1] * o]; };
  const hg = (u: number) => 190 * Math.sin(Math.PI * Math.min(1, u * 0.86 + 0.14)) ** 0.8 * (u > 0.8 ? 1 - ((u - 0.8) / 0.2) ** 2 * 0.72 : 1) * (0.2 + 0.8 * ss(0, 0.45, u));
  const U = R(41, (i) => i / 40), out = (k: number) => pa([...U.map((u) => at(u, -hg(u) * k)), ...[...U].reverse().map((u) => at(u, hg(u) * 1.02 * k))]), V = R(34, (i) => 0.02 + i * 0.0215), B = '#dff2ff';
  return (
    <Sv bg="#04070c">
      <defs><G id="b" r c={['#12263a', '#070d15 1 .6', '#020306']} /><G id="f" h c={['#6fb4e6 .15', '#8fcdf7 .3 .5', '#bfe6ff .42']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />{DS.map((d, i) => <circle key={i} cx={d[0]} cy={d[1]} r={1 + d[2] * 2} fill="#9fd0f2" opacity={0.08 + 0.2 * Math.max(0, wave(t, 2, d[2] * 7))} />)}
      <g strokeLinecap="round" strokeLinejoin="round" fill="none">
        {/* ekor + sirip */}
        {R(23, (i) => { const q = i / 22 * 2 - 1, p = at(0.012, q * 20), e = at(-0.15 + 0.045 * (1 - Math.abs(q)), q * 200 + 9 * Math.sin(TAU * (3 * t - 0.2))); return <path key={i} d={`M${p[0]} ${p[1]}L${e[0]} ${e[1]}`} stroke={B} strokeWidth={4} opacity={0.65} />; })}<path d={pa([at(0.012, -22), at(-0.155, -204), at(-0.105, 0), at(-0.155, 204), at(0.012, 22)])} fill="#8fcdf7" fillOpacity={0.14} stroke="#8fcdf7" strokeWidth={2} strokeOpacity={0.5} />
        {R(26, (i) => { const u = 0.3 + i * 0.0165, h = 96 * hp(i / 27) ** 0.5 + 14, p = at(u, -hg(u) * 0.95), e = at(u - 0.035, -hg(u) - h - 6 * Math.sin(TAU * (3 * t + u * 3))); return <path key={i} d={`M${p[0]} ${p[1]}L${e[0]} ${e[1]}`} stroke={B} strokeWidth={4} opacity={0.7} />; })}{R(14, (i) => { const u = 0.2 + i * 0.0165, h = 74 * hp(i / 15) ** 0.5 + 9, p = at(u, hg(u) * 0.95), e = at(u - 0.035, hg(u) + h); return <path key={i} d={`M${p[0]} ${p[1]}L${e[0]} ${e[1]}`} stroke={B} strokeWidth={4} opacity={0.65} />; })}
        <path d={out(1)} fill="url(#f)" stroke="#a9dcff" strokeWidth={4} strokeOpacity={0.7} /><path d={out(0.72)} fill="#a9dcff" fillOpacity={0.1} />
        {/* pundi renang */}
        {(() => { const a = at(0.48, -32), b = at(0.66, -32); return <ellipse cx={(a[0] + b[0]) / 2} cy={(a[1] + b[1]) / 2 + 58} rx={130} ry={36} fill="#03060a" fillOpacity={0.55} stroke="#8fcdf7" strokeWidth={2.5} strokeOpacity={0.5} />; })()}
        {/* duri & rusuk */}
        {V.map((u, i) => { const p = at(u, -10), h = Math.max(20, hg(u) * 0.74), e = at(u - 0.032, -h), q = at(u, 10), d = at(u - 0.032, h); const rib = u > 0.42; const m = at(u - 0.05, h * 0.6), z = at(u - 0.035, h * 1.12); return <g key={i} stroke={B}><path d={`M${p[0]} ${p[1]}L${e[0]} ${e[1]}`} strokeWidth={6} opacity={0.85} />{rib ? <path d={`M${q[0]} ${q[1]}Q${m[0]} ${m[1]} ${z[0]} ${z[1]}`} strokeWidth={5.5} opacity={0.85} /> : <path d={`M${q[0]} ${q[1]}L${d[0]} ${d[1]}`} strokeWidth={6} opacity={0.85} />}</g>; })}
        <path d={pa(R(40, (i) => sp(i / 40 * 0.76)), '')} stroke="#8fcdf7" strokeWidth={34} opacity={0.25} />{V.map((u, i) => { const a = at(u - 0.0085, -14), b = at(u - 0.0085, 14), c = at(u, 8), d = at(u, -8), e = at(u + 0.0085, 14), f = at(u + 0.0085, -14); return <path key={i} d={pa([a, d, f, e, c, b])} fill="#f4fbff" stroke="#f4fbff" strokeWidth={4} />; })}
        {/* tengkorak */}
        {(() => { const a = sp(0.76), b = sp(0.9), g = Math.atan2(b[1] - a[1], b[0] - a[0]) * 57.3; return <g stroke="#f4fbff" strokeWidth={6} transform={`translate(${a[0]} ${a[1]}) rotate(${g})`}><path d="M-44 20Q0 0 62 22L70 100Q40 152 -6 150Q-56 90 -44 20Z" fill="#dff2ff" fillOpacity={0.3} />{[0, 1, 2].map((i) => <path key={i} d={`M${-58 - i * 17} 24Q${-78 - i * 17} 80 ${-34 - i * 15} ${140 + i * 4}`} opacity={0.6} strokeWidth={5} />)}<path d="M-20 -18C0 -110 60 -136 124 -118C196 -98 244 -50 284 -8L266 8L180 14L60 14L-20 10Z" fill="#dff2ff" fillOpacity={0.42} /><path d={`M74 36L180 28L270 20Q262 44 200 68L104 100Q78 86 74 36Z`} fill="#dff2ff" fillOpacity={0.42} transform={`rotate(${3 + 3 * wave(t, 3)} 80 40)`} /><path d="M20 -84Q80 -60 104 -14M196 -20L262 -4" strokeWidth={4} opacity={0.7} /><circle cx={150} cy={-52} r={38} fill="#03060a" strokeWidth={9} /><circle cx={150} cy={-52} r={15} fill="#dff2ff" fillOpacity={0.8} stroke="none" /></g>; })()}
        {R(9, (i) => { const p = at(0.71, 60 + i * 3), a = -0.5 - i * 0.13 + 0.28 * wave(t, 3, 0.2), e = [p[0] - Math.cos(a) * (170 - i * 7), p[1] - Math.sin(a) * (170 - i * 7)]; return <path key={i} d={`M${p[0]} ${p[1]}L${e[0]} ${e[1]}`} stroke="#f4fbff" strokeWidth={4} opacity={0.75} />; })}
      </g>
      <rect x={-300 + fr(t * 2) * (W + 600) - 110} width={220} height={H} fill="#bfe6ff" opacity={0.07} /><rect x={-300 + fr(t * 2) * (W + 600)} width={4} height={H} fill="#dff2ff" opacity={0.5} />
    </Sv>
  );
};
