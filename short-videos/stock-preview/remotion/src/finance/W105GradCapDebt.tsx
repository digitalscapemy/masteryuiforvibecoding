import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bordir: topi graduasi atas longgokan buku/bil, jumbai berantai berayun. Isian = jahitan satin. */
const r = mulberry32(12);
type Pt = [number, number];
/** Jahitan satin selari pada sudut `a` di dalam poligon. */
const satin = (poly: Pt[], a: number, gap: number, seed: number) => {
  const q = mulberry32(seed), c = Math.cos(a), s = Math.sin(a), R = poly.map(([x, y]) => [x * c + y * s, -x * s + y * c] as Pt), out: number[][] = [];
  const y0 = Math.min(...R.map((p) => p[1])), y1 = Math.max(...R.map((p) => p[1]));
  for (let y = y0 + gap / 2; y < y1; y += gap) {
    const xs: number[] = [];
    R.forEach((p, i) => { const n = R[(i + 1) % R.length]; if ((p[1] <= y) !== (n[1] <= y)) xs.push(p[0] + ((y - p[1]) / (n[1] - p[1])) * (n[0] - p[0])); });
    xs.sort((m, n) => m - n);
    for (let i = 0; i + 1 < xs.length; i += 2) { const a0 = xs[i] - q() * 3, b0 = xs[i + 1] + q() * 3; out.push([a0 * c - y * s, a0 * s + y * c, b0 * c - y * s, b0 * s + y * c]); }
  }
  return out;
};
const Fill: React.FC<{poly: Pt[]; a: number; c: string; d: string; l: string; seed: number; t: number}> = ({poly, a, c, d, l, seed, t}) => {
  const st = React.useMemo(() => satin(poly, a, 7.5, seed), [seed]), n = st.length;
  const D = (k: number) => st.filter((_, i) => i % 2 === k).map((q) => `M${q[0].toFixed(1)} ${q[1].toFixed(1)}L${q[2].toFixed(1)} ${q[3].toFixed(1)}`).join('');
  const sh = Math.floor((((t * 2 + seed * 0.13) % 1) * 1.3 - 0.15) * n);
  return (
    <g strokeLinecap="round">
      <polygon points={poly.map((p) => p.join(',')).join(' ')} fill={d} stroke={d} strokeWidth={9} strokeLinejoin="round" />
      <path d={D(0)} stroke={c} strokeWidth={7} /><path d={D(1)} stroke={l} strokeWidth={6} opacity={0.85} />
      {[-3, -2, -1, 0, 1, 2, 3].map((k) => { const q = st[sh + k]; return q ? <path key={k} d={`M${q[0]} ${q[1]}L${q[2]} ${q[3]}`} stroke="#fff" strokeWidth={5} opacity={0.55 - Math.abs(k) * 0.13} /> : null; })}
    </g>
  );
};
const BOOKS: {x: number; y: number; w: number; h: number; c: string[]}[] = [
  {x: 560, y: 860, w: 660, h: 96, c: ['#8f1f3a', '#5e0f22', '#b23a57']}, {x: 610, y: 764, w: 570, h: 88, c: ['#2f6f8a', '#1b4a5e', '#4b92ae']}, {x: 580, y: 668, w: 600, h: 88, c: ['#d79a35', '#94641a', '#efbb5e']},
];
const CAP: Pt[] = [[880, 330], [1240, 440], [890, 560], [530, 440]];
const BASE: Pt[] = [[690, 500], [888, 566], [1080, 502], [1080, 610], [890, 664], [690, 610]];
const WEAVE = Array.from({length: 520}, () => ({x: r() * W, y: r() * H, l: 14 + r() * 50, v: r() > 0.5, o: 0.05 + r() * 0.11}));

export const W105GradCapDebt: React.FC = () => {
  const t = useT(), sw = wave(t, 2) * 13 + wave(t, 1, 0.2) * 6;
  const links = Array.from({length: 9}, (_, i) => i);
  let x = 1150, y = 446; const ch: {x: number; y: number; a: number}[] = [];
  links.forEach((i) => { const a = sw * (0.4 + i * 0.13) - wave(t, 2, -i * 0.03) * 2; const q = (a * TAU) / 360; ch.push({x: x + Math.sin(q) * 17, y: y + Math.cos(q) * 17, a}); x += Math.sin(q) * 32; y += Math.cos(q) * 32; });
  return (
    <AbsoluteFill style={{background: '#efe4cd'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="ln" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#efe3ca" /><path d="M0 3H12M0 9H12" stroke="#d9c8a5" strokeWidth="2" /><path d="M3 0V12M9 0V12" stroke="#fbf4e2" strokeWidth="2.4" opacity=".8" /></pattern>
          <radialGradient id="v" cx=".45" cy=".45" r=".8"><stop offset=".5" stopColor="#7a4a20" stopOpacity="0" /><stop offset="1" stopColor="#7a4a20" stopOpacity=".35" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#ln)" />
        {WEAVE.map((q, i) => <path key={i} d={`M${q.x} ${q.y}${q.v ? 'v' : 'h'}${q.l}`} stroke={i % 3 ? '#b99c6b' : '#fff'} strokeWidth={3} opacity={q.o} />)}
        <g transform="translate(70 0)">
          <path d="M470 966H1330" stroke="#5a3a1c" strokeWidth={30} opacity={0.16} strokeLinecap="round" />
          {BOOKS.map((b, i) => (
            <g key={i}>
              <Fill t={t} seed={i + 3} a={Math.PI / 2 + 0.12} poly={[[b.x, b.y], [b.x + b.w, b.y], [b.x + b.w, b.y + b.h], [b.x, b.y + b.h]]} c={b.c[0]} d={b.c[1]} l={b.c[2]} />
              <Fill t={t} seed={i + 9} a={0} poly={[[b.x + b.w - 130, b.y + 14], [b.x + b.w - 4, b.y + 14], [b.x + b.w - 4, b.y + b.h - 14], [b.x + b.w - 130, b.y + b.h - 14]]} c="#f6ecd6" d="#c8b48c" l="#e2d2ae" />
              {[0, 1].map((k) => <path key={k} d={`M${b.x + 60 + k * 26} ${b.y + 4}v${b.h - 8}`} stroke="#fbe6b2" strokeWidth={8} strokeDasharray="13 5" strokeLinecap="round" />)}
            </g>
          ))}
          <Fill t={t} seed={21} a={1.35} poly={BASE} c="#3d1a2b" d="#210b16" l="#5c2c44" />
          <path d="M560 452L890 562L1212 452" stroke="#210b16" strokeWidth={26} fill="none" opacity={0.7} transform="translate(0 14)" />
          <Fill t={t} seed={33} a={0.32} poly={CAP} c="#6d1531" d="#3b0a1a" l="#932747" />
          <polygon points={CAP.map((p) => p.join(',')).join(' ')} fill="none" stroke="#f0c767" strokeWidth={8} strokeDasharray="20 8" strokeLinejoin="round" strokeLinecap="round" />
          <path d="M886 444C980 420 1080 420 1150 446" stroke="#94641a" strokeWidth={15} fill="none" strokeLinecap="round" transform="translate(0 5)" /><path d="M886 444C980 420 1080 420 1150 446" stroke="#f0c767" strokeWidth={13} fill="none" strokeDasharray="15 5" strokeLinecap="round" />
          <circle cx={886} cy={444} r={22} fill="#94641a" /><circle cx={886} cy={442} r={15} fill="none" stroke="#ffe09a" strokeWidth={10} strokeDasharray="7 4" />
          {ch.map((l, i) => <g key={i} transform={`translate(${l.x} ${l.y}) rotate(${-l.a})`}><ellipse cx={4} cy={5} rx={i % 2 ? 5 : 13} ry={23} fill="none" stroke="#3a2a18" strokeWidth={10} opacity={0.3} /><ellipse rx={i % 2 ? 4 : 13} ry={23} fill="none" stroke="#5d6a78" strokeWidth={10} /><ellipse rx={i % 2 ? 4 : 13} ry={23} fill="none" stroke="#cfd9e2" strokeWidth={7} strokeDasharray="7 4" strokeLinecap="round" /></g>)}
          <g transform={`translate(${x} ${y}) rotate(${-sw * 1.3})`}>
            <circle cx={6} cy={64} r={60} fill="#3a2a18" opacity={0.25} /><circle cy={58} r={60} fill="#262d36" />
            {Array.from({length: 15}, (_, i) => { const yy = -52 + i * 7.5, w = Math.sqrt(Math.max(0, 3400 - yy * yy)); return <path key={i} d={`M${-w} ${58 + yy}H${w}`} stroke={i % 2 ? '#4b5765' : '#67758a'} strokeWidth={7} strokeLinecap="round" />; })}
            <path d="M-34 34C-26 18 -10 10 6 10" stroke="#e3ecf4" strokeWidth={8} fill="none" strokeDasharray="12 5" strokeLinecap="round" />
          </g>
        </g>
        <rect width={W} height={H} fill="url(#v)" />
        <rect x={34} y={34} width={W - 68} height={H - 68} rx={20} fill="none" stroke="#8f1f3a" strokeWidth={7} strokeDasharray="30 18" strokeLinecap="round" opacity={0.75} />
      </svg>
    </AbsoluteFill>
  );
};
