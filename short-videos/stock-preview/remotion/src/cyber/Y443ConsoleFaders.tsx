import React from 'react';
import {H, useT, W, wave} from '../lib';

/** Konsol makro berperspektif: peluncur bergerak, tombol berputar, meter LED naik turun. Unjuran dikira sendiri. */
const P = (x: number, y: number, z = 0): [number, number] => { const d = 1 / (1.35 - y * 0.11); return [960 + (x - 6) * 172 * d, 300 + (y * 118 - z * 120) * d + y * 12]; };
const q = (a: [number, number][]) => 'M' + a.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + 'Z';
const rect = (x: number, y: number, w: number, h: number, z = 0) => q([P(x, y, z), P(x + w, y, z), P(x + w, y + h, z), P(x, y + h, z)]);
const CH = Array.from({length: 13}, (_, i) => i);
const COL = (i: number) => (i % 6 === 4 ? '#ffb52e' : i === 8 ? '#ff5a4a' : '#3fe0f0');
export const Y443ConsoleFaders: React.FC = () => {
  const t = useT();
  const lv = (i: number) => 0.5 + 0.28 * wave(t, 1 + (i % 2), i * 0.13) + 0.14 * wave(t, 3, i * 0.29);
  const box = (x: number, y: number, w: number, h: number, z0: number, z1: number, top: string, fr: string, sd: string) => <g><path d={q([P(x, y + h, z0), P(x + w, y + h, z0), P(x + w, y + h, z1), P(x, y + h, z1)])} fill={fr} />{x + w / 2 < 6 ? <path d={q([P(x + w, y, z0), P(x + w, y + h, z0), P(x + w, y + h, z1), P(x + w, y, z1)])} fill={sd} /> : <path d={q([P(x, y, z0), P(x, y + h, z0), P(x, y + h, z1), P(x, y, z1)])} fill={sd} />}<path d={rect(x, y, w, h, z1)} fill={top} /></g>;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#0a0d11'}}>
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#07090c" /><stop offset="1" stopColor="#1a2129" /></linearGradient>
        <linearGradient id="pn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#232b34" /><stop offset="0.5" stopColor="#1a2027" /><stop offset="1" stopColor="#0e1217" /></linearGradient>
        <radialGradient id="cy"><stop offset="0" stopColor="#3fe0f0" stopOpacity="0.5" /><stop offset="1" stopColor="#3fe0f0" stopOpacity="0" /></radialGradient><radialGradient id="am"><stop offset="0" stopColor="#ffb52e" stopOpacity="0.5" /><stop offset="1" stopColor="#ffb52e" stopOpacity="0" /></radialGradient><radialGradient id="re"><stop offset="0" stopColor="#ff5a4a" stopOpacity="0.6" /><stop offset="1" stopColor="#ff5a4a" stopOpacity="0" /></radialGradient>
        <radialGradient id="kb" cx="0.36" cy="0.28" r="0.85"><stop offset="0" stopColor="#8a97a5" /><stop offset="0.45" stopColor="#3b454f" /><stop offset="1" stopColor="#12171c" /></radialGradient>
        <linearGradient id="fd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f3f6f9" /><stop offset="1" stopColor="#97a3af" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {Array.from({length: 26}, (_, i) => <circle key={i} cx={(i * 283) % 1920} cy={30 + ((i * 97) % 200)} r={16 + (i % 5) * 13} fill={i % 3 ? '#3fe0f0' : '#ffb52e'} opacity={0.07 + 0.05 * wave(t, 1 + (i % 3), i * 0.19)} />)}
      <path d={q([P(-3, 0), P(15, 0), P(15, 6.6), P(-3, 6.6)])} fill="url(#pn)" /><path d={`M${P(-3, 0)}L${P(15, 0)}`} stroke="#7fdbe6" strokeWidth={4} opacity={0.5} />
      {Array.from({length: 15}, (_, i) => <path key={i} d={`M${P(i - 0.98, 0.05)}L${P(i - 0.98, 6.6)}`} stroke="#05070a" strokeWidth={5} opacity={0.75} />)}
      {CH.map((i) => { const x = i - 0.5 - 0.0, L = lv(i), c = COL(i), n = 12, fy = 5.25 - 2.05 * L;
        return <g key={i}>
          {/* meter */}
          <path d={rect(x + 0.12, 0.25, 0.76, 0.16)} fill="#05070a" />{Array.from({length: n}, (_, k) => <path key={k} d={rect(x + 0.14 + k * 0.061, 0.28, 0.048, 0.1)} fill={k / n < L ? (k > 9 ? '#ff5a4a' : k > 7 ? '#ffb52e' : '#3fe0a0') : '#1b2229'} />)}
          {/* tombol */}
          {[0.95, 1.85].map((y, k) => { const p = P(x + 0.5, y, 0.24), b = P(x + 0.5, y, 0), s = (P(x + 1, y)[0] - P(x, y)[0]) * 0.27, a = -135 + 270 * (0.5 + 0.42 * wave(t, 1 + ((i + k) % 2), i * 0.21 + k * 0.4)), dots = 11; return <g key={k}>{Array.from({length: dots}, (_, m) => { const an = ((-225 + (m * 270) / (dots - 1)) * Math.PI) / 180, on = m / (dots - 1) <= (a + 135) / 270; return <circle key={m} cx={b[0] + Math.cos(an) * s * 1.5} cy={b[1] + Math.sin(an) * s * 1.02} r={s * 0.085} fill={on ? c : '#2b343d'} />; })}
            <ellipse cx={b[0] + 8} cy={b[1] + 8} rx={s * 1.12} ry={s * 0.76} fill="#000" opacity={0.6} /><path d={`M${b[0] - s} ${b[1]}L${p[0] - s * 0.88} ${p[1]}H${p[0] + s * 0.88}L${b[0] + s} ${b[1]}A${s} ${s * 0.68} 0 0 1 ${b[0] - s} ${b[1]}Z`} fill="#171c22" />{Array.from({length: 9}, (_, m) => { const an = (Math.PI * (m + 0.5)) / 9; return <path key={m} d={`M${b[0] + s * Math.cos(an)} ${b[1] + s * 0.68 * Math.sin(an)}L${p[0] + s * 0.88 * Math.cos(an)} ${p[1] + s * 0.6 * Math.sin(an)}`} stroke="#46525e" strokeWidth={3} />; })}
            <ellipse cx={p[0]} cy={p[1]} rx={s * 0.88} ry={s * 0.6} fill="url(#kb)" /><path d={`M${p[0] + Math.sin((a * Math.PI) / 180) * s * 0.3} ${p[1] - Math.cos((a * Math.PI) / 180) * s * 0.2}L${p[0] + Math.sin((a * Math.PI) / 180) * s * 0.74} ${p[1] - Math.cos((a * Math.PI) / 180) * s * 0.5}`} stroke={c} strokeWidth={s * 0.13} strokeLinecap="round" /></g>; })}
          {/* butang */}
          {[0, 1].map((k) => { const on = wave(t, 2 + ((i + k) % 3), i * 0.17 + k * 0.5) > 0, bc = k ? '#ffb52e' : c, p = P(x + 0.3 + k * 0.4, 2.62, 0.1); return <g key={k}>{on && <circle cx={p[0]} cy={p[1]} r={64} fill={`url(#${bc === '#ffb52e' ? 'am' : bc === '#ff5a4a' ? 're' : 'cy'})`} />}{box(x + 0.15 + k * 0.38, 2.5, 0.31, 0.2, 0, 0.09, on ? bc : '#39444f', on ? bc : '#1c2329', '#12171c')}</g>; })}
          {/* landasan peluncur */}
          <path d={rect(x + 0.46, 3.05, 0.08, 2.5)} fill="#020304" />{Array.from({length: 9}, (_, k) => <path key={k} d={rect(x + 0.2, 3.12 + k * 0.29, k % 4 ? 0.12 : 0.18, 0.022)} fill="#5f6d7a" />)}
          <path d={rect(x + 0.475, fy, 0.05, 5.5 - fy)} fill={c} opacity={0.85} />
          {(() => { const g = P(x + 0.5, fy + 0.2, 0.2); return <circle cx={g[0]} cy={g[1]} r={120} fill={`url(#${c === '#ffb52e' ? 'am' : c === '#ff5a4a' ? 're' : 'cy'})`} opacity={0.6} />; })()}
          <path d={rect(x + 0.24, fy + 0.06, 0.6, 0.42)} fill="#000" opacity={0.55} />
          {box(x + 0.22, fy, 0.56, 0.36, 0.05, 0.3, 'url(#fd)', '#5d6976', '#3a444e')}<path d={rect(x + 0.22, fy + 0.155, 0.56, 0.05, 0.302)} fill={c} />{[0.05, 0.1, 0.25, 0.3].map((k) => <path key={k} d={rect(x + 0.24, fy + k, 0.52, 0.018, 0.302)} fill="#6b7784" />)}
        </g>; })}
      <path d={`M0 ${H - 40}H1920V1080H0Z`} fill="#05070a" opacity={0.5} />
    </svg>
  );
};
