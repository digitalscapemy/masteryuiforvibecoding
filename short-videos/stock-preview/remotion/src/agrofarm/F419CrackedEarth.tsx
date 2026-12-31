import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Tanah merekah dari atas: lembapan merebak dari anak pokok, plat tanah mengembang dan rekahan tertutup, kemudian kering semula. */
type P = [number, number];
const SX = 1330, SY = 560;
const r = mulberry32(419);
const sites: P[] = [];
for (let n = 0; n < 9000 && sites.length < 170; n++) { const p: P = [-120 + r() * (W + 240), -120 + r() * (H + 240)]; if (!sites.some((s) => Math.hypot(s[0] - p[0], s[1] - p[1]) < 118)) sites.push(p); }
const PL = sites.map((a) => {
  let poly: P[] = [[-400, -400], [W + 400, -400], [W + 400, H + 400], [-400, H + 400]];
  for (const b of sites) { if (b === a) continue; const dx = b[0] - a[0], dy = b[1] - a[1], mx = a[0] + dx / 2, my = a[1] + dy / 2, f = (p: P) => (p[0] - mx) * dx + (p[1] - my) * dy, o: P[] = []; poly.forEach((p, i) => { const q = poly[(i + 1) % poly.length], u = f(p), v = f(q); if (u <= 0) o.push(p); if (u < 0 !== v < 0) { const m = u / (u - v); o.push([p[0] + (q[0] - p[0]) * m, p[1] + (q[1] - p[1]) * m]); } }); poly = o; }
  // tepi kasar: titik tengah dianjak ikut hash kedudukan (sama untuk jiran)
  const jag: P[] = poly.flatMap((p, i) => { const q = poly[(i + 1) % poly.length], out: P[] = [p]; for (const k of [0.25, 0.5, 0.75]) { const flip = p[0] + p[1] > q[0] + q[1], u = flip ? q : p, v = flip ? p : q, m = flip ? 1 - k : k, x = u[0] + (v[0] - u[0]) * m, y = u[1] + (v[1] - u[1]) * m, h = Math.sin(x * 12.99 + y * 78.23) * 9; out.push([x + (h * (v[1] - u[1])) / 150, y - (h * (v[0] - u[0])) / 150]); } return out; });
  const c: P = [poly.reduce((s, p) => s + p[0], 0) / poly.length, poly.reduce((s, p) => s + p[1], 0) / poly.length], R = Math.max(...poly.map((p) => Math.hypot(p[0] - c[0], p[1] - c[1])));
  const mic = Array.from({length: 3}, () => { const an = r() * TAU, l = R * (0.3 + r() * 0.35); let x = Math.cos(an) * R * 0.72, y = Math.sin(an) * R * 0.72, d = `M${x} ${y}`; for (let i = 0; i < 4; i++) { x -= Math.cos(an) * l / 4 + (r() - 0.5) * 16; y -= Math.sin(an) * l / 4 + (r() - 0.5) * 16; d += `L${x} ${y}`; } return d; }).join('');
  return {d: 'M' + jag.map((p) => `${(p[0] - c[0]).toFixed(1)} ${(p[1] - c[1]).toFixed(1)}`).join('L') + 'Z', c, R, v: r(), mic, dots: Array.from({length: 9}, () => [(r() - 0.5) * R * 1.1, (r() - 0.5) * R * 1.1, 1.5 + r() * 4]), dist: Math.hypot(c[0] - SX, c[1] - SY)};
});
const mix = (a: number[], b: number[], k: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(',')})`;

export const F419CrackedEarth: React.FC = () => {
  const t = useT();
  const sm = (x: number) => { const q = Math.max(0, Math.min(1, x)); return q * q * (3 - 2 * q); };
  // basah merebak 0.05→0.5, kering dari luar ke dalam 0.6→1
  const wet = (d: number, j: number) => { const e = d / 1500 + j * 0.05; return sm((t - 0.06 - e * 0.42) / 0.16) * (1 - sm((t - 0.94 + e * 0.32 + 0.06) / 0.12)); };
  const grow = 0.35 + 0.65 * sm((t - 0.1) / 0.32) * (1 - sm((t - 0.76) / 0.22));
  return (
    <AbsoluteFill style={{background: '#2a130c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="tp" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#fff1cf" stopOpacity="0.55" /><stop offset="0.6" stopColor="#fff1cf" stopOpacity="0.05" /><stop offset="1" stopColor="#4a1d0c" stopOpacity="0.38" /></radialGradient>
          <linearGradient id="lf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d4f27c" /><stop offset="0.5" stopColor="#7cc243" /><stop offset="1" stopColor="#2f7d33" /></linearGradient>
          <linearGradient id="lt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff3d0" stopOpacity="0.32" /><stop offset="0.5" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#1d0b06" stopOpacity="0.45" /></linearGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#1a0a05" stopOpacity="0.75" /><stop offset="1" stopColor="#1a0a05" stopOpacity="0" /></radialGradient>
        </defs>
        {PL.map((p, i) => {
          const w = wet(p.dist, p.v), g = 1 - (0.2 - 0.045 * p.v) * (1 - w) - 0.012, s = g, x = p.c[0], y = p.c[1];
          return (
            <g key={i} transform={`translate(${x} ${y}) rotate(${(p.v - 0.5) * 5 * (1 - w)})`}>
              <path d={p.d} transform={`translate(9 13) scale(${s})`} fill="#140805" /><path d={p.d} transform={`translate(4 7) scale(${s})`} fill={mix([124, 66, 38], [54, 28, 18], w)} />
              <path d={p.d} transform={`scale(${s})`} fill={mix([214 + 22 * p.v, 158 + 20 * p.v, 104 + 16 * p.v], [104 + 14 * p.v, 60 + 10 * p.v, 38 + 6 * p.v], w)} />
              <path d={p.d} transform={`scale(${s})`} fill="url(#tp)" opacity={1 - 0.62 * w} />
              <path d={p.mic} stroke="#5e2f1a" strokeWidth={3} fill="none" strokeLinejoin="round" opacity={0.65 * (1 - w)} />
              {p.dots.map((d, j) => <circle key={j} cx={d[0]} cy={d[1]} r={d[2]} fill={j % 2 ? '#fff0cc' : '#6b351c'} opacity={0.35} />)}
              <path d={p.d} transform={`translate(-1.5 -1.5) scale(${s * 0.985})`} fill="none" stroke="#fff0cf" strokeWidth={2.6} opacity={0.5 - 0.32 * w} />
              {w > 0.02 && <ellipse cx={-p.R * 0.22} cy={-p.R * 0.28} rx={p.R * 0.3} ry={p.R * 0.1} fill="#d8ecff" opacity={0.2 * w * (1 + 0.4 * wave(t, 3, p.v))} transform="rotate(-24)" />}
            </g>
          );
        })}
        <rect width={W} height={H} fill="url(#lt)" />
        <ellipse cx={SX + 46} cy={SY + 60} rx={250 * grow + 30} ry={210 * grow + 20} fill="url(#sh)" />
        <g transform={`translate(${SX} ${SY}) rotate(${3 * wave(t, 2)})`}>
          {[[20, 1, 0], [112, 0.94, 0.1], [200, 1.02, 0.2], [292, 0.9, 0.3], [66, 0.62, 0.05], [156, 0.6, 0.15], [246, 0.64, 0.25], [336, 0.58, 0.35]].map(([a, s, p], i) => {
            const q = s * (0.42 + 0.72 * grow), b = wave(t, 2, p) * 4, wd = 0.45 + 0.55 * grow;
            return <g key={i} transform={`rotate(${a + b}) scale(${q * wd} ${q})`}><path d="M10 14C-50 -50 -66 -150 16 -250C92 -150 76 -40 10 14Z" fill="#160a05" opacity={0.35} transform="translate(12 6)" /><path d="M0 0C-62 -60 -72 -160 0 -250C72 -160 62 -60 0 0Z" fill="url(#lf)" /><path d="M0 0C62 -60 72 -160 0 -250Z" fill="#1d5a2a" opacity={0.28} /><path d="M0 -4V-232M0 -60L-34 -96M0 -60L34 -96M0 -106L-38 -144M0 -106L38 -144M0 -152L-30 -184M0 -152L30 -184" stroke="#eaffb0" strokeOpacity={0.75} strokeWidth={4.4} fill="none" strokeLinecap="round" /></g>;
          })}
          <circle r={18 + 8 * grow} fill="#c9ee74" /><circle r={9 + 3 * grow} cx={-3} cy={-3} fill="#f2ffc0" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
