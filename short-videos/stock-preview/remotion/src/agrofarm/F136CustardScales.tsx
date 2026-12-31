import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Buah nona origami: sisik kertas berlipat membuka dan menutup beralun dari atas ke bawah. Ruang teks kanan. */
const CX = 640, CY = 560, RX = 350, RY = 385;
type S = {x: number; y: number; s: number; a: number; sq: number; v: number; id: number; nx: number; ny: number};
const SC: S[] = (() => {
  const o: S[] = []; let id = 0; const rows = 10;
  for (let j = 0; j < rows; j++) { const th = 0.2 + (j / (rows - 1)) * 2.72, n = Math.max(3, Math.round(Math.sin(th) * 8.4)); for (let i = 0; i < n; i++) { const ph = ((i + 0.5 + (j % 2 ? 0 : 0.0)) / n - 0.5) * Math.PI * 0.98, q = Math.sin(th), nx = Math.sin(ph) * q, ny = -Math.cos(th), nz = Math.cos(ph) * q; o.push({x: CX + nx * RX * (1 + 0.1 * (1 - j / rows)), y: CY + ny * RY, s: 74 * (0.66 + 0.4 * q), a: (Math.atan2(ny, nx) * 180) / Math.PI, sq: Math.max(0.34, nz), v: j / rows, id: id++, nx, ny}); } }
  return o.reverse(); // bawah dahulu supaya sisik atas menindih
})();
const mixc = (a: number[], b: number[], k: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(',')})`;
const Scale: React.FC<{s: S; o: number}> = ({s, o}) => {
  // muka kon enam segi: asas di pinggang, puncak terbuka mendedahkan isi putih
  const n = 6, li = (a: number) => 0.5 + 0.5 * Math.cos(a - 3.9), base = Array.from({length: n}, (_, i) => { const a = (i / n) * TAU + Math.PI / 6; return [Math.cos(a) * s.s, Math.sin(a) * s.s * 0.94]; }), off = [s.nx * 26, s.ny * 26 - 7], in0 = 0.46, top = base.map(([x, y]) => [x * in0 + off[0], y * in0 + off[1]]);
  return (
    <g transform={`translate(${s.x + s.nx * o * 26} ${s.y + s.ny * o * 26}) scale(${0.36 + 0.64 * Math.max(s.sq, 1 - Math.abs(s.nx) * 0.72)} 1)`}>
      <path d={'M' + base.map((p) => `${p[0] * 1.06 + 7} ${p[1] * 1.06 + 13}`).join('L') + 'Z'} fill="#06231c" opacity={0.34 + o * 0.16} />
      {base.map((p, i) => { const q = base[(i + 1) % n], a = ((i + 0.5) / n) * TAU + Math.PI / 6; return <path key={i} d={`M${p}L${q}L${top[(i + 1) % n]}L${top[i]}Z`} fill={mixc([46, 118, 84], [196, 236, 172], li(a))} stroke="#e9fbd8" strokeWidth={1.2} strokeOpacity={0.5} />; })}
      <path d={'M' + top.map((p) => p.join(' ')).join('L') + 'Z'} fill={o > 0.04 ? '#fffdf2' : '#a8dc98'} />
      {o > 0.04 && <g><path d={`M${top[0]}L${top[1]}L${off}ZM${top[2]}L${top[3]}L${off}ZM${top[4]}L${top[5]}L${off}Z`} fill="#e4ead6" /><path d={`M${off[0] - 6 * o} ${off[1] - 12 * o}l${10 * o} ${6 * o}l${2 * o} ${14 * o}l${-10 * o} ${2 * o}l${-6 * o} ${-10 * o}Z`} fill="#2a1e1a" /></g>}
      {/* kelopak lipat: enam segi tiga menutup puncak */}
      {top.map((p, i) => { const q = top[(i + 1) % n], a = ((i + 0.5) / n) * TAU + Math.PI / 6, m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], cl = [off[0] * 1.24, off[1] * 1.24], op = [m[0] + Math.cos(a) * s.s * 0.6, m[1] + Math.sin(a) * s.s * 0.6 - 8], tip = [cl[0] + (op[0] - cl[0]) * o, cl[1] + (op[1] - cl[1]) * o - Math.sin(o * Math.PI) * 16], k = li(a + o * 1.6); return <path key={i} d={`M${p}L${q}L${tip}Z`} fill={o > 0.5 ? mixc([164, 212, 160], [246, 255, 228], k) : mixc([72, 152, 100], [222, 246, 190], k)} stroke="#f2ffe4" strokeWidth={1.2} strokeOpacity={0.6} strokeLinejoin="round" />; })}
    </g>
  );
};
const TRI = (() => { const r = mulberry32(11), o: {d: string; k: number; p: number}[] = [], nx = 13, ny = 8, P = Array.from({length: ny + 1}, (_, j) => Array.from({length: nx + 1}, (_, i) => [(i / nx) * W + (i && i < nx ? (r() - 0.5) * 90 : 0), (j / ny) * H + (j && j < ny ? (r() - 0.5) * 80 : 0)])); for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const [a, b, c, d] = [P[j][i], P[j][i + 1], P[j + 1][i + 1], P[j + 1][i]]; o.push({d: `M${a}L${b}L${c}Z`, k: r(), p: i / nx + j / ny}, {d: `M${a}L${c}L${d}Z`, k: r(), p: i / nx + j / ny + 0.1}); } return o; })();

export const F136CustardScales: React.FC = () => {
  const t = useT(), op = (v: number, x: number) => { const u = (((t * 1 + 0.28 - v * 0.42 - x * 0.05) % 1) + 1) % 1, k = u < 0.5 ? Math.sin((u / 0.5) * Math.PI) ** 2 : 0; return k * k * (3 - 2 * k); };
  return (
    <AbsoluteFill style={{background: '#0f3b32'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="gl"><stop offset="0" stopColor="#7fd6a4" stopOpacity="0.55" /><stop offset="1" stopColor="#7fd6a4" stopOpacity="0" /></radialGradient><radialGradient id="sh"><stop offset="0" stopColor="#03140f" stopOpacity="0.75" /><stop offset="1" stopColor="#03140f" stopOpacity="0" /></radialGradient></defs>
        {TRI.map((q, i) => { const k = q.k * 0.55 + 0.2 + 0.16 * wave(t, 1, q.p * 0.5); return <path key={i} d={q.d} fill={mixc([10, 48, 42], [28, 98, 82], k)} stroke={mixc([10, 48, 42], [28, 98, 82], k)} strokeWidth={1} />; })}
        <circle cx={CX} cy={CY} r={760} fill="url(#gl)" /><ellipse cx={CX + 20} cy={978} rx={420} ry={52} fill="url(#sh)" />
        {/* tangkai + daun lipat */}
        <path d={`M${CX - 20} ${CY - RY + 40}L${CX - 34} 90L${CX + 4} 78L${CX + 26} ${CY - RY + 40}Z`} fill="#8a6a4a" /><path d={`M${CX + 2} ${CY - RY + 40}L${CX - 8} 82L${CX + 4} 78L${CX + 26} ${CY - RY + 40}Z`} fill="#5f452f" />
        {[[1, -12, 0], [-1, 20, 0.4]].map(([k, a, p], i) => <g key={i} transform={`translate(${CX - 6} 130) scale(${k} 1) rotate(${a + wave(t, 1, p) * 4})`}>{[0, 1, 2, 3, 4].map((j) => { const x0 = j * 66, x1 = x0 + 66, h = (x: number) => 62 * Math.sin(Math.PI * Math.min(1, (x / 330) ** 0.8)); return <g key={j}><path d={`M${x0} 0L${x1} 0L${x1} ${-h(x1)}L${x0} ${-h(x0)}Z`} fill={j % 2 ? '#8fd07a' : '#6ab868'} /><path d={`M${x0} 0L${x1} 0L${x1} ${h(x1)}L${x0} ${h(x0)}Z`} fill={j % 2 ? '#3f8f58' : '#2f7a4e'} /></g>; })}<path d="M0 0H330" stroke="#d8f5b8" strokeWidth={3} /></g>)}
        <ellipse cx={CX} cy={CY} rx={RX * 0.96} ry={RY * 0.97} fill="#14503c" />
        {SC.map((s) => <Scale key={s.id} s={s} o={op(s.v, s.nx)} />)}
      </svg>
    </AbsoluteFill>
  );
};
