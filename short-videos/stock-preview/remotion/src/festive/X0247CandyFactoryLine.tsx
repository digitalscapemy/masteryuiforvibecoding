import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
/** Peralihan licin 0..1 dari a ke b. */
const seg = (t: number, a: number, b: number) => { const k = cl((t - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Naik a..b, tahan, turun c..d. */
const win = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const rot = (a: number, x = 0, y = 0) => `rotate(${a.toFixed(2)} ${x} ${y})`;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;

const I = (x: number, y: number, z: number) => [960 + (x - y) * 0.866, 700 + (x + y) * 0.5 - z];
const Bx: React.FC<{x: number; y: number; z: number; a: number; b: number; h: number; c: string[]}> = ({x, y, z, a, b, h, c}) => <g><path d={P([I(x, y + b, z), I(x + a, y + b, z), I(x + a, y + b, z + h), I(x, y + b, z + h)])} fill={c[1]} /><path d={P([I(x + a, y, z), I(x + a, y + b, z), I(x + a, y + b, z + h), I(x + a, y, z + h)])} fill={c[2]} /><path d={P([I(x, y, z + h), I(x + a, y, z + h), I(x + a, y + b, z + h), I(x, y + b, z + h)])} fill={c[0]} /></g>;
/** kilang gula-gula dengan tali sawat | corong mengisi, sudu memutar, gula bergerak | kilang mini | isometrik | isometrik mekanikal | merah jambu, teal | atas */
export const X0247CandyFactoryLine: React.FC = () => {
  const t = useT();
  const X0 = -820, L = 1640, n = 10, st = L / n, cc = ['#ff5f8f', '#ffc53d', '#4fc3b0', '#8f7bf0', '#ff8f4a'], M = [-492, 0, 492], mv = fr(t * n), stp = seg(mv, 0.25, 0.95), pr = pulse(mv, 0.02, 0.14) + pulse(mv, 1.02, 0.14), k5 = Math.floor(t * n);
  const Jar = ({i}: {i: number}) => { const x = X0 - st + (i + stp) * st, lv = M.filter((m) => x > m + 20).length, idx = ((k5 - i) % 5 + 5) % 5, p = I(x, 0, 62); const f = lv * 26; return <g transform={tr(p[0], p[1], Math.max(0.001, seg(x, X0 - 120, X0 - 10)))}><ellipse cy={4} rx={46} ry={22} fill="#7c2a5c" opacity={0.3} />{lv > 0 && <><path d={`M-38 ${-f}V-6Q0 22 38 -6V${-f}Z`} fill={cc[idx]} /><ellipse cy={-f} rx={38} ry={17} fill={cc[idx]} />{N(7).map((k) => <circle key={k} cx={-26 + (k % 4) * 17} cy={-f - 4 + Math.floor(k / 4) * 11} r={10} fill={cc[(idx + k) % 5]} stroke="#fff" strokeWidth={2} />)}</>}<path d="M-42 -96V-4Q0 26 42 -4V-96Z" fill="#e5fbff" opacity={0.38} /><ellipse cy={-96} rx={42} ry={19} fill="#fff" opacity={0.45} /><path d="M-30 -84V-10" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.8} />{x > 560 && <g><path d="M-44 -98V-114Q0 -90 44 -114V-98Q0 -70 -44 -98Z" fill="#d8447a" /><ellipse cy={-114} rx={44} ry={20} fill="#ff7fab" /></g>}</g>; };
  return <Sv bg="#ffd3df"><defs><R id="b" x={0.5} y={0.6} r={0.8} s="0 #fff0f4, .6 #ffd3df, 1 #f5a5be" /></defs><rect width={W} height={H} fill="url(#b)" /><path d={P([I(-1000, -420, 0), I(1000, -420, 0), I(1000, 420, 0), I(-1000, 420, 0)])} fill="#8fdccf" /><path d={N(11).map((i) => `M${I(-1000 + i * 200, -420, 0).join(' ')}L${I(-1000 + i * 200, 420, 0).join(' ')}`).join('') + N(5).map((i) => `M${I(-1000, -420 + i * 210, 0).join(' ')}L${I(1000, -420 + i * 210, 0).join(' ')}`).join('')} stroke="#b9efe5" strokeWidth={4} />
    {M.map((m, i) => <g key={i}><Bx x={m - 70} y={-230} z={0} a={140} b={120} h={330} c={['#ffb0c8', '#f27ba0', '#d9557f']} /><Bx x={m - 50} y={-250} z={330} a={100} b={250} h={36} c={['#4fc3b0', '#2f9c8c', '#237e72']} />{(() => { const p = I(m + 80, -170, 210); return <g transform={`translate(${p[0]} ${p[1]}) scale(.866 1)`}><circle r={40} fill="#fff" /><path d="M0 0L0 -28" stroke="#d9557f" strokeWidth={7} strokeLinecap="round" transform={rot(360 * t * (i + 2))} /><circle r={6} fill="#d9557f" /></g>; })()}</g>)}
    <Bx x={X0 - 60} y={-60} z={0} a={L + 120} b={120} h={50} c={['#5a3d73', '#8f6bb0', '#6b4a8c']} />{N(28).map((i) => { const x = X0 - 60 + ((i + fr(t * n * 2)) / 28) * (L + 120); return <path key={i} d={`M${I(x, -60, 51).join(' ')}L${I(x, 60, 51).join(' ')}`} stroke="#7d5c9c" strokeWidth={7} />; })}{N(12).map((i) => { const p = I(X0 + i * 149, 60, 24); return <g key={i} transform={`translate(${p[0]} ${p[1]}) ${rot(360 * t * 8)}`}><circle r={15} fill="#ffc53d" /><path d="M-9 0H9" stroke="#8f5a00" strokeWidth={5} /></g>; })}
    {N(n + 4).map((i) => <Jar key={i} i={i} />)}
    {M.map((m, i) => { const p = I(m, 0, 0), y = p[1] - 330; return <g key={i} transform={`translate(${p[0]} ${y + 24 * pr})`}><path d="M-84 -130Q-84 -40 -22 10V54H22V10Q84 -40 84 -130Z" fill={['#ff5f8f', '#ffc53d', '#8f7bf0'][i]} /><path d="M20 54H22V10Q84 -40 84 -130H40Q40 -40 20 10Z" fill="#000" opacity={0.15} /><ellipse cy={-130} rx={84} ry={38} fill="#fff" />{N(12).map((k) => <circle key={k} cx={58 * Math.cos(k * 2.4 + TAU * t) * Math.sqrt((k + 1) / 12)} cy={-134 + 24 * Math.sin(k * 2.4 + TAU * t) * Math.sqrt((k + 1) / 12)} r={13} fill={cc[(k + i) % 5]} />)}<path d="M-58 -100Q-54 -40 -16 -6" stroke="#fff" strokeWidth={9} opacity={0.5} fill="none" strokeLinecap="round" />{N(4).map((k) => { const u = fr(mv * 2 + k / 4); return <circle key={k} cx={(k - 1.5) * 9} cy={60 + u * 130} r={9} fill={cc[(k + i) % 5]} opacity={win(mv, 0.01, 0.06, 0.16, 0.24)} />; })}</g>; })}
  </Sv>;
};
