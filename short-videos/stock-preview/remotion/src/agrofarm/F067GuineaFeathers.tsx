import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Makro bulu ayam mutiara: sisik bulu arang bertitik putih bertindih, terangkat ikut gelombang angin, kilat kobalt lalu. */
const r = mulberry32(67);
const FW = 210;
type F = {x: number; y: number; a: number; s: number; j: number; dots: {x: number; y: number; r: number}[]; barb: string};
const SHAPE = 'M0 -150C70 -150 104 -84 104 -10C104 70 62 128 0 150C-62 128 -104 70 -104 -10C-104 -84 -70 -150 0 -150Z';
const ROWS: F[] = [];
for (let y = 0; y < 13; y++) for (let x = 0; x < 13; x++) {
  const px = x * 172 + (y % 2) * 86 - 110 + (r() - 0.5) * 14, py = 1130 - (12 - y) * 98 + (r() - 0.5) * 12;
  const dots: F['dots'] = [];
  [[-1, 96], [-2, 66], [-3, 32], [-3, -4], [-2, -40]].forEach(([n, dy], k) => { const c = -n; for (let i = -c; i <= c; i++) if (k % 2 === 0 || i !== -c) { const dx = (i - (k % 2 ? 0.5 : 0)) * 29; if (Math.hypot(dx / 94, dy / 138) < 0.92) dots.push({x: dx + (r() - 0.5) * 5, y: dy + (r() - 0.5) * 5, r: 8.2 - Math.abs(dy - 60) * 0.022 + r() * 1.6}); } });
  let barb = ''; for (let i = 0; i < 26; i++) { const q = -110 + i * 10, w = 92 * Math.sqrt(Math.max(0, 1 - (q / 150) ** 2)); barb += `M0 ${q}Q${w * 0.6} ${q + 12} ${w} ${q + 34}M0 ${q}Q${-w * 0.6} ${q + 12} ${-w} ${q + 34}`; }
  ROWS.push({x: px, y: py, a: Math.sin(x * 0.7 + y * 0.4) * 9 + (r() - 0.5) * 6, s: 0.94 + r() * 0.14, j: r(), dots, barb});
}
ROWS.reverse();
const FL = Array.from({length: 46}, () => ({x: r() * W, y: r() * H, s: 2 + r() * 5, ph: r(), k: 1 + Math.floor(r() * 2)}));

export const F067GuineaFeathers: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#14161c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="fg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c0e13" /><stop offset="0.5" stopColor="#2c313c" /><stop offset="1" stopColor="#5a6274" /></linearGradient>
          <linearGradient id="co" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b3fbf" stopOpacity="0" /><stop offset="0.6" stopColor="#2f62e8" stopOpacity="0.85" /><stop offset="1" stopColor="#8fc6ff" /></linearGradient>
          <radialGradient id="dt" cx="0.4" cy="0.35" r="0.7"><stop offset="0" stopColor="#ffffff" /><stop offset="0.7" stopColor="#e6e9f0" /><stop offset="1" stopColor="#a5adbd" /></radialGradient>
          <linearGradient id="lt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#dfe9ff" stopOpacity="0.32" /><stop offset="0.45" stopColor="#dfe9ff" stopOpacity="0" /><stop offset="1" stopColor="#05060a" stopOpacity="0.55" /></linearGradient>
          <linearGradient id="bt" x1="0" y1="0" x2="0" y2="1"><stop offset="0.52" stopColor="#090b10" stopOpacity="0" /><stop offset="0.9" stopColor="#090b10" stopOpacity="0.88" /></linearGradient>
        </defs>
        {ROWS.map((f, i) => {
          const d = f.x / 1500 + f.y / 1100, lift = Math.pow(Math.max(0, wave(t, 1, -d * 0.8)), 2), rf = wave(t, 3, -d * 1.6 + f.j * 0.15), g = Math.pow(Math.max(0, wave(t, 1, -d * 0.8 + 0.1)), 4);
          return (
            <g key={i} transform={`translate(${f.x} ${f.y - 60}) rotate(${f.a + rf * 2.2 + lift * 7}) scale(${f.s} ${f.s * (1 - lift * 0.17)})`}>
              <path d={SHAPE} transform={`translate(${6 + lift * 20} ${12 + lift * 40})`} fill="#04050a" opacity={0.5} />
              <path d={SHAPE} fill="url(#fg)" /><path d={SHAPE} fill="url(#co)" opacity={0.08 + g * 0.8} />
              <path d={f.barb} stroke="#0a0c12" strokeWidth={2.4} fill="none" opacity={0.42} /><path d={f.barb} stroke="#aebbd6" strokeWidth={1} fill="none" opacity={0.25 + 0.3 * lift} transform="translate(0 -3)" />
              <path d="M0 -140V132" stroke="#c8d0e0" strokeWidth={4} opacity={0.6} />
              {f.dots.map((q, k) => <g key={k}><circle cx={q.x} cy={q.y} r={q.r + 3.4} fill="#0b0d13" /><circle cx={q.x} cy={q.y} r={q.r} fill="url(#dt)" /></g>)}
              <path d="M104 -10C104 70 62 128 0 150C-62 128 -104 70 -104 -10" stroke="#e8eefc" strokeWidth={4} fill="none" opacity={0.35 + lift * 0.5} />
              {[-70, -48, -24, 0, 24, 48, 70].map((x) => <path key={x} d={`M${x} ${150 - Math.abs(x) * 0.62}q${x * 0.05} 9 ${x * 0.14} 17`} stroke="#8d97ad" strokeWidth={3} opacity={0.6} strokeLinecap="round" />)}
            </g>
          );
        })}
        {FL.map((f, i) => { const p = (t * f.k + f.ph) % 1; return <circle key={i} cx={f.x + p * 180 - 90} cy={f.y - p * 90} r={f.s} fill="#dfe9ff" opacity={Math.sin(p * Math.PI) * 0.35} />; })}
        <rect width={W} height={H} fill="url(#lt)" /><rect width={W} height={H} fill="url(#bt)" />
      </svg>
    </AbsoluteFill>
  );
};
