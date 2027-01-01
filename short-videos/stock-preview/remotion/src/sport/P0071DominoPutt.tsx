import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W} from '../lib';

/** 34 domino rebah bergelombang menolak bola ke cawan, kemudian bangun semula berurutan. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; c: string[]; o?: number[]; x?: number; y?: number; u?: number[]}> = ({id, c, o, x = 0, y = 1, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: x, y2: y})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
/** Lekuk bola golf: titik Fibonacci pada sfera, diputar `a` (radian) ikut arah gerak `dir`, sebagai satu path. */
const dimples = (r: number, a: number, dir = 0, n = 0, tilt = 0.4) => {
  const N = n || (r > 150 ? 300 : r > 45 ? 190 : 90), s = r * (1.72 / Math.sqrt(N)), ca = Math.cos(a), sa = Math.sin(a), cd = Math.cos(dir), sd = Math.sin(dir), f = (v: number) => v.toFixed(r > 60 ? 1 : 2);
  let d = '';
  for (let i = 0; i < N; i++) {
    const y0 = 1 - (2 * (i + 0.5)) / N, q = Math.sqrt(1 - y0 * y0), g = i * 2.399963 + tilt, x0 = q * Math.cos(g), z0 = q * Math.sin(g);
    const u = x0 * ca + z0 * sa, z = -x0 * sa + z0 * ca; if (z < 0.12) continue;
    const x = (u * cd - y0 * sd) * r * 0.985, y = (u * sd + y0 * cd) * r * 0.985, R = s * 0.94, e = R * z, h = Math.hypot(x, y) || 1, ux = x / h, uy = y / h;
    d += `M${f(x - uy * R)} ${f(y + ux * R)}A${f(e)} ${f(R)} ${((Math.atan2(uy, ux) * 180) / Math.PI).toFixed(0)} 1 0 ${f(x + uy * R)} ${f(y - ux * R)}A${f(e)} ${f(R)} ${((Math.atan2(uy, ux) * 180) / Math.PI).toFixed(0)} 1 0 ${f(x - uy * R)} ${f(y + ux * R)}Z`;
  }
  return d;
};
const Ball: React.FC<{x: number; y: number; r: number; a?: number; dir?: number; id?: string; c?: string[]; dk?: string; lt?: string; n?: number; op?: number}> = ({x, y, r, a = 0, dir = 0, id = 'gb', c = ['#ffffff', '#eef2f4', '#b9c4cc', '#7e8c98'], dk = '#5d6d7c', lt = '#ffffff', n, op = 0.34}) => { const d = dimples(r, a, dir, n), o = r * 0.018; return <g transform={`translate(${x.toFixed(2)} ${y.toFixed(2)})`}><radialGradient id={id} cx={0.36} cy={0.3} r={0.78}>{c.map((k, i) => <stop key={i} offset={[0, 0.42, 0.8, 1][i] ?? 1} stopColor={k} />)}</radialGradient><circle r={r} fill={`url(#${id})`} /><path d={d} fill={lt} opacity={op * 1.7} transform={`translate(${o} ${o * 1.2})`} /><path d={d} fill={dk} opacity={op} /></g>; };
/** Kain bendera berkibar: tiang di x=0, lebar w (negatif = kiri), tinggi h; tri = panji segi tiga. */
const flagD = (w: number, h: number, t: number, k = 2, am = 10, tri = false, ph = 0) => { const P: string[] = [], Q: string[] = []; for (let i = 0; i <= 14; i++) { const u = i / 14, y = am * Math.pow(u, 0.8) * Math.sin(TAU * (k * t - u * 1.15 + ph)), x = w * (u - 0.03 * u * Math.cos(TAU * (k * t - u + ph))); P.push(`${x.toFixed(1)} ${(y + (tri ? u * h * 0.5 : 0)).toFixed(1)}`); Q.unshift(`${x.toFixed(1)} ${(y * 0.9 + h - (tri ? u * h * 0.5 : 0)).toFixed(1)}`); } return `M${P.join('L')}L${Q.join('L')}Z`; };
/** Lengkung Catmull-Rom melalui titik. */
const spl = (p: number[][], closed = false) => { const n = p.length, g = (i: number) => (closed ? p[((i % n) + n) % n] : p[cl(i, 0, n - 1)]); let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (closed ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return closed ? d + 'Z' : d; };
const iso = (S: number, ox: number, oy: number) => (x: number, y: number, z = 0): [number, number] => [ox + (x - y) * S * 0.866, oy + (x + y) * S * 0.5 - z * S];
const pg = (P: (x: number, y: number, z?: number) => number[], ...q: number[][]) => 'M' + q.map((v) => { const o = P(v[0], v[1], v[2] ?? 0); return `${o[0].toFixed(1)} ${o[1].toFixed(1)}`; }).join('L') + 'Z';
const Bx: React.FC<{P: (x: number, y: number, z?: number) => number[]; x: number; y: number; z?: number; w: number; d: number; h: number; c: string[]}> = ({P, x, y, z = 0, w, d, h, c}) => <g><path d={pg(P, [x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h])} fill={c[1]} /><path d={pg(P, [x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h])} fill={c[2]} /><path d={pg(P, [x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h])} fill={c[0]} /></g>;
const P = iso(70, 980, 130);
const PATH = (u: number): [number, number, number] => { const a = u * 1.9 * Math.PI, x = 2.2 + 8.2 * u + 1.5 * Math.sin(a), y = 9.4 - 6.4 * u + 2.2 * Math.cos(a), e = 0.001, a2 = (u + e) * 1.9 * Math.PI, dx = 8.2 * e + 1.5 * (Math.sin(a2) - Math.sin(a)), dy = -6.4 * e + 2.2 * (Math.cos(a2) - Math.cos(a)); return [x, y, Math.atan2(dy, dx)]; };
const N = 34, DO = A(N, (i) => PATH(i / N));

export const P0071DominoPutt: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.24), E = PATH(1), hx = E[0] + 2.5 * Math.cos(E[2]), hy = E[1] + 2.5 * Math.sin(E[2]);
  const ang = (i: number) => { const s = 0.04 + (i / N) * 0.4, f = cl((u - s) / 0.035), r = cl((u - 0.68 - (i / N) * 0.22) / 0.05); return (f * f) * (1 - ss(0, 1, r)) * 1.12; };
  const bk = ss(0.44, 0.58, u), bo = 1 - ss(0.58, 0.6, u), bb = ss(0.9, 0.97, u), b = [lp(E[0] + 0.12, hx, bk), lp(E[1] + 0.12, hy, bk)];
  return (
    <AbsoluteFill style={{background: '#f6e9df'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="b" c={['#fff4ea', '#f3d9c9']} /><LG id="t" x={1} c={['#a9ecd2', '#6fd0b0']} /></defs><rect width={W} height={H} fill="url(#b)" />{A(8, (i) => <circle key={i} cx={100 + i * 260} cy={120 + ((i * 337) % 860)} r={26 + (i % 3) * 20} fill="#ffb8a0" opacity={0.18} />)}<path d={pg(P, [0, 0, -0.6], [13, 0, -0.6], [13, 13, -0.6], [0, 13, -0.6])} fill="#c98f78" opacity={0.3} transform="translate(0 34)" /><Bx P={P} x={0} y={0} z={-0.6} w={13} d={13} h={0.6} c={['#8fe0c4', '#4fae92', '#3a937a']} />{A(6, (i) => <path key={i} d={pg(P, [i * 2.17, 0, 0], [i * 2.17 + 1.08, 0, 0], [i * 2.17 + 1.08, 13, 0], [i * 2.17, 13, 0])} fill="#a3ead1" opacity={0.6} />)}
        {(() => { const q = A(16, (i) => P(hx + Math.cos((i / 16) * TAU) * 1.7, hy + Math.sin((i / 16) * TAU) * 1.7)); return <path d={spl(q, true)} fill="#d4f7e4" />; })()}{(() => { const q = P(hx, hy); return <g><ellipse cx={q[0]} cy={q[1]} rx={26} ry={13} fill="#1f5a4c" /><path d={`M${q[0]} ${q[1]}l110 44`} stroke="#4fae92" strokeWidth={8} opacity={0.5} /></g>; })()}
        {DO.map((d, i) => ({d, i})).sort((p, q) => p.d[0] + p.d[1] - q.d[0] - q.d[1]).map(({d: [x, y, a], i}) => { const q = ang(i), ca = Math.cos(a), sa = Math.sin(a), th = 0.07, hw = 0.42, hh = 1.5, w = (f: number, s: number, z: number) => { const ff = f * Math.cos(q) + z * Math.sin(q), zz = Math.max(0, -f * Math.sin(q) + z * Math.cos(q)); return [x + ca * ff - sa * s, y + sa * ff + ca * s, zz]; }; const c = i % 6 === 5 ? ['#ff9a82', '#f0705a', '#c94f42'] : ['#ffffff', '#eef0f4', '#c3c9d6']; const fc: [number[][], string][] = [[[w(-th, -hw, 0), w(-th, hw, 0), w(-th, hw, hh), w(-th, -hw, hh)], c[1]], [[w(th, -hw, 0), w(-th, -hw, 0), w(-th, -hw, hh), w(th, -hw, hh)], c[2]], [[w(th, hw, 0), w(-th, hw, 0), w(-th, hw, hh), w(th, hw, hh)], c[2]], [[w(th, -hw, 0), w(th, hw, 0), w(th, hw, hh), w(th, -hw, hh)], c[1]], [[w(-th, -hw, hh), w(-th, hw, hh), w(th, hw, hh), w(th, -hw, hh)], c[0]]]; const vis = fc.filter(([v]) => { const [p0, p1, p2] = v.map((k) => P(k[0], k[1], k[2])); return Math.abs((p1[0] - p0[0]) * (p2[1] - p0[1]) - (p1[1] - p0[1]) * (p2[0] - p0[0])) > 1; }).sort((m, n) => m[0].reduce((s, k) => s + k[0] + k[1] + k[2], 0) - n[0].reduce((s, k) => s + k[0] + k[1] + k[2], 0)); const sh = P(x, y); return <g key={i}><ellipse cx={sh[0] + 16} cy={sh[1] + 4} rx={34} ry={13} fill="#2c7a66" opacity={0.25} />{vis.map(([v, f], k) => <path key={k} d={pg(P, ...v)} fill={f} stroke={f} strokeWidth={1} />)}{(() => { const e = P(...(w(-th, 0, hh * 0.72) as [number, number, number])), e2 = P(...(w(-th, 0, hh * 0.3) as [number, number, number])); return <g fill={i % 6 === 5 ? '#fff' : '#f0705a'}><circle cx={e[0]} cy={e[1]} r={5} /><circle cx={e2[0]} cy={e2[1]} r={5} /></g>; })()}</g>; })}
        {bo > 0 && (() => { const q = P(b[0], b[1]); return <g opacity={bo}><ellipse cx={q[0] + 12} cy={q[1] + 3} rx={26} ry={11} fill="#2c7a66" opacity={0.4} /><Ball x={q[0]} y={q[1] - 22} r={25} a={bk * 9} dir={Math.atan2(Math.sin(E[2]) + Math.cos(E[2]), 1.7 * (Math.cos(E[2]) - Math.sin(E[2])))} /></g>; })()}{bb > 0 && (() => { const q = P(E[0] + 0.12, E[1] + 0.12); return <g transform={`translate(${q[0]} ${q[1]}) scale(${bb})`}><ellipse cx={12} cy={3} rx={26} ry={11} fill="#2c7a66" opacity={0.4} /><Ball x={0} y={-22} r={25} /></g>; })()}
        {(() => { const q = P(hx, hy), k = pulse(u, 0.62, 0.05); return <g><rect x={q[0] - 4} y={q[1] - 230} width={8} height={230} fill="#fff" /><path d={flagD(122, 72, t, 2, 11)} transform={`translate(${q[0] + 4} ${q[1] - 228}) scale(${1 + 0.15 * k})`} fill="#f0705a" />{k > 0.04 && A(10, (i) => <circle key={i} cx={q[0] + Math.cos(i * 0.63) * (40 + 90 * (1 - k))} cy={q[1] + Math.sin(i * 0.63) * (20 + 45 * (1 - k)) - 10} r={9 * k} fill={i % 2 ? '#ffd23f' : '#f0705a'} />)}</g>; })()}
      </svg>
    </AbsoluteFill>
  );
};
