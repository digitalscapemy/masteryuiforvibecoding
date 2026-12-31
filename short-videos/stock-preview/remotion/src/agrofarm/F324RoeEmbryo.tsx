import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Telur ikan lutsinar di bawah mikroskop: embrio berpusing dan berkedut, mata berkilau, jantung berdenyut. */
const r = mulberry32(9);
const EGG = [{x: 1130, y: 520, R: 330, ph: 0, d: 1}, {x: 1690, y: 300, R: 235, ph: 0.35, d: -1}, {x: 1650, y: 850, R: 260, ph: 0.6, d: 1}, {x: 640, y: 905, R: 225, ph: 0.8, d: -1}, {x: 700, y: 210, R: 170, ph: 0.2, d: 1}];
const BACK = Array.from({length: 26}, () => ({x: r() * W, y: r() * H, R: 50 + r() * 120, o: 0.12 + r() * 0.24, ph: r()}));
const Egg: React.FC<{e: (typeof EGG)[number]; t: number; i: number}> = ({e, t, i}) => {
  const {R} = e, tw = Math.pow(Math.max(0, wave(t, 3, e.ph)), 6), rot = e.d * 360 * t + e.ph * 360, beat = 1 + 0.18 * wave(t, 14, e.ph), bx = wave(t, 1, e.ph) * 7, by = wave(t, 1, e.ph + 0.25) * 9;
  // tulang belakang embrio melengkung dalam bulatan
  const n = 26, rr = R * 0.66, spine = Array.from({length: n + 1}, (_, k) => { const u = k / n, a = -0.5 + u * (4.35 - tw * 0.8), q = rr * (1 - 0.1 * u + 0.035 * Math.sin(TAU * (6 * t - u * 1.6) + i) * u * (0.6 + tw * 2)); return [Math.cos(a) * q, Math.sin(a) * q, a] as const; });
  const w = (u: number) => R * (u < 0.16 ? 0.2 * Math.sqrt(Math.max(0.05, 1 - ((0.16 - u) / 0.17) ** 2)) : 0.2 - 0.17 * Math.pow((u - 0.16) / 0.84, 0.62)) * 0.8;
  const out = (s: number, k = 1) => spine.map((p, j) => { const q = w(j / n) * k; return `${(p[0] + Math.cos(p[2]) * q * s).toFixed(1)} ${(p[1] + Math.sin(p[2]) * q * s).toFixed(1)}`; });
  const hd = spine[2], g = `eg${i}`;
  return (
    <g transform={`translate(${e.x + bx} ${e.y + by})`}>
      <ellipse cx={R * 0.08} cy={R * 0.14} rx={R * 1.04} ry={R * 1.02} fill="#5a0f0c" opacity={0.25} />
      <circle r={R} fill="url(#yo)" transform={`scale(1)`} />
      <g transform={`rotate(${rot})`}>
        {/* kuning telur + titis minyak */}
        <circle cx={-R * 0.02} cy={0} r={R * 0.47} fill="url(#yk)" />{[[0.12, -0.2, 0.15], [-0.18, 0.1, 0.1], [0.16, 0.16, 0.08], [-0.08, -0.22, 0.06], [-0.24, -0.1, 0.05]].map(([x, y, q], k) => <g key={k}><circle cx={x * R} cy={y * R} r={q * R} fill="#ffb648" opacity={0.85} /><circle cx={(x - q * 0.3) * R} cy={(y - q * 0.3) * R} r={q * R * 0.32} fill="#fff6d0" opacity={0.9} /></g>)}
        {Array.from({length: 9}, (_, k) => { const a = 0.4 + k * 0.42; return <path key={k} d={`M${Math.cos(a) * R * 0.5} ${Math.sin(a) * R * 0.5}Q${Math.cos(a + 0.3) * R * 0.32} ${Math.sin(a + 0.3) * R * 0.32} ${Math.cos(a + 0.1) * R * 0.16} ${Math.sin(a + 0.1) * R * 0.16}`} stroke="#c92f1c" strokeWidth={R * 0.014} fill="none" opacity={0.6} strokeDasharray={`${R * 0.05} ${R * 0.03}`} strokeDashoffset={-((t * 14) % 1) * R * 0.08} />; })}
        <path d={`M${out(1.25).join('L')}L${out(-1).reverse().join('L')}Z`} fill="#fff0dc" opacity={0.4} />
        <path d={`M${out(1).join('L')}L${out(-1).reverse().join('L')}Z`} fill={`url(#bd)`} stroke="#ffe8cf" strokeWidth={R * 0.01} strokeLinejoin="round" />
        {spine.slice(6, n).map((p, k) => { const q = w((k + 6) / n) * 0.78; return <path key={k} d={`M${p[0] + Math.cos(p[2]) * q} ${p[1] + Math.sin(p[2]) * q}L${p[0] - Math.cos(p[2]) * q} ${p[1] - Math.sin(p[2]) * q}`} stroke="#a84a36" strokeWidth={R * 0.01} opacity={0.5} />; })}
        <path d={`M${spine.slice(3).map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L')}`} stroke="#b8492f" strokeWidth={R * 0.022} fill="none" strokeLinecap="round" opacity={0.7} />
        {Array.from({length: 16}, (_, k) => { const p = spine[5 + k], s = k % 2 ? 0.5 : -0.4; return <circle key={k} cx={p[0] + Math.cos(p[2]) * w((5 + k) / n) * s} cy={p[1] + Math.sin(p[2]) * w((5 + k) / n) * s} r={R * 0.013} fill="#4a1a18" opacity={0.75} />; })}
        <circle cx={spine[5][0] - Math.cos(spine[5][2]) * R * 0.13} cy={spine[5][1] - Math.sin(spine[5][2]) * R * 0.13} r={R * 0.055 * beat} fill="#e0261c" />
        <circle cx={hd[0]} cy={hd[1]} r={R * 0.115} fill="#1a1a2c" /><circle cx={hd[0]} cy={hd[1]} r={R * 0.115} fill="none" stroke="#e8c26a" strokeWidth={R * 0.018} /><g transform={`translate(${hd[0]} ${hd[1]}) rotate(${-rot})`}><circle cx={-R * 0.035} cy={-R * 0.04} r={R * 0.032} fill="#fff" /><circle cx={R * 0.035} cy={R * 0.04} r={R * 0.014} fill="#9fd4ff" /></g>
      </g>
      {/* kulit telur */}
      <circle r={R} fill="url(#sh)" /><circle r={R * 0.985} fill="none" stroke="#fff2dc" strokeWidth={R * 0.022} opacity={0.8} /><circle r={R * 0.93} fill="none" stroke="#ffb27a" strokeWidth={R * 0.01} opacity={0.7} />
      <path d={`M${-R * 0.72} ${-R * 0.34}A${R * 0.8} ${R * 0.8} 0 0 1 ${-R * 0.16} ${-R * 0.78}`} stroke="#fff" strokeWidth={R * 0.075} fill="none" strokeLinecap="round" opacity={0.82} /><circle cx={R * 0.52} cy={R * 0.6} r={R * 0.05} fill="#fff" opacity={0.55} />
    </g>
  );
};
export const F324RoeEmbryo: React.FC = () => {
  const t = useT();
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#e4572e'}}>
      <defs>
        <radialGradient id="bg" cx="0.2" cy="0.25" r="1.1"><stop offset="0" stopColor="#ffe3b8" /><stop offset="0.35" stopColor="#ffb070" /><stop offset="0.75" stopColor="#ec6a3c" /><stop offset="1" stopColor="#a92c20" /></radialGradient>
        <radialGradient id="yo" cx="0.4" cy="0.35" r="0.72"><stop offset="0" stopColor="#ffdca4" stopOpacity="0.75" /><stop offset="0.6" stopColor="#ff9450" stopOpacity="0.6" /><stop offset="1" stopColor="#d13a1e" stopOpacity="0.8" /></radialGradient>
        <radialGradient id="yk" cx="0.4" cy="0.35" r="0.7"><stop offset="0" stopColor="#ffdf8a" /><stop offset="0.6" stopColor="#ff9a34" /><stop offset="1" stopColor="#dc4a16" /></radialGradient>
        <linearGradient id="bd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe9d2" stopOpacity="0.97" /><stop offset="1" stopColor="#f2a988" stopOpacity="0.95" /></linearGradient>
        <radialGradient id="sh" cx="0.42" cy="0.38" r="0.62"><stop offset="0.6" stopColor="#fff" stopOpacity="0" /><stop offset="0.9" stopColor="#ffd2a6" stopOpacity="0.28" /><stop offset="1" stopColor="#8a1f14" stopOpacity="0.4" /></radialGradient>
        <radialGradient id="bk"><stop offset="0" stopColor="#ffd09a" stopOpacity="0.4" /><stop offset="0.82" stopColor="#ffb878" stopOpacity="0.55" /><stop offset="0.92" stopColor="#fff0d8" stopOpacity="0.8" /><stop offset="1" stopColor="#fff0d8" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {BACK.map((b, i) => <circle key={i} cx={b.x + wave(t, 1, b.ph) * 24} cy={b.y + wave(t, 1, b.ph + 0.25) * 20} r={b.R} fill="url(#bk)" opacity={b.o} />)}
      {EGG.slice(1).reverse().map((e, i) => <Egg key={i} e={e} t={t} i={i + 1} />)}<Egg e={EGG[0]} t={t} i={0} />
      {Array.from({length: 40}, (_, i) => <circle key={i} cx={(i * 577) % 1920 + wave(t, 1, i * 0.13) * 30} cy={(i * 331) % 1080 + wave(t, 1, i * 0.31) * 26} r={2 + (i % 4) * 1.6} fill="#fff6e2" opacity={0.35 + 0.3 * wave(t, 2, i * 0.21)} />)}
    </svg>
  );
};
