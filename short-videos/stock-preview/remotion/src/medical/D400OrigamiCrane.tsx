import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Origami: heliks DNA daripada jalur kertas berlipat; panel membuka dan merapat seperti akordion sambil pilin berputar. */
const r = mulberry32(400), CY = 610, N = 26, AMP = 168;
const FIB = Array.from({length: 340}, () => [r() * W, r() * H, (r() - 0.5) * 20, (r() - 0.5) * 10]);
const mix = (a: number[], b: number[], u: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * Math.max(0, Math.min(1, u)))).join(',')})`;

export const D400OrigamiCrane: React.FC = () => {
  const t = useT(), op = 0.5 - 0.5 * Math.cos(TAU * t), L = 1130 + 470 * op, X0 = 960 - L / 2, st = L / N, ro = TAU * t;
  type E = {z: number; e: React.ReactNode}; const E: E[] = [], sh: React.ReactNode[] = [];
  const V = (i: number, s: number, off: number) => { const a = ro + (i / N) * TAU * 1.9 + s * Math.PI, fold = (i % 2 ? 1 : -1) * (24 - 12 * op); return [X0 + i * st + off * 0, CY + Math.sin(a) * AMP + fold * 0.45 + off, Math.cos(a)]; };
  const pt = (p: number[][]) => p.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' ');
  for (let i = 0; i < N; i++) for (const s of [0, 1]) {
    const h = 44, a = V(i, s, -h), b = V(i + 1, s, -h), c = V(i + 1, s, h), d = V(i, s, h), z = (a[2] + b[2]) / 2, sl = (b[1] - a[1]) / st, up = i % 2, l = 0.55 + (up ? -0.24 : 0.2) + 0.2 * z - 0.1 * sl, C = s ? [[24, 62, 128], [150, 200, 255]] : [[148, 26, 40], [255, 158, 140]], f1 = mix(C[0], C[1], l), f2 = mix(C[0], C[1], l - 0.12);
    sh.push(<ellipse key={`${i}${s}`} cx={(a[0] + b[0]) / 2 + 26} cy={905 + z * 14} rx={st * 0.8} ry={13} fill="#6b5638" opacity={0.13} />);
    E.push({z, e: <g key={`p${i}${s}`} strokeLinejoin="round"><polygon points={pt([a, b, c, d])} fill={f1} stroke={f1} strokeWidth={1.5} /><polygon points={pt([a, c, d])} fill={f2} stroke={f2} strokeWidth={1} /><path d={`M${a[0]} ${a[1]}L${d[0]} ${d[1]}`} stroke={up ? '#fff' : '#1a1020'} strokeWidth={2.4} opacity={up ? 0.55 : 0.2} /></g>});
  }
  // anak tangga: jalur kertas krim berlipat dua
  for (let i = 1; i < N; i += 2) { const a = V(i, 0, 0), b = V(i, 1, 0), m = [(a[0] + b[0]) / 2 + 13, (a[1] + b[1]) / 2], w = 14, z = 0; if (Math.abs(a[1] - b[1]) < 70) continue; const z1 = a[2]; void z; const hf = (p: number[], c1: string, c2: string, zz: number, k: string) => E.push({z: zz * 0.5 - 0.3, e: <g key={`r${i}${k}`}><polygon points={pt([[p[0] - w, p[1]], [p[0], p[1]], m, [m[0] - w, m[1]]])} fill={c1} stroke={c1} /><polygon points={pt([[p[0], p[1]], [p[0] + w, p[1]], [m[0] + w, m[1]], m])} fill={c2} stroke={c2} /></g>}); hf(a, '#fff6df', '#e2cfa6', z1, 'a'); hf(b, i % 4 === 1 ? '#ffe0a0' : '#c9ecd6', i % 4 === 1 ? '#e0b25a' : '#8fc4a4', -z1, 'b'); }
  E.sort((a, b) => a.z - b.z);
  const Crane: React.FC<{x: number; y: number; s: number; p: number; c: string[]; fl?: number}> = ({x, y, s, p, c, fl = 1}) => { const w = 34 * wave(t, 4, p); return <g transform={`translate(${x} ${y}) scale(${s * fl} ${s}) rotate(${4 * wave(t, 2, p)})`} strokeLinejoin="round"><polygon points={`-10,0 60,${-120 - w} 96,${-10}`} fill={c[1]} /><polygon points="-6,14 -150,-96 -40,22" fill={c[0]} /><polygon points="-150,-96 -196,-74 -140,-82" fill={c[2]} /><polygon points="40,14 176,-88 70,26" fill={c[1]} /><polygon points="-46,20 20,-26 84,20 20,58" fill={c[0]} /><polygon points="20,-26 84,20 20,58" fill={c[2]} /><polygon points={`-20,6 -44,${-138 - w} 64,8`} fill={c[0]} /><polygon points={`20,-4 -44,${-138 - w} 64,8`} fill={c[2]} /></g>; };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="a" cx="0.4" cy="0.35" r="0.95"><stop offset="0" stopColor="#fffaf0" /><stop offset="1" stopColor="#e4d3b4" /></radialGradient><linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#eaddc3" /><stop offset="1" stopColor="#cdb78f" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#a)" /><rect y={850} width={W} height={230} fill="url(#tb)" /><path d={`M0 850H${W}`} stroke="#fff" strokeWidth={4} opacity={0.6} />
      <path d={`M${1500 + 14 * wave(t, 1)} -20L1920 -20V520L${1700 + 14 * wave(t, 1)} 850H${1160 + 14 * wave(t, 1)}Z`} fill="#fff" opacity={0.28} />
      <g>{sh}</g><g>{E.map((e) => e.e)}</g>
      <Crane x={330} y={300 + 18 * wave(t, 1)} s={0.86} p={0} c={['#ff8f7a', '#c23a40', '#e2574f']} /><Crane x={1650} y={235 + 16 * wave(t, 1, 0.4)} s={0.62} p={0.3} c={['#8fc4ff', '#2a5fae', '#4f8ad6']} fl={-1} />
      {/* kertas lipatan di meja */}
      <g transform="translate(300 965)"><polygon points="-150,20 -10,-42 130,14 -20,76" fill="#fff6df" /><polygon points="-10,-42 130,14 -20,76" fill="#efdcb4" /><path d="M-150 20L130 14M-10 -42L-20 76" stroke="#c9b083" strokeWidth={3} strokeDasharray="10 8" /></g><g transform="translate(1610 975)"><polygon points="-110,10 10,-40 120,16 -6,60" fill="#8fc4ff" /><polygon points="10,-40 120,16 -6,60" fill="#5f9ae0" /></g>
      {FIB.map((f, i) => <path key={i} d={`M${f[0]} ${f[1]}l${f[2]} ${f[3]}`} stroke={i % 2 ? '#a88f60' : '#fff'} strokeWidth={1.2} opacity={0.2} />)}
    </svg>
  );
};
