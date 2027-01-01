// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

/** kampus data daripada kepingan jigsaw | kepingan terakhir masuk tempat | meja | atas | papercut timbul | krim, biru, merah | kanan */
export const U0577PuzzleCampus: React.FC = () => {
  const t = (useT() + 0.5) % 1;
  const S2 = 250, kn = (sgn) => `c12 0 88 14 88 ${-4 * sgn}c0 ${-14 * sgn} -14 ${-20 * sgn} -14 ${-40 * sgn}c0 ${-26 * sgn} 24 ${-40 * sgn} 51 ${-40 * sgn}c27 0 51 ${14 * sgn} 51 ${40 * sgn}c0 ${20 * sgn} -14 ${26 * sgn} -14 ${40 * sgn}c0 ${18 * sgn} 76 ${4 * sgn} 88 ${4 * sgn}`, ed = (s) => s === 0 ? 'l250 0' : kn(s).replace(/c12 0 88 14 88/, 'c12 0 88 14 88');
  const seg = (s, r) => { const R = (x, y) => r === 0 ? [x, y] : r === 1 ? [-y, x] : r === 2 ? [-x, -y] : [y, -x]; if (!s) { const p = R(250, 0); return `l${p[0]} ${p[1]}`; } const C = [[20, 0, 92, 12, 92, -6], [0, -14, -12, -20, -12, -36], [0, -26, 22, -38, 45, -38], [23, 0, 45, 12, 45, 38], [0, 16, -12, 22, -12, 36], [0, 18, 72, 6, 92, 6]]; return C.map((q) => 'c' + [0, 2, 4].map((k) => R(q[k], q[k + 1] * s).map((v) => v.toFixed(1)).join(' ')).join(' ')).join(''); };
  const shp = (i, j) => { const h = (a, b) => ((a * 3 + b * 5) % 2 ? 1 : -1), v = (a, b) => ((a * 5 + b * 3 + 1) % 2 ? 1 : -1); return 'M0 0' + seg(j === 0 ? 0 : h(i, j), 0) + seg(i === 3 ? 0 : v(i + 1, j), 1) + seg(j === 3 ? 0 : -h(i, j + 1), 2) + seg(i === 0 ? 0 : -v(i, j), 3) + 'Z'; };
  const C = ['#3f74b8', '#d9503f', '#f7f1e2', '#2b5690', '#8fb4dc', '#f7f1e2', '#3f74b8', '#c23f34', '#f7f1e2', '#d9503f', '#2b5690', '#8fb4dc', '#8fb4dc', '#3f74b8', '#d9503f', '#f7f1e2'];
  const ic = (n, k) => { const dk = k === '#f7f1e2' ? '#2b5690' : '#f7f1e2', sh2 = <rect x={62} y={66} width={140} height={132} rx={8} fill="#1d2f4a" opacity={0.28} />; return n % 4 === 0 ? <g>{sh2}<rect x={54} y={54} width={140} height={132} rx={8} fill={dk} />{[0, 1, 2, 3].map((q) => <g key={q} transform={`translate(${90 + (q % 2) * 68} ${88 + Math.floor(q / 2) * 64})`}><circle r={25} fill={k} /><g transform={`rotate(${360 * 3 * t})`}>{[0, 1, 2].map((z) => <path key={z} d="M0 0Q15 -4 15 -20Q0 -20 0 0Z" fill={dk} transform={`rotate(${z * 120})`} />)}</g></g>)}</g> : n % 4 === 1 ? <g>{sh2}<rect x={54} y={54} width={140} height={132} rx={8} fill={dk} />{[0, 1, 2, 3, 4].map((q) => <rect key={q} x={66} y={66 + q * 23} width={116} height={15} rx={3} fill={k} opacity={0.5 + 0.5 * wave(t, 2, q * 0.2 + n * 0.1)} />)}</g> : n % 4 === 2 ? <g>{[[80, 90, 34], [150, 80, 26], [170, 150, 36], [96, 168, 28]].map(([x, y, r], q) => <g key={q}><circle cx={x + 6} cy={y + 9} r={r} fill="#1d2f4a" opacity={0.25} /><circle cx={x} cy={y} r={r} fill={dk} /><circle cx={x - 5} cy={y - 5} r={r * 0.55} fill={k} opacity={0.5} /></g>)}</g> : <g><rect x={28} y={106} width={194} height={38} fill={dk} /><path d="M34 125H216" stroke={k} strokeWidth={5} strokeDasharray="20 14" /><rect x={60 + 90 * wave(t, 2, n * 0.1)} y={111} width={40} height={26} rx={6} fill={k === '#f7f1e2' ? '#d9503f' : '#1d2f4a'} /></g>; };
  return (
    <AbsoluteFill style={{background: '#f3ead7'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><pattern id="pp" width="90" height="90" patternUnits="userSpaceOnUse">{A(20, (i) => <circle key={i} cx={(i * 37) % 90} cy={(i * 53) % 90} r={1.3} fill="#a08a5c" opacity={0.25} />)}</pattern></defs><rect width={W} height={H} fill="#f3ead7" /><rect width={W} height={H} fill="url(#pp)" /><rect x={74} y={24} width={1032} height={1032} rx={18} fill="#e3d6ba" />
        {A(16, (n) => { const i = n % 4, j = Math.floor(n / 4), ph = fr(t - (n * 7 % 16) / 16 * 0.55), up = ph < 0.1 ? cl(ph / 0.1) : ph < 0.25 ? 1 : ph < 0.4 ? 1 - cl((ph - 0.25) / 0.15) : 0, e = ss(0, 1, up), dx = (i - 1.5) * 44 * e + (i === 3 ? 40 * e : 0), dy = (j - 1.5) * 30 * e, o = [n, e, dx, dy, i, j]; return o; }).sort((a, b) => a[1] - b[1]).map(([n, e, dx, dy, i, j]) => <g key={n} transform={`translate(${90 + i * 250 + dx} ${40 + j * 250 + dy}) rotate(${(n % 2 ? 9 : -9) * e} 125 125)`}><path d={shp(i, j)} fill="#1d2f4a" opacity={0.26} transform={`translate(${4 + 20 * e} ${5 + 28 * e})`} /><path d={shp(i, j)} fill={C[n]} /><path d={shp(i, j)} fill="none" stroke="#fff" strokeWidth={3} opacity={0.45} />{ic((i + j * 3) % 4, C[n])}</g>)}
      </svg>
    </AbsoluteFill>
  );
};
