import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Paper quilling: biri-biri Wensleydale daripada gulungan kertas yang membuka dan menutup. */
const QUI = (() => { const o: number[][] = [], r = R(5, 20000, (q) => q()); let k = 0; for (const [rad, n] of [[62, 26], [44, 40], [30, 70], [20, 120]]) { let c = 0, tr = 0; while (c < n && tr++ < 1600) { const x = -400 + r[k++ % 20000] * 760, y = -470 + r[k++ % 20000] * 400, u = (x + 20) / 350, v = (y + 280) / 190; if (u * u + v * v > 1) continue; if (o.every((p) => Math.hypot(p[0] - x, p[1] - y) > p[2] + rad - 2)) { o.push([x, y, rad, r[k++ % 20000], r[k++ % 20000]]); c++; } } } return o; })();
const spiral = (r: number, tn: number, a0: number) => { let d = ''; const n = Math.ceil(tn * 14); for (let i = 0; i <= n; i++) { const u = i / n, a = a0 + u * tn * TAU, q = r * (1 - u * 0.94); d += `${i ? 'L' : 'M'}${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q).toFixed(1)}`; } return d; };
export const G0048WensleydaleQuill: React.FC = () => {
  const t = useT(), nd = wave(t, 1) * 2.5;
  const coil = (x: number, y: number, r: number, q: number, z: number, c: string, i: number | string, e = 1) => { const tn = (r > 50 ? 5 : r > 36 ? 4 : 3) * (1 - 0.3 * e * (0.5 + 0.5 * wave(t, 1, q))), d = spiral(r, tn, z * 6.28 + wave(t, 1, q) * 0.6 * e); return <g key={i} transform={`translate(${x} ${y})`} fill="none" strokeLinejoin="round"><path d={d} stroke="#0f2b45" strokeWidth={7} opacity={0.28} transform="translate(6 8)" /><circle r={r} stroke={mix(c, '#3f5f7f', 0.25)} strokeWidth={6} /><path d={d} stroke={c} strokeWidth={5.5} /><path d={d} stroke="#fff" strokeWidth={1.8} opacity={0.8} transform="translate(-1 -1.6)" /></g>; };
  const strip = (d: string, c: string, k: number | string, w = 7) => <g key={k} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke="#0f2b45" strokeWidth={w + 2} opacity={0.28} transform="translate(6 8)" /><path d={d} stroke={c} strokeWidth={w} /><path d={d} stroke="#fff" strokeWidth={2} opacity={0.6} transform="translate(-1 -2)" /></g>;
  const teard = (x: number, y: number, a: number, s: number, c: string, k: string) => <g key={k} transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>{strip('M0 60C-46 20 -40 -40 0 -44C40 -40 46 20 0 60C-28 20 -26 -24 0 -28C26 -24 28 20 0 60C-12 20 -14 -8 0 -12C14 -8 12 20 0 60', c, k)}</g>;
  const WO = ['#ffffff', '#f6f1e4', '#e6eef4', '#fdf6e6'];
  return (
    <AbsoluteFill style={{background: '#2f6f9f'}}><Svg>
      <defs>{rg('b', [[0, '#4a91bf'], [1, '#205480']], 0.6, 0.45, 0.8)}</defs><rect width={W} height={H} fill="url(#b)" />
      {[[260, 240, 74, '#ffd35c'], [1720, 190, 46, '#cfe6f5'], [1600, 260, 32, '#cfe6f5'], [1800, 280, 36, '#cfe6f5']].map(([x, y, r, c], i) => coil(+x, +y + wave(t, 1, i * 0.25) * 8, +r, i * 0.2, i * 0.3, c as string, 's' + i))}{Array.from({length: 12}, (_, i) => <g key={i} transform={`translate(260 ${240 + wave(t, 1) * 8}) rotate(${i * 30 + t * 30})`}>{strip('M0 -92C-14 -116 -10 -140 0 -150C10 -140 14 -116 0 -92', i % 2 ? '#ffb347' : '#ffd35c', i, 6)}</g>)}
      {strip(sm([-20, 940, 300, 900, 700, 950, 1100, 905, 1500, 950, 1940, 900], false), '#8fce7a', 'g1', 10)}{strip(sm([-20, 976, 320, 940, 720, 986, 1100, 944, 1520, 986, 1940, 940], false), '#5fae5a', 'g2', 10)}{strip(sm([-20, 1016, 320, 984, 720, 1026, 1100, 984, 1520, 1024, 1940, 984], false), '#3f8f52', 'g3', 10)}
      {[[130, 920, '#f77f8e'], [330, 900, '#ffd35c'], [520, 930, '#fff'], [1680, 920, '#f77f8e'], [1820, 890, '#ffd35c']].map(([x, y, c], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${wave(t, 1, i * 0.2) * 5})`}>{strip('M0 60Q-6 0 0 -60', '#5fae5a', 'st', 7)}{teard(-26, 10, -60, 0.5, '#8fce7a', 'lf')}{Array.from({length: 6}, (_, j) => <g key={j} transform={`translate(0 -78) rotate(${j * 60})`}>{teard(0, -36, 0, 0.55, c as string, 'p')}</g>)}<g transform="translate(0 -78)">{coil(0, 0, 15, 0.2, 0.1, '#f2953f', 'c')}</g></g>)}
      <g transform="translate(1130 950) scale(1.18)">
        {[-230, -160, 110, 180].map((x, i) => strip(`M${x - 18} -130V0M${x} -130V0M${x + 18} -130V0M${x - 18} 0H${x + 18}`, i % 2 ? '#3a5f7f' : '#25476a', 'l' + i, 8))}
        <ellipse cx={-20} cy={-280} rx={366} ry={204} fill="#dfe9f0" /><ellipse cx={-20} cy={-280} rx={366} ry={204} fill="none" stroke="#fff" strokeWidth={8} />{QUI.map(([x, y, r, q, z], i) => coil(x, y, r, q, z, WO[i % 4], i))}
        <g transform={`rotate(${nd} 290 -330)`}><path d={sym([0, -470, 74, -456, 104, -380, 86, -290, 58, -220, 0, -204], 330)} fill="#7f9fc0" />{[1, 0.8, 0.6, 0.4, 0.2].map((k) => strip(sym([0, -130 * k, 74 * k, -116 * k, 104 * k, -40 * k, 86 * k, 50 * k, 58 * k, 120 * k, 0, 136 * k], 0), k === 1 ? '#3a5f8a' : '#a9c3dc', 'h' + k, 7)).map((e, i) => <g key={i} transform="translate(330 -340)">{e}</g>)}
          {teard(214, -380, 74 + wave(t, 2) * 6, 1, '#a9c3dc', 'e1')}{teard(446, -380, -74 - wave(t, 2) * 6, 1, '#a9c3dc', 'e2')}{[[282, -390], [378, -390]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={19} fill="#fff" />{coil(x, y, 16, 0.3, i * 0.5, '#1d2f45', 'y' + i, 0.3)}<circle cx={x} cy={y} r={7} fill="#1d2f45" /></g>)}{strip('M312 -250Q330 -234 348 -250M330 -242V-222', '#f2a0a0', 'n', 7)}
          {[[270, -480, 34], [330, -500, 40], [390, -480, 34], [300, -450, 22], [362, -452, 22]].map(([x, y, r], i) => coil(x, y, r, i * 0.17, i * 0.3, WO[i % 4], 't' + i))}{[240, 264, 404, 426].map((x, i) => strip(`M${x} -470C${x - 20} -430 ${x + 20} -400 ${x} -360C${x - 14} -336 ${x + 10} -320 ${x + wave(t, 2, i * 0.2) * 8} -310`, '#fff', 'lk' + i, 9))}</g>
      </g>
    </Svg></AbsoluteFill>
  );
};
