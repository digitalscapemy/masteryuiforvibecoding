import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Peta kontur ladang dari atas: nod penderia tanpa wayar bertukar paket data melalui pautan, riak isyarat di setiap nod. */
const G = 20, NX = W / G, NY = H / G;
const BUMP = [[520, 300, 230, 1], [1240, 250, 250, 0.85], [1650, 640, 260, 1.05], [980, 640, 210, 0.7], [420, 880, 250, -0.55], [1320, 980, 260, 0.62], [160, 480, 200, 0.4], [1850, 180, 200, -0.4]];
const F = (x: number, y: number) => BUMP.reduce((m, [a, b, r, h]) => m + h * Math.exp(-((x - a) ** 2 + (y - b) ** 2) / (2 * r * r * 0.55)), 0) + 0.05 * Math.sin(x / 90) * Math.cos(y / 75);
const LV = Array.from({length: 17}, (_, i) => -0.4 + i * 0.09);
// marching squares, kemudian segmen disambung jadi garis licin
const lines = LV.map((lv) => {
  const seg = new Map<string, string[]>(), key = (a: number[]) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`, add = (a: string, b: string) => { (seg.get(a) ?? seg.set(a, []).get(a)!).push(b); (seg.get(b) ?? seg.set(b, []).get(b)!).push(a); };
  for (let j = -1; j <= NY; j++) for (let i = -1; i <= NX; i++) {
    const c = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]].map(([a, b]) => [a * G, b * G, F(a * G, b * G) - lv]), e: number[][] = [];
    for (let k = 0; k < 4; k++) { const a = c[k], b = c[(k + 1) % 4]; if ((a[2] > 0) !== (b[2] > 0)) { const u = a[2] / (a[2] - b[2]); e.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]); } }
    for (let k = 0; k + 1 < e.length; k += 2) add(key(e[k]), key(e[k + 1]));
  }
  let d = ''; const seen = new Set<string>();
  const ends = [...seg.keys()].sort((a, b) => seg.get(a)!.length - seg.get(b)!.length);
  for (const s of ends) { if (seen.has(s)) continue; let p = s; const q = [p]; seen.add(p); for (;;) { const n = seg.get(p)!.find((z) => !seen.has(z)); if (!n) break; seen.add(n); q.push(n); p = n; } if (q.length < 3) continue; const closed = seg.get(p)!.includes(s); d += 'M' + q.join('L') + (closed ? 'Z' : ''); }
  return d;
});
const NODE = [[520, 300], [250, 560], [820, 470], [1240, 250], [980, 720], [1430, 520], [1690, 680], [1330, 900], [1740, 300], [700, 880], [980, 170]];
const LINK = [[0, 1], [0, 2], [2, 3], [2, 4], [3, 5], [5, 6], [5, 7], [3, 8], [8, 6], [4, 7], [4, 9], [1, 9], [10, 2], [10, 3], [4, 5]];
const HUB = 5;
const r0 = mulberry32(372), FIELD = [[690, 560, 13, 180, 120], [1500, 330, -9, 200, 110], [1130, 420, 24, 150, 100], [370, 690, -18, 190, 120], [1530, 860, 11, 170, 120], [820, 250, -30, 130, 90], [1160, 800, 6, 150, 90]];
const DOT = Array.from({length: 260}, () => ({x: r0() * W, y: r0() * H, r: 1 + r0() * 2}));

export const F372MeshNodes: React.FC = () => {
  const t = useT();
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="bg" cx="0.6" cy="0.45" r="0.85"><stop offset="0" stopColor="#fbf4de" /><stop offset="1" stopColor="#e6d8b0" /></radialGradient>
        <radialGradient id="nd"><stop offset="0" stopColor="#ff7a2f" stopOpacity="0.5" /><stop offset="1" stopColor="#ff7a2f" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {lines.map((d, i) => i > 4 && <path key={i} d={d} fill="#7f9245" fillRule="evenodd" opacity={0.07} />)}
      {DOT.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r={d.r} fill="#8a7a48" opacity={0.3} />)}
      {/* petak ladang berbaris */}
      {FIELD.map(([x, y, a, w, h], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={8} fill={['#c9cf86', '#b4c173', '#dcc678'][i % 3]} stroke="#66763a" strokeWidth={3} opacity={0.75} />{Array.from({length: 7}, (_, k) => <path key={k} d={`M${-w / 2 + 12} ${-h / 2 + 13 + (k * (h - 26)) / 6}H${w / 2 - 12}`} stroke="#5f7a34" strokeWidth={6} strokeLinecap="round" strokeDasharray="1 13" opacity={0.85} />)}</g>)}
      {/* kontur: gelombang menebal mendaki bukit */}
      {lines.map((d, i) => { const p = Math.max(0, wave(t, 2, -i / 9)) ** 3; return <path key={i} d={d} fill="none" stroke="#66763a" strokeWidth={(i % 4 === 0 ? 3.6 : 1.8) + p * 3} opacity={0.42 + p * 0.45} strokeLinejoin="round" />; })}
      <path d="M-20 1010C200 930 380 1010 560 980C760 940 860 1000 1040 1090" stroke="#4f9aa0" strokeWidth={20} fill="none" opacity={0.75} strokeLinecap="round" /><path d="M-20 1010C200 930 380 1010 560 980C760 940 860 1000 1040 1090" stroke="#dff3ec" strokeWidth={4} fill="none" strokeDasharray="60 90" strokeDashoffset={-t * 600} strokeLinecap="round" />
      {/* pautan */}
      {LINK.map(([a, b], i) => {
        const [p, q] = [NODE[a], NODE[b]], mx = (p[0] + q[0]) / 2 + (q[1] - p[1]) * 0.12, my = (p[1] + q[1]) / 2 - (q[0] - p[0]) * 0.12, at = (u: number) => [(1 - u) ** 2 * p[0] + 2 * u * (1 - u) * mx + u * u * q[0], (1 - u) ** 2 * p[1] + 2 * u * (1 - u) * my + u * u * q[1]];
        const u = (t * (2 + (i % 2)) + i * 0.29) % 1, v = (t * 2 + i * 0.53 + 0.5) % 1;
        return <g key={i}><path d={`M${p}Q${mx} ${my} ${q}`} stroke="#fff9e6" strokeWidth={9} fill="none" /><path d={`M${p}Q${mx} ${my} ${q}`} stroke="#2f4a3a" strokeWidth={3.4} strokeDasharray="13 10" strokeDashoffset={-t * 23 * 10} fill="none" />
          {[0, 1, 2, 3, 4].map((k) => { const w = u - k * 0.028, [x, y] = at(Math.max(0, w)), s = Math.sin(Math.PI * u) ** 0.5; return w > 0 && <circle key={k} cx={x} cy={y} r={(12 - k * 2) * s} fill="#ff6a1f" opacity={1 - k * 0.19} />; })}
          {(() => { const [x, y] = at(1 - v), s = Math.sin(Math.PI * v) ** 0.5; return <rect x={-8} y={-8} width={16} height={16} rx={3} fill="#1f8f86" stroke="#fff9e6" strokeWidth={3} transform={`translate(${x} ${y}) rotate(${v * 180}) scale(${s})`} />; })()}</g>;
      })}
      {/* nod */}
      {NODE.map(([x, y], i) => {
        const hub = i === HUB, s = hub ? 1.7 : 1;
        return <g key={i} transform={`translate(${x} ${y})`}>
          {[0, 1, 2].map((k) => { const u = (t * 2 + k / 3 + i * 0.17) % 1; return <circle key={k} r={24 * s + u * 92 * s} fill="none" stroke="#ff7a2f" strokeWidth={5 * (1 - u) + 1} opacity={(1 - u) * Math.min(1, u * 6) * 0.75} />; })}
          <circle r={74 * s} fill="url(#nd)" /><ellipse cx={8} cy={12} rx={30 * s} ry={28 * s} fill="#4a4424" opacity={0.28} /><circle r={29 * s} fill="#fff9e6" stroke="#2f4a3a" strokeWidth={5} />
          <g transform={`scale(${s})`}><path d="M0 15V-3M0 4C-14 4 -17 -8 -16 -14C-5 -14 0 -7 0 4ZM0 -2C1 -13 8 -18 16 -17C17 -7 11 -1 0 -2Z" fill="#4f8f3e" stroke="#2f4a3a" strokeWidth={2.6} strokeLinejoin="round" strokeLinecap="round" /></g>
          {hub && <circle r={62} fill="none" stroke="#2f4a3a" strokeWidth={7} strokeDasharray="22 10.46" transform={`rotate(${t * 90})`} />}
        </g>;
      })}
      <circle cx={0} cy={0} r={0} opacity={TAU * 0} />
    </svg>
  );
};
