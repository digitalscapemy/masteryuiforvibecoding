import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Mikroskop medan gelap: nematod lutsinar meliuk antara butir mineral bercahaya, filem air bergerak ke kiri. */
const P = 2400;
const r = mulberry32(428);
const gr = (n: number, y0: number, y1: number, s0: number, s1: number) => Array.from({length: n}, (_, i) => { const k = 6 + Math.floor(r() * 4), pts = Array.from({length: k}, (_, j) => { const a = ((j + r() * 0.5) / k) * TAU; return [Math.cos(a) * (0.75 + r() * 0.35), Math.sin(a) * (0.7 + r() * 0.35)]; }), c = [(r() - 0.5) * 0.5, (r() - 0.5) * 0.5]; return {x: ((i + r() * 0.8) / n) * P, y: y0 + r() * (y1 - y0), s: s0 + r() * (s1 - s0), pts, c, h: Math.floor(r() * 3), a: r()}; });
const BACK = gr(16, 40, 1040, 40, 90), LOW = gr(13, 960, 1110, 110, 210), TOP = gr(12, -40, 70, 90, 170);
const HUE = [['#ffcf8a', '#c4702c'], ['#a9e4ff', '#2f7fb4'], ['#d9f7e4', '#3f9a86']];
const motes = Array.from({length: 150}, () => ({x: r() * P, y: r() * H, s: 0.8 + r() * 3, k: 1 + Math.floor(r() * 2), p: r(), l: 2 + Math.floor(r() * 2)}));
type Worm = {x: number; y: number; L: number; w: number; a: number; amp: number; k: number; f: number; hue: [string, string, string]; o: number; dir: number};
const WORMS: Worm[] = [
  {x: 980, y: 330, L: 560, w: 26, a: 10, amp: 46, k: 1.5, f: 5, hue: ['#6fa9cc', '#35607e', '#cfeeff'], o: 0.55, dir: 1},
  {x: 200, y: 640, L: 1120, w: 74, a: -6, amp: 112, k: 1.35, f: 4, hue: ['#ffe2ae', '#e29a4c', '#fffaf0'], o: 1, dir: 1},
  {x: 1330, y: 850, L: 420, w: 24, a: -14, amp: 40, k: 1.6, f: 6, hue: ['#a7f0d8', '#3a9c88', '#eafff7'], o: 0.75, dir: 1},
];

const Grain: React.FC<{g: ReturnType<typeof gr>[0]; o: number}> = ({g, o}) => {
  const d = 'M' + g.pts.map((p) => `${(p[0] * g.s).toFixed(1)} ${(p[1] * g.s).toFixed(1)}`).join('L') + 'Z', [a, b] = HUE[g.h];
  return <g transform={`translate(${g.x} ${g.y})`} opacity={o}><path d={d} fill={b} fillOpacity={0.12} stroke={b} strokeOpacity={0.35} strokeWidth={13} strokeLinejoin="round" /><path d={d} fill="#04070e" fillOpacity={0.55} stroke={a} strokeWidth={3.4} strokeLinejoin="round" />{g.pts.map((p, i) => { const q = g.pts[(i + 1) % g.pts.length]; return <path key={i} d={`M${p[0] * g.s} ${p[1] * g.s}L${q[0] * g.s} ${q[1] * g.s}L${g.c[0] * g.s} ${g.c[1] * g.s}Z`} fill={i % 3 === 0 ? a : b} fillOpacity={0.05 + 0.13 * ((i * 7) % 3)} stroke={a} strokeOpacity={0.28} strokeWidth={1.4} />; })}</g>;
};

export const F428NematodeGlide: React.FC = () => {
  const t = useT();
  const Strip: React.FC<{n: number; children: React.ReactNode}> = ({n, children}) => <g transform={`translate(${-((t * n * P) % P)} 0)`}><g>{children}</g><g transform={`translate(${P} 0)`}>{children}</g></g>;
  const worm = (w: Worm, i: number) => {
    const N = 90, c: [number, number][] = [], ang = (w.a * Math.PI) / 180;
    // u=0 ekor, 1 kepala; gelombang bergerak ke ekor semasa maju ke kanan
    for (let j = 0; j <= N; j++) { const u = j / N, ph = TAU * (w.k * u + w.f * t * w.dir + i * 0.3), am = w.amp * (0.55 + 0.45 * (1 - u)) , x = (u - 0) * w.L + 16 * Math.cos(ph * 2) * (w.amp / 110), y = am * Math.sin(ph) + 14 * wave(t, 1, i * 0.3); c.push([w.x + x * Math.cos(ang) - y * Math.sin(ang) + 24 * wave(t, 1, i * 0.21), w.y + x * Math.sin(ang) + y * Math.cos(ang)]); }
    const wd = (u: number) => (w.w / 2) * Math.min(1, (u / 0.42) ** 0.75) * (u > 0.8 ? Math.sqrt(Math.max(0, 1 - ((u - 0.8) / 0.2) ** 2 * 0.86)) : 1);
    const off = (k: number, a = 0, b = N) => { const o: string[] = []; for (let j = a; j <= b; j++) { const p = c[Math.max(0, j - 1)], q = c[Math.min(N, j + 1)], l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, m = wd(j / N) * k; o.push(`${(c[j][0] - ((q[1] - p[1]) / l) * m).toFixed(1)} ${(c[j][1] + ((q[0] - p[0]) / l) * m).toFixed(1)}`); } return o; };
    const body = (k: number, a = 0, b = N) => 'M' + off(k, a, b).join('L') + 'L' + off(-k, a, b).reverse().join('L') + 'Z';
    const at = (u: number, k = 0): [number, number] => { const j = Math.round(u * N), p = c[Math.max(0, j - 1)], q = c[Math.min(N, j + 1)], l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, m = wd(u) * k; return [c[j][0] - ((q[1] - p[1]) / l) * m, c[j][1] + ((q[0] - p[0]) / l) * m]; };
    const g = mulberry32(i + 5), W0 = w.w;
    return (
      <g key={i} opacity={w.o}>
        <path d={body(1)} fill={w.hue[1]} stroke={w.hue[1]} strokeWidth={W0 * 0.9} strokeOpacity={0.09} fillOpacity={0} strokeLinejoin="round" /><path d={body(1)} stroke={w.hue[1]} strokeWidth={W0 * 0.42} strokeOpacity={0.17} fill="none" strokeLinejoin="round" />
        <path d={body(1)} fill="#0c1420" fillOpacity={0.82} /><path d={body(0.86)} fill={w.hue[1]} fillOpacity={0.24} /><path d={body(0.5, 4, 66)} fill={w.hue[1]} fillOpacity={0.5} />
        {Array.from({length: 150}, (_, k) => { const u = 0.05 + g() * 0.68, q = at(u, (g() - 0.5) * 0.95); return <circle key={k} cx={q[0]} cy={q[1]} r={W0 * (0.018 + g() * 0.045)} fill={g() > 0.5 ? w.hue[2] : w.hue[0]} opacity={0.45 + 0.4 * wave(t, 2, g())} />; })}
        {Array.from({length: 6}, (_, k) => { const q = at(0.36 + k * 0.045, 0.12); return <ellipse key={k} cx={q[0]} cy={q[1]} rx={W0 * 0.24} ry={W0 * 0.2} fill={w.hue[0]} fillOpacity={0.4} stroke={w.hue[2]} strokeWidth={W0 * 0.025} />; })}
        <path d={'M' + off(0, 67, 88).join('L')} stroke={w.hue[2]} strokeWidth={W0 * 0.16} strokeOpacity={0.75} fill="none" strokeLinecap="round" />{[0.76, 0.86].map((u, k) => { const q = at(u), s = 1 + 0.16 * wave(t, 10, k * 0.3); return <circle key={u} cx={q[0]} cy={q[1]} r={W0 * (k ? 0.2 : 0.29) * s} fill={w.hue[0]} fillOpacity={0.85} stroke={w.hue[2]} strokeWidth={W0 * 0.04} />; })}
        {Array.from({length: 74}, (_, k) => { const a = at(0.04 + k * 0.0127, 0.97), b = at(0.04 + k * 0.0127, 0.72), a2 = at(0.04 + k * 0.0127, -0.97), b2 = at(0.04 + k * 0.0127, -0.72); return <path key={k} d={`M${a}L${b}M${a2}L${b2}`} stroke={w.hue[2]} strokeOpacity={0.35} strokeWidth={W0 * 0.022} />; })}
        <path d={'M' + off(1).join('L')} stroke={w.hue[2]} strokeWidth={W0 * 0.06} fill="none" strokeLinecap="round" /><path d={'M' + off(-1).join('L')} stroke={w.hue[0]} strokeWidth={W0 * 0.05} fill="none" strokeLinecap="round" /><path d={'M' + off(-1, 80, N).join('L') + 'L' + off(1, 80, N).reverse().join('L')} stroke={w.hue[2]} strokeWidth={W0 * 0.07} fill="none" strokeLinejoin="round" />
      </g>
    );
  };
  return (
    <AbsoluteFill style={{background: '#02040a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.4" cy="0.52" r="0.7"><stop offset="0" stopColor="#12263a" /><stop offset="0.55" stopColor="#081120" /><stop offset="1" stopColor="#02040a" /></radialGradient>
          <radialGradient id="vg" cx="0.45" cy="0.5" r="0.7"><stop offset="0.55" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.75" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <Strip n={1}>{BACK.map((g, i) => <Grain key={i} g={g} o={0.28} />)}</Strip>
        {worm(WORMS[0], 0)}
        <g>{motes.map((m, i) => { const x = (((m.x - t * m.l * P * 0.5 * (m.l === 3 ? 2 / 1.5 : 1)) % P) + P) % P; const xx = m.l === 2 ? (((m.x - t * P) % P) + P) % P : (((m.x - t * 2 * P) % P) + P) % P; void x; return <circle key={i} cx={xx - 120} cy={m.y + 12 * wave(t, m.k, m.p)} r={m.s} fill={i % 3 ? '#cfeeff' : '#ffd9a0'} opacity={0.5 + 0.3 * wave(t, 3, m.p)} />; })}</g>
        <Strip n={1}>{TOP.map((g, i) => <Grain key={i} g={g} o={0.7} />)}{LOW.map((g, i) => <Grain key={`l${i}`} g={g} o={0.9} />)}</Strip>
        {worm(WORMS[2], 2)}{worm(WORMS[1], 1)}
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
