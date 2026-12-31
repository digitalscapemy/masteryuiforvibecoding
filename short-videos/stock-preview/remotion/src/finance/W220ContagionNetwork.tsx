import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Rangkaian antara bank: nod sihat biru dijangkiti denyut merah dari satu bank yang gagal, kemudian pulih. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b), k = Math.max(0, Math.min(1, u)); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')})`; };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const ND = (() => { const r = mulberry32(31), o: {x: number; y: number; s: number}[] = []; let g = 0; while (o.length < 46 && g++ < 4000) { const x = 420 + r() * 1440, y = 70 + r() * 940, s = 15 + r() * r() * 34; if (o.every((q) => Math.hypot(q.x - x, q.y - y) > 105 + s + q.s * 0.4)) o.push({x, y, s}); } return o; })();
const SRC = ND.reduce((b, n, i) => (Math.hypot(n.x - 1240, n.y - 520) < Math.hypot(ND[b].x - 1240, ND[b].y - 520) ? i : b), 0);
const ED = (() => { const e: [number, number][] = []; ND.forEach((a, i) => ND.map((b, j) => [Math.hypot(a.x - b.x, a.y - b.y), j]).filter((q) => q[1] !== i).sort((p, q) => p[0] - q[0]).slice(0, 3).forEach(([, j]) => { if (!e.some(([p, q]) => (p === i && q === j) || (p === j && q === i))) e.push([i, j]); })); return e; })();
const DS = (() => { const d = ND.map(() => 1e9); d[SRC] = 0; for (let k = 0; k < 50; k++) ED.forEach(([a, b]) => { const l = Math.hypot(ND[a].x - ND[b].x, ND[a].y - ND[b].y); d[b] = Math.min(d[b], d[a] + l); d[a] = Math.min(d[a], d[b] + l); }); const m = Math.max(...d.filter((v) => v < 1e8)); return d.map((v) => Math.min(1, v / m)); })();

export const W220ContagionNetwork: React.FC = () => {
  const t = useT();
  const inf = (d: number) => ss(0.06 + d * 0.42, 0.1 + d * 0.42, t) - ss(0.66 + d * 0.2, 0.74 + d * 0.2, t), B = '#3fa9ff', RD = '#ff3b4e';
  return (
    <AbsoluteFill style={{background: '#060b1c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {G('bg', '#14264f', '#0a1330 .6', '#050817')}{G('gr', '#ff3b4e 0 .6', '#ff3b4e 1 0')}{G('gb', '#3fa9ff 0 .4', '#3fa9ff 1 0')}{L('lf', 0, '#050817 0 .75', '#050817 1 0')}
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {seq(17).map((i) => <path key={i} d={`M${i * 120} 0V1080M0 ${i * 120}H1920`} stroke="#4a78c9" strokeWidth={1} opacity={0.13} />)}
        {seq(3).map((i) => { const u = fr(t * 1 + 0.94 - 0 - i * 0.05), r = u * 1150; return <circle key={i} cx={ND[SRC].x} cy={ND[SRC].y} r={r} fill="none" stroke={RD} strokeWidth={5 - i} opacity={Math.max(0, 0.42 - u * 0.75)} />; })}
        {ED.map(([a, b], i) => { const p = DS[a] < DS[b] ? [a, b] : [b, a], A = ND[p[0]], Z = ND[p[1]], v = Math.min(inf(DS[p[0]]), inf(DS[p[1]])), u = fr(t * 4 + i * 0.37), q = (t - (0.08 + DS[p[0]] * 0.42)) / Math.max(0.02, (DS[p[1]] - DS[p[0]]) * 0.42);
          return <g key={i}><path d={`M${A.x} ${A.y}L${Z.x} ${Z.y}`} stroke={mix('#2a5a9e', RD, v)} strokeWidth={2.5 + v * 3} opacity={0.65} /><circle cx={A.x + (Z.x - A.x) * u} cy={A.y + (Z.y - A.y) * u} r={4} fill={mix('#a9dcff', '#ffb3ba', v)} opacity={Math.sin(u * Math.PI)} />{q > 0 && q < 1 && <g transform={`translate(${A.x + (Z.x - A.x) * q} ${A.y + (Z.y - A.y) * q})`}><circle r={26} fill="url(#gr)" /><circle r={8} fill="#fff" /></g>}</g>; })}
        {ND.map((n, i) => { const v = inf(DS[i]), hit = Math.exp(-(((t - 0.09 - DS[i] * 0.42) / 0.02) ** 2)), s = n.s * (1 + hit * 0.45 - v * 0.08 + 0.03 * wave(t, 2, i * 0.13)); return <g key={i} transform={`translate(${n.x} ${n.y})`}>
          <circle r={s * 2.7} fill="url(#gb)" opacity={1 - v} /><circle r={s * 2.7} fill="url(#gr)" opacity={v} /><circle r={s} fill={mix('#10305f', '#5a0d1c', v)} stroke={mix(B, RD, v)} strokeWidth={4} />
          <g transform={`scale(${s / 30})`} fill={mix('#d6f0ff', '#ffd0d4', v)}><path d="M-17 -5L0 -16L17 -5Z" /><path d="M-13 -2h5v11h-5zM-2.5 -2h5v11h-5zM8 -2h5v11h-5zM-17 11h34v4h-34z" /></g>
        </g>; })}
        <rect width={760} height={H} fill="url(#lf)" />
      </svg>
    </AbsoluteFill>
  );
};
