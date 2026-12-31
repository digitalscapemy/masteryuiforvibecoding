import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Permukaan daun di bawah mikroskop: stoma membuka dan menutup, molekul gas masuk dan keluar. */
type P = [number, number];
const r = mulberry32(411);
const ST = [{x: 760, y: 560, s: 1, a: -24, p: 0}, {x: 230, y: 230, s: 0.46, a: 30, p: 0.12}, {x: 1330, y: 880, s: 0.5, a: 58, p: 0.2}, {x: 250, y: 900, s: 0.42, a: -60, p: 0.3}, {x: 1420, y: 250, s: 0.4, a: 12, p: 0.4}, {x: 1790, y: 640, s: 0.36, a: -40, p: 0.5}];
const site: P[] = [];
for (let j = -1; j < 7; j++) for (let i = -1; i < 10; i++) { const p: P = [i * 215 + (j % 2 ? 107 : 0) + (r() - 0.5) * 90, j * 188 + 60 + (r() - 0.5) * 80]; if (!ST.some((s) => Math.hypot(s.x - p[0], s.y - p[1]) < 290 * s.s)) site.push(p); }
ST.forEach((s) => { const n = s.s > 0.8 ? 9 : 6; for (let i = 0; i < n; i++) { const a = (i / n) * TAU + s.a; site.push([s.x + Math.cos(a) * 330 * s.s, s.y + Math.sin(a) * 330 * s.s]); } });
const cell = (k: number): P[] => {
  let poly: P[] = [[-300, -300], [W + 300, -300], [W + 300, H + 300], [-300, H + 300]]; const a = site[k];
  site.forEach((b, j) => { if (j === k) return; const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, nx = b[0] - a[0], ny = b[1] - a[1], f = (p: P) => (p[0] - mx) * nx + (p[1] - my) * ny, o: P[] = []; poly.forEach((p, i) => { const q = poly[(i + 1) % poly.length], u = f(p), v = f(q); if (u <= 0) o.push(p); if (u < 0 !== v < 0) { const m = u / (u - v); o.push([p[0] + (q[0] - p[0]) * m, p[1] + (q[1] - p[1]) * m]); } }); poly = o; });
  return poly;
};
// tepi beralun jigsaw: orientasi kanonik supaya dua sel berjiran berkongsi garis sama
const jig = (p: P[]) => p.map((a, i) => { const b = p[(i + 1) % p.length], fl = a[0] + a[1] * 1.3 > b[0] + b[1] * 1.3, [u, v] = fl ? [b, a] : [a, b], L = Math.hypot(v[0] - u[0], v[1] - u[1]) || 1, n = Math.max(1, Math.round(L / 52)), pts: P[] = []; for (let q = 0; q <= n * 6; q++) { const m = q / (n * 6), am = 15 * Math.sin(m * Math.PI * n * 1) * Math.min(1, L / 60); pts.push([u[0] + (v[0] - u[0]) * m - ((v[1] - u[1]) / L) * am, u[1] + (v[1] - u[1]) * m + ((v[0] - u[0]) / L) * am]); } return (fl ? pts.reverse() : pts).map((z) => `${z[0].toFixed(1)} ${z[1].toFixed(1)}`).join('L'); }).join('L');
const CELLS = site.map((s, k) => ({d: 'M' + jig(cell(k)) + 'Z', s, c: ['#7cba3c', '#8cc648', '#6dac35', '#9bcf55', '#82bf47'][k % 5]}));
const chl = Array.from({length: 11}, () => ({u: 0.1 + r() * 0.8, v: r(), s: 0.7 + r() * 0.6}));
const mol = Array.from({length: 30}, (_, i) => ({k: i % 3, p: r(), a: r() * TAU, s: 0.75 + r() * 0.5, w: r(), st: i % 5 === 4 ? 1 + (i % 4) : 0}));

const Mol: React.FC<{k: number}> = ({k}) => k === 0 ? <g><circle cx={-20} r={14} fill="url(#ro)" /><circle cx={20} r={14} fill="url(#ro)" /><circle r={17} fill="url(#dk)" /></g> : k === 1 ? <g><circle cx={-11} r={15} fill="url(#ro)" /><circle cx={11} r={15} fill="url(#ro)" /></g> : <g><circle cx={-14} cy={11} r={9} fill="url(#wh)" /><circle cx={14} cy={11} r={9} fill="url(#wh)" /><circle r={16} fill="url(#bl)" /></g>;

export const F411StomataBreath: React.FC = () => {
  const t = useT();
  const open = (p: number) => { const e = 0.5 - 0.5 * Math.cos(TAU * (t * 2 - p)); return 0.12 + 0.88 * e * e * (3 - 2 * e); };
  return (
    <AbsoluteFill style={{background: '#5c9430'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="cl" cx="0.42" cy="0.34" r="0.75"><stop offset="0" stopColor="#f0ffb8" stopOpacity="0.75" /><stop offset="0.6" stopColor="#cdf07e" stopOpacity="0.1" /><stop offset="1" stopColor="#1d5a1f" stopOpacity="0.5" /></radialGradient>
          <linearGradient id="gc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c9f27c" /><stop offset="0.5" stopColor="#6fc043" /><stop offset="1" stopColor="#2b7c33" /></linearGradient>
          <radialGradient id="po"><stop offset="0" stopColor="#06231a" /><stop offset="0.75" stopColor="#0d3a24" /><stop offset="1" stopColor="#1f5c2c" /></radialGradient>
          <radialGradient id="ch" cx="0.35" cy="0.3"><stop offset="0" stopColor="#7fdc5c" /><stop offset="1" stopColor="#126a34" /></radialGradient>
          {([['ro', '#ffc4a8', '#f0573c', '#a92318'], ['dk', '#9aa7ae', '#4b5a66', '#222c36'], ['wh', '#ffffff', '#dff0f6', '#93b3c4'], ['bl', '#c9f4ff', '#3fb0ea', '#1466a8']] as const).map(([i, a, b, c]) => <radialGradient key={i} id={i} cx="0.34" cy="0.28" r="0.8"><stop offset="0" stopColor={a} /><stop offset="0.5" stopColor={b} /><stop offset="1" stopColor={c} /></radialGradient>)}
          <radialGradient id="vg" cx="0.42" cy="0.5" r="0.72"><stop offset="0.45" stopColor="#0c2f18" stopOpacity="0" /><stop offset="1" stopColor="#0c2f18" stopOpacity="0.62" /></radialGradient>
          <linearGradient id="cp" x1="0" y1="0" x2="1" y2="0"><stop offset="0.55" stopColor="#17491f" stopOpacity="0" /><stop offset="0.85" stopColor="#17491f" stopOpacity="0.62" /></linearGradient>
        </defs>
        {CELLS.map((c, i) => <g key={i}><path d={c.d} fill={c.c} /><path d={c.d} fill="url(#cl)" opacity={0.75 + 0.25 * wave(t, 2, -c.s[0] / 1900 + c.s[1] / 2400)} /><path d={c.d} fill="none" stroke="#2f6d24" strokeWidth={13} strokeLinejoin="round" /><path d={c.d} fill="none" stroke="#d8f59a" strokeWidth={3.4} strokeLinejoin="round" /></g>)}
        {CELLS.map((c, i) => i % 2 ? null : <g key={i} transform={`translate(${c.s[0] + 18 * wave(t, 1, i * 0.13)} ${c.s[1] + 12 * wave(t, 1, i * 0.13 + 0.25)})`}><circle r={19} fill="#a9d964" stroke="#5b9a35" strokeWidth={3} /><circle cx={4} cy={3} r={7} fill="#4f8f35" /></g>)}
        {ST.map((s, i) => {
          const o = open(s.p), g = 8 + 66 * o, bw = 150 + 26 * o;
          const G = (d: number) => `M-205 0C-205 ${d * bw * 0.95} -90 ${d * bw * 1.12} 0 ${d * bw * 1.12}C90 ${d * bw * 1.12} 205 ${d * bw * 0.95} 205 0C170 ${d * g * 0.35} 110 ${d * g} 0 ${d * g}C-110 ${d * g} -170 ${d * g * 0.35} -205 0Z`;
          return (
            <g key={i} transform={`translate(${s.x} ${s.y}) rotate(${s.a}) scale(${s.s})`}>
              <ellipse rx={250} ry={206} fill="#17491f" opacity={0.35} /><ellipse rx={200} ry={g * 1.25} fill="url(#po)" />
              {[1, -1].map((d) => <g key={d}><path d={G(d)} fill="url(#gc)" transform={d < 0 ? undefined : undefined} stroke="#256b2a" strokeWidth={9} /><path d={`M-176 ${d * 20}C-140 ${d * (g * 0.6 + 14)} -80 ${d * (g + 15)} 0 ${d * (g + 15)}C80 ${d * (g + 15)} 140 ${d * (g * 0.6 + 14)} 176 ${d * 20}`} stroke="#e9ffb4" strokeWidth={9} fill="none" strokeLinecap="round" />
                {chl.map((c, k) => { const u = c.u * Math.PI, x = -Math.cos(u) * 158, mid = (bw * 1.12 + g) / 2, y = d * (mid * Math.sin(u) ** 0.6 + (c.v - 0.5) * 48 * Math.sin(u)); return <ellipse key={k} cx={x + 5 * wave(t, 2, c.v)} cy={y} rx={17 * c.s} ry={11 * c.s} fill="url(#ch)" transform={`rotate(${c.v * 90} ${x} ${y})`} />; })}</g>)}
              <path d={`M-190 ${-46 - bw * 0.42}C-130 ${-bw * 1.0} -60 ${-bw * 1.04} 20 ${-bw * 1.03}`} stroke="#fff" strokeOpacity={0.6} strokeWidth={10} fill="none" strokeLinecap="round" />
            </g>
          );
        })}
        {mol.map((m, i) => {
          const s = ST[m.st], p = (((t * 2 - s.p + 0.02 + m.p * 0.42) % 1) + 1) % 1, q = Math.min(1, p / 0.8), inn = m.k === 0, e = inn ? 1 - q : q; if (p > 0.8) return null;
          const R = 20 + e * (430 + 160 * m.w) * s.s, a = m.a + e * 0.9, rs = (0.35 + 0.95 * Math.min(1, e * 1.7)) * m.s * (0.55 + 0.75 * s.s) * Math.min(1, Math.min(q, 1 - q) * 7), rad = s.a * TAU / 360;
          const sq = Math.min(1, e * 3), lx = Math.cos(a) * R, ly = Math.sin(a) * R * (0.25 + 0.75 * sq), x = s.x + lx * Math.cos(rad) - ly * Math.sin(rad), y = s.y + lx * Math.sin(rad) + ly * Math.cos(rad);
          return <g key={i} transform={`translate(${x} ${y})`}><ellipse cx={10} cy={24 * rs + 14 * e} rx={26 * rs} ry={12 * rs} fill="#0f3a18" opacity={0.3 * sq} /><g transform={`rotate(${m.a * 57 + q * 200}) scale(${rs * 1.35})`}><Mol k={m.k} /></g></g>;
        })}
        <rect width={W} height={H} fill="url(#cp)" /><rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
