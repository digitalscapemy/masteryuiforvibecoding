import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Sel yis dalam cecair penapaian amber: tunas membesar, berpisah lalu hanyut; buih gas naik. */
const r = mulberry32(436);
type C = {x: number; y: number; R: number; a: number; p: number; k: number; b: number; f: number};
const mk = (x: number, y: number, R: number, b: number, p: number, f = 1): C => ({x, y, R, a: r() * 360, p, k: r() > 0.5 ? 1 : -1, b, f});
const CELLS: C[] = [mk(250, 840, 128, -38, 0.42), mk(820, 860, 104, -70, 0.78), mk(180, 330, 98, 20, 0.92), mk(850, 260, 92, 140, 0.2), mk(520, 520, 190, -52, 0.05)];
const FAR = Array.from({length: 15}, () => mk(r() * W, r() * H, 26 + r() * 34, r() * 360, r(), 0));
const bub = Array.from({length: 74}, () => ({x: r() * W, p: r(), s: 4 + r() * r() * 34, k: 1 + Math.floor(r() * 3), w: r()}));
const gran = Array.from({length: 26}, () => [r() * TAU, Math.sqrt(r()), 0.02 + r() * 0.035]);

const Cell: React.FC<{R: number; t: number; p: number; sq?: number}> = ({R, t, p, sq = 0}) => {
  const w = 1 + 0.022 * wave(t, 3, p) + sq, h = 1.16 * (1 - 0.022 * wave(t, 3, p) - sq * 0.5);
  return (
    <g>
      <ellipse cx={R * 0.12} cy={R * 0.2} rx={R * w * 1.04} ry={R * h * 1.02} fill="#7a3208" opacity={0.28} />
      <ellipse rx={R * w} ry={R * h} fill="url(#cw)" /><ellipse rx={R * w * 0.93} ry={R * h * 0.94} fill="url(#cy)" />
      {gran.map((g, i) => <circle key={i} cx={Math.cos(g[0] + 0.5 * wave(t, 1, p + i * 0.03)) * g[1] * R * 0.78} cy={Math.sin(g[0] + 0.5 * wave(t, 1, p + i * 0.03)) * g[1] * R * 0.9} r={R * g[2]} fill={i % 3 ? '#fff0c0' : '#b3560f'} opacity={0.6} />)}
      <g transform={`translate(${-R * 0.22 + R * 0.04 * wave(t, 1, p)} ${R * 0.26})`}><circle r={R * 0.4} fill="url(#va)" stroke="#fff3cf" strokeOpacity={0.55} strokeWidth={R * 0.025} /><path d={`M${-R * 0.24} ${-R * 0.12}A${R * 0.28} ${R * 0.28} 0 0 1 ${R * 0.02} ${-R * 0.27}`} stroke="#fff" strokeOpacity={0.75} strokeWidth={R * 0.045} fill="none" strokeLinecap="round" /></g>
      <circle cx={R * 0.3} cy={-R * 0.34} r={R * 0.24} fill="url(#nu)" /><circle cx={R * 0.33} cy={-R * 0.3} r={R * 0.085} fill="#7a240c" opacity={0.75} />
      <path d={`M${-R * 0.74} ${-R * 0.42}C${-R * 0.62} ${-R * 0.86} ${-R * 0.2} ${-R * 1.04} ${R * 0.14} ${-R * 1.0}`} stroke="#fffbe8" strokeOpacity={0.9} strokeWidth={R * 0.07} fill="none" strokeLinecap="round" /><path d={`M${R * 0.8} ${R * 0.36}C${R * 0.68} ${R * 0.78} ${R * 0.4} ${R * 0.98} ${R * 0.1} ${R * 1.02}`} stroke="#ffe3a0" strokeOpacity={0.7} strokeWidth={R * 0.045} fill="none" strokeLinecap="round" />
    </g>
  );
};

export const F436YeastBudding: React.FC = () => {
  const t = useT(), sm = (x: number) => { const q = Math.max(0, Math.min(1, x)); return q * q * (3 - 2 * q); };
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0.35" y2="1"><stop offset="0" stopColor="#ffe08a" /><stop offset="0.45" stopColor="#f5a92e" /><stop offset="1" stopColor="#a84a0c" /></linearGradient>
          <radialGradient id="lt" cx="0.32" cy="0.3" r="0.6"><stop offset="0" stopColor="#fff8d0" stopOpacity="0.85" /><stop offset="1" stopColor="#fff2b8" stopOpacity="0" /></radialGradient>
          <radialGradient id="cw" cx="0.4" cy="0.35" r="0.7"><stop offset="0.6" stopColor="#ffdf8e" /><stop offset="1" stopColor="#c96a14" /></radialGradient>
          <radialGradient id="cy" cx="0.38" cy="0.3" r="0.8"><stop offset="0" stopColor="#fff7d6" /><stop offset="0.5" stopColor="#ffd574" /><stop offset="1" stopColor="#e08a22" /></radialGradient>
          <radialGradient id="va" cx="0.4" cy="0.35"><stop offset="0" stopColor="#fff9e4" stopOpacity="0.85" /><stop offset="1" stopColor="#f5b04a" stopOpacity="0.55" /></radialGradient>
          <radialGradient id="nu" cx="0.4" cy="0.35"><stop offset="0" stopColor="#ffb27c" /><stop offset="1" stopColor="#c44d1c" /></radialGradient>
          <radialGradient id="bb" cx="0.38" cy="0.32" r="0.68"><stop offset="0" stopColor="#fffdf0" stopOpacity="0.7" /><stop offset="0.6" stopColor="#fff2c0" stopOpacity="0.08" /><stop offset="0.93" stopColor="#fffbe0" stopOpacity="0.6" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
          <radialGradient id="fr"><stop offset="0" stopColor="#ffe9ae" stopOpacity="0.7" /><stop offset="0.75" stopColor="#ffd47a" stopOpacity="0.5" /><stop offset="1" stopColor="#ffd47a" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#lt)" />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M-50 ${180 + i * 250 + 26 * wave(t, 1, i * 0.2)}C500 ${60 + i * 260} 1200 ${400 + i * 200} 1980 ${120 + i * 260 + 26 * wave(t, 1, i * 0.2 + 0.4)}`} stroke="#fff3c0" strokeOpacity={0.1} strokeWidth={60 + i * 16} fill="none" />)}
        {FAR.map((c, i) => <g key={i} transform={`translate(${c.x + 40 * wave(t, 1, c.p)} ${c.y + 30 * wave(t, 1, c.p + 0.25)}) rotate(${c.a + 14 * wave(t, 1, c.p)})`} opacity={0.6}><ellipse rx={c.R} ry={c.R * 1.2} fill="url(#fr)" /><ellipse cx={c.R * 0.6} cy={-c.R * 1.3} rx={c.R * 0.6} ry={c.R * 0.7} fill="url(#fr)" /></g>)}
        {bub.map((b, i) => i % 2 ? null : (() => { const p = (t * b.k + b.p) % 1; return <circle key={i} cx={b.x + 22 * Math.sin(TAU * (p * 2 + b.w))} cy={H + 60 - p * (H + 120)} r={b.s * (0.6 + 0.5 * p)} fill="url(#bb)" opacity={0.75} />; })())}
        {CELLS.map((c, i) => {
          const p = (t + c.p) % 1, g = sm(p / 0.62), sep = sm((p - 0.62) / 0.36), o = Math.min(1, p * 14) * (1 - sm((p - 0.86) / 0.13)), br = c.R * (0.08 + 0.62 * g), an = ((c.b + 10 * wave(t, 1, c.p)) * Math.PI) / 180, d = c.R * (0.98 + 0.52 * g) + sep * c.R * 1.7, x = c.x + 16 * wave(t, 1, c.p), y = c.y + 14 * wave(t, 1, c.p + 0.25), bx = Math.cos(an) * d, by = Math.sin(an) * d * 1.05 - sep * c.R * 0.5;
          const nk = 1 - sm((p - 0.56) / 0.12), nw = c.R * 0.22 * Math.min(1, g * 2) * nk;
          return <g key={i} transform={`translate(${x} ${y})`}>
            <g opacity={o} transform={`translate(${bx} ${by}) rotate(${(an * 180) / Math.PI + 90 + sep * 70 * c.k})`}><Cell R={br} t={t} p={c.p + 0.3} sq={0.05 * (1 - g)} /></g>
            <g transform={`rotate(${(an * 180) / Math.PI + 90})`}><Cell R={c.R} t={t} p={c.p} /></g>
            {nw > 1 && <g transform={`rotate(${(an * 180) / Math.PI})`} opacity={o}><path d={`M${c.R * 0.98} ${-nw}Q${c.R * 1.06} 0 ${c.R * 0.98} ${nw}`} stroke="#b9590f" strokeWidth={c.R * 0.05} fill="none" strokeLinecap="round" /><path d={`M${c.R * 1.03} ${-nw * 0.9}Q${c.R * 1.1} 0 ${c.R * 1.03} ${nw * 0.9}`} stroke="#fff0bd" strokeWidth={c.R * 0.035} fill="none" strokeLinecap="round" /></g>}
          </g>;
        })}
        {bub.map((b, i) => i % 2 === 0 ? null : (() => { const p = (t * b.k + b.p) % 1; return <circle key={i} cx={b.x + 26 * Math.sin(TAU * (p * 2 + b.w))} cy={H + 80 - p * (H + 160)} r={b.s * 1.25 * (0.6 + 0.5 * p)} fill="url(#bb)" />; })())}
      </svg>
    </AbsoluteFill>
  );
};
