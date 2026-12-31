import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Serambi putih Abu Dhabi: daun kurma emas pada kepala tiang membuka, sulur bunga batu permata memanjat batang marmar. */
const r = mulberry32(149);
const ss = (x: number) => { const k = Math.min(1, Math.max(0, x)); return k * k * (3 - 2 * k); };
const VE = Array.from({length: 20}, () => ({x: r() * 2 - 1, y: r(), w: 1 + r() * 3, k: r()}));
const FC = [['#c23a52', '#7a1830'], ['#2f62b8', '#173672'], ['#e08a2c', '#8f4a10'], ['#8a4aa8', '#4a2064']];
const LEAF = 'M0 0C20 -30 26 -120 4 -214C0 -224 -2 -224 -6 -214C-26 -120 -20 -30 0 0Z';
const FR = (() => { let d = ''; for (let i = 1; i < 13; i++) { const y = -i * 15.6, w = 34 * Math.sin((i / 14) * Math.PI) ** 0.7 + 5; d += `M0 ${y}L${w} ${y - 21}M0 ${y}L${-w} ${y - 21}`; } return d; })();
type Cl = {x: number; s: number; y: number; d: number};
const COL: Cl[] = [{x: 1130, s: 0.52, y: 850, d: 0.1}, {x: 830, s: 0.7, y: 905, d: 0.05}, {x: 400, s: 0.99, y: 1016, d: 0}];

export const M149PalmCapitals: React.FC = () => {
  const t = (useT() + 0.5) % 1;
  const op = (d: number) => ss((t - 0.03 - d) / 0.3) - ss((t - 0.68 - d * 0.5) / 0.26), gr = (d: number) => ss((t - 0.05 - d) / 0.42) - ss((t - 0.66 - d * 0.5) / 0.3);
  const column = (c: Cl, ci: number) => {
    const k = op(c.d), g = gr(c.d), TOP = -760, w = 62;
    const stem = (s: number, ph: number) => Array.from({length: 61}, (_, i) => { const v = i / 60, y = -70 + v * (TOP + 150), a = v * 8.6 + ph; return {v, y, x: Math.sin(a) * w * 0.86 * s, f: Math.cos(a) * s}; });
    return (
      <g key={ci} transform={`translate(${c.x} ${c.y}) scale(${c.s})`}>
        <ellipse cx={90} cy={16} rx={210} ry={24} fill="#5a6c92" opacity={0.28} />
        {/* tapak */}
        <path d="M-118 22V-10H118V22Z" fill="url(#mb)" /><path d="M-118 -10H118V-3H-118Z" fill="#fff" /><path d="M-98 -10V-34H98V-10Z" fill="url(#go)" /><path d="M-90 -34Q-96 -58 -72 -62H72Q96 -58 90 -34Z" fill="url(#mb)" />
        <path d={`M${-w - 5} -60C${-w} -300 ${-w} -500 ${-w + 5} ${TOP + 40}H${w - 5}C${w} -500 ${w} -300 ${w + 5} -60Z`} fill="url(#mb)" />
        {VE.map((v, i) => <path key={i} d={`M${v.x * w * 0.9} ${-80 + v.y * (TOP + 160)}q${14 * v.k} -30 ${-10 + v.k * 22} -66`} stroke="#9aa8c4" strokeWidth={v.w} fill="none" opacity={0.26} />)}
        {/* sulur batu permata */}
        {[stem(1, ci), stem(1, ci + Math.PI)].map((p, si) => { const n = Math.floor(g * 60), seg: string[] = []; let run = ''; for (let i = 0; i <= n; i++) { if (p[i].f > -0.02) run += `${run ? 'L' : 'M'}${p[i].x.toFixed(1)} ${p[i].y.toFixed(1)}`; else if (run) { seg.push(run); run = ''; } } if (run) seg.push(run); return (
          <g key={si}><path d={seg.join('')} stroke="#1f6a4c" strokeWidth={8} fill="none" strokeLinecap="round" /><path d={seg.join('')} stroke="#7ac79a" strokeWidth={2.4} fill="none" strokeLinecap="round" transform="translate(-1.6 0)" />
            {p.filter((_, i) => i % 5 === 3).map((q, i) => { const kk = ss((g - q.v) / 0.09), e = Math.max(0, q.f); return kk > 0.01 && e > 0.12 ? <g key={i} transform={`translate(${q.x} ${q.y}) scale(${(0.25 + 0.75 * e) * kk} ${kk})`}>{i % 2 ? [0, 60, 120, 180, 240, 300].map((a) => <path key={a} d="M0 -4C-12 -12 -12 -26 0 -34C12 -26 12 -12 0 -4Z" fill={FC[(i + si + ci) % 4][0]} stroke={FC[(i + si + ci) % 4][1]} strokeWidth={1.8} transform={`rotate(${a + 60 * (1 - kk)})`} />) : [38, -142].map((a) => <path key={a} d="M0 0C-15 -14 -13 -36 0 -48C13 -36 15 -14 0 0Z" fill="#2f8a62" stroke="#14503a" strokeWidth={2} transform={`rotate(${a})`} />)}{i % 2 === 1 && <circle r={7} fill="#f3c95a" stroke="#8f5a12" strokeWidth={2} />}</g> : null; })}</g>); })}
        <path d={`M${-w - 5} -60C${-w} -300 ${-w} -500 ${-w + 5} ${TOP + 40}H${-w + 22}C${-w + 15} -500 ${-w + 14} -300 ${-w + 12} -60Z`} fill="#fff" opacity={0.7} />
        {/* gelang + kepala daun kurma */}
        <path d={`M${-w - 3} ${TOP + 66}V${TOP + 30}H${w + 3}V${TOP + 66}Z`} fill="url(#go)" /><path d={`M${-w - 3} ${TOP + 56}H${w + 3}M${-w - 3} ${TOP + 40}H${w + 3}`} stroke="#8a5a14" strokeWidth={3} />
        <g transform={`translate(0 ${TOP + 34})`}>
          {[{n: 7, sp: 66, L: 1.02, o: 0}, {n: 6, sp: 50, L: 0.92, o: 0.12}, {n: 5, sp: 32, L: 0.8, o: 0.24}].map((q, qi) => Array.from({length: q.n}, (_, i) => { const u = q.n === 1 ? 0 : (i / (q.n - 1)) * 2 - 1, kk = ss((k - q.o * 0.6) / (1 - q.o * 0.6)), a = u * (13 + (q.sp - 6) * kk) + wave(t, 2, i * 0.11 + qi * 0.2) * 1.1 * kk, b = u * 34 * kk, sh = 0.5 - u * 0.5; return {u, el: <g key={`${qi}${i}`} transform={`translate(${u * 34} 0) rotate(${a}) scale(${0.72 + 0.2 * kk} ${q.L * (0.86 + 0.14 * kk)})`}><path d={LEAF} fill="#5a380c" opacity={0.4} transform="translate(7 6)" /><g transform={`skewX(${-b * 0.18})`}><path d={LEAF} fill={sh > 0.62 ? 'url(#g1)' : sh > 0.34 ? 'url(#g2)' : 'url(#g3)'} stroke="#7a4e10" strokeWidth={2.4} /><path d={FR} stroke="#7a4e10" strokeWidth={2.4} opacity={0.55} fill="none" clipPath="url(#lf)" /><path d="M0 -6V-206" stroke="#fff4c4" strokeWidth={4} opacity={0.9} /></g></g>}; }).sort((m, n) => Math.abs(n.u) - Math.abs(m.u)).map((m) => m.el))}
          <path d="M-58 8Q0 40 58 8L52 -22Q0 6 -52 -22Z" fill="url(#go)" stroke="#7a4e10" strokeWidth={2} />
        </g>
      </g>);
  };
  return (
    <AbsoluteFill style={{background: '#e8f1fa'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7fb6e4" /><stop offset="0.7" stopColor="#dcedf8" /><stop offset="1" stopColor="#fdf3e2" /></linearGradient>
          <linearGradient id="mb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffffff" /><stop offset="0.4" stopColor="#f6f7fb" /><stop offset="0.75" stopColor="#ccd6e8" /><stop offset="1" stopColor="#94a4c4" /></linearGradient>
          <linearGradient id="go" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#d99a28" /><stop offset="0.28" stopColor="#fff0b0" /><stop offset="0.6" stopColor="#dca032" /><stop offset="1" stopColor="#8a5a14" /></linearGradient>
          {[['g1', '#fff3bd', '#e6b142', '#b87a1c'], ['g2', '#ffe28a', '#d9982a', '#9a6214'], ['g3', '#e6b04a', '#b0741c', '#6d430c']].map(([id, a, b, c]) => <linearGradient key={id} id={id} x1="0" y1="0" x2="1" y2="0.3"><stop offset="0" stopColor={a} /><stop offset="0.5" stopColor={b} /><stop offset="1" stopColor={c} /></linearGradient>)}
          <clipPath id="lf"><path d={LEAF} /></clipPath>
          <linearGradient id="pl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fd0e6" /><stop offset="1" stopColor="#2a7fb4" /></linearGradient>
          <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e9eef6" /><stop offset="1" stopColor="#b9c6dc" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#sk)" />
        {[[1500, 210, 1.1], [1800, 330, 0.8], [1330, 380, 0.7]].map(([x, y, s], i) => <path key={i} transform={`translate(${x + wave(t, 1, i / 3) * 24} ${y}) scale(${s})`} d="M-150 20C-164 -6 -122 -20 -98 -12C-84 -48 -22 -52 -4 -20C30 -44 84 -24 86 0C124 -6 144 14 130 24Z" fill="#fff" opacity={0.75} />)}
        {/* kubah + menara jauh */}
        <g opacity={0.9}><path d="M1240 760V640H1920V760Z" fill="#eef3fa" />{[[1420, 640, 1], [1610, 640, 1.5], [1810, 640, 1]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-62 0V-26H62V0Z" fill="#fbfcff" /><path d="M-56 -26C-78 -66 -40 -98 0 -134C40 -98 78 -66 56 -26Z" fill="#ffffff" /><path d="M14 -26C52 -60 40 -96 0 -134C40 -98 78 -66 56 -26Z" fill="#c6d4e8" /><path d="M0 -132V-152" stroke="#dca032" strokeWidth={5} /><circle cy={-154} r={5} fill="#f3c95a" /></g>)}<path d="M1300 760V430H1330V760ZM1292 520H1338V532H1292ZM1306 430V376H1324V430Z" fill="#fbfcff" /><path d="M1302 376Q1315 340 1328 376Z" fill="#dca032" />{Array.from({length: 11}, (_, i) => <path key={i} d={`M${1262 + i * 60} 760V708Q${1282 + i * 60} 676 ${1302 + i * 60} 708V760Z`} fill="#b9cbe2" />)}</g>
        {/* kolam pantulan */}
        <rect y={756} width={W} height={330} fill="url(#fl)" /><path d="M1010 800H1920V930H880Z" fill="url(#pl)" /><path d="M1010 800H1920M880 930H1920M1010 800L880 930" stroke="#fff" strokeWidth={9} />{Array.from({length: 15}, (_, i) => <path key={i} d={`M${1000 + ((i * 173) % 860) + wave(t, 1, i * 0.21) * 26} ${818 + ((i * 41) % 100)}h${50 + (i % 4) * 26}`} stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.35 + 0.3 * wave(t, 2, i * 0.17)} />)}<path d="M1560 806Q1610 900 1660 806Z" fill="#fff" opacity={0.4} />
        {Array.from({length: 9}, (_, i) => <path key={i} d={`M${i * 250 - 200} 1080L${i * 170 + 60} 940`} stroke="#93a3c0" strokeWidth={3} opacity={0.4} />)}<path d="M0 942H1920" stroke="#93a3c0" strokeWidth={3} opacity={0.4} />
        {column(COL[0], 0)}
        {column(COL[1], 1)}{column(COL[2], 2)}
        <path d="M0 0H1920V58H0Z" fill="#fdfdff" /><path d="M0 58H1920V74H0Z" fill="url(#go)" /><path d="M0 74H1920V86H0Z" fill="#9fb0cc" opacity={0.4} />{Array.from({length: 33}, (_, i) => <path key={i} d={`M${i * 60 + 30} 12L${i * 60 + 46} 30L${i * 60 + 30} 48L${i * 60 + 14} 30Z`} fill={i % 2 ? '#2f62b8' : '#dca032'} />)}
        {/* serbuk emas */}
        {Array.from({length: 26}, (_, i) => { const p = (t * 2 + i / 26) % 1, c = COL[i % 3]; return <circle key={i} cx={c.x + Math.sin(i * 2.3) * 190 * c.s + Math.sin(p * TAU + i) * 18} cy={c.y - 780 * c.s + p * 420 * c.s} r={(2 + (i % 3)) * Math.sin(p * Math.PI)} fill="#f0bd4a" opacity={0.85} />; })}
      </svg>
    </AbsoluteFill>
  );
};
