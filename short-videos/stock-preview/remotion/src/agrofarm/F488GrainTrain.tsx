import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Diorama low-poly: kereta api gerabak bijirin mengelilingi bukit, silo dan ladang gandum, satu pusingan setiap loop. */
type V = [number, number, number];
const OX = 1080, OY = 600, P = (x: number, y: number, z = 0): [number, number] => [OX + (x - y) * 0.866, OY + (x + y) * 0.5 - z];
const pg = (a: V[]) => 'M' + a.map((v) => P(...v).map((q) => q.toFixed(1)).join(' ')).join('L') + 'Z';
const hex = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const sh = (c: string, k: number) => { const t = k > 1 ? [255, 246, 214] : [34, 40, 84], m = k > 1 ? Math.min(0.6, k - 1) : 1 - k; return `rgb(${hex(c).map((v, i) => Math.round(v + (t[i] - v) * m)).join(',')})`; };
const lit = (nx: number, ny: number, nz: number) => 0.66 + 0.5 * (nx * -0.35 + ny * 0.42 + nz * 0.84); // cahaya dari kiri atas
const face = (a: V[], c: string, key: React.Key) => { const [p, q, r] = a, u = [q[0] - p[0], q[1] - p[1], q[2] - p[2]], v = [r[0] - p[0], r[1] - p[1], r[2] - p[2]]; let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; const l = Math.hypot(n[0], n[1], n[2]) || 1; n = n.map((k) => k / l); if (n[2] < -0.001) n = n.map((k) => -k); const f = sh(c, lit(n[0], n[1], n[2])); return <path key={key} d={pg(a)} fill={f} stroke={f} strokeWidth={1.2} strokeLinejoin="round" />; };
const Box: React.FC<{x: number; y: number; z: number; a: number; l: number; w: number; h: number; c: string; tc?: string; tp?: number}> = ({x, y, z, a, l, w, h, c, tc, tp = 1}) => {
  const ca = Math.cos(a), sa = Math.sin(a), pt = (i: number, j: number, k: number): V => { const s = k ? tp : 1; return [x + ca * i * l * s / 2 - sa * j * w * s / 2, y + sa * i * l * s / 2 + ca * j * w * s / 2, z + k * h]; };
  const side = ([[1, 0, ca, sa], [-1, 0, -ca, -sa], [0, 1, -sa, ca], [0, -1, sa, -ca]] as const).filter((s) => s[2] + s[3] > 0.001).sort((p, q) => p[2] + p[3] - q[2] - q[3]);
  return <g>{side.map(([i, j, nx, ny], k) => { const f = sh(c, lit(nx, ny, 0.12)); const q: V[] = i ? [pt(i, -1, 0), pt(i, 1, 0), pt(i, 1, 1), pt(i, -1, 1)] : [pt(-1, j, 0), pt(1, j, 0), pt(1, j, 1), pt(-1, j, 1)]; return <path key={k} d={pg(q)} fill={f} />; })}<path d={pg([pt(-1, -1, 1), pt(1, -1, 1), pt(1, 1, 1), pt(-1, 1, 1)])} fill={sh(tc ?? c, 1.14)} /></g>;
};
const Cone: React.FC<{x: number; y: number; z?: number; r: number; h: number; c: string; n?: number; r2?: number; o?: number}> = ({x, y, z = 0, r, h, c, n = 7, r2 = 0, o = 0}) => { const f = Array.from({length: n}, (_, i) => { const a = (i / n) * TAU + o, b = ((i + 1) / n) * TAU + o; return {a: (a + b) / 2, q: [[x + Math.cos(a) * r, y + Math.sin(a) * r, z], [x + Math.cos(b) * r, y + Math.sin(b) * r, z], [x + Math.cos(b) * r2, y + Math.sin(b) * r2, z + h], [x + Math.cos(a) * r2, y + Math.sin(a) * r2, z + h]] as V[]}; }).sort((p, q) => Math.cos(p.a) + Math.sin(p.a) - Math.cos(q.a) - Math.sin(q.a)); return <g>{f.map((s, i) => face(s.q, c, i))}{r2 > 0 && <path d={pg(Array.from({length: n}, (_, i) => [x + Math.cos((i / n) * TAU + o) * r2, y + Math.sin((i / n) * TAU + o) * r2, z + h] as V))} fill={sh(c, 1.16)} />}</g>; };
const R = 470, IS = 640;
const TREES = (() => { const r = mulberry32(48), o: {x: number; y: number; s: number; c: string}[] = []; let i = 0; while (o.length < 40 && i++ < 900) { const a = r() * TAU, q = r() * 610, x = Math.cos(a) * q, y = Math.sin(a) * q; if (Math.abs(q - R) < 62 || q > 606 || (q < 400 && (x + y > -60 || q < 230)) || o.some((k) => Math.hypot(k.x - x, k.y - y) < 44)) continue; o.push({x, y, s: 0.75 + r() * 0.6, c: ['#3f9a5c', '#57b368', '#2f7f58', '#e8953a'][Math.floor(r() * 4)]}); } return o; })();
const HILL = (() => { const r = mulberry32(5), rings = [[250, 0], [185, 90], [112, 176], [44, 238]], n = 10, p = rings.map(([q, z], k) => Array.from({length: n}, (_, i) => { const a = ((i + (k % 2) * 0.5) / n) * TAU, d = q * (0.9 + r() * 0.24); return [-110 + Math.cos(a) * d, -110 + Math.sin(a) * d, z + (k ? (r() - 0.5) * 32 : 0)] as V; })), f: {q: V[]; c: string; d: number}[] = []; for (let k = 0; k < 3; k++) for (let i = 0; i < n; i++) { const j = (i + 1) % n, A = p[k], B = p[k + 1], c = k === 2 ? '#f3f0e6' : k === 1 ? '#8f8aa0' : '#6fae62', add = (q: V[]) => f.push({q, c, d: q.reduce((s, v) => s + v[0] + v[1] + v[2] * 0.3, 0)}); if (k % 2) { add([A[i], A[j], B[i]]); add([A[i], B[i], B[(i + n - 1) % n]]); } else { add([A[i], A[j], B[i]]); add([A[j], B[j], B[i]]); } } const T: V = [-110, -110, 262]; for (let i = 0; i < n; i++) f.push({q: [p[3][i], p[3][(i + 1) % n], T], c: '#ffffff', d: 1e4}); return f.sort((a, b) => a.d - b.d); })();

export const F488GrainTrain: React.FC = () => {
  const t = useT(), th0 = TAU * t + 0.9, N = 6, gap = 0.232;
  const at = (th: number, r = R): V => [Math.cos(th) * r, Math.sin(th) * r, 0];
  const cars = Array.from({length: N}, (_, i) => { const th = th0 - i * gap - (i ? 0.02 : 0); return {i, th, p: at(th), a: th + Math.PI / 2, d: Math.cos(th) + Math.sin(th)}; }).sort((a, b) => a.d - b.d);
  const Car: React.FC<{c: (typeof cars)[number]}> = ({c}) => { const [x, y] = c.p, a = c.a, ca = Math.cos(a), sa = Math.sin(a), o = (l: number, w = 0): [number, number] => [x + ca * l - sa * w, y + sa * l + ca * w], bz = 14 + 1 * wave(t, 20, c.i * 0.3);
    const wh = (l: number, w: number) => { const [p, q] = o(l, w), s = P(p, q, 10); return <circle key={`${l}${w}`} cx={s[0]} cy={s[1]} r={9} fill="#2a2440" stroke="#8a86a6" strokeWidth={2} />; };
    const vis = -sa + ca > 0 ? 22 : -22;
    if (c.i === 0) { const s = o(34), cb = o(-26), nose = o(52); return <g>{[-34, -12, 14, 36].map((l) => wh(l, vis))}<Box x={x} y={y} z={bz} a={a} l={112} w={46} h={14} c="#3a3358" /><Box x={o(16)[0]} y={o(16)[1]} z={bz + 14} a={a} l={70} w={34} h={32} c="#e2523a" /><Box x={cb[0]} y={cb[1]} z={bz + 14} a={a} l={42} w={46} h={56} c="#e2523a" /><Box x={cb[0]} y={cb[1]} z={bz + 70} a={a} l={54} w={56} h={7} c="#3a3358" /><Cone x={s[0]} y={s[1]} z={bz + 46} r={8} r2={12} h={26} c="#3a3358" n={6} /><Box x={nose[0]} y={nose[1]} z={bz + 2} a={a} l={12} w={44} h={12} c="#ffc94a" /></g>; }
    return <g>{[-26, 26].map((l) => wh(l, vis))}<Box x={x} y={y} z={bz} a={a} l={92} w={44} h={9} c="#3a3358" /><Box x={x} y={y} z={bz + 9} a={a} l={74} w={34} h={34} c={c.i % 2 ? '#3f86b8' : '#f0a63a'} tp={1.24} /><Cone x={x} y={y} z={bz + 42} r={26} r2={0} h={20} c="#ffd45c" n={8} o={a} /></g>; };
  const back = cars.filter((c) => c.d < 0), front = cars.filter((c) => c.d >= 0);
  const smoke = Array.from({length: 11}, (_, i) => { const age = (i + ((t * 33) % 1)) / 11, th = th0 - age * 0.5 + 0.07, p = at(th), s = P(p[0], p[1], 104 + age * 120); return {s, age, d: Math.cos(th) + Math.sin(th)}; });
  const Sm: React.FC<{f: boolean}> = ({f}) => <g>{smoke.filter((q) => q.d >= 0 === f).map((q, i) => { const r = 9 + q.age * 34; return <path key={i} transform={`translate(${q.s[0]} ${q.s[1]}) rotate(${q.age * 90})`} d={`M${-r} 0L${-r * 0.6} ${-r * 0.8}L${r * 0.3} ${-r}L${r} ${-r * 0.2}L${r * 0.7} ${r * 0.7}L${-r * 0.4} ${r * 0.9}Z`} fill="#fff" opacity={0.85 * (1 - q.age)} />; })}</g>;
  const ring = (r: number) => pg(Array.from({length: 72}, (_, i) => [Math.cos((i / 72) * TAU) * r, Math.sin((i / 72) * TAU) * r, 0] as V));
  const objs: {d: number; e: React.ReactNode}[] = TREES.map((q, i) => ({d: q.x + q.y, e: <g key={`t${i}`} transform={`rotate(${1.1 * wave(t, 2, i * 0.13)} ${P(q.x, q.y)[0]} ${P(q.x, q.y)[1]})`}><Cone x={q.x} y={q.y} r={5} r2={4} h={16 * q.s} c="#7a5238" n={5} /><Cone x={q.x} y={q.y} z={12 * q.s} r={25 * q.s} h={44 * q.s} c={q.c} n={6} o={i} /><Cone x={q.x} y={q.y} z={36 * q.s} r={18 * q.s} h={40 * q.s} c={q.c} n={6} o={i + 0.5} /></g>}));
  const inner = objs.filter((o, i) => Math.hypot(TREES[i].x, TREES[i].y) < R), oB = objs.filter((o, i) => Math.hypot(TREES[i].x, TREES[i].y) > R && o.d < 0), oF = objs.filter((o, i) => Math.hypot(TREES[i].x, TREES[i].y) > R && o.d >= 0);
  const srt = (a: typeof objs) => a.slice().sort((p, q) => p.d - q.d).map((q) => q.e);
  return (
    <AbsoluteFill style={{background: '#ffe2b8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffeccd" /><stop offset="0.6" stopColor="#ffd2a0" /><stop offset="1" stopColor="#f5a97c" /></linearGradient><radialGradient id="s"><stop offset="0.4" stopColor="#8a4a5a" stopOpacity="0.45" /><stop offset="1" stopColor="#8a4a5a" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {[[230, 200, 1], [420, 420, 0.7], [1740, 130, 0.9]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + 34 * wave(t, 1, i * 0.3)} ${y}) scale(${s})`}><path d="M-120 20L-84 -22L-30 -14L10 -52L72 -34L120 14L80 34H-80Z" fill="#fff" opacity={0.9} /><path d="M-30 -14L10 -52L30 0L-10 34H-80L-120 20Z" fill="#fff6e6" /><path d="M72 -34L120 14L80 34H30L30 0Z" fill="#f7dcc4" /></g>)}
        <ellipse cx={OX + 10} cy={OY + 160} rx={860} ry={360} fill="url(#s)" />
        {/* pulau */}
        {Array.from({length: 18}, (_, i) => { const a = -Math.PI / 4 + (i / 18) * TAU, b = -Math.PI / 4 + ((i + 1) / 18) * TAU, m = (a + b) / 2; if (Math.cos(m) + Math.sin(m) < -0.1) return null; const q: V[] = [[Math.cos(a) * IS, Math.sin(a) * IS, 0], [Math.cos(b) * IS, Math.sin(b) * IS, 0], [Math.cos(b) * IS * 0.93, Math.sin(b) * IS * 0.93, -80 - (i % 3) * 14], [Math.cos(a) * IS * 0.93, Math.sin(a) * IS * 0.93, -80 - ((i + 2) % 3) * 14]]; return face(q, '#a8683f', i); })}
        <path d={pg(Array.from({length: 18}, (_, i) => [Math.cos(-Math.PI / 4 + (i / 18) * TAU) * IS, Math.sin(-Math.PI / 4 + (i / 18) * TAU) * IS, 0] as V))} fill="#8ccb6a" />
        {Array.from({length: 30}, (_, i) => { const a = i * 2.4, q = 60 + ((i * 97) % 520), x = Math.cos(a) * q, y = Math.sin(a) * q; return <path key={i} d={pg([[x - 60, y - 20, 0], [x + 50, y - 46, 0], [x + 30, y + 56, 0]])} fill={i % 2 ? '#9bd676' : '#7dbf60'} opacity={0.7} />; })}
        {/* petak gandum */}
        {[[60, 110, 250, 90], [60, 225, 200, 80], [200, -70, 150, 150]].map(([x, y, a, b], i) => <g key={i}><path d={pg([[x, y, 0], [x + a, y, 0], [x + a, y + b, 0], [x, y + b, 0]])} fill={['#f2c14a', '#e8a53a', '#d9d36a'][i]} />{Array.from({length: Math.floor(b / 17)}, (_, k) => <path key={k} d={`M${P(x + 5, y + 10 + k * 17).join(' ')}L${P(x + a - 5, y + 10 + k * 17).join(' ')}`} stroke={['#c98f22', '#b87820', '#a8a238'][i]} strokeWidth={5} strokeDasharray="8 5" strokeLinecap="round" />)}</g>)}
        {/* landasan */}
        <path d={ring(R + 34)} fill="none" stroke="#c9b08a" strokeWidth={0} /><path d={ring(R)} fill="none" stroke="#cbb591" strokeWidth={46} />{Array.from({length: 110}, (_, i) => { const a = (i / 110) * TAU; return <path key={i} d={`M${P(Math.cos(a) * (R - 26), Math.sin(a) * (R - 26)).join(' ')}L${P(Math.cos(a) * (R + 26), Math.sin(a) * (R + 26)).join(' ')}`} stroke="#7a5238" strokeWidth={7} />; })}{[-14, 14].map((d) => <path key={d} d={ring(R + d)} fill="none" stroke="#5d5878" strokeWidth={4.5} />)}
        {srt(oB)}{back.map((c) => <Car key={c.i} c={c} />)}<Sm f={false} />
        {srt(inner)}{HILL.map((f, i) => face(f.q, f.c, i))}
        {/* silo + kandang */}
        <Cone x={-70} y={150} r={40} r2={40} h={130} c="#e6e3ee" n={12} /><Cone x={-70} y={150} z={130} r={44} h={34} c="#e2523a" n={12} /><Cone x={-150} y={176} r={34} r2={34} h={100} c="#d3cfe0" n={12} /><Cone x={-150} y={176} z={100} r={38} h={28} c="#e2523a" n={12} />
        <Box x={-60} y={268} z={0} a={0} l={110} w={76} h={54} c="#d9483a" />{face([[-120, 225, 52], [0, 225, 52], [0, 268, 92], [-120, 268, 92]], '#6a5f8a', 'r1')}{face([[-120, 311, 52], [0, 311, 52], [0, 268, 92], [-120, 268, 92]], '#8d82ad', 'r2')}{face([[-5, 230, 54], [-5, 306, 54], [-5, 268, 88]], '#c23c30', 'r3')}<path d={pg([[-90, 306.5, 0], [-40, 306.5, 0], [-40, 306.5, 38], [-90, 306.5, 38]])} fill="#fff3dc" />
        {front.map((c) => <Car key={c.i} c={c} />)}<Sm f />{srt(oF)}
      </svg>
    </AbsoluteFill>
  );
};
