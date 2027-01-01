import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
/** Peralihan licin 0..1 dari a ke b. */
const seg = (t: number, a: number, b: number) => { const k = cl((t - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Naik a..b, tahan, turun c..d. */
const win = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
/** Lengkung licin Catmull-Rom melalui titik. */
const S = (p: number[][], z = true) => { const n = p.length, g = (i: number) => (z ? p[(i + n) % n] : p[cl(i, 0, n - 1)]); let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return d + (z ? 'Z' : ''); };
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v menegak; d = "x1 y1 x2 y2". */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string; u?: boolean}> = ({id, s, v, d, u}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;

const fill = (x: number, y: number, a: number, b: number, c: string[], sd: number, an = 0.5) => rnd(sd, Math.round((a * b) / 150), 4).map((q, i) => { const r = Math.sqrt(q[0]), w = q[1] * TAU, px = x + a * r * Math.cos(w), py = y + b * r * Math.sin(w), l = 15 + q[2] * 9, d = an + (q[3] - 0.5) * 0.5; return <path key={i} d={`M${(px - l * Math.cos(d)).toFixed(1)} ${(py - l * Math.sin(d)).toFixed(1)}L${(px + l * Math.cos(d)).toFixed(1)} ${(py + l * Math.sin(d)).toFixed(1)}`} stroke={c[i % c.length]} />; });
const Sol: React.FC<{x: number; y: number; a: number; b: number; c: string[]; s: number; an?: number}> = React.memo(({x, y, a, b, c, s, an}) => <g><ellipse cx={x + 6} cy={y + 9} rx={a + 12} ry={b + 12} fill="#6b5a40" opacity={0.25} /><ellipse cx={x} cy={y} rx={a + 6} ry={b + 6} fill={c[0]} /><g strokeWidth={7} strokeLinecap="round">{fill(x, y, a, b, c, s, an)}</g></g>);
/** beruang kain dijahit | benang menjahit dada, tampal hati | meja jahit | depan | sulaman benang | coklat, merah | kiri */
export const X0264TeddyStitching: React.FC = () => {
  const t = useT();
  const cx = 1290, B = ['#a8672f', '#b9783c', '#c98c4e', '#9a5a26'], Lg = ['#e6bd88', '#f0cfa0', '#dcae74'], n = 22, hp = (u: number) => { const a = u * TAU; return [cx + 92 * (Math.sin(a) ** 3), 690 - 5.9 * (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a))]; };
  const pr = win(t, 0.04, 0.72, 0.9, 0.985), on = Math.floor(pr * n + 0.001), f = pr * n - on, P0 = hp(Math.min(on, n) / n), P1 = hp(Math.min(on + 1, n) / n), lift = Math.sin(f * Math.PI), nx = lp(P0[0], P1[0], f) + 40 * lift, ny = lp(P0[1], P1[1], f) - 60 * lift;
  const bg = rnd(1, 1, 1) && <g><path d={N(97).map((i) => `M${i * 20} 0V1080`).join('')} stroke="#dccfb4" strokeWidth={5} /><path d={N(55).map((i) => `M0 ${i * 20}H1920`).join('')} stroke="#efe5cf" strokeWidth={5} opacity={0.7} /></g>;
  return <Sv bg="#e8dcc3"><defs><R id="v" x={0.6} y={0.5} r={0.8} s="0 #fff6e0 .5, .6 #fff6e0 0, 1 #7a6338 .45" /><G id="nd" s="0 #8a949c, .5 #ffffff, 1 #7a858e" /></defs>{bg}<rect width={W} height={H} fill="url(#v)" />
    <Sol x={cx - 150} y={930} a={92} b={74} c={B} s={11} /><Sol x={cx + 150} y={930} a={92} b={74} c={B} s={12} an={2.6} /><Sol x={cx - 160} y={940} a={48} b={38} c={Lg} s={13} /><Sol x={cx + 160} y={940} a={48} b={38} c={Lg} s={14} />
    <Sol x={cx - 205} y={680} a={62} b={104} c={B} s={21} an={1.1} /><Sol x={cx + 205} y={680} a={62} b={104} c={B} s={22} an={2} /><Sol x={cx} y={740} a={176} b={186} c={B} s={23} an={1.5} /><Sol x={cx} y={744} a={122} b={136} c={Lg} s={24} an={0.1} />
    <Sol x={cx} y={552} a={96} b={50} c={B} s={25} an={0.2} />
    <Sol x={cx - 138} y={210} a={62} b={60} c={B} s={31} /><Sol x={cx + 138} y={210} a={62} b={60} c={B} s={32} an={2.6} /><Sol x={cx - 138} y={214} a={32} b={30} c={Lg} s={33} /><Sol x={cx + 138} y={214} a={32} b={30} c={Lg} s={34} /><Sol x={cx} y={360} a={186} b={164} c={B} s={35} an={0} /><Sol x={cx} y={414} a={84} b={66} c={Lg} s={36} an={0.1} />
    <ellipse cx={cx} cy={384} rx={30} ry={21} fill="#3a1d12" /><g stroke="#5a3020" strokeWidth={6} strokeLinecap="round">{N(6).map((i) => <path key={i} d={`M${cx - 24 + i * 9} ${374}v20`} />)}</g>{[-76, 76].map((x) => <g key={x}><circle cx={cx + x} cy={334} r={22} fill="#241008" /><circle cx={cx + x - 7} cy={327} r={6} fill="#fff" /></g>)}<path d={`M${cx} 406V428M${cx - 34} 432Q${cx - 16} 450 ${cx} 428Q${cx + 16} 450 ${cx + 34} 432`} stroke="#3a1d12" strokeWidth={8} fill="none" strokeLinecap="round" strokeDasharray="14 5" />
    <path d={S(N(40).map((i) => hp(i / 40)))} fill="#e2354a" opacity={0.16 + 0.84 * seg(pr, 0.1, 0.95)} /><g strokeWidth={7} strokeLinecap="round" opacity={seg(pr, 0.1, 0.95)}>{fill(cx, 680, 54, 50, ['#f25a68', '#d42a40'], 41, 0.8)}</g>
    {N(n).map((i) => { if (i >= on) return null; const a = hp(i / n), b = hp((i + 0.62) / n); return <g key={i} strokeLinecap="round"><path d={`M${a[0] + 2} ${a[1] + 4}L${b[0] + 2} ${b[1] + 4}`} stroke="#6b1420" strokeWidth={12} opacity={0.35} /><path d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`} stroke="#fff3e6" strokeWidth={10} /></g>; })}
    <path d={`M${P0[0]} ${P0[1]}Q${nx + 60} ${ny + 90} ${nx + 104} ${ny - 100}T${nx + 330} ${ny - 40 + 20 * wave(t, 2)}T1960 ${560 + 20 * wave(t, 1)}`} stroke="#c4bba8" strokeWidth={7} fill="none" opacity={0.5} transform="translate(5 9)" /><path d={`M${P0[0]} ${P0[1]}Q${nx + 60} ${ny + 90} ${nx + 104} ${ny - 100}T${nx + 330} ${ny - 40 + 20 * wave(t, 2)}T1960 ${560 + 20 * wave(t, 1)}`} stroke="#fff3e6" strokeWidth={6} fill="none" />
    <g transform={`translate(${nx} ${ny}) rotate(46)`}><path d="M0 0L-9 -40V-146Q0 -166 9 -146V-40Z" fill="url(#nd)" stroke="#5f6a72" strokeWidth={2} /><ellipse cy={-142} rx={3} ry={11} fill="#4a4038" /></g>
  </Sv>;
};
