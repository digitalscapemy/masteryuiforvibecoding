import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Piring petri pastel dari atas: koloni mikrob tanah pelbagai bentuk mengembang dan mengecut bergilir. */
const r = mulberry32(429);
type C = {x: number; y: number; R: number; k: number; pal: number; p: number; seed: number};
const DX = 1220, DY = 545, DR = 440;
const COLS: C[] = [];
for (let i = 0; i < 9000 && COLS.length < 23; i++) { const n = COLS.length, R = n < 4 ? 112 - n * 8 : n < 11 ? 58 + r() * 18 : 20 + r() * 20, a = r() * TAU, d = Math.sqrt(r()) * (DR - R - 34), x = Math.cos(a) * d, y = Math.sin(a) * d; if (!COLS.some((c) => Math.hypot(c.x - x, c.y - y) < c.R + R + 10)) COLS.push({x, y, R, k: n % 5, pal: (n * 2) % 5, p: r(), seed: n + 11}); }
const PAL = [['#ffc9b5', '#f58f7c', '#d9604f'], ['#fff0b8', '#f7cf62', '#d99a35'], ['#cdeedd', '#7fcbb0', '#3f9c86'], ['#e2d6f7', '#ab93dd', '#7459b3'], ['#ffd6e4', '#ee8fb1', '#c25586']];
const blob = (R: number, seed: number, amp: number, n: number, sp = 0) => { const q = mulberry32(seed), a = [q() * 6, q() * 6, q() * 6]; let d = ''; const N = 72; for (let i = 0; i < N; i++) { const th = (i / N) * TAU, k = R * (1 + amp * (0.6 * Math.sin(n * th + a[0]) + 0.3 * Math.sin((n * 2 + 1) * th + a[1] + sp) + 0.2 * Math.sin(3 * th + a[2]))); d += `${i ? 'L' : 'M'}${(Math.cos(th) * k).toFixed(1)} ${(Math.sin(th) * k).toFixed(1)}`; } return d + 'Z'; };
const branch = (seed: number, R: number) => { const q = mulberry32(seed), out: {d: string; w: number}[] = []; const go = (x: number, y: number, a: number, l: number, dep: number) => { if (dep > 4) return; const x2 = x + Math.cos(a) * l, y2 = y + Math.sin(a) * l; if (Math.hypot(x2, y2) > R) return; out.push({d: `M${x.toFixed(1)} ${y.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}`, w: (5 - dep) * R * 0.012 + 1}); go(x2, y2, a - 0.32 - q() * 0.2, l * 0.78, dep + 1); go(x2, y2, a + 0.32 + q() * 0.2, l * 0.78, dep + 1); }; for (let i = 0; i < 11; i++) go(0, 0, (i / 11) * TAU + q() * 0.2, R * 0.3, 0); return out; };

const Colony: React.FC<{c: C; g: number; t: number}> = ({c, g, t}) => {
  const p = PAL[c.pal], R = c.R, S = (k: number) => blob(R * k, c.seed, 0.07, 7);
  return (
    <g transform={`translate(${c.x} ${c.y}) scale(${g})`}>
      <path d={blob(R * 1.02, c.seed, c.k === 1 ? 0.13 : 0.07, c.k === 1 ? 9 : 7)} fill="#7a4a4a" opacity={0.2} transform={`translate(${R * 0.07} ${R * 0.1})`} />
      {c.k === 0 && <>{[1, 0.8, 0.6, 0.4, 0.2].map((k, i) => <path key={k} d={S(k)} fill={[p[0], p[1], p[0], p[2], p[1]][i]} />)}</>}
      {c.k === 1 && <><path d={blob(R, c.seed, 0.13, 9)} fill={p[1]} />{Array.from({length: 18}, (_, i) => <path key={i} transform={`rotate(${i * 20})`} d={`M0 ${-R * 0.25}Q${R * 0.06} ${-R * 0.6} 0 ${-R * 0.86}`} stroke={p[2]} strokeOpacity={0.45} strokeWidth={R * 0.045} fill="none" strokeLinecap="round" />)}<path d={blob(R * 0.36, c.seed + 1, 0.1, 6)} fill={p[0]} /></>}
      {c.k === 2 && <>{branch(c.seed, R).map((b, i) => <path key={i} d={b.d} stroke={i % 3 ? p[2] : p[1]} strokeWidth={b.w * 1.6} strokeLinecap="round" />)}<circle r={R * 0.24} fill={p[1]} /><circle r={R * 0.12} fill={p[0]} /></>}
      {c.k === 3 && <><circle r={R * 0.8} fill={p[0]} />{Array.from({length: 130}, (_, i) => { const a = i * 2.399, l = 0.74 + 0.26 * Math.abs(Math.sin(i * 3.7)), w = 0.05 * wave(t, 2, i * 0.07); return <path key={i} d={`M${Math.cos(a) * R * 0.5} ${Math.sin(a) * R * 0.5}L${Math.cos(a + w) * R * l * 1.03} ${Math.sin(a + w) * R * l * 1.03}`} stroke={i % 3 ? p[0] : p[1]} strokeWidth={R * 0.03} strokeLinecap="round" />; })}<circle r={R * 0.52} fill={p[1]} />{Array.from({length: 30}, (_, i) => <circle key={i} cx={Math.cos(i * 2.4) * R * 0.44 * Math.sqrt(i / 30)} cy={Math.sin(i * 2.4) * R * 0.44 * Math.sqrt(i / 30)} r={R * 0.032} fill={p[2]} />)}</>}
      {c.k === 4 && <><circle r={R} fill={p[1]} /><circle r={R * 0.88} fill={p[0]} opacity={0.6} /><circle cx={-R * 0.05} cy={-R * 0.05} r={R * 0.5} fill={p[1]} /></>}
      <path d={`M${-R * 0.55} ${-R * 0.34}Q${-R * 0.36} ${-R * 0.62} ${-R * 0.06} ${-R * 0.64}`} stroke="#fff" strokeOpacity={0.75} strokeWidth={R * 0.085} fill="none" strokeLinecap="round" />
    </g>
  );
};

export const F429PetriColonies: React.FC = () => {
  const t = useT();
  const breathe = (p: number) => { const e = 0.5 - 0.5 * Math.cos(TAU * (t * 1 + p)); return 0.42 + 0.6 * e * e * (3 - 2 * e); };
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d9f2ea" /><stop offset="1" stopColor="#a5dccf" /></linearGradient>
          <radialGradient id="ag" cx="0.4" cy="0.35" r="0.75"><stop offset="0" stopColor="#fff7ea" /><stop offset="0.7" stopColor="#ffe8d2" /><stop offset="1" stopColor="#f3cdb4" /></radialGradient>
          <linearGradient id="gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.75" /><stop offset="0.35" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#fff" stopOpacity="0.25" /></linearGradient>
          <clipPath id="cp"><circle r={DR - 14} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 13}, (_, j) => Array.from({length: 23}, (_, i) => <circle key={`${i}${j}`} cx={i * 88 + (j % 2) * 44} cy={j * 88 + 10} r={3.4} fill="#6fbfae" opacity={0.4} />))}
        {/* piring kedua separuh kelihatan */}
        <g transform="translate(150 1040)"><circle cx={16} cy={22} r={262} fill="#3c7d74" opacity={0.2} /><circle r={260} fill="#f8fffc" opacity={0.85} /><circle r={240} fill="#dfeefc" /><path d={Array.from({length: 7}, (_, i) => `M${-130 + i * 10} ${-150 + i * 26}q${60 + i * 6} -26 ${120} 0t${110 - i * 8} 0`).join('')} stroke="#ab93dd" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.75} />{Array.from({length: 16}, (_, i) => <circle key={i} cx={-60 + ((i * 53) % 230)} cy={-60 + ((i * 31) % 90)} r={(7 + (i % 3) * 3) * (0.7 + 0.4 * wave(t, 1, i * 0.11))} fill="#7459b3" opacity={0.7} />)}<circle r={250} fill="none" stroke="#fff" strokeWidth={10} opacity={0.9} /></g>
        {/* gelung inokulasi */}
        <g transform={`translate(560 220) rotate(${28 + 2.5 * wave(t, 1)})`}><path d="M-420 14H-60" stroke="#3c7d74" strokeOpacity={0.2} strokeWidth={26} strokeLinecap="round" transform="translate(12 20)" /><path d="M-420 0H-90" stroke="#f58f7c" strokeWidth={28} strokeLinecap="round" /><path d="M-420 -7H-96" stroke="#ffd0c2" strokeWidth={7} strokeLinecap="round" /><path d="M-90 0H60" stroke="#8a9aa3" strokeWidth={7} strokeLinecap="round" /><circle cx={80} r={20} fill="none" stroke="#8a9aa3" strokeWidth={7} /></g>
        <g transform={`translate(${DX} ${DY})`}>
          <circle cx={26} cy={36} r={DR + 6} fill="#3c7d74" opacity={0.22} /><circle r={DR + 10} fill="#f8fffc" /><circle r={DR - 6} fill="#e9cdb8" /><circle r={DR - 14} fill="url(#ag)" />
          <g clipPath="url(#cp)">{[0.72, 0.36].map((k, i) => <circle key={k} r={DR * k} fill="none" stroke="#fff" strokeOpacity={0.4} strokeWidth={5 - i} strokeDasharray="2 20" strokeLinecap="round" />)}
            {COLS.map((c, i) => <Colony key={i} c={c} g={breathe(c.p)} t={t} />)}
            {Array.from({length: 26}, (_, i) => { const a = i * 2.4, d = DR * 0.9 * Math.sqrt((i + 0.5) / 26); return <circle key={i} cx={Math.cos(a) * d} cy={Math.sin(a) * d} r={3 + 3 * Math.max(0, wave(t, 1, i * 0.13))} fill="#fff" opacity={0.7} />; })}
          </g>
          <circle r={DR - 14} fill="none" stroke="#c99f86" strokeOpacity={0.35} strokeWidth={10} /><circle r={DR + 4} fill="none" stroke="#fff" strokeWidth={9} /><circle r={DR + 11} fill="none" stroke="#9fcfc4" strokeWidth={3} />
          <path d={`M${-DR * 0.8} ${-DR * 0.42}A${DR * 0.9} ${DR * 0.9} 0 0 1 ${-DR * 0.2} ${-DR * 0.88}`} stroke="#fff" strokeOpacity={0.8} strokeWidth={18} fill="none" strokeLinecap="round" /><path d={`M${DR * 0.62} ${DR * 0.66}A${DR * 0.9} ${DR * 0.9} 0 0 0 ${DR * 0.86} ${DR * 0.3}`} stroke="#fff" strokeOpacity={0.55} strokeWidth={12} fill="none" strokeLinecap="round" />
          <circle r={DR} fill="url(#gl)" opacity={0.28} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
