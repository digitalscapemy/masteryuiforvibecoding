import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Contengan krayon rumah di atas kertas grid: garis dilukis, kemudian pemadam menggosok sehingga hilang, serbuk tertinggal. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const fr = (x: number) => ((x % 1) + 1) % 1;
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
type LN = {d: string; c: string; w: number};
const jt = (seed: number, p: number[][], j = 7) => { const r = mulberry32(seed); let s = ''; p.forEach((q, i) => { if (!i) { s = `M${q[0]} ${q[1]}`; return; } const o = p[i - 1], n = Math.max(1, Math.round(Math.hypot(q[0] - o[0], q[1] - o[1]) / 44)); for (let k = 1; k <= n; k++) s += `L${(o[0] + (q[0] - o[0]) * k / n + (r() - 0.5) * j).toFixed(1)} ${(o[1] + (q[1] - o[1]) * k / n + (r() - 0.5) * j).toFixed(1)}`; }); return s; };
const zig = (seed: number, x: number, y: number, w: number, h: number, n: number) => jt(seed, seq(n * 2 + 1).map((i) => [x + w * i / (n * 2) + (i % 2 ? 6 : 0), i % 2 ? y : y + h]), 5);
const LN: LN[] = [{d: jt(1, [[300, 480], [304, 900], [860, 896], [856, 470]]), c: '#2f63b8', w: 15}, {d: jt(2, [[230, 492], [580, 190], [930, 486], [226, 490]]), c: '#d63a34', w: 17}, {d: zig(3, 330, 330, 500, 146, 13), c: '#e2605a', w: 12}, {d: jt(4, [[520, 896], [520, 690], [640, 688], [642, 896]]), c: '#8a5a34', w: 14}, {d: zig(5, 532, 704, 98, 180, 5), c: '#b98450', w: 10}, {d: jt(6, [[350, 560], [460, 558], [462, 660], [350, 664], [350, 560]]), c: '#2f63b8', w: 12}, {d: jt(7, [[406, 560], [406, 662]]) + jt(8, [[350, 610], [460, 610]]), c: '#2f63b8', w: 9}, {d: jt(9, [[700, 556], [806, 560], [806, 662], [698, 660], [700, 556]]), c: '#2f63b8', w: 12}, {d: jt(10, [[752, 560], [752, 660]]) + jt(11, [[700, 610], [806, 610]]), c: '#2f63b8', w: 9}, {d: jt(12, [[740, 316], [740, 210], [806, 212], [806, 372]]), c: '#8a5a34', w: 13}, {d: jt(13, seq(17).map((i) => [774 + Math.sin(i * 0.9) * (16 + i * 2.4), 190 - i * 7]), 4), c: '#8f959e', w: 9}, {d: jt(14, seq(20).map((i) => [1110 + Math.cos(i * 0.349) * 66, 220 + Math.sin(i * 0.349) * 66]), 5), c: '#f2a81d', w: 14}, {d: seq(9).map((i) => jt(20 + i, [[1110 + Math.cos(i * 0.698) * 92, 220 + Math.sin(i * 0.698) * 92], [1110 + Math.cos(i * 0.698) * 136, 220 + Math.sin(i * 0.698) * 136]], 4)).join(''), c: '#f2a81d', w: 11}, {d: zig(30, 160, 912, 960, 44, 26), c: '#4a9a4a', w: 12}, {d: jt(31, [[1050, 910], [1048, 720]]), c: '#8a5a34', w: 18}, {d: jt(32, seq(46).map((i) => [1050 + Math.cos(i * 0.62) * (18 + i * 1.9), 640 + Math.sin(i * 0.62) * (16 + i * 1.7)]), 8), c: '#4a9a4a', w: 14}];
const CRB = many(5, 90, (r) => ({x: r(), y: r(), s: 4 + r() * 11, a: r() * 360, c: ['#e8b8c0', '#c9ccd4', '#e0a0a8'][Math.floor(r() * 3)]}));
const PX = seq(15).map((i) => [i % 2 ? 1180 : 170, 130 + i * 62]);

export const W299ErasedDoodle: React.FC = () => {
  const t = useT();
  const T = fr(t + 0.4), u = ss(0.5, 0.88, T) * 0.35 + Math.max(0, Math.min(1, (T - 0.5) / 0.38)) * 0.65, q = u * 14, i0 = Math.min(13, Math.floor(q)), f = Math.min(1, q - i0), ex = PX[i0][0] + (PX[i0 + 1][0] - PX[i0][0]) * f, ey = PX[i0][1] + (PX[i0 + 1][1] - PX[i0][1]) * f, er = T > 0.5, on = ss(0.45, 0.5, T) - ss(0.88, 0.93, T), fade = 1 - ss(0.93, 0.99, T);
  const dr = (i: number) => ss(0.0 + i * 0.024, 0.07 + i * 0.024, T), path = er ? 'M' + PX.slice(0, i0 + 1).map((p) => p.join(' ')).join('L') + `L${ex.toFixed(1)} ${ey.toFixed(1)}` : '';
  const cur = Math.min(LN.length - 1, Math.floor(T / 0.024));
  return (
    <AbsoluteFill style={{background: '#fbfaf4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="gd" width={48} height={48} patternUnits="userSpaceOnUse"><path d="M48 0H0V48" stroke="#a9cbe6" strokeWidth={2.4} fill="none" opacity={0.75} /></pattern><pattern id="wx" width={7} height={7} patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><circle cx={2} cy={2} r={1.25} fill="#fbfaf4" /><circle cx={5.4} cy={5} r={0.8} fill="#fbfaf4" /></pattern><mask id="mk" maskUnits="userSpaceOnUse" x={0} y={0} width={W} height={H}><rect width={W} height={H} fill="#fff" />{path && <path d={path} stroke="#000" strokeWidth={104} fill="none" strokeLinecap="round" strokeLinejoin="round" />}</mask>{L('pk', 1, '#ffb8c4', '#e8788c')}{G('vg', '#6b5a3a .6 0', '#6b5a3a 1 .22')}
        </defs>
        <rect width={W} height={H} fill="#fbfaf4" /><rect width={W} height={H} fill="url(#gd)" /><path d="M96 0V1080" stroke="#e88a8a" strokeWidth={4} opacity={0.7} />{seq(12).map((i) => <g key={i}><circle cx={44} cy={60 + i * 90} r={15} fill="#cfd3d8" /><circle cx={42} cy={57 + i * 90} r={13} fill="#8f959e" /></g>)}
        {path && <g opacity={0.12 * fade}>{LN.map((l, i) => <path key={i} d={l.d} stroke={l.c} strokeWidth={l.w} fill="none" strokeLinecap="round" strokeLinejoin="round" />)}</g>}
        <g mask={path ? 'url(#mk)' : undefined} opacity={fade}>{LN.map((l, i) => { const p = dr(i); return p > 0.004 ? <g key={i} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={l.d} pathLength={1} strokeDasharray="1 1.02" strokeDashoffset={1 - p} stroke={l.c} strokeWidth={l.w} opacity={0.9} /></g> : null; })}<rect x={110} y={20} width={1160} height={1000} fill="url(#wx)" opacity={0.75} /></g>
        {er && CRB.map((c, i) => { const k = c.y * 14, v = q > k ? Math.min(1, (q - k) * 2) : 0; return v > 0 ? <path key={i} transform={`translate(${190 + c.x * 980} ${160 + c.y * 850 + v * 20}) rotate(${c.a + v * 60}) scale(${v * fade})`} d={`M${-c.s} 0Q0 ${-c.s * 0.7} ${c.s} 0Q0 ${c.s * 0.6} ${-c.s} 0Z`} fill={c.c} /> : null; })}
        <g transform={`translate(${ex} ${ey}) rotate(${-20 + (i0 % 2 ? -7 : 7)})`} opacity={on}><rect x={-60} y={-52} width={280} height={112} rx={22} fill="#3a3040" opacity={0.25} transform="translate(12 24)" /><rect x={-60} y={-52} width={280} height={112} rx={22} fill="url(#pk)" /><path d="M56 -52H198Q220 -52 220 -30V38Q220 60 198 60H56Z" fill="#3f78c8" /><path d="M56 -52H198Q220 -52 220 -30V-20H56Z" fill="#6fa3e6" /><rect x={56} y={-52} width={9} height={112} fill="#fff" /><path d="M-44 -34H40" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.6} /></g>
        {[['#d63a34', '#a82a26', 1420, 700, -14], ['#2f63b8', '#1f4688', 1470, 800, 6], ['#f2a81d', '#c08210', 1410, 900, -4]].map(([c, d, x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${+a + (cur % 3 === i && T < 0.42 ? wave(t, 14) * 1.4 : 0)})`}><rect x={0} y={-20} width={330} height={44} rx={8} fill="#3a3040" opacity={0.2} transform="translate(8 16)" /><path d="M0 -8L-46 -4Q-54 2 -46 8L0 12Z" fill={String(c)} /><rect x={0} y={-22} width={330} height={46} rx={7} fill={String(c)} /><rect x={24} y={-22} width={282} height={46} fill={String(d)} /><path d="M44 -10H286M44 12H286" stroke={String(c)} strokeWidth={5} /><rect x={0} y={-18} width={330} height={8} rx={4} fill="#fff" opacity={0.3} /></g>)}
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
