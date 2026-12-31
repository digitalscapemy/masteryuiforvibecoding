import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Makro: kulat lendir kuning merebak atas kulit kayu; urat berdenyut ulang-alik, hujung kipas maju dan undur. */
type P = [number, number];
const r = mulberry32(411);
const OX = 1330, OY = 560;
// graf: titik dalam cakera, sambung jiran terdekat; jarak graf dari pusat
const N: P[] = [[OX, OY]];
for (let i = 0; i < 9000 && N.length < 250; i++) { const a = r() * TAU, d = 640 * Math.sqrt(r()), p: P = [OX + Math.cos(a) * d * 1.08, OY + Math.sin(a) * d * 0.86]; const g = 46 + d * 0.035; if (!N.some((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) < g)) N.push(p); }
const E: {a: number; b: number; L: number; d: string}[] = [];
N.forEach((p, i) => { N.map((q, j) => ({j, d: Math.hypot(q[0] - p[0], q[1] - p[1])})).filter((x) => x.j !== i).sort((a, b) => a.d - b.d).slice(0, 3).forEach(({j, d}) => { if (d < 130 && !E.some((e) => (e.a === i && e.b === j) || (e.a === j && e.b === i))) { const q = N[j], s = (r() - 0.5) * 0.45, mx = (p[0] + q[0]) / 2 - (q[1] - p[1]) * s, my = (p[1] + q[1]) / 2 + (q[0] - p[0]) * s; E.push({a: i, b: j, L: d, d: `M${p[0].toFixed(1)} ${p[1].toFixed(1)}Q${mx.toFixed(1)} ${my.toFixed(1)} ${q[0].toFixed(1)} ${q[1].toFixed(1)}`}); } }); });
const D = N.map(() => 1e9), PAR = N.map(() => -1); D[0] = 0; for (let k = 0; k < 60; k++) E.forEach((e) => { if (D[e.a] + e.L < D[e.b]) { D[e.b] = D[e.a] + e.L; PAR[e.b] = e.a; } if (D[e.b] + e.L < D[e.a]) { D[e.a] = D[e.b] + e.L; PAR[e.a] = e.b; } });
// aliran: berapa banyak titik hilir melalui setiap urat -> tebal
const FLOW = N.map(() => 1); N.map((_, i) => i).filter((i) => D[i] < 1e8).sort((a, b) => D[b] - D[a]).forEach((i) => { if (PAR[i] >= 0) FLOW[PAR[i]] += FLOW[i]; });
const VE = E.filter((e) => D[e.a] < 1e8 && D[e.b] < 1e8).map((e) => { const far = D[e.a] > D[e.b] ? e.a : e.b, tree = PAR[e.a] === e.b || PAR[e.b] === e.a; return {d: e.d, dist: (D[e.a] + D[e.b]) / 2, w: tree ? 5 + 3.1 * Math.sqrt(FLOW[far]) : 4.5}; }).sort((a, b) => a.w - b.w);
const MAX = Math.max(...VE.map((v) => v.dist));
const FAN = N.map((p, i) => ({p, d: D[i], a: Math.atan2(p[1] - OY, p[0] - OX), i, s: 40 + r() * 34, q: r()})).filter((f) => f.d < 1e8 && f.d > MAX * 0.58 && !PAR.includes(f.i));
const bark = Array.from({length: 26}, (_, j) => { const y = -40 + j * 46, a = r() * 6, b = r() * 6; let u = '', l = ''; for (let x = -40; x <= W + 40; x += 40) { const c = y + 16 * Math.sin(x / 230 + a) + 9 * Math.sin(x / 90 + b), h = 15 + 11 * Math.sin(x / 130 + b * 2) + 6 * Math.sin(x / 47 + a); u += `${u ? 'L' : 'M'}${x} ${(c - h).toFixed(1)}`; l = `L${x} ${(c + h * 0.8).toFixed(1)}` + l; } return {d: u + l + 'Z', k: j % 4}; });
const crumbs = Array.from({length: 160}, () => ({x: r() * W, y: r() * H, s: 3 + r() * 9, a: r() * 360, c: Math.floor(r() * 3)}));
const moss = Array.from({length: 420}, (_, i) => { const c = [[120, 960, 260, 150], [420, 1080, 240, 90], [60, 120, 170, 120]][i % 3], a = r() * TAU, d = Math.sqrt(r()); return {x: c[0] + Math.cos(a) * d * c[2], y: c[1] + Math.sin(a) * d * c[3], a: r() * 360, s: 7 + r() * 11, c: Math.floor(r() * 3)}; });
const OATS = [[950, 260, 20], [1700, 250, -30], [900, 830, 40], [1740, 860, 10], [1330, 120, 80]];

export const F411SlimeMold: React.FC = () => {
  const t = useT(), g = MAX * (0.8 + 0.3 * (0.5 + 0.5 * wave(t, 1, 0.12)));
  const vis = (d: number) => Math.max(0, Math.min(1, (g - d) / 90));
  const lay = (k: number, c: string, dx: number, dy: number, o = 1) => <g transform={`translate(${dx} ${dy})`} stroke={c} strokeOpacity={o} fill="none" strokeLinecap="round">{VE.map((v, i) => { const q = vis(v.dist); return q > 0.02 ? <path key={i} d={v.d} strokeWidth={v.w * k * (1 + 0.24 * wave(t, 5, -v.dist / 420)) * q} /> : null; })}</g>;
  return (
    <AbsoluteFill style={{background: '#241710'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a6248" /><stop offset="0.4" stopColor="#5d3e2c" /><stop offset="1" stopColor="#2f1d14" /></linearGradient><linearGradient id="bk2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#76543f" /><stop offset="1" stopColor="#2a1a12" /></linearGradient>
          <radialGradient id="fn" cx="0.5" cy="0.5"><stop offset="0" stopColor="#ffd21f" /><stop offset="0.65" stopColor="#ffdf3c" /><stop offset="0.86" stopColor="#fff49a" /><stop offset="1" stopColor="#f0a800" stopOpacity="0.85" /></radialGradient>
          <radialGradient id="co" cx="0.4" cy="0.32"><stop offset="0" stopColor="#fffbc0" /><stop offset="0.5" stopColor="#ffd91f" /><stop offset="1" stopColor="#d98a00" /></radialGradient>
          <radialGradient id="ot" cx="0.4" cy="0.3"><stop offset="0" stopColor="#fff6e0" /><stop offset="1" stopColor="#c9a671" /></radialGradient>
          <radialGradient id="gw"><stop offset="0" stopColor="#ffd84a" stopOpacity="0.3" /><stop offset="1" stopColor="#ffd84a" stopOpacity="0" /></radialGradient>
          <linearGradient id="sd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#150c07" stopOpacity="0.72" /><stop offset="0.42" stopColor="#150c07" stopOpacity="0.25" /><stop offset="0.6" stopColor="#150c07" stopOpacity="0" /></linearGradient>
        </defs>
        {bark.map((b, i) => <g key={i}><path d={b.d} fill="#120a06" transform="translate(5 10)" opacity={0.8} /><path d={b.d} fill={`url(#${b.k % 2 ? 'bk' : 'bk2'})`} /><path d={b.d} fill="none" stroke="#c9a284" strokeOpacity={0.16} strokeWidth={3} /></g>)}
        {crumbs.map((c, i) => <path key={i} transform={`translate(${c.x} ${c.y}) rotate(${c.a}) scale(${c.s})`} d="M-1 0L-.3 -.7L.8 -.4L.9 .5L-.2 .8Z" fill={['#a57a5a', '#2a1810', '#6f8a4a'][c.c]} opacity={0.55} />)}
        <rect width={W} height={H} fill="url(#sd)" />
        {moss.map((m, i) => <path key={i} transform={`translate(${m.x} ${m.y}) rotate(${m.a + 4 * wave(t, 2, i * 0.05)}) scale(${m.s / 10})`} d="M0 0C-8 -6 -7 -20 0 -26C7 -20 8 -6 0 0Z" fill={['#3f6a34', '#5f8f42', '#2a4a28'][m.c]} />)}
        <circle cx={OX} cy={OY} r={680} fill="url(#gw)" opacity={0.8 + 0.2 * wave(t, 5)} />
        {OATS.map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}><ellipse cx={8} cy={14} rx={52} ry={31} fill="#100905" opacity={0.6} /><ellipse rx={50} ry={29} fill="url(#ot)" /><path d="M-40 0C-14 -7 14 -7 40 0" stroke="#8f6a3a" strokeWidth={5} fill="none" /><path d="M-26 -13C-10 -18 10 -18 24 -14" stroke="#fff" strokeOpacity={0.6} strokeWidth={4} fill="none" strokeLinecap="round" /></g>)}
        {lay(1.5, '#120a05', 7, 12, 0.55)}
        {FAN.map((f, i) => { const q = vis(f.d + 25); if (q < 0.03) return null; const s = f.s * q * (1 + 0.13 * wave(t, 5, -f.d / 420)), deg = (f.a * 180) / Math.PI; return <g key={i} transform={`translate(${f.p[0]} ${f.p[1]}) rotate(${deg})`}><path d={Array.from({length: 26}, (_, k) => { const a = (k / 26) * TAU, R = s * (0.72 + 0.3 * Math.max(0, Math.cos(a)) + 0.09 * Math.sin(a * 5 + f.q * 9)); return `${k ? 'L' : 'M'}${(Math.cos(a) * R + s * 0.3).toFixed(1)} ${(Math.sin(a) * R).toFixed(1)}`; }).join('') + 'Z'} fill="#120a05" opacity={0.5} transform="translate(5 9)" /><path d={Array.from({length: 26}, (_, k) => { const a = (k / 26) * TAU, R = s * (0.72 + 0.3 * Math.max(0, Math.cos(a)) + 0.09 * Math.sin(a * 5 + f.q * 9)); return `${k ? 'L' : 'M'}${(Math.cos(a) * R + s * 0.3).toFixed(1)} ${(Math.sin(a) * R).toFixed(1)}`; }).join('') + 'Z'} fill="url(#fn)" stroke="#fff6a8" strokeWidth={3} strokeLinejoin="round" />{[-0.7, -0.35, 0, 0.35, 0.7].map((b) => <path key={b} d={`M${-s * 0.2} 0Q${s * 0.4} ${s * b * 0.3} ${s * (1.1 - Math.abs(b) * 0.4)} ${s * b * 0.8}`} stroke="#e09a00" strokeOpacity={0.55} strokeWidth={4} fill="none" strokeLinecap="round" />)}</g>; })}
        {lay(1.22, '#c97a00', 1, 2.5)}{lay(1, '#ffc917', 0, 0)}{lay(0.36, '#fff7a6', -1.6, -2.6, 0.95)}
        <g transform={`translate(${OX} ${OY}) scale(${1 + 0.05 * wave(t, 5)})`}><ellipse cx={8} cy={16} rx={86} ry={70} fill="#120a05" opacity={0.45} /><path d={Array.from({length: 40}, (_, k) => { const a = (k / 40) * TAU, R = 78 + 8 * Math.sin(a * 5) + 5 * Math.sin(a * 9 + 1); return `${k ? 'L' : 'M'}${(Math.cos(a) * R).toFixed(1)} ${(Math.sin(a) * R * 0.86).toFixed(1)}`; }).join('') + 'Z'} fill="url(#co)" />{Array.from({length: 13}, (_, k) => <circle key={k} cx={Math.cos(k * 2.4) * 15 * Math.sqrt(k)} cy={Math.sin(k * 2.4) * 13 * Math.sqrt(k)} r={7 + (k % 3) * 2} fill="#fff59a" opacity={0.6} />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
