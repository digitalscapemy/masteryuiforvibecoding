import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Butir debunga 3D: sfera berduri, berjaring dan beralur berputar dalam ruang ungu gelap. */
type G = {x: number; y: number; R: number; kind: 0 | 1 | 2; pal: number; k: number; tilt: number; p: number};
const GR: G[] = [
  {x: 150, y: 180, R: 62, kind: 0, pal: 3, k: -1, tilt: 0.5, p: 0.1}, {x: 930, y: 160, R: 74, kind: 1, pal: 1, k: 1, tilt: -0.4, p: 0.5}, {x: 1130, y: 930, R: 58, kind: 0, pal: 0, k: 1, tilt: 0.9, p: 0.7},
  {x: 980, y: 660, R: 150, kind: 1, pal: 2, k: -1, tilt: 0.35, p: 0.3}, {x: 170, y: 880, R: 142, kind: 2, pal: 1, k: 1, tilt: -0.5, p: 0.9}, {x: 540, y: 500, R: 285, kind: 0, pal: 0, k: 1, tilt: 0.32, p: 0},
];
const PAL = [[[255, 240, 150], [246, 178, 40], [150, 70, 12], [64, 22, 26]], [[255, 214, 226], [232, 104, 150], [132, 36, 92], [50, 12, 58]], [[206, 255, 226], [74, 200, 170], [22, 104, 118], [16, 32, 74]], [[255, 226, 190], [240, 130, 70], [150, 46, 46], [60, 14, 44]]];
const mix = (a: number[], b: number[], k: number) => a.map((v, i) => v + (b[i] - v) * Math.max(0, Math.min(1, k)));
const css = (c: number[]) => `rgb(${c.map((v) => Math.round(Math.max(0, Math.min(255, v)))).join(',')})`;
const shade = (p: number[][], l: number) => (l > 0.66 ? mix(p[1], p[0], (l - 0.66) / 0.34) : l > 0.3 ? mix(p[2], p[1], (l - 0.3) / 0.36) : mix(p[3], p[2], l / 0.3));
const fib = (n: number) => Array.from({length: n}, (_, i) => { const z = 1 - (2 * (i + 0.5)) / n, a = i * 2.399963, q = Math.sqrt(1 - z * z); return [q * Math.cos(a), z, q * Math.sin(a)]; });
const PTS = {0: fib(230), 1: fib(170), 2: fib(520)};
const L = [-0.5, -0.62, 0.6];
const r = mulberry32(413);
const dust = Array.from({length: 90}, () => ({x: r() * W, y: r() * H, s: 1 + r() * 4.5, p: r(), k: 1 + Math.floor(r() * 2), c: Math.floor(r() * 3)}));

const Grain: React.FC<{g: G; t: number}> = ({g, t}) => {
  const a = g.k * t * TAU + g.p * TAU, ca = Math.cos(a), sa = Math.sin(a), ct = Math.cos(g.tilt), st = Math.sin(g.tilt), pal = PAL[g.pal], R = g.R;
  const rot = ([x, y, z]: number[]) => { const X = x * ca + z * sa, Z = -x * sa + z * ca; return [X * ct - y * st, X * st + y * ct, Z]; };
  const pts = PTS[g.kind].map((p) => rot(p)).filter((p) => p[2] > (g.kind === 0 ? -0.42 : 0.02)).sort((p, q) => p[2] - q[2]);
  const el: React.ReactNode[] = [];
  const spike = (p: number[], i: number) => {
    const l = Math.max(0, p[0] * L[0] + p[1] * L[1] + p[2] * L[2]), x = p[0] * R, y = p[1] * R, h = 0.27 * R, w = 0.062 * R, rr = Math.hypot(p[0], p[1]) || 1e-6, ux = p[0] / rr, uy = p[1] / rr, tx = x + p[0] * h, ty = y + p[1] * h, fz = 0.45 + 0.55 * p[2];
    const s1 = shade(pal, l * 1.05 + 0.2), s2 = shade(pal, l * 0.6);
    return <g key={i}><ellipse cx={x} cy={y} rx={w * 1.7} ry={w * 1.7 * Math.max(0.25, Math.abs(p[2]))} transform={`rotate(${(Math.atan2(uy, ux) * 180) / Math.PI + 90} ${x} ${y})`} fill={css(shade(pal, l * 0.85 + 0.02))} /><path d={`M${x - uy * w} ${y + ux * w}Q${x + p[0] * h * 0.5} ${y + p[1] * h * 0.5} ${tx} ${ty}L${x} ${y}Z`} fill={css(-uy * L[0] + ux * L[1] > 0 ? s1 : s2)} /><path d={`M${x + uy * w} ${y - ux * w}Q${x + p[0] * h * 0.5} ${y + p[1] * h * 0.5} ${tx} ${ty}L${x} ${y}Z`} fill={css(-uy * L[0] + ux * L[1] > 0 ? s2 : s1)} /><circle cx={tx} cy={ty} r={w * 0.3 + w * 0.25 * fz} fill={css(shade(pal, l + 0.32))} /></g>;
  };
  pts.forEach((p, i) => {
    const l = Math.max(0, p[0] * L[0] + p[1] * L[1] + p[2] * L[2]), x = p[0] * R, y = p[1] * R, q = (Math.atan2(p[1], p[0]) * 180) / Math.PI;
    if (g.kind === 0) el.push(spike(p, i));
    else if (g.kind === 1) { const w = 0.115 * R; el.push(<g key={i} transform={`translate(${x} ${y}) rotate(${q})`}><ellipse rx={w * Math.max(0.2, p[2])} ry={w} fill={css(shade(pal, l * 0.32))} stroke={css(shade(pal, l * 0.95 + 0.22))} strokeWidth={R * 0.036} /></g>); }
    else { const f = Math.abs(((((PTS[2].indexOf(p) , Math.atan2(p[2], p[0])) / TAU) * 3 + 9) % 1) - 0.5); void f; const w = 0.052 * R; el.push(<g key={i} transform={`translate(${x} ${y}) rotate(${q})`}><ellipse rx={w * Math.max(0.3, p[2])} ry={w} fill={css(shade(pal, l * 0.95 + 0.14))} /></g>); }
  });
  const back = g.kind === 0 ? pts.filter((p) => p[2] <= 0).length : 0;
  return (
    <g transform={`translate(${g.x + 14 * wave(t, 1, g.p)} ${g.y + 18 * wave(t, 1, g.p + 0.3)})`}>
      <circle r={R * 1.75} fill={`url(#h${g.pal})`} opacity={0.5} />
      {el.slice(0, back)}
      <circle r={R} fill={`url(#s${g.pal})`} />
      {g.kind === 2 && [0, 1, 2].map((m) => { const d: string[] = []; for (let u = -22; u <= 22; u++) { const la = (u / 22) * 1.15, p = rot([Math.cos(la) * Math.cos((m * TAU) / 3), Math.sin(la), Math.cos(la) * Math.sin((m * TAU) / 3)]); if (p[2] > 0.05) d.push(`${p[0] * R * 1.01} ${p[1] * R * 1.01}`); } return d.length > 3 ? <path key={m} d={'M' + d.join('L')} stroke={css(PAL[g.pal][3])} strokeWidth={R * 0.12} strokeLinecap="round" fill="none" /> : null; })}
      {el.slice(back)}
      <circle r={R} fill="url(#rim)" />
    </g>
  );
};

export const F413PollenSpheres: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.3" cy="0.45" r="0.85"><stop offset="0" stopColor="#5b2f74" /><stop offset="0.45" stopColor="#331a52" /><stop offset="1" stopColor="#120a28" /></radialGradient>
          {PAL.map((p, i) => <React.Fragment key={i}><radialGradient id={`s${i}`} cx="0.27" cy="0.2" r="0.95"><stop offset="0" stopColor={css(p[1])} /><stop offset="0.45" stopColor={css(p[2])} /><stop offset="1" stopColor={css(p[3])} /></radialGradient><radialGradient id={`h${i}`}><stop offset="0.5" stopColor={css(p[1])} stopOpacity="0.4" /><stop offset="1" stopColor={css(p[1])} stopOpacity="0" /></radialGradient></React.Fragment>)}
          <radialGradient id="rim" cx="0.42" cy="0.4" r="0.62"><stop offset="0.72" stopColor="#160a30" stopOpacity="0" /><stop offset="1" stopColor="#160a30" stopOpacity="0.55" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {dust.map((d, i) => <circle key={i} cx={d.x + 34 * wave(t, 1, d.p)} cy={d.y + 26 * wave(t, 1, d.p * 3)} r={d.s} fill={['#ffd45c', '#f39cc0', '#8fe6cf'][d.c]} opacity={0.35 + 0.25 * wave(t, d.k, d.p)} />)}
        {GR.map((g, i) => <Grain key={i} g={g} t={t} />)}
      </svg>
    </AbsoluteFill>
  );
};
