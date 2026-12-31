import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Tiga kiub kaca di atas plinth batu, masing-masing menyimpan teras data yang sama: sandaran berganda. */
const cube = (s: number, a: number, e = 0.42) => { const c = Math.cos(a), n = Math.sin(a), ce = Math.cos(e), se = Math.sin(e); return [[-1, -1, -1], [1, -1, -1], [1, -1, 1], [-1, -1, 1], [-1, 1, -1], [1, 1, -1], [1, 1, 1], [-1, 1, 1]].map(([x, y, z]) => { const X = x * c + z * n, Z = -x * n + z * c; return [X * s, -(y * ce) * s + Z * se * s, Z * ce + y * se]; }); };
const F = [[0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7], [4, 5, 6, 7]];
const P = (p: number[][], f: number[]) => 'M' + f.map((i) => `${p[i][0].toFixed(1)} ${p[i][1].toFixed(1)}`).join('L') + 'Z';
const zf = (p: number[][], f: number[]) => f.reduce((s, i) => s + p[i][2], 0);
const R = mulberry32(219);
const MOTE = Array.from({length: 40}, () => ({x: R() * W, y: 200 + R() * 620, p: R(), r: 2 + R() * 4}));
const X = [480, 960, 1440];

export const Y219ThreeCopies: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#e9efe2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#f6f4e8" /><stop offset="0.62" stopColor="#d5e4d3" /><stop offset="1" stopColor="#9dbfa8" /></linearGradient>
          <radialGradient id="lt" cx="0.5" cy="0.05" r="0.75"><stop offset="0" stopColor="#fff" stopOpacity="0.95" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
          <linearGradient id="st" x1="0" x2="1"><stop offset="0" stopColor="#fbf8ec" /><stop offset="0.6" stopColor="#dcdccb" /><stop offset="1" stopColor="#a9b5a2" /></linearGradient>
          <linearGradient id="g1" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#ffffff" stopOpacity="0.75" /><stop offset="0.45" stopColor="#bfe9cf" stopOpacity="0.16" /><stop offset="1" stopColor="#3f9c74" stopOpacity="0.34" /></linearGradient>
          <linearGradient id="g2" x1="1" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#e9fff2" stopOpacity="0.45" /><stop offset="0.6" stopColor="#8fd0ae" stopOpacity="0.14" /><stop offset="1" stopColor="#2f7f62" stopOpacity="0.36" /></linearGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#fff7c9" stopOpacity="0.95" /><stop offset="0.35" stopColor="#8ef0b6" stopOpacity="0.5" /><stop offset="1" stopColor="#8ef0b6" stopOpacity="0" /></radialGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#1f4a3a" stopOpacity="0.55" /><stop offset="1" stopColor="#1f4a3a" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#lt)" />
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${120 + i * 420 + 30 * wave(t, 1, i * 0.2)} 0h150l-330 830h-210z`} fill="#fff" opacity={0.17} />)}
        <path d="M0 830H1920V1080H0Z" fill="#86ad95" /><path d="M0 830H1920V850H0Z" fill="#c3dcc8" />
        {/* lengkung cahaya penyalinan */}
        {[0, 1].map((i) => { const a = X[i], b = X[i + 1], d = `M${a} 470Q${(a + b) / 2} 250 ${b} 470`; return <g key={i}><path d={d} stroke="#4fa984" strokeWidth={4} strokeDasharray="3 15" strokeLinecap="round" fill="none" opacity={0.8} />{Array.from({length: 9}, (_, k) => { const u = (t * 2 + i * 0.5 + k * 0.035) % 1, q = 1 - u, x = q * q * a + 2 * q * u * ((a + b) / 2) + u * u * b, y = q * q * 470 + 2 * q * u * 250 + u * u * 470, s = (22 - k * 0.6 + (k === 8 ? 8 : 0)) * Math.min(1, u * 8, (1 - u) * 8) * (0.35 + k * 0.08); return <rect key={k} x={x - s / 2} y={y - s / 2} width={s} height={s} rx={4} fill={k > 6 ? '#fff' : '#5fd39b'} transform={`rotate(${u * 360} ${x} ${y})`} />; })}</g>; })}
        {X.map((x, i) => {
          const a = 0.62 + 0.24 * wave(t, 1, i * 0.33), gp = cube(150, a), core = cube(62, TAU * t * (i === 1 ? -1 : 1) + i, 0.5), hop = Math.exp(-(((((t * 2 + (i === 2 ? 0.5 : i === 1 ? 0 : 0.5) + 0.5) % 1) - 0.5) / 0.09) ** 2)), by = 640;
          return (
            <g key={i}>
              <ellipse cx={x + 34} cy={960} rx={270} ry={42} fill="url(#sh)" />
              <path d={`M${x - 190} 790V950Q${x} 990 ${x + 190} 950V790Z`} fill="url(#st)" /><ellipse cx={x} cy={790} rx={190} ry={44} fill="#fffdf2" /><ellipse cx={x} cy={790} rx={190} ry={44} fill="none" stroke="#c9ceb9" strokeWidth={3} />
              {Array.from({length: 7}, (_, k) => <path key={k} d={`M${x - 150 + k * 50} ${834 + 6 * Math.sin(k)}q${10} 60 ${-4} 110`} stroke="#b3bba6" strokeWidth={2.4} fill="none" opacity={0.55} />)}
              <ellipse cx={x} cy={792} rx={150} ry={32} fill="url(#sh)" /><circle cx={x} cy={790} r={190} fill="url(#gl)" opacity={0.25 + 0.4 * hop} transform={`translate(0 ${790 * 0.8}) scale(1 0.2)`} />
              <g transform={`translate(${x} ${by})`}>
                {F.filter((f) => zf(gp, f) <= 0.01).map((f, k) => <path key={k} d={P(gp, f)} fill="url(#g2)" stroke="#dff7e8" strokeWidth={3} />)}
                <circle r={175} fill="url(#gl)" opacity={0.55 + 0.45 * hop} />
                {F.filter((f) => zf(core, f) > 0).map((f, k) => <path key={k} d={P(core, f)} fill={['#2fa677', '#57cf98', '#2fa677', '#57cf98', '#c9ffdf'][F.indexOf(f)]} stroke="#eafff3" strokeWidth={3} strokeLinejoin="round" />)}
                {[0.33, 0.66].map((q) => F.slice(0, 4).filter((f) => zf(core, f) > 0).map((f, k) => { const L = (m: number, n: number) => [core[m][0] + (core[n][0] - core[m][0]) * q, core[m][1] + (core[n][1] - core[m][1]) * q], A = L(f[0], f[3]), B = L(f[1], f[2]); return <path key={`${q}${k}`} d={`M${A}L${B}`} stroke="#eafff3" strokeWidth={3} opacity={0.8} />; }))}
                {F.filter((f) => zf(gp, f) > 0.01).map((f, k) => <path key={k} d={P(gp, f)} fill={k % 2 ? 'url(#g2)' : 'url(#g1)'} stroke="#ffffff" strokeWidth={5} strokeLinejoin="round" />)}
                <path d={`M${gp[4][0] * 0.8} ${gp[4][1] * 0.72}L${gp[0][0] * 0.8} ${gp[0][1] * 0.3}`} stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.65} />
              </g>
            </g>
          );
        })}
        {MOTE.map((m, i) => <circle key={i} cx={m.x + 26 * wave(t, 1, m.p)} cy={m.y + 34 * wave(t, 1, m.p * 3)} r={m.r} fill="#fff" opacity={0.5 + 0.3 * wave(t, 2, m.p)} />)}
      </svg>
    </AbsoluteFill>
  );
};
