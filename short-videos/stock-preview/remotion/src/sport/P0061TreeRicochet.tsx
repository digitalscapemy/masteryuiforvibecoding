import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** Hutan pain isometrik: bola melantun dari batang ke batang, laluan menyala, akhirnya ke green. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; c: string[]; o?: number[]; x?: number; y?: number; u?: number[]}> = ({id, c, o, x = 0, y = 1, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: x, y2: y})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; o?: number[]; cx?: number; cy?: number; r?: number; u?: number[]}> = ({id, c, o, cx = 0.5, cy = 0.5, r = 0.5, u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx, cy, r})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</radialGradient>;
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
const P = iso(70, 960, 60);
const HT = [[-1.5, 11.5], [3, 9.6], [4.4, 12.6], [7.2, 8.4], [8.8, 11.2], [10.4, 6.2], [13.2, 5.6]];
const TR = (() => { const r = mulberry32(40), o = HT.slice(1, 6).map(([x, y], i) => [x + (i % 2 ? -0.28 : 0.28), y + (i % 2 ? -0.28 : 0.3), 1.15, 1]); let g = 0; while (o.length < 34 && g++ < 900) { const x = -1 + r() * 16, y = -1 + r() * 17; if (Math.hypot(x - 13, y - 5.4) < 3 || o.some((q) => Math.hypot(q[0] - x, q[1] - y) < 1.7)) continue; let bad = false; for (let i = 0; i < 6; i++) for (let k = 0; k < 9; k++) if (Math.hypot(lp(HT[i][0], HT[i + 1][0], k / 8) - x, lp(HT[i][1], HT[i + 1][1], k / 8) - y) < 0.9) bad = true; if (!bad) o.push([x, y, 0.85 + r() * 0.5, 0]); } return o.sort((a, b) => a[0] + a[1] - b[0] - b[1]); })();

export const P0061TreeRicochet: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.5), v = cl(u / 0.66) * 6, s = Math.min(5, Math.floor(v)), f = v - s, bx = lp(HT[s][0], HT[s + 1][0], f), by = lp(HT[s][1], HT[s + 1][1], f), bz = 0.5 + 0.7 * Math.sin(Math.PI * f), b = P(bx, by, bz), o = 1 - ss(0.72, 0.78, u), fd = 1 - ss(0.85, 0.97, u);
  const pts = [...HT.slice(0, s + 1), [bx, by]].map(([x, y], i, a) => P(x, y, i === a.length - 1 ? bz : 0.5));
  return (
    <AbsoluteFill style={{background: '#12352c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="b" cx={0.55} cy={0.45} r={0.8} c={['#2f7d5c', '#1a5140', '#0c2a26']} /><LG id="l" x={1} c={['#4fb07a', '#2f8a62']} /></defs><rect width={W} height={H} fill="url(#b)" /><path d={pg(P, [-1, -1, -0.8], [16, -1, -0.8], [16, 17, -0.8], [-1, 17, -0.8])} fill="#081c1a" opacity={0.5} /><Bx P={P} x={-1} y={-1} z={-0.8} w={17} d={18} h={0.8} c={['#3c9a6a', '#4b3426', '#372518']} />{A(130, (i) => { const [x, y] = P(-0.6 + ((i * 7.13) % 16.2), -0.6 + ((i * 4.37) % 17)); return <path key={i} d={`M${x} ${y}l-5 -11l4 8l3 -12l2 12l6 -7l-4 10Z`} fill={i % 3 ? '#57b881' : '#2c7d57'} />; })}
        <path d={spl(A(14, (i) => { const a = (i / 14) * TAU, q = 2.9 + 0.25 * Math.sin(a * 3); return P(13 + Math.cos(a) * q * 0.9, 5.4 + Math.sin(a) * q); }), true)} fill="#2f8a5c" /><path d={spl(A(14, (i) => { const a = (i / 14) * TAU, q = 2.3 + 0.25 * Math.sin(a * 3); return P(13 + Math.cos(a) * q * 0.9, 5.4 + Math.sin(a) * q); }), true)} fill="#a8e68a" />
        {(() => { const [x, y] = P(13.3, 5.5); return <g><ellipse cx={x} cy={y} rx={16} ry={8} fill="#0f3324" /><path d={`M${x} ${y}l80 34`} stroke="#3c9a5f" strokeWidth={7} opacity={0.6} /></g>; })()}
        <path d={'M' + pts.map(([x, y]) => `${x.toFixed(1)} ${(y + 35).toFixed(1)}`).join('L')} stroke="#0c2a26" strokeWidth={9} fill="none" opacity={0.25 * fd} />
        {TR.map(([x, y, q, h], i) => { const a = P(x, y), hitK = h ? Math.max(0, ...[1, 2, 3, 4, 5].map((n) => (Math.hypot(HT[n][0] - x, HT[n][1] - y) < 0.5 ? pulse(u, (n / 6) * 0.66 + 0.012, 0.02) : 0))) : 0, j = hitK * 9 * wave(t, 30); return <g key={i}><path d={`M${a[0] - 8 * q} ${a[1]}l${170 * q} ${66 * q}l${30 * q} ${-14 * q}L${a[0] + 8 * q} ${a[1] - 4}Z`} fill="#0f3a2e" opacity={0.32} /><path d={`M${a[0] - 11 * q} ${a[1]}V${a[1] - 84 * q}H${a[0] + 11 * q}V${a[1]}Q${a[0]} ${a[1] + 8 * q} ${a[0] - 11 * q} ${a[1]}Z`} fill={h ? '#a8683c' : '#7a4c30'} /><path d={`M${a[0] + 2 * q} ${a[1] + 3}V${a[1] - 84 * q}H${a[0] + 11 * q}V${a[1]}Z`} fill="#56331f" />{[0, 1, 2].map((k) => <g key={k} transform={`translate(${a[0] + j} ${a[1] - (76 + k * 46) * q}) scale(${q * (1 - k * 0.2)})`}><path d="M0 -100L-62 0Q-32 22 0 24Z" fill={h ? '#4fc088' : '#2f8f66'} /><path d="M0 -100L62 0Q32 22 0 24Z" fill={h ? '#2c8a60' : '#1c5f48'} /></g>)}{hitK > 0.05 && A(6, (k) => { const g = k * 1.05; return <path key={k} d={`M${a[0] + Math.cos(g) * 26} ${a[1] - 40 + Math.sin(g) * 20}l${Math.cos(g) * 30} ${Math.sin(g) * 24}`} stroke="#ffe36b" strokeWidth={6} strokeLinecap="round" opacity={hitK} />; })}</g>; })}
        <g fill="none" strokeLinejoin="round" strokeLinecap="round" opacity={fd}><path d={'M' + pts.map((v) => v.map((z) => z.toFixed(1)).join(' ')).join('L')} stroke="#ff5a4a" strokeWidth={24} opacity={0.25} /><path d={'M' + pts.map((v) => v.map((z) => z.toFixed(1)).join(' ')).join('L')} stroke="#ffb08a" strokeWidth={7} /></g>
        {(() => { const [x, y] = P(13.3, 5.5); return <g><rect x={x - 3.5} y={y - 210} width={7} height={210} fill="#fff" /><path d={flagD(106, 62, t, 2, 10)} transform={`translate(${x + 3} ${y - 208})`} fill="#ff5a4a" /></g>; })()}<g opacity={o}><Ball x={b[0]} y={b[1]} r={20} a={v * 9} /></g>
      </svg>
    </AbsoluteFill>
  );
};
