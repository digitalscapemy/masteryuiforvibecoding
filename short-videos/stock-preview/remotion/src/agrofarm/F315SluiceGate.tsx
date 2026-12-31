import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Low-poly isometrik: pintu air diangkat, air mengisi terusan ladang kemudian surut apabila ditutup. */
const OX = 1000, OY = 520;
const iso = (x: number, y: number, z = 0): [number, number] => [OX + (x - y) * 0.866, OY + (x + y) * 0.5 - z];
const P = (...a: number[][]) => 'M' + a.map((q) => iso(q[0], q[1], q[2] ?? 0).map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z';
const r = mulberry32(23);
const shade = (h: string, k: number) => `rgb(${[1, 3, 5].map((i) => Math.max(0, Math.min(255, Math.round(parseInt(h.slice(i, i + 2), 16) * k)))).join(',')})`;
/** Kepingan tanah bersegi tiga. */
const land = (x0: number, y0: number, x1: number, y1: number, n: number, m: number, cols: string[]) => {
  const g = Array.from({length: n + 1}, (_, i) => Array.from({length: m + 1}, (_, j) => { const e = i === 0 || j === 0 || i === n || j === m; return [x0 + ((x1 - x0) * i) / n + (e ? 0 : (r() - 0.5) * 40), y0 + ((y1 - y0) * j) / m + (e ? 0 : (r() - 0.5) * 40), e ? 0 : r() * 22]; }));
  const o: {d: string; c: string}[] = [];
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = g[i][j], b = g[i + 1][j], c = g[i + 1][j + 1], d = g[i][j + 1], q = cols[Math.floor(r() * cols.length)]; o.push({d: P(a, b, c), c: shade(q, 0.92 + (a[2] - c[2]) / 90 + r() * 0.08)}, {d: P(a, c, d), c: shade(q, 0.98 + (d[2] - b[2]) / 90 + r() * 0.08)}); }
  return o;
};
const G = ['#7fb04a', '#8fbc50', '#74a546'], S = ['#c98652', '#bd7846', '#d49460'];
// terusan sepanjang x (y -70..70); cawangan sepanjang y (x 330..450)
const L1 = land(-900, -640, 1100, -70, 14, 5, G), L2 = land(-900, 70, 330, 900, 9, 7, S), L3 = land(450, 70, 1100, 900, 5, 7, G);
const Tree: React.FC<{x: number; y: number; s: number; t: number; ph: number}> = ({x, y, s, t, ph}) => { const q = iso(x, y), w = wave(t, 1, ph) * 3; return <g transform={`translate(${q[0]} ${q[1]}) scale(${s})`}><path d="M10 0L-70 22L-90 6L0 -10Z" fill="#2f4a22" opacity={0.35} /><path d="M-7 0L-5 -50H5L7 0Z" fill="#7a4a2c" />{[[0, 58], [-34, 48], [-68, 36]].map(([dy, R], i) => <g key={i} transform={`translate(${w * (i + 1) * 0.5} ${dy})`}><path d={`M${-R} -36L0 -96L-6 -24Z`} fill="#3f8a4c" /><path d={`M0 -96L${R} -36L-6 -24Z`} fill="#2c6b40" /></g>)}</g>; };
const Crop: React.FC<{x: number; y: number; t: number; g: number}> = ({x, y, t, g}) => { const q = iso(x, y, 12), k = 0.86 + g * 0.2, w = wave(t, 2, (x + y) / 700) * 4; return <g transform={`translate(${q[0]} ${q[1]}) scale(${k})`}><path d="M0 4L-26 -16L-8 -10Z" fill="#5d9c3c" /><path d="M0 4L26 -16L8 -10Z" fill="#477f31" /><path d={`M0 4L-14 ${-20}L${w} -38L0 -10Z`} fill="#9ed05a" /><path d={`M0 4L14 -20L${w} -38L0 -10Z`} fill="#6fae44" /></g>; };
export const F315SluiceGate: React.FC = () => {
  const t = useT();
  const c = 0.5 - 0.5 * Math.cos(TAU * t), open = c * c * (3 - 2 * c);
  const lag = 0.5 - 0.5 * Math.cos(TAU * (t - 0.07)), fill = lag * lag * (3 - 2 * lag);
  const zA = -26, zB = -78 + fill * 44; // paras air atas dan bawah pintu
  const gz = -80 + open * 96;
  const wf = (x0: number, x1: number, y0: number, y1: number, z: number, n: number, alongX: boolean) => Array.from({length: n}, (_, i) => { const u0 = i / n, u1 = (i + 1) / n, q = (u: number) => z + 3.5 * Math.sin(TAU * (u * n * 0.27 - 3 * t)); const br = 0.93 + 0.14 * Math.sin(TAU * (i * 0.27 - 3 * t)); return alongX ? <React.Fragment key={i}><path d={P([x0 + (x1 - x0) * u0, y0, q(u0)], [x0 + (x1 - x0) * u1, y0, q(u1)], [x0 + (x1 - x0) * u1, y1, q(u1)])} fill={shade('#3fa9c9', br)} /><path d={P([x0 + (x1 - x0) * u0, y0, q(u0)], [x0 + (x1 - x0) * u1, y1, q(u1)], [x0 + (x1 - x0) * u0, y1, q(u0)])} fill={shade('#5cc0d6', br)} /></React.Fragment> : <React.Fragment key={i}><path d={P([x0, y0 + (y1 - y0) * u0, q(u0)], [x1, y0 + (y1 - y0) * u0, q(u0)], [x1, y0 + (y1 - y0) * u1, q(u1)])} fill={shade('#3fa9c9', br)} /><path d={P([x0, y0 + (y1 - y0) * u0, q(u0)], [x1, y0 + (y1 - y0) * u1, q(u1)], [x0, y0 + (y1 - y0) * u1, q(u1)])} fill={shade('#5cc0d6', br)} /></React.Fragment>; });
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#f6dcae'}}>
      <g transform="translate(40 10)">
      {L1.map((q, i) => <path key={i} d={q.d} fill={q.c} stroke={q.c} strokeWidth={1} />)}
      {[[-620, -240, 1.2], [-420, -420, 1], [-150, -260, 1.3], [160, -420, 1.1], [420, -240, 1.25], [650, -430, 1.05], [860, -210, 1.3], [-780, -480, 0.9]].map(([x, y, s], i) => <Tree key={i} x={x} y={y} s={s} t={t} ph={i * 0.17} />)}
      {/* dasar terusan */}
      <path d={P([-900, -70, 0], [1100, -70, 0], [1100, -70, -100], [-900, -70, -100])} fill="#8d5a38" /><path d={P([-900, -70, -96], [1100, -70, -96], [1100, 70, -96], [-900, 70, -96])} fill="#6e4329" />
      <path d={P([330, 70, 0], [330, 900, 0], [330, 900, -100], [330, 70, -100])} fill="#a56a42" /><path d={P([330, 60, -96], [450, 60, -96], [450, 900, -96], [330, 900, -96])} fill="#6e4329" />
      {wf(-900, 40, -70, 70, zA, 26, true)}
      {wf(40, 1100, -70, 70, zB, 28, true)}
      {wf(330, 450, 60, 900, zB, 22, false)}
      {/* semburan bawah pintu */}
      {Array.from({length: 34}, (_, i) => { const u = (t * 8 + (i * 0.618) % 1) % 1, x = 46 + u * (90 + 160 * open), y = -58 + ((i * 37) % 116), z = zB + 6 + Math.sin(Math.PI * u) * 34 * open, q = iso(x, y, z), s = (7 + (i % 4) * 5) * open * Math.sin(Math.PI * Math.min(1, u * 1.1)); return <path key={i} transform={`translate(${q[0]} ${q[1]}) rotate(${i * 40})`} d={`M${-s} ${s * 0.7}L0 ${-s}L${s} ${s * 0.7}Z`} fill={i % 3 ? '#fff' : '#c9eef5'} />; })}
      {[0, 1, 2, 3].map((i) => { const u = (t * 5 + i / 4) % 1, x = 120 + u * 260; return <path key={i} d={P([x, -56, zB + 5], [x + 26, 0, zB + 5], [x, 56, zB + 5], [x + 12, 0, zB + 5])} fill="#fff" opacity={open * Math.sin(Math.PI * u) * 0.75} />; })}
      {/* batu tepi */}
      {Array.from({length: 22}, (_, i) => { const x = -850 + i * 90; if (Math.abs(x - 45) < 90) return null; const q = iso(x, -78, 0), k = 0.7 + ((i * 7) % 5) * 0.12; return <g key={i} transform={`translate(${q[0]} ${q[1]}) scale(${k})`}><path d="M-22 6L-8 -16L12 -12L0 2Z" fill="#f0e6d2" /><path d="M12 -12L24 6L4 12L0 2Z" fill="#a99c86" /><path d="M-22 6L0 2L4 12Z" fill="#cbbfa8" /></g>; })}
      {/* pintu air */}
      <path d={P([20, -120, -100], [20, -120, 60], [70, -120, 60], [70, -120, -100])} fill="#c9bfae" />
      <path d={P([20, -120, 190], [70, -120, 190], [70, -72, 190], [20, -72, 190])} fill="#f7f0e0" /><path d={P([20, -72, 190], [70, -72, 190], [70, -72, -40], [20, -72, -40])} fill="#d8ccb6" /><path d={P([70, -120, 190], [70, -72, 190], [70, -72, -100], [70, -120, -100])} fill="#a99c86" />
      <path d={P([38, -72, gz + 130], [38, 72, gz + 130], [38, 72, Math.max(zB, gz)], [38, -72, Math.max(zB, gz)])} fill="#d9523a" /><path d={P([52, -72, gz + 130], [52, 72, gz + 130], [52, 72, Math.max(zB, gz)], [52, -72, Math.max(zB, gz)])} fill="#ec6b4c" />{[-36, 0, 36].map((y) => <path key={y} d={P([53, y - 5, gz + 124], [53, y + 5, gz + 124], [53, y + 5, Math.max(zB, gz + 4)], [53, y - 5, Math.max(zB, gz + 4)])} fill="#b53f2b" />)}
      {/* tebing depan */}
      {L2.concat(L3).map((q, i) => <path key={i} d={q.d} fill={q.c} stroke={q.c} strokeWidth={1} />)}
      {/* tanaman */}
      {Array.from({length: 7}, (_, j) => Array.from({length: 11}, (_, i) => <Crop key={`${i}-${j}`} x={-740 + i * 96} y={170 + j * 98} t={t} g={fill} />))}
      {[[640, 260, 1.2], [860, 200, 1], [760, 520, 1.3], [560, 640, 1], [950, 420, 1.1]].map(([x, y, s], i) => <Tree key={i} x={x} y={y} s={s} t={t} ph={i * 0.23} />)}
      <path d={P([20, 72, 190], [70, 72, 190], [70, 120, 190], [20, 120, 190])} fill="#f7f0e0" /><path d={P([20, 120, 190], [70, 120, 190], [70, 120, 0], [20, 120, 0])} fill="#d8ccb6" /><path d={P([70, 72, 190], [70, 120, 190], [70, 120, 0], [70, 72, -20])} fill="#a99c86" />
      <path d={P([14, -130, 222], [76, -130, 222], [76, 130, 222], [14, 130, 222])} fill="#fff8e8" /><path d={P([76, -130, 222], [76, 130, 222], [76, 130, 190], [76, -130, 190])} fill="#b9ac95" /><path d={P([14, 130, 222], [76, 130, 222], [76, 130, 190], [14, 130, 190])} fill="#ddd1bb" />
      {/* skru + roda tangan */}
      {(() => { const a = iso(45, 0, 222), b = iso(45, 0, 330 + open * 60), c0 = iso(45, 0, 262); const spin = (0.5 - 0.5 * Math.cos(TAU * t)) * 3 * TAU; return <g><path d={`M${a}L${b}`} stroke="#5b6670" strokeWidth={15} /><path d={`M${a}L${b}`} stroke="#aab4ba" strokeWidth={6} strokeDasharray="6 7" /><g transform={`translate(${c0[0]} ${c0[1]}) scale(1 0.55)`}><circle r={74} fill="none" stroke="#a5371f" strokeWidth={17} cy={12} /><g transform={`rotate(${(spin * 180) / Math.PI})`}>{[0, 60, 120].map((d) => <path key={d} transform={`rotate(${d})`} d="M-72 0H72" stroke="#ec6b4c" strokeWidth={14} />)}</g><circle r={74} fill="none" stroke="#f07f5f" strokeWidth={15} /><circle r={20} fill="#5b6670" /></g></g>; })()}
      </g>
    </svg>
  );
};
