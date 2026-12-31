import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Balai cerap low-poly isometrik: kubah bersegi berputar, celah membuka dan teleskop muncul mengimbas langit. */
const CX = 720, CY = 560, ISO = 0.5;
type V = [number, number, number];
const P = ([x, y, z]: V) => [CX + x, CY + y * ISO - z * 0.88];
const poly = (vs: V[]) => 'M' + vs.map((v) => P(v).map((q) => q.toFixed(1)).join(' ')).join('L') + 'Z';
const LIGHT = [-0.6, 0.35, 0.72];
const shade = (vs: V[], base: number[], amb = 0.35) => { const a = vs[0], b = vs[1], c = vs[2], u = b.map((q, i) => q - a[i]), v = c.map((q, i) => q - a[i]); let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; const m = Math.hypot(...n) || 1; n = n.map((q) => q / m); if (n[1] * 0.85 + n[2] * 0.5 < 0) n = n.map((q) => -q); const l = amb + (1 - amb) * Math.max(0, n[0] * LIGHT[0] + n[1] * LIGHT[1] + n[2] * LIGHT[2]); return `rgb(${base.map((q) => Math.round(Math.min(255, q * l))).join()})`; };
const front = (vs: V[]) => { const s = vs.map(P); let a = 0; s.forEach((p, i) => { const q = s[(i + 1) % s.length]; a += p[0] * q[1] - q[0] * p[1]; }); return a > 0; };
const sm = (x: number) => { const c = Math.min(1, Math.max(0, x)); return c * c * (3 - 2 * c); };
const r = mulberry32(64);
// pulau batu
const NR = 18, RIM = Array.from({length: NR}, (_, i) => { const a = (i / NR) * TAU, q = 440 + r() * 70; return {a, q, d: 90 + r() * 60}; });
const TREES = Array.from({length: 17}, () => { const a = r() * TAU, q = 285 + r() * 125; return {x: q * Math.cos(a), y: q * Math.sin(a), h: 60 + r() * 60, p: r(), c: r()}; }).filter((q) => !(Math.abs(q.x) < 90 && q.y > 0)).sort((a, b) => a.y - b.y);
const STARS = Array.from({length: 140}, () => ({x: r() * W, y: r() * H, s: 1 + r() * 2.6, p: r(), k: 1 + Math.floor(r() * 3)}));

export const M262ObservatoryDome: React.FC = () => {
  const t = useT();
  const rot = 0.95 + 0.75 * Math.sin(TAU * t - 1.2), open = sm((t - 0.05) / 0.18) * (1 - sm((t - 0.76) / 0.18)), RD = 190, BZ = 170;
  const N = 24, M = 6, faces: {z: number; el: React.ReactNode}[] = [];
  const pt = (i: number, j: number, k = 1): V => { const a = rot + (i / N) * TAU, e = (j / M) * (Math.PI / 2); return [RD * k * Math.cos(e) * Math.cos(a), RD * k * Math.cos(e) * Math.sin(a), BZ + RD * 1.04 * k * Math.sin(e)]; };
  for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) {
    const slit = i === 0 || i === N - 1; if (slit && j < M) continue;
    const vs = [pt(i, j), pt(i + 1, j), pt(i + 1, j + 1), pt(i, j + 1)], f = front(j === M - 1 ? vs.slice(0, 3) : vs), z = vs[0][1] + vs[1][1];
    faces.push({z: f ? z + 1000 : z - 1000, el: <path key={`${i}-${j}`} d={poly(vs)} fill={f ? shade(vs, i % 2 ? [255, 214, 188] : [246, 190, 168]) : '#2a1c4a'} stroke={f ? shade(vs, [255, 214, 188]) : '#2a1c4a'} strokeWidth={1} />});
  }
  // daun pintu celah: dua helai menggelongsor ke sisi
  const door = (s: number) => Array.from({length: M}, (_, j) => { const o = s * open * 1.02, q = (d: number, jj: number) => pt(d, jj, 1.025); const vs = s > 0 ? [q(o, j), q(o + 1, j), q(o + 1, j + 1), q(o, j + 1)] : [q(o - 1, j), q(o, j), q(o, j + 1), q(o - 1, j + 1)]; return {vs, f: front(vs)}; }).filter((q) => q.f).map((q, k) => <path key={`${s}${k}`} d={poly(q.vs)} fill={shade(q.vs, [92, 176, 186])} stroke={shade(q.vs, [92, 176, 186])} />);
  // teleskop
  const el = 0.75 + 0.12 * wave(t, 1, 0.3), len = 120 + 150 * open, dir: V = [Math.cos(el) * Math.cos(rot), Math.cos(el) * Math.sin(rot), Math.sin(el)], tb = (l: number): V => [dir[0] * l, dir[1] * l, BZ + 30 + dir[2] * l];
  const [a, b, c] = [P(tb(20)), P(tb(len * 0.72)), P(tb(len))], ang = Math.atan2(c[1] - a[1], c[0] - a[0]), nx = -Math.sin(ang), ny = Math.cos(ang), tube = (p: number[], q: number[], w: number, w2: number) => `M${p[0] + nx * w} ${p[1] + ny * w}L${q[0] + nx * w2} ${q[1] + ny * w2}L${q[0] - nx * w2} ${q[1] - ny * w2}L${p[0] - nx * w} ${p[1] - ny * w}Z`;
  const wallN = 12, wall = Array.from({length: wallN}, (_, i) => { const A = (i / wallN) * TAU, B = ((i + 1) / wallN) * TAU, q = 206, vs: V[] = [[q * Math.cos(A), q * Math.sin(A), BZ], [q * Math.cos(B), q * Math.sin(B), BZ], [q * Math.cos(B) * 1.04, q * Math.sin(B) * 1.04, 0], [q * Math.cos(A) * 1.04, q * Math.sin(A) * 1.04, 0]]; return {vs, i, m: (A + B) / 2}; }).filter((w) => Math.sin(w.m) > -0.05);
  const beam = open;
  const back = faces.filter((f) => f.z < 0).sort((p, q) => p.z - q.z), fr = faces.filter((f) => f.z > 0).sort((p, q) => p.z - q.z), facing = Math.sin(rot) > -0.2;
  return (
    <AbsoluteFill style={{background: '#1a1a4a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#171a4d" /><stop offset="0.55" stopColor="#3a2f7a" /><stop offset="1" stopColor="#c56f8a" /></linearGradient>
          <linearGradient id="bm" gradientUnits="userSpaceOnUse" x1={c[0]} y1={c[1]} x2={c[0] + Math.cos(ang) * 900} y2={c[1] + Math.sin(ang) * 900}><stop offset="0" stopColor="#fff1c4" stopOpacity="0.55" /><stop offset="1" stopColor="#fff1c4" stopOpacity="0" /></linearGradient>
          <radialGradient id="g"><stop offset="0" stopColor="#ffcf8a" stopOpacity="0.7" /><stop offset="1" stopColor="#ffcf8a" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {STARS.map((s, i) => <path key={i} d={`M${s.x} ${s.y - s.s * 2}l${s.s} ${s.s * 2}l${-s.s} ${s.s * 2}l${-s.s} ${-s.s * 2}Z`} fill="#fff3dc" opacity={0.4 + 0.4 * wave(t, s.k, s.p)} />)}
        <g transform={`translate(${-CX * 0.2} ${-CY * 0.18 + wave(t, 1) * 8}) scale(1.2)`}>
          {/* pulau batu terapung */}
          {RIM.map((q, i) => { const n = RIM[(i + 1) % NR], A: V = [q.q * Math.cos(q.a), q.q * Math.sin(q.a), 0], B: V = [n.q * Math.cos(n.a), n.q * Math.sin(n.a), 0], C: V = [n.q * 0.8 * Math.cos(n.a), n.q * 0.8 * Math.sin(n.a), -n.d], D: V = [q.q * 0.8 * Math.cos(q.a), q.q * 0.8 * Math.sin(q.a), -q.d], E: V = [30, 40, -350]; return Math.sin((q.a + n.a) / 2) > -0.25 || true ? <g key={i}><path d={poly([A, B, C])} fill={shade([A, B, C], [150, 100, 140])} /><path d={poly([A, C, D])} fill={shade([A, C, D], [138, 90, 132])} /><path d={poly([D, C, E])} fill={shade([D, C, E], [112, 74, 124])} /></g> : null; })}
          {RIM.map((q, i) => { const n = RIM[(i + 1) % NR], A: V = [q.q * Math.cos(q.a), q.q * Math.sin(q.a), 0], B: V = [n.q * Math.cos(n.a), n.q * Math.sin(n.a), 0]; return <path key={i} d={poly([[0, 0, 6], A, B])} fill={['#4f8a7e', '#5b9a88', '#467c76'][i % 3]} />; })}
          <path d={poly([[-52, 200, 6], [52, 200, 6], [86, 480, 2], [-70, 480, 2]])} fill="#e0b79b" />{[0, 1, 2, 3].map((i) => <path key={i} d={poly([[-54 - i * 5, 236 + i * 62, 7], [58 + i * 7, 236 + i * 62, 7], [59 + i * 7, 244 + i * 62, 7], [-55 - i * 5, 244 + i * 62, 7]])} fill="#b98873" />)}
          <ellipse cx={CX + 60} cy={CY + 24} rx={270} ry={124} fill="#1d2a52" opacity={0.4} />
          {TREES.filter((q) => q.y < 60).map((q, i) => <Tree key={i} q={q} t={t} />)}
          {/* dinding */}
          {wall.map((w) => { const col = shade([w.vs[0], w.vs[1], w.vs[2]], [250, 226, 206], 0.42), A = P(w.vs[0]), B = P(w.vs[1]), C = P(w.vs[2]), D = P(w.vs[3]), at = (u: number, v: number) => [A[0] + (B[0] - A[0]) * u + (D[0] - A[0]) * v, A[1] + (B[1] - A[1]) * u + (D[1] - A[1]) * v].map((k) => k.toFixed(1)).join(' '); const on = 0.8 + 0.2 * wave(t, 2, w.i * 0.3), dr = w.i === 2 || w.i === 3; return <g key={w.i}><path d={poly(w.vs)} fill={col} stroke={col} /><path d={`M${at(0, 0.02)}L${at(1, 0.02)}L${at(1, 0.14)}L${at(0, 0.14)}Z`} fill="#2d7f88" /><path d={`M${at(0.24, dr ? 1 : 0.76)}L${at(0.24, 0.46)}L${at(0.5, 0.28)}L${at(0.76, 0.46)}L${at(0.76, dr ? 1 : 0.76)}Z`} fill="#ffcf82" opacity={on} /><path d={`M${at(0.5, 0.28)}L${at(0.5, dr ? 1 : 0.76)}`} stroke="#8a4b50" strokeWidth={3} /></g>; })}
          <circle cx={CX} cy={CY + 90} r={210} fill="url(#g)" opacity={0.5} />
          {back.map((f) => f.el)}{!facing && <Scope />}
          <ellipse cx={P([0, 0, BZ])[0]} cy={P([0, 0, BZ])[1]} rx={RD - 6} ry={(RD - 6) * ISO} fill="#ffb770" opacity={0.35 * open} />
          {facing ? <><path d={tube(a, b, 26, 24)} fill="#c9893c" />{fr.map((f) => f.el)}<Scope /></> : fr.map((f) => f.el)}
          {door(1)}{door(-1)}
          {open > 0.02 && facing && <path d={tube(P(tb(len * 0.8)), P(tb(len * 1.0)), 22, 26)} fill="#ffe2a0" opacity={open} />}
          <circle cx={P([0, 0, BZ + RD * 1.06])[0]} cy={P([0, 0, BZ + RD * 1.06])[1]} r={9} fill="#ffe2a0" />
          {TREES.filter((q) => q.y >= 60).map((q, i) => <Tree key={i} q={q} t={t} />)}
        </g>
      </svg>
    </AbsoluteFill>
  );
  function Scope() { return <g opacity={open > 0.01 ? 1 : 0}><path d={tube(c, [c[0] + Math.cos(ang) * 900, c[1] + Math.sin(ang) * 900], 20, 120)} fill="url(#bm)" opacity={beam} /><path d={tube(a, b, 26, 24)} fill="#c9893c" /><path d={tube(a, b, 26, 8)} fill="#f3c878" opacity={0.5} /><path d={tube(b, c, 30, 32)} fill="#e3a94f" /><path d={tube(b, c, 30, 6)} fill="#ffe2a0" opacity={0.6} /></g>; }
};
const Tree: React.FC<{q: {x: number; y: number; h: number; p: number; c: number}; t: number}> = ({q, t}) => {
  const [x, y] = P([q.x, q.y, 4]), s = wave(t, 1, q.p) * 3, h = q.h;
  return <g transform={`translate(${x} ${y})`}><ellipse cx={14} cy={3} rx={30} ry={10} fill="#1d2a52" opacity={0.35} /><rect x={-4} y={-16} width={8} height={18} fill="#6b3f4a" />{[0, 1, 2].map((i) => { const w = (30 - i * 7) * (h / 90), b = -12 - i * h * 0.3, tp = b - h * 0.5; return <g key={i} transform={`translate(${s * i * 0.4} 0)`}><path d={`M${-w} ${b}L0 ${b + 7}L0 ${tp}Z`} fill={q.c > 0.5 ? '#7cc0a0' : '#8fd0a8'} /><path d={`M${w} ${b}L0 ${b + 7}L0 ${tp}Z`} fill={q.c > 0.5 ? '#2f7a78' : '#3a8a80'} /></g>; })}</g>;
};
