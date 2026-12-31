import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Garis warna pandu arah pada lantai koridor hospital: denyut mengalir ikut selekoh ke pintu berikon. Isometrik; ruang teks kanan atas. */
const P = (x: number, y: number, z = 0): [number, number] => [860 + (x - y) * 0.866, 180 + (x + y) * 0.5 - z];
const pt = (...a: [number, number][]) => 'M' + a.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L');
const quad = (x0: number, y0: number, x1: number, y1: number, z = 0) => pt(P(x0, y0, z), P(x1, y0, z), P(x1, y1, z), P(x0, y1, z)) + 'Z';
const L: {c: string; g: string; p: [number, number][]; k: number}[] = [
  {c: '#ff6b57', g: '#ffd0c8', p: [[1160, 700], [560, 700], [560, 30]], k: 2}, {c: '#2f80ed', g: '#cfe3ff', p: [[1160, 740], [600, 740], [600, 300], [980, 300], [980, 30]], k: 3},
  {c: '#f5b301', g: '#fff0bd', p: [[1160, 780], [420, 780], [420, 470], [30, 470]], k: 2}, {c: '#16a37a', g: '#c4f0e0', p: [[1160, 820], [30, 820]], k: 2}];
const Box: React.FC<{x: number; y: number; a: number; b: number; h: number; z?: number; c: [string, string, string]}> = ({x, y, a, b, h, z = 0, c}) => <g><path d={pt(P(x, y + b, z), P(x + a, y + b, z), P(x + a, y + b, z + h), P(x, y + b, z + h)) + 'Z'} fill={c[1]} /><path d={pt(P(x + a, y, z), P(x + a, y + b, z), P(x + a, y + b, z + h), P(x + a, y, z + h)) + 'Z'} fill={c[2]} /><path d={quad(x, y, x + a, y + b, z + h)} fill={c[0]} /></g>;
const len = (p: [number, number][]) => p.slice(1).reduce((s, q, i) => s + Math.abs(q[0] - p[i][0]) + Math.abs(q[1] - p[i][1]), 0);
const at = (p: [number, number][], u: number): [number, number] => { let d = u * len(p); for (let i = 1; i < p.length; i++) { const l = Math.abs(p[i][0] - p[i - 1][0]) + Math.abs(p[i][1] - p[i - 1][1]); if (d <= l) return [p[i - 1][0] + ((p[i][0] - p[i - 1][0]) * d) / l, p[i - 1][1] + ((p[i][1] - p[i - 1][1]) * d) / l]; d -= l; } return p[p.length - 1]; };
/** pintu pada dinding belakang (y=0) atau kiri (x=0) */
const Door: React.FC<{side: 'y' | 'x'; c: number; col: string; gl: number; icon: string}> = ({side, c, col, gl, icon}) => { const q = (a: number, z: number) => (side === 'y' ? P(c + a, 0, z) : P(0, c + a, z)), r = (a0: number, z0: number, a1: number, z1: number) => pt(q(a0, z0), q(a1, z0), q(a1, z1), q(a0, z1)) + 'Z', [ix, iy] = q(0, 262), sk = side === 'y' ? 'matrix(0.866 0.5 0 1' : 'matrix(0.866 -0.5 0 1'; return <g><path d={r(-86, 0, 86, 206)} fill="#fff" /><path d={r(-74, 0, 74, 194)} fill={col} /><path d={r(-70, 0, -4, 190)} fill="#fff" opacity={0.22} /><path d={r(-50, 100, -22, 168)} fill="#e8fbff" /><path d={r(22, 100, 50, 168)} fill="#e8fbff" /><path d={r(-1.5, 0, 1.5, 194)} fill="#000" opacity={0.2} /><g transform={`${sk} ${ix} ${iy})`}><circle r={40 + gl * 10} fill={col} opacity={0.25} /><circle r={38} fill={col} /><path d={icon} fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" /></g></g>; };
export const D433WayfindingLines: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(215deg,#eef4f8,#cfdde8)'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <path d={quad(0, 0, 1160, 1060)} fill="#4c6680" opacity={0.25} transform="translate(0 44)" />
      <path d={quad(0, 0, 1160, 1060)} fill="#fbfcfd" />{Array.from({length: 11}, (_, i) => <path key={i} d={`${pt(P(i * 116, 0), P(i * 116, 1060))}${pt(P(0, i * 106), P(1160, i * 106))}`} stroke="#dfe7ee" strokeWidth={3} />)}
      <path d={pt(P(1160, 0), P(1160, 1060), P(1160, 1060, -34), P(1160, 0, -34)) + 'Z'} fill="#b7c7d5" /><path d={pt(P(0, 1060), P(1160, 1060), P(1160, 1060, -34), P(0, 1060, -34)) + 'Z'} fill="#cfdbe5" />
      {/* dinding */}
      <path d={pt(P(0, 0), P(1160, 0), P(1160, 0, 340), P(0, 0, 340)) + 'Z'} fill="#dce8f1" /><path d={pt(P(0, 0), P(0, 1060), P(0, 1060, 340), P(0, 0, 340)) + 'Z'} fill="#c6d7e4" /><path d={pt(P(0, 0, 340), P(1160, 0, 340), P(1174, -14, 340), P(-14, -14, 340), P(-14, 1060, 340), P(0, 1060, 340)) + 'Z'} fill="#fff" />
      <path d={pt(P(0, 0), P(1160, 0), P(1160, 0, 60), P(0, 0, 60)) + 'Z'} fill="#a9c3d6" /><path d={pt(P(0, 0), P(0, 1060), P(0, 1060, 60), P(0, 0, 60)) + 'Z'} fill="#93b0c5" />
      <Door side="y" c={560} col="#ff6b57" gl={wave(t, 2)} icon="M0 16C-28 -6 -16 -28 0 -12C16 -28 28 -6 0 16Z" /><Door side="y" c={980} col="#2f80ed" gl={wave(t, 3, 0.2)} icon="M-14 -18H14M-14 0H14M-14 18H14M-14 -18V18M14 -18V18" /><Door side="x" c={470} col="#f5b301" gl={wave(t, 2, 0.4)} icon="M-16 12C-16 -8 16 -8 16 12ZM0 -8A9 9 0 1 0 0.1 -8" /><Door side="x" c={820} col="#16a37a" gl={wave(t, 2, 0.7)} icon="M0 -18V18M-18 0H18" />
      {/* garis lantai */}
      {L.map((l, i) => { const d = pt(...l.p.map(([x, y]) => P(x, y))), n = 5; return <g key={i} fill="none" strokeLinejoin="round"><path d={d} stroke={l.c} strokeWidth={24} /><path d={d} stroke="#fff" strokeWidth={5} opacity={0.5} strokeDasharray="22 26" strokeDashoffset={-t * 48 * 9} />{Array.from({length: n}, (_, k) => { const u = (k / n + (t * l.k) / n) % 1, pts: [number, number][] = []; for (let q = 0; q <= 14; q++) pts.push(P(...at(l.p, Math.max(0, u - 0.1 * (1 - q / 14))))); const [hx, hy] = P(...at(l.p, u)), o = Math.min(1, u * 12, (1 - u) * 14); return <g key={k} opacity={o}>{pts.slice(1).map((p, q) => <path key={q} d={pt(pts[q], p)} stroke={l.g} strokeWidth={5 + q * 1.1} strokeLinecap="round" opacity={0.15 + q / 16} />)}<ellipse cx={hx} cy={hy} rx={21} ry={12} fill="#fff" /><ellipse cx={hx} cy={hy} rx={13} ry={7.4} fill={l.c} /></g>; })}</g>; })}
      {/* objek koridor */}
      <Box x={60} y={600} a={64} b={90} h={46} c={['#7fd0c0', '#57b3a2', '#409a89']} /><Box x={60} y={600} a={16} b={90} h={100} c={['#7fd0c0', '#57b3a2', '#409a89']} />
      {[[250, 120], [760, 520]].map(([x, y], i) => { const [a, b] = P(x + 30, y + 30, 60); return <g key={i}><path d={quad(x - 4, y - 4, x + 84, y + 84)} fill="#4c6680" opacity={0.2} /><Box x={x} y={y} a={60} b={60} h={60} c={['#6b4a3a', '#fff', '#dfe6ec']} />{[-64, -40, -16, 12, 38, 62].map((q, k) => <path key={k} transform={`translate(${a} ${b}) rotate(${q + wave(t, 2, k * 0.15 + i * 0.3) * 4})`} d="M0 0C-24 -40 -22 -100 0 -136C22 -100 24 -40 0 0Z" fill={k % 2 ? '#2a9d74' : '#1f7f5e'} />)}</g>; })}
      <Box x={760} y={900} a={230} b={90} h={40} z={34} c={['#fff', '#e3ebf1', '#cbd8e2']} /><Box x={760} y={900} a={60} b={90} h={14} z={74} c={['#eef7ff', '#d5e4f0', '#bfd1df']} /><Box x={840} y={898} a={150} b={94} h={12} z={74} c={['#7fb4f5', '#5a96e0', '#467fc6']} />{[[766, 986], [980, 986], [980, 904]].map(([x, y], i) => { const [a, b] = P(x, y); return <g key={i}><path d={`M${a} ${b}V${b - 34}`} stroke="#8fa5b8" strokeWidth={8} /><circle cx={a} cy={b - 4} r={9} fill="#3d5268" /></g>; })}
    </svg></AbsoluteFill>
  );
};
