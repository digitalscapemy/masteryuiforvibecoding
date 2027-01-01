import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const Snow: React.FC<{t: number; n?: number; s?: number; c?: string; r?: number[]; o?: number; w?: number}> = ({t, n = 120, s = 5, c = '#ffffff', r = [1.5, 5], o = 0.9, w = 26}) => <g fill={c}>{rg(s, n, (q, i) => {
  const a = q(), b = q(), d = q(), k = d > 0.6 ? 2 : 1;
  return <circle key={i} cx={a * W + wave(t, 1 + (i % 2), q()) * w} cy={mod(b + k * t) * (H + 40) - 20} r={r[0] + d * d * (r[1] - r[0])} opacity={o * (0.45 + 0.55 * q())} />;
})}</g>;

const ISO = (x: number, y: number, z: number) => [1130 + (x - y) * 0.866, 560 + (x + y) * 0.5 - z];
const SL = (x: number) => cl((560 - x) / 1120) * 430;
const q3 = (...p: number[][]) => poly(p.map(([x, y, z]) => ISO(x, y, z)));
const TRE = rg(6, 84, (r) => ({x: -540 + r() * 1080, y: -390 + r() * 780, s: 0.6 + r() * 0.6, k: r()})).filter((t) => !(t.y > -130 && t.y < 250) && !(t.x > 300 && t.y > -200)).sort((a, b) => a.x + a.y - b.x - b.y);
const Pine: React.FC<{x: number; y: number; s: number; w: number}> = ({x, y, s, w}) => { const [X, Y] = ISO(x, y, SL(x)); return <g transform={`translate(${X} ${Y}) scale(${s})`}><ellipse cx={26} cy={8} rx={44} ry={16} fill="#9fc0dd" opacity={0.7} /><rect x={-6} y={-20} width={12} height={22} fill="#6b4a3a" /><g transform={`skewX(${w})`}>{[0, 1, 2].map((i) => <g key={i}><path d={`M0 ${-130 + i * 34}L${-24 - i * 9} ${-72 + i * 32}Q0 ${-58 + i * 32} ${24 + i * 9} ${-72 + i * 32}Z`} fill="#2f7a68" /><path d={`M0 ${-130 + i * 34}L${24 + i * 9} ${-72 + i * 32}Q12 ${-63 + i * 32} 0 ${-62 + i * 32}Z`} fill="#1f5c52" /><path d={`M0 ${-130 + i * 34}L${-15 - i * 5} ${-94 + i * 33}L-5 ${-98 + i * 33}L2 ${-90 + i * 33}L${13 + i * 4} ${-97 + i * 33}Z`} fill="#fff" /></g>)}</g></g>; };
export const X0146ChairliftSlope: React.FC = () => {
  const t = useT();

  const A = -440, B = 440, CZ = (x: number) => SL(x) + 190 - 12 * Math.sin(Math.PI * mod((x - A) / 293.34)) , N = 18, Len = 2 * (B - A) + 2 * 60 * Math.PI * 0.5;
  const pos = (u: number) => { const s = mod(u) * Len, l = B - A, c = (60 * Math.PI) / 2; if (s < l) return [B - s, -20]; if (s < l + c) { const a = ((s - l) / c) * Math.PI; return [A - 30 * Math.sin(a), 10 - 30 * Math.cos(a)]; } if (s < 2 * l + c) return [A + (s - l - c), 40]; const a = ((s - 2 * l - c) / c) * Math.PI; return [B + 30 * Math.sin(a), 10 + 30 * Math.cos(a)]; };
  const ch = seq(N).map((i) => { const [x, y] = pos(i / N + t * (4 / N)); return {x, y}; }).sort((a, b) => a.x + a.y - b.x - b.y);
  const Ch = (x: number, y: number, i: number) => { const [X, Y] = ISO(x, y, CZ(Math.max(A, Math.min(B, x)))), sw = 3 * wave(t, 4, i * 0.3); return <g key={`c${i}`} transform={`translate(${X} ${Y}) rotate(${sw})`}><path d="M0 0V52" stroke="#4a5568" strokeWidth={4} /><path d="M-26 74L26 48V78L-26 104Z" fill="#c8322f" /><path d="M-26 104L26 78L42 86L-10 112Z" fill="#e8514a" /><path d="M-26 74L26 48" stroke="#8f201f" strokeWidth={4} /><path d="M0 52L-26 74M0 52L26 48M-10 112V94L42 68V86" stroke="#4a5568" strokeWidth={3.4} fill="none" /><path d="M-22 76L24 53" stroke="#fff" strokeWidth={4} opacity={0.8} /></g>; };
  const cab = (y: number) => poly(seq(61).map((i) => { const x = A + (i / 60) * (B - A); return ISO(x, y, CZ(x)); }), false);
  const Tw = (x: number) => { const a = ISO(x, 10, SL(x)), b = ISO(x, 10, SL(x) + 200), l = ISO(x, -34, SL(x) + 196), r = ISO(x, 54, SL(x) + 196); return <g key={`t${x}`}><ellipse cx={a[0] + 10} cy={a[1] + 4} rx={34} ry={13} fill="#9fc0dd" /><path d={`M${a[0] - 9} ${a[1]}L${b[0] - 5} ${b[1]}H${b[0] + 5}L${a[0] + 9} ${a[1]}Z`} fill="#64748b" /><path d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}H${b[0] + 5}L${a[0] + 9} ${a[1]}Z`} fill="#475569" /><path d={`M${l[0]} ${l[1]}L${r[0]} ${r[1]}`} stroke="#475569" strokeWidth={10} strokeLinecap="round" />{[l, r].map((p, i) => <g key={i}>{[-11, 0, 11].map((d) => <circle key={d} cx={p[0] + d * 0.9} cy={p[1] + d * 0.3 + 6} r={5} fill="#c8322f" />)}</g>)}</g>; };
  const Hut = (x: number, k: number) => { const z = SL(x), y0 = -60, y1 = 80, w = 46; return <g key={k}><path d={q3([x - w, y1, z], [x + w, y1, z], [x + w, y1, z + 120], [x - w, y1, z + 120])} fill="#b57a4a" /><path d={q3([x + w, y0, z], [x + w, y1, z], [x + w, y1, z + 120], [x + w, y0, z + 120])} fill="#8f5a34" /><path d={q3([x + w + 1, y0 + 30, z + 20], [x + w + 1, y1 - 30, z + 20], [x + w + 1, y1 - 30, z + 84], [x + w + 1, y0 + 30, z + 84])} fill={mix('#ffcf7a', '#fff0b8', 0.5 + 0.5 * wave(t, 2, k * 0.4))} /><path d={q3([x - w - 12, y0 - 12, z + 120], [x + w + 12, y0 - 12, z + 120], [x + w + 12, y1 + 12, z + 120], [x - w - 12, y1 + 12, z + 120])} fill="#fff" /><path d={q3([x - w - 12, y1 + 12, z + 120], [x + w + 12, y1 + 12, z + 120], [x + w + 12, y1 + 12, z + 104], [x - w - 12, y1 + 12, z + 104])} fill="#dbe9f5" /><path d={q3([x + w + 12, y0 - 12, z + 120], [x + w + 12, y1 + 12, z + 120], [x + w + 12, y1 + 12, z + 104], [x + w + 12, y0 - 12, z + 104])} fill="#b9d2e8" /></g>; };
  return (
    <Svg bg="#cfe5f5">
      <defs><LG id="s" d c={['#b5d8f0', '#e6f2fa .6', '#fbeee8']} /><LG id="sl" d c={['#ffffff', '#eaf3fb']} /></defs><rect width={W} height={H} fill="url(#s)" />{rg(2, 6, (r, i) => { const x = mod(r() + t) * 2400 - 240, y = 90 + i * 150; return <g key={i} fill="#fff" opacity={0.7}><ellipse cx={x} cy={y} rx={120} ry={26} /><ellipse cx={x + 40} cy={y - 20} rx={60} ry={28} /></g>; })}
      <g transform="translate(1270 560) scale(.7) translate(-1130 -385)"><path d={q3([-560, 400, 430], [560, 400, 0], [560, 400, -70], [-560, 400, -70])} fill="#bcd4ea" /><path d={q3([560, -400, 0], [560, 400, 0], [560, 400, -70], [560, -400, -70])} fill="#9dbfdd" /><path d={q3([-560, 400, 330], [560, 400, -40], [560, 400, -70], [-560, 400, -70])} fill="#8f7a6c" /><path d={q3([560, -400, -40], [560, 400, -40], [560, 400, -70], [560, -400, -70])} fill="#75635a" /><path d={q3([-560, -400, 430], [560, -400, 0], [560, 400, 0], [-560, 400, 430])} fill="url(#sl)" />
      {seq(3).map((k) => <path key={k} d={poly(seq(60).map((i) => { const x = -520 + i * 17.6, y = 165 + k * 26 + 40 * Math.sin(i * 0.28 + k * 0.5); return ISO(x, y, SL(x)); }), false)} stroke="#b5cfe6" strokeWidth={4} fill="none" />)}{seq(8).map((i) => { const x = -460 + i * 120, y = i % 2 ? 240 : 130, p = ISO(x, y, SL(x)), f = 5 * wave(t, 3, i * 0.2); return <g key={i} transform={`translate(${p[0]} ${p[1]})`}><path d="M0 0V-46" stroke="#4a5568" strokeWidth={3.4} /><path d={`M0 -46Q14 ${-46 + f} 28 ${-40}V-24Q14 ${-28 + f} 0 -26Z`} fill={i % 2 ? '#e8514a' : '#3f7fc0'} /></g>; })}
      {TRE.filter((q) => q.y < -100).map((q, i) => <Pine key={i} {...q} w={1.4 * wave(t, 2, q.k)} />)}
      {Hut(-500, 0)}{[-293.3, 0, 293.3].map(Tw)}<path d={cab(-20)} stroke="#33405a" strokeWidth={3.4} fill="none" />{ch.filter((c) => c.y <= 10).map((c, i) => Ch(c.x, c.y, i))}<path d={cab(40)} stroke="#33405a" strokeWidth={3.4} fill="none" />{ch.filter((c) => c.y > 10).map((c, i) => Ch(c.x, c.y, i + 30))}{Hut(500, 1)}
      {TRE.filter((q) => q.y >= -100).map((q, i) => <Pine key={i} {...q} w={1.4 * wave(t, 2, q.k)} />)}</g><Snow t={t} n={110} s={4} r={[2, 6]} />
    </Svg>
  );
};
