import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Low-poly: vilus usus seperti hutan karang beralun, berlian nutrien jatuh dan diserap di hujungnya. */
const r = mulberry32(52);
const hex = (c: number[], k: number) => `rgb(${c.map((v) => Math.max(0, Math.min(255, Math.round(v * k)))).join(',')})`;
type V = {x: number; w: number; h: number; p: number; n: number[]};
const row = (n: number, x0: number, dx: number, w: number, h: number): V[] => Array.from({length: n}, (_, i) => ({x: x0 + i * dx + (r() - 0.5) * dx * 0.25, w: w * (0.85 + r() * 0.3), h: h * (0.78 + r() * 0.4), p: r() * 0.3, n: Array.from({length: 60}, () => 0.9 + r() * 0.2)}));
const ROWS = [
  {v: row(15, -20, 140, 60, 420), y: 960, c: [150, 70, 140], a: 26, lv: 5},
  {v: row(11, 10, 192, 82, 470), y: 1040, c: [205, 72, 128], a: 34, lv: 6},
  {v: row(8, 60, 262, 112, 470), y: 1130, c: [240, 96, 122], a: 42, lv: 7},
];
const NUT = Array.from({length: 46}, () => ({x: r() * W, p: r(), s: 11 + r() * 15, c: [[255, 200, 70], [120, 225, 200], [255, 140, 90], [255, 236, 170]][Math.floor(r() * 4)], k: 1 + Math.floor(r() * 2), z: r()}));
const SKY = (() => {
  const nx = 13, ny = 7, p: [number, number][][] = Array.from({length: ny + 1}, (_, j) => Array.from({length: nx + 1}, (_, i) => [i * (W / nx) + (i && i < nx ? (r() - 0.5) * 90 : 0), j * 150 + (j ? (r() - 0.5) * 80 : 0)] as [number, number]));
  const o: {d: string; y: number; q: number; p: number}[] = [];
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) for (const tr of [[p[j][i], p[j][i + 1], p[j + 1][i]], [p[j][i + 1], p[j + 1][i + 1], p[j + 1][i]]]) o.push({d: tr.map((v) => v.join(',')).join(' '), y: (tr[0][1] + tr[1][1] + tr[2][1]) / 3 / 1000, q: 0.94 + r() * 0.12, p: r()});
  return o;
})();

export const D212VilliForest: React.FC = () => {
  const t = useT();
  const villus = (v: V, y: number, c: number[], amp: number, lv: number, key: string) => {
    const F = 5, pt = (l: number, f: number): [number, number] => {
      const u = l / lv, taper = u < 0.8 ? 1 - u * 0.16 : (1 - 0.13) * Math.sqrt(Math.max(0, 1 - ((u - 0.8) / 0.23) ** 2)), a = (f / F) * Math.PI, sw = (wave(t, 2, -v.x / 1500 + v.p - u * 0.12) * amp + wave(t, 3, v.p) * amp * 0.25) * u * u;
      return [v.x + sw - Math.cos(a) * v.w * taper + ((l % 2) - 0.5) * 7 * Math.sin(a), y - v.h * u];
    };
    const o: React.ReactNode[] = [];
    for (let l = 0; l < lv; l++) for (let f = 0; f < F; f++) {
      const a = pt(l, f), b = pt(l, f + 1), d = pt(l + 1, f), e = pt(l + 1, f + 1), s = 0.62 + (f / (F - 1)) * 0.5, u = l / lv, gl = Math.max(0, Math.cos(TAU * (3 * t - u * 0.5 + v.p * 3))) ** 6 * (l < lv - 1 ? 0.22 : 0.4);
      const k = (s + u * 0.22) * v.n[(l * F + f) % 60] + gl, k2 = (s + 0.05 + u * 0.22) * v.n[(l * F + f + 29) % 60] + gl;
      o.push(<polygon key={`${l}${f}a`} points={`${a} ${b} ${d}`} fill={hex(c, k)} stroke={hex(c, k)} strokeWidth={1.4} />, <polygon key={`${l}${f}b`} points={`${b} ${e} ${d}`} fill={hex(c, k2)} stroke={hex(c, k2)} strokeWidth={1.4} />);
    }
    return <g key={key}>{o}</g>;
  };
  return (
    <AbsoluteFill style={{background: '#3a1650'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="fg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffcf9c" stopOpacity="0" /><stop offset="1" stopColor="#ff9f8c" stopOpacity="0.4" /></linearGradient></defs>
        {SKY.map((s, i) => {const k = s.q + 0.03 * wave(t, 1, s.p), c = [70 + s.y * 150, 28 + s.y * 62, 96 + s.y * 40]; return <polygon key={i} points={s.d} fill={hex(c, k)} stroke={hex(c, k)} strokeWidth={1.5} />;})}
        <rect y={960} width={W} height={130} fill="#c9527e" />
        {ROWS.map((R, k) => (
          <g key={k}>
            {R.v.map((v, i) => villus(v, R.y, R.c, R.a, R.lv, `${i}`))}
            {k < 2 && <rect y={380} width={W} height={700} fill="url(#fg)" opacity={0.6} />}
            {NUT.filter((n) => Math.floor(n.z * 3) === k).map((n, i) => {
              const v = R.v.reduce((a, b) => (Math.abs(b.x - n.x) < Math.abs(a.x - n.x) ? b : a)), u = (t * n.k + n.p) % 1, ty = R.y - v.h * 0.98, tx = v.x + wave(t, 2, -v.x / 1500 + v.p - 0.12) * R.a;
              const y = -40 + u * (ty + 50), x = n.x + (tx - n.x) * u ** 3 + wave(t, 2, n.p) * 22 * (1 - u), s = n.s * (0.8 + k * 0.3) * Math.min(1, (1 - u) * 9);
              const q = Math.cos(TAU * (2 * t + n.p));
              return <g key={i} transform={`translate(${x} ${y}) scale(${s / 10}) rotate(${q * 24})`}><polygon points="0,-12 -9,-1 0,2" fill={hex(n.c, 1.12)} /><polygon points="0,-12 9,-1 0,2" fill={hex(n.c, 0.94)} /><polygon points="-9,-1 0,2 0,13" fill={hex(n.c, 0.84)} /><polygon points="9,-1 0,2 0,13" fill={hex(n.c, 0.7)} /></g>;
            })}
          </g>
        ))}
      </svg>
    </AbsoluteFill>
  );
};
