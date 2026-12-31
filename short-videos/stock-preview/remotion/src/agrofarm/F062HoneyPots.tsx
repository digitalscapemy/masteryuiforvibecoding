import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Periuk madu kelulut dari atas: gugusan mangkuk lilin ambar, paras madu naik turun, buih dan kilat bergerak. */
const r = mulberry32(62);
type Pot = {x: number; y: number; s: number; open: boolean; ph: number; tone: number; rim: number[]};
const POTS: Pot[] = (() => {
  const o: Pot[] = [];
  for (let k = 0; k < 6000 && o.length < 88; k++) {
    const x = -60 + r() * 2040, y = -60 + r() * 1200, big = k < 1800, s = big ? 92 + r() * 48 : 46 + r() * 34;
    const edge = 1240 + 190 * Math.sin(y / 170) - y * 0.24 + 130; if (x > edge) continue;
    if (o.every((p) => Math.hypot(p.x - x, p.y - y) > (p.s + s) * 0.86)) o.push({x, y, s, open: r() < (big ? 0.72 : 0.4), ph: r(), tone: r(), rim: Array.from({length: 14}, () => 0.93 + r() * 0.14)});
  }
  return o.sort((a, b) => a.y - b.y || a.x - b.x);
})();
const ring = (q: number[], s: number, sy = 1) => { const n = q.length, P = q.map((k, i) => [Math.cos((i / n) * TAU) * s * k, Math.sin((i / n) * TAU) * s * k * sy]); let d = ''; P.forEach((p, i) => { const e = P[(i + 1) % n], m = [(p[0] + e[0]) / 2, (p[1] + e[1]) / 2]; d += i ? `Q${p} ${m}` : `M${m}`; }); return d + `Q${P[0]} ${[(P[0][0] + P[1][0]) / 2, (P[0][1] + P[1][1]) / 2]}Z`; };
const STRUT = POTS.flatMap((a, i) => POTS.slice(i + 1).filter((b) => Math.hypot(a.x - b.x, a.y - b.y) < (a.s + b.s) * 1.12).map((b) => ({a, b})));
const DUST = Array.from({length: 60}, () => ({x: 1100 + r() * 800, y: r() * H, s: 1 + r() * 3, ph: r()}));
const RES = Array.from({length: 26}, () => ({x: 1380 + r() * 560, y: r() * H, s: 14 + r() * 60, ph: r()}));

export const F062HoneyPots: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#1c0810'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" gradientUnits="userSpaceOnUse" cx="560" cy="430" r="1500"><stop offset="0" stopColor="#8a3b12" /><stop offset="0.45" stopColor="#4a1516" /><stop offset="1" stopColor="#14050c" /></radialGradient>
          {[['#ffdc8a', '#e08a26', '#7c320e'], ['#ffd07a', '#c96a1c', '#5e210d'], ['#ffe7a6', '#eda43a', '#8f4312']].map((c, i) => <radialGradient key={i} id={`w${i}`} cx="0.34" cy="0.26" r="0.85"><stop offset="0" stopColor={c[0]} /><stop offset="0.42" stopColor={c[1]} /><stop offset="1" stopColor={c[2]} /></radialGradient>)}
          <radialGradient id="ho" cx="0.6" cy="0.7" r="0.8"><stop offset="0" stopColor="#ffca45" /><stop offset="0.45" stopColor="#e07f10" /><stop offset="1" stopColor="#7a2a04" /></radialGradient>
          <radialGradient id="sss"><stop offset="0" stopColor="#ffdf7a" stopOpacity="0.95" /><stop offset="1" stopColor="#ff9a1f" stopOpacity="0" /></radialGradient>
          <radialGradient id="sh"><stop offset="0.6" stopColor="#120308" stopOpacity="0.75" /><stop offset="1" stopColor="#120308" stopOpacity="0" /></radialGradient>
          <linearGradient id="vg" x1="0" y1="0" x2="1" y2="0"><stop offset="0.45" stopColor="#14050c" stopOpacity="0" /><stop offset="0.86" stopColor="#14050c" stopOpacity="0.75" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {RES.map((q, i) => <ellipse key={i} cx={q.x} cy={q.y} rx={q.s * 1.5} ry={q.s} fill="#5a1d18" opacity={0.22 + 0.06 * wave(t, 1, q.ph)} />)}
        {POTS.map((p, i) => <circle key={i} cx={p.x + 20} cy={p.y + 28} r={p.s * 1.22} fill="url(#sh)" />)}
        {STRUT.map(({a, b}, i) => <path key={i} d={`M${a.x} ${a.y}L${b.x} ${b.y}`} stroke={i % 2 ? '#8a4313' : '#a9571a'} strokeWidth={22 + (i % 4) * 6} strokeLinecap="round" />)}
        {POTS.map((p, i) => {
          const lv = 0.5 + 0.5 * wave(t, 1, p.ph), m = p.s * 0.66, gl = Math.max(0, wave(t, 2, -(p.x + p.y) / 1500));
          const hr = m * (0.72 + 0.24 * lv), hy = m * 0.16 * (1 - lv);
          return (
            <g key={i} transform={`translate(${p.x} ${p.y})`}>
              <path d={ring(p.rim, p.s * 1.04)} fill={`url(#w${Math.floor(p.tone * 3)})`} />
              <path d={ring(p.rim, p.s * 1.03)} fill="none" stroke="#4a1a0a" strokeWidth={3} opacity={0.5} />
              <circle r={p.s * 0.9} fill="url(#sss)" opacity={0.18 + 0.3 * gl} />
              {[0.8, 0.9].map((k, j) => <path key={k} d={ring(p.rim, p.s * k)} fill="none" stroke={j ? '#6e2a0c' : '#ffd98c'} strokeWidth={2.4} opacity={0.28} />)}
              {p.open ? <g>
                <path d={ring(p.rim, m * 1.13)} fill="#ffcf72" /><path d={ring(p.rim, m * 1.13)} fill="none" stroke="#fff0c0" strokeWidth={3} opacity={0.6} transform="translate(-1.5 -2)" />
                <path d={ring(p.rim, m)} fill="#3a0f05" />
                <g transform={`translate(${-hy * 0.3} ${hy})`}><path d={ring(p.rim, hr)} fill="url(#ho)" /><circle cx={hr * 0.2} cy={hr * 0.28} r={hr * 0.62} fill="url(#sss)" opacity={0.5 + 0.35 * gl} />
                  <path d={ring(p.rim, hr * 0.95)} fill="none" stroke="#ffe08a" strokeWidth={3} opacity={0.55} />
                  {[0, 1, 2].map((k) => { const q = (t * 2 + p.ph + k / 3) % 1, a = p.ph * 20 + k * 2.3, s = Math.sin(q * Math.PI); return <circle key={k} cx={Math.cos(a) * hr * 0.5} cy={Math.sin(a) * hr * 0.5} r={s * p.s * 0.075} fill="#ffe9a8" fillOpacity={0.35} stroke="#fff4c9" strokeWidth={2} opacity={s} />; })}
                  <g transform={`rotate(${wave(t, 1, p.ph) * 16})`}><path d={`M${-hr * 0.66} ${-hr * 0.16}A${hr * 0.68} ${hr * 0.68} 0 0 1 ${-hr * 0.12} ${-hr * 0.66}`} stroke="#fffbe6" strokeWidth={p.s * 0.09} fill="none" strokeLinecap="round" opacity={0.9} /><circle cx={hr * 0.12} cy={-hr * 0.66} r={p.s * 0.045} fill="#fffbe6" opacity={0.9} /></g></g>
              </g> : <g><path d={ring(p.rim, p.s * 0.5)} fill="#ffd88a" opacity={0.32} transform={`translate(${-p.s * 0.14} ${-p.s * 0.18})`} /><ellipse cx={-p.s * 0.34} cy={-p.s * 0.42} rx={p.s * 0.2} ry={p.s * 0.11} fill="#fff6d4" opacity={0.5 + 0.4 * gl} transform={`rotate(-38 ${-p.s * 0.34} ${-p.s * 0.42})`} /><path d={ring(p.rim, p.s * 0.2)} fill="none" stroke="#7a3310" strokeWidth={3} opacity={0.5} /></g>}
            </g>
          );
        })}
        <rect width={W} height={H} fill="url(#vg)" />
        {/* dua kelulut berjalan pada laluan tertutup */}
        {[[620, 470, 190, 90, 0], [980, 760, 120, 150, 0.45]].map(([cx, cy, a, b, ph], i) => { const w = TAU * (t + ph), x = cx + Math.cos(w) * a, y = cy + Math.sin(w) * b, an = (Math.atan2(Math.cos(w) * b, -Math.sin(w) * a) * 180) / Math.PI, st = wave(t, 26, ph) * 9; return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${an}) scale(1.35)`}><g transform="translate(6 9)" opacity={0.4}><ellipse cx={-26} rx={34} ry={17} /><ellipse cx={16} rx={16} ry={14} /></g>
            {[-1, 1].map((s) => [14, 2, -10].map((lx, k) => <path key={`${s}${k}`} d={`M${lx} 0q${4 + (k % 2 ? st : -st) * s * 0.6} ${s * 22} ${(k - 1) * -14 + (k % 2 ? st : -st) * s} ${s * 36}`} stroke="#160c08" strokeWidth={3.4} fill="none" strokeLinecap="round" />))}
            <ellipse cx={-28} rx={30} ry={15} fill="#2b1a12" /><path d="M-18 -14V14M-29 -15V15M-40 -13V13" stroke="#96703f" strokeWidth={3} /><circle cx={6} r={16} fill="#1b100c" /><ellipse cx={4} cy={-3} rx={10} ry={8} fill="#5e4638" /><circle cx={27} r={11} fill="#140b08" /><ellipse cx={30} cy={-7} rx={5} ry={4} fill="#6b5248" /><ellipse cx={30} cy={7} rx={5} ry={4} fill="#6b5248" /><path d={`M35 -4q12 -4 18 ${-10 + wave(t, 7, ph) * 3}M35 4q12 4 18 ${10 + wave(t, 7, ph + 0.4) * 3}`} stroke="#140b08" strokeWidth={2.4} fill="none" />
            {[-1, 1].map((s) => <path key={s} d={`M6 ${s * 6}C-16 ${s * 22} -56 ${s * 26} -66 ${s * 12}C-50 ${s * 4} -14 ${s * 2} 6 ${s * 6}Z`} fill="#fff6d8" opacity={0.55} stroke="#c79a5a" strokeWidth={1.4} />)}</g>); })}
        {DUST.map((d, i) => <circle key={i} cx={d.x + wave(t, 1, d.ph) * 40} cy={d.y + wave(t, 1, d.ph + 0.25) * 40} r={d.s} fill="#ffc667" opacity={0.3 + 0.3 * wave(t, 2, d.ph * 3)} />)}
      </svg>
    </AbsoluteFill>
  );
};
