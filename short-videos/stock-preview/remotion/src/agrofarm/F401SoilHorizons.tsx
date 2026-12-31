import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Blok profil tanah isometrik: lima lapisan terpisah, titis air meresap turun, kemudian bercantum semula. */
const HX = 430, HY = 236;
type L = {h: number; top: string; l: [string, string]; r: [string, string]; k: number};
const LAYERS: L[] = [
  {h: 92, top: '#8c8f95', l: ['#6d7079', '#4b4d57'], r: ['#9a9ca2', '#6f717a'], k: 4},
  {h: 96, top: '#c39a68', l: ['#a27a4c', '#7f5c37'], r: ['#d0a773', '#a67d4e'], k: 3},
  {h: 104, top: '#b5683c', l: ['#944f2b', '#743a1f'], r: ['#c77746', '#9d5530'], k: 2},
  {h: 88, top: '#5a3a28', l: ['#46291c', '#331c13'], r: ['#6a4530', '#4b2d1f'], k: 1},
  {h: 34, top: '#79ab3d', l: ['#4a6b27', '#3b2517'], r: ['#6a9434', '#50301f'], k: 0},
];
const r0 = mulberry32(401);
const specks = LAYERS.map((l) => Array.from({length: 46}, () => ({f: r0() > 0.5, u: r0() * HX, v: r0() * l.h, s: 2 + r0() * 7, a: r0(), q: r0()})));
const tops = LAYERS.map(() => Array.from({length: 40}, () => ({a: 0.04 + r0() * 0.92, b: 0.04 + r0() * 0.92, s: 2 + r0() * 6, q: r0()})));
const tufts = Array.from({length: 330}, () => ({a: r0(), b: r0(), h: 16 + r0() * 26, l: (r0() - 0.5) * 14, c: Math.floor(r0() * 5)})).sort((p, q) => p.a + p.b - q.a - q.b);
const drops = Array.from({length: 26}, (_, i) => { const u = 0.06 + r0() * 0.9, e = 0.95 + r0() * 0.03; return {a: i % 4 > 1 ? u : e, b: i % 4 > 1 ? e : u, p: r0(), s: 0.8 + r0() * 0.6}; });
const GC = ['#5f9630', '#86bb45', '#4b7d29', '#a5cd57', '#6fa438'];

const Rock: React.FC<{u: number; v: number; s: number; q: number; c: string; hi: string}> = ({u, v, s, q, c, hi}) => (
  <g transform={`translate(${u} ${v}) rotate(${q * 180})`}><path d={`M${-s} ${s * 0.2}L${-s * 0.5} ${-s * 0.7}L${s * 0.5} ${-s * 0.75}L${s} 0L${s * 0.4} ${s * 0.7}L${-s * 0.5} ${s * 0.65}Z`} fill={c} /><path d={`M${-s * 0.5} ${-s * 0.7}L${s * 0.5} ${-s * 0.75}L${s * 0.1} ${-s * 0.1}Z`} fill={hi} /></g>
);

const Face: React.FC<{i: number; right: boolean}> = ({i, right}) => {
  const l = LAYERS[i], m = right ? `matrix(1 ${-HY / HX} 0 1 0 ${HY})` : `matrix(1 ${HY / HX} 0 1 ${-HX} 0)`;
  const big = i === 1 ? 3.2 : i === 0 ? 0 : 1;
  return (
    <g transform={m} clipPath={`url(#f${i})`}>
      <rect width={HX + 0.6} height={l.h} fill={`url(#s${i}${right ? 'r' : 'l'})`} />
      {[0.28, 0.6, 0.85].map((q, j) => <path key={j} d={`M0 ${l.h * q}${Array.from({length: 9}, (_, n) => `L${(n + 1) * HX / 9} ${l.h * q + Math.sin(n * 1.9 + i * 2 + j * 3 + (right ? 1 : 4)) * 5}`).join('')}`} stroke="#000" strokeOpacity={0.13} strokeWidth={i ? 2.4 : 4} fill="none" />)}
      {i === 0 && [60, 150, 245, 330, 395].map((x, j) => <path key={x} d={`M${x} 0l${14 - j * 7} ${30}l${-22 + j * 5} ${22}l12 40`} stroke="#2b2d36" strokeOpacity={0.6} strokeWidth={3} fill="none" />)}
      {specks[i].filter((s) => s.f === right).map((s, j) => <Rock key={j} u={s.u} v={Math.min(l.h - 8, Math.max(8, s.v))} s={Math.min(s.s * big + 1, l.h / 3)} q={s.q} c={i === 3 ? '#8a6248' : i === 1 ? '#8d6f4d' : '#00000033'} hi={i === 1 ? '#e2c496' : '#ffffff38'} />)}
      {i >= 2 && i < 4 && [70, 170, 285, 370].map((x, j) => <path key={x} d={`M${x} 0C${x + 12} ${l.h * 0.3} ${x - 16 + j * 6} ${l.h * 0.6} ${x + 5} ${l.h * (i === 3 ? 1 : 0.35 + j * 0.13)}M${x + 2} ${l.h * 0.25}q22 10 30 ${l.h * 0.3}`} stroke="#e6cfa3" strokeOpacity={0.85} strokeWidth={i === 3 ? 4 : 2.6} fill="none" strokeLinecap="round" />)}
      {i === 3 && !right && <path d="M206 58q16 -20 34 -4t36 -8" stroke="#e58c7c" strokeWidth={10} fill="none" strokeLinecap="round" />}
      <rect width={HX} height={4} fill="#fff" opacity={right ? 0.28 : 0.14} />
    </g>
  );
};

export const F401SoilHorizons: React.FC = () => {
  const t = useT();
  const gap = (k: number) => { const e = 0.5 - 0.5 * Math.cos(TAU * (t - k * 0.018)); return e * e * (3 - 2 * e); };
  let base = 868;
  const pos = LAYERS.map((l, i) => { const y = base - l.h; base = y; return y - i * 66 * gap(4 - i) + 130 * gap(2) - 60; });
  const cx = 1270, all = gap(2);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.66" cy="0.42" r="0.85"><stop offset="0" stopColor="#fbf1dc" /><stop offset="0.55" stopColor="#ecdcbd" /><stop offset="1" stopColor="#cdb48c" /></radialGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#4a3018" stopOpacity="0.62" /><stop offset="0.55" stopColor="#4a3018" stopOpacity="0.3" /><stop offset="1" stopColor="#4a3018" stopOpacity="0" /></radialGradient>
          <linearGradient id="dr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c9f0ff" /><stop offset="1" stopColor="#2b93cf" /></linearGradient>
          {LAYERS.map((l, i) => <React.Fragment key={i}>
            <clipPath id={`f${i}`}><rect width={HX + 0.6} height={l.h} /></clipPath>
            <linearGradient id={`s${i}l`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={l.l[0]} /><stop offset="1" stopColor={l.l[1]} /></linearGradient>
            <linearGradient id={`s${i}r`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={l.r[0]} /><stop offset="1" stopColor={l.r[1]} /></linearGradient>
          </React.Fragment>)}
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 7}, (_, i) => <path key={i} d={`M${-100} ${820 + i * 52}Q900 ${700 + i * 58} 2050 ${860 + i * 46}`} stroke="#a98a5c" strokeOpacity={0.12} strokeWidth={2} fill="none" />)}
        <g transform="translate(1270 545) scale(0.8) translate(-1270 -520)">
        <ellipse cx={cx - 50} cy={968} rx={620 - 60 * all} ry={150} fill="url(#sh)" />
        {LAYERS.map((l, i) => {
          const y = pos[i], cover = i < 4 ? 1 - Math.min(1, gap(3 - i) * 1.5) : 0;
          return (
            <g key={i} transform={`translate(${cx} ${y})`}>
              <path d={`M0 ${-HY}L${HX} 0L0 ${HY}L${-HX} 0Z`} fill={l.top} />
              {tops[i].map((s, j) => <ellipse key={j} cx={(s.a - s.b) * HX} cy={(s.a + s.b - 1) * HY} rx={s.s * 1.7} ry={s.s} fill={s.q > 0.5 ? '#000' : '#fff'} opacity={0.14} />)}
              {i < 4 && <path d={`M0 ${-HY}L${HX} 0L0 ${HY}L${-HX} 0Z`} fill="#1d0f06" opacity={0.28 + 0.5 * cover} />}
              <Face i={i} right={false} /><Face i={i} right />
              {i < 4 && drops.map((d, j) => {
                const p = (((t * 2 + d.p + i * 0.21) % 1) + 1) % 1, g = LAYERS[i + 1].h, sp = pos[i] - (pos[i + 1] + g);
                const o = Math.min(1, Math.max(0, (sp - 14) / 40)) * Math.sin(Math.PI * p);
                return o > 0.02 && j % 2 === i % 2 ? <path key={j} transform={`translate(${(d.a - d.b) * HX} ${(d.a + d.b - 1) * HY - sp * (1 - p)}) scale(${d.s * o * 1.3})`} d="M0 -15C6 -5 8 0 8 4A8 8 0 0 1 -8 4C-8 0 -6 -5 0 -15Z" fill="url(#dr)" /> : null;
              })}
            </g>
          );
        })}
        <g transform={`translate(${cx} ${pos[4]})`}>
          {tufts.map((g, j) => {
            const x = (g.a - g.b) * HX * 0.985, y = (g.a + g.b - 1) * HY * 0.985, s = g.l + wave(t, 2, x / 900 + y / 700) * 6;
            return <path key={j} d={`M${x - 3.5} ${y + 2}Q${x - 1} ${y - g.h * 0.5} ${x + s} ${y - g.h}Q${x + 3} ${y - g.h * 0.4} ${x + 3.5} ${y + 2}Z`} fill={GC[g.c]} />;
          })}
          {[[-60, -30, 1], [130, -50, 0.72], [40, 90, 0.62]].map(([x, y, s], i) => {
            const b = wave(t, 2, i * 0.3) * 3;
            return (
              <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
                <ellipse cx={-26} cy={4} rx={80} ry={24} fill="#28400f" opacity={0.4} />
                <g transform={`rotate(${b})`}>
                  <path d="M0 0C-3 -60 4 -110 0 -170" stroke="#4c7a24" strokeWidth={9} fill="none" strokeLinecap="round" />
                  {[[-50, -1], [-62, 1], [-104, -1], [-116, 1]].map(([yy, d], n) => <path key={n} transform={`translate(0 ${yy}) scale(${d} 1) rotate(${wave(t, 2, n * 0.2 + i) * 4})`} d="M0 0C20 -46 70 -58 104 -40C90 -4 40 14 0 0Z" fill={d > 0 ? '#8cc548' : '#5c9a2f'} />)}
                  <path d="M0 -164C-34 -190 -30 -232 -4 -252C22 -230 28 -190 0 -164Z" fill="#a6d95c" /><path d="M0 -164C-4 -200 -2 -224 -4 -252" stroke="#6fa437" strokeWidth={3} fill="none" />
                </g>
              </g>
            );
          })}
        </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
