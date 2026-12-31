import {H, TAU, useT, W, wave} from '../lib';

const U = 104;
type P = [number, number]; type Shape = P[][];
// susunan kepingan: besar A, besar B, sederhana, kecil C, kecil D, segi empat, selari (panjang dahulu)
const mir = (s: Shape): Shape => s.map((q) => q.map(([x, y]) => [4 - x, y] as P));
const SQ = mir([[[0, 0], [0, 4], [2, 2]], [[0, 4], [4, 4], [2, 2]], [[2, 0], [4, 2], [4, 0]], [[1, 1], [3, 1], [2, 2]], [[4, 2], [4, 4], [3, 3]], [[2, 2], [3, 1], [4, 2], [3, 3]], [[0, 0], [2, 0], [3, 1], [1, 1]]]);
const CAMEL: Shape = [[[0, 2], [4, 2], [2, 4]], [[0, 2], [4, 2], [2, 0]], [[7, 5], [5, 3], [5, 5]], [[0, 0], [0, 2], [1, 1]], [[4, 0], [4, 2], [3, 1]], [[0, 2], [-1, 3], [-2, 2], [-1, 1]], [[4, 2], [4, 4], [5, 5], [5, 3]]];
const GOAT: Shape = [[[0, 1], [4, 1], [2, 3]], [[2, 3], [6, 3], [4, 1]], [[4, 3], [6, 5], [6, 3]], [[0, 1], [2, 1], [1, 0]], [[2, 1], [4, 1], [3, 0]], [[6, 3], [7, 4], [8, 3], [7, 2]], [[6, 3], [6, 5], [7, 6], [7, 4]]];
const cen = (q: P[]): P => [q.reduce((a, p) => a + p[0], 0) / q.length, q.reduce((a, p) => a + p[1], 0) / q.length];
const norm = (s: Shape) => { const all = s.flat(), x = all.map((p) => p[0]), y = all.map((p) => p[1]), mx = (Math.min(...x) + Math.max(...x)) / 2, my = (Math.min(...y) + Math.max(...y)) / 2; return s.map((q) => { let v = q.map(([a, b]) => [(a - mx) * U, -(b - my) * U] as P); if (v.length === 3 && (v[1][0] - v[0][0]) * (v[2][1] - v[0][1]) - (v[1][1] - v[0][1]) * (v[2][0] - v[0][0]) < 0) v = [v[1], v[0], v[2]]; const c = cen(v); return {c, a: Math.atan2(v[1][1] - v[0][1], v[1][0] - v[0][0]), v}; }); };
const SH = [CAMEL, SQ, GOAT, SQ].map(norm);
const LOC = SH[0].map((p) => p.v.map(([x, y]) => { const a = -p.a, dx = x - p.c[0], dy = y - p.c[1]; return [dx * Math.cos(a) - dy * Math.sin(a), dx * Math.sin(a) + dy * Math.cos(a)] as P; }));
const COL = [['#e6533c', '#c23a26'], ['#f4a92f', '#d58a14'], ['#2f7fd0', '#1c62a8'], ['#22a886', '#148467'], ['#8b4fc6', '#6a35a0'], ['#f7d04a', '#d9ad22'], ['#ef7fa3', '#d15c83']];
const S = (x: number) => { const v = Math.max(0, Math.min(1, x)); return v * v * v * (v * (v * 6 - 15) + 10); };
export const K333TangramCamel: React.FC = () => {
  const t = useT(), f = ((t + 0.08) % 1) * 4, k = Math.floor(f), q = f - k;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="k333b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fdf6e6" /><stop offset="1" stopColor="#ecdcbd" /></linearGradient><pattern id="k333d" width={56} height={56} patternUnits="userSpaceOnUse"><circle cx={28} cy={28} r={3} fill="#b59a6a" opacity={0.35} /></pattern></defs>
      <rect width={W} height={H} fill="url(#k333b)" /><rect width={W} height={H} fill="url(#k333d)" /><circle cx={690} cy={540} r={510} fill="#fff" opacity={0.5} /><circle cx={690} cy={540} r={510} fill="none" stroke="#d9c398" strokeWidth={4} strokeDasharray="4 20" strokeLinecap="round" transform={`rotate(${t * 30} 690 540)`} />
      <g transform="translate(690 540)">
        {LOC.map((l, i) => {
          const a = SH[k][i], b = SH[(k + 1) % 4][i], u = S((q - 0.42 - i * 0.025) / 0.4), per = l.length === 4 && i === 5 ? TAU / 4 : TAU, da = ((((b.a - a.a) % per) + per * 1.5) % per) - per / 2, z = Math.sin(u * Math.PI);
          const x = a.c[0] + (b.c[0] - a.c[0]) * u + Math.cos(i * 0.9) * z * 130, y = a.c[1] + (b.c[1] - a.c[1]) * u + Math.sin(i * 0.9) * z * 110, ang = ((a.a + da * u) * 360) / TAU + (i % 2 ? 1 : -1) * 0 * z, d = 'M' + l.map((p) => p.map((v) => (v * 0.985).toFixed(2)).join(' ')).join('L') + 'Z';
          const rA = i === 5 && k ? ang : ang; const breathe = wave(t, 4, i * 0.1) * 1.2 * (1 - z);
          return <g key={i} transform={`translate(${x.toFixed(2)} ${(y + breathe).toFixed(2)})`}><path d={d} transform={`translate(${6 + z * 22} ${9 + z * 34}) rotate(${rA})`} fill="#7a5a28" opacity={0.26 - z * 0.1} /><path d={d} transform={`translate(0 5) rotate(${rA}) scale(${1 + z * 0.08})`} fill={COL[i][1]} /><path d={d} transform={`rotate(${rA}) scale(${1 + z * 0.08})`} fill={COL[i][0]} stroke="#fff" strokeOpacity={0.35} strokeWidth={3} strokeLinejoin="round" /></g>;
        })}
      </g>
      <g transform="translate(1610 880)">{[0, 1, 2, 3].map((i) => <circle key={i} cx={i * 46} r={i === k ? 13 : 8} fill={COL[[0, 1, 2, 3][i]][0]} opacity={i === k ? 1 : 0.5} />)}</g>
    </svg>
  );
};
