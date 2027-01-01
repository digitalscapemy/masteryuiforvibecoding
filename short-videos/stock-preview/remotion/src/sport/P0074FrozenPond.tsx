import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Ais beku dengan gelembung terperangkap; bola meluncur sambil berputar, retakan merebak di belakangnya lalu membeku semula. */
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
/** Lengkung Catmull-Rom melalui titik. */
const spl = (p: number[][], closed = false) => { const n = p.length, g = (i: number) => (closed ? p[((i % n) + n) % n] : p[cl(i, 0, n - 1)]); let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (closed ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return closed ? d + 'Z' : d; };
/** Bentuk organik tertutup di sekitar (x,y). */
const blob = (s: number, x: number, y: number, rx: number, ry: number, n = 9, j = 0.25) => { const r = mulberry32(s); return spl(A(n, (i) => { const a = (i / n) * TAU, k = 1 - j / 2 + r() * j; return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]; }), true); };
/** Garis bukit berkala dalam lebar W. */
const ridge = (s: number, y: number, am: number, sh = 0, rough = 5) => { const r = mulberry32(s), q = A(rough, (i) => [1 + i, r() * TAU, 1 / (1 + i * 0.8)]); let d = `M0 ${H}`; for (let x = 0; x <= W; x += 24) { let v = 0; for (const [k, p, a] of q) v += a * Math.sin((TAU * k * (x + sh)) / W + p); d += `L${x} ${(y - v * am).toFixed(1)}`; } return `${d}L${W} ${H}Z`; };
const CRK = (() => { const r = mulberry32(29), o: {d: string; k: number; w: number}[] = []; const br = (x: number, y: number, a: number, n: number, w: number, k: number, dep: number) => { let d = `M${x.toFixed(0)} ${y.toFixed(0)}`; for (let i = 0; i < n; i++) { a += (r() - 0.5) * 0.8; const l = 26 + r() * 46; x += Math.cos(a) * l; y += Math.sin(a) * l * 0.55; d += `L${x.toFixed(0)} ${y.toFixed(0)}`; if (dep < 2 && r() > 0.58) br(x, y, a + (r() > 0.5 ? 0.9 : -0.9), 3 + Math.floor(r() * 4), w * 0.55, k + 0.01, dep + 1); } o.push({d, k, w}); }; for (let i = 0; i < 11; i++) { const k = (i + 0.5) / 11, x = lp(-60, 1980, k), y = 850 - 250 * k; br(x, y, r() * TAU, 7, 5, k, 0); br(x, y, r() * TAU, 6, 4, k, 0); } return o; })();
const BUB = (() => { const r = mulberry32(7); return A(90, () => [r() * W, 560 + r() * 520, 5 + r() * 26, r()]); })();

export const P0074FrozenPond: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.5), v = cl(u / 0.72), e = 1 - (1 - v) ** 1.25, x = lp(-160, 2080, e), y = 800 - 250 * e, ho = 1 - ss(0.78, 0.97, u);
  return (
    <AbsoluteFill style={{background: '#0f3f5c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="s" c={['#bcd8ea', '#eaf3f6']} /><LG id="i" c={['#cfeaf2', '#6fb8d0', '#236f94', '#0f3f5c']} /><RG id="bu" cx={0.4} cy={0.35} r={0.7} c={['#ffffff22', '#dff6ff55', '#ffffffcc']} /><RG id="gl" c={['#c9fbffcc', '#7fe6ff00']} /></defs><rect width={W} height={520} fill="url(#s)" /><path d={ridge(5, 400, 50)} fill="#a9c6d8" /><path d={ridge(12, 450, 26)} fill="#8fb0c6" />{A(44, (i) => { const h = 90 + ((i * 41) % 90), xx = i * 46 - 20; return <g key={i}><path d={`M${xx} 500L${xx + 24} ${500 - h}L${xx + 48} 500Z`} fill="#3f6a80" /><path d={`M${xx + 24} ${500 - h}L${xx + 13} ${500 - h * 0.55}L${xx + 24} ${500 - h * 0.62}L${xx + 36} ${500 - h * 0.5}Z`} fill="#f4fbff" /></g>; })}
        <path d="M0 500H1920V1080H0Z" fill="url(#i)" /><path d="M0 486Q300 520 620 500T1240 506T1920 490V530Q1400 548 900 526T0 536Z" fill="#fff" />{A(9, (i) => <path key={i} d={`M${-200 + i * 260} 1080L${200 + i * 210} 520L${300 + i * 210} 520L${0 + i * 260} 1080Z`} fill="#fff" opacity={0.07 + 0.03 * wave(t, 1, i * 0.2)} />)}
        {BUB.map(([a, b, r, k], i) => <ellipse key={i} cx={a} cy={b + 3 * wave(t, 1, k)} rx={r} ry={r * 0.5} fill="url(#bu)" opacity={0.5 + 0.3 * k} />)}{A(22, (i) => <path key={i} d={blob(i + 5, (i * 331) % W, 580 + ((i * 97) % 480), 90, 20, 9, 0.5)} fill="#fff" opacity={0.1} />)}
        {CRK.map((q, i) => { const g = ss(q.k, q.k + 0.1, e * 1.06) * ho; return g > 0.01 && <g key={i} fill="none" strokeLinejoin="round"><path d={q.d} pathLength={1} strokeDasharray={`${g} 2`} stroke="#8ff0ff" strokeWidth={q.w * 3.4} opacity={0.28 * ho} /><path d={q.d} pathLength={1} strokeDasharray={`${g} 2`} stroke="#f4ffff" strokeWidth={q.w} opacity={0.95 * ho} /></g>; })}
        <path d={`M${x - 760} ${800 - 250 * ((x - 760 + 160) / 2240) + 52}L${x} ${y + 58}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.3} />{v < 1 && <g><ellipse cx={x} cy={y + 66} rx={190} ry={40} fill="url(#gl)" opacity={0.7} /><g transform={`translate(0 ${2 * y + 124}) scale(1 -1)`} opacity={0.22}><Ball x={x} y={y} r={62} a={0.5 + e * 3} id="rf" n={110} /></g><Ball x={x} y={y} r={62} a={0.5 + e * 3} c={['#ffffff', '#f1f9fc', '#a9c6d4', '#4f7f98']} />{A(12, (i) => { const k = fr(t * 5 + i / 12); return <circle key={i} cx={x - 50 - k * 230} cy={y + 58 - 46 * Math.sin(Math.PI * k) * (0.4 + (i % 3) * 0.4)} r={6 * (1 - k) + 1} fill="#fff" opacity={(1 - k) * 0.9} />; })}</g>}
        {A(70, (i) => { const k = fr(i * 0.618 + t * (1 + (i % 2))); return <circle key={i} cx={(i * 173) % W + 50 * wave(t, 1, i * 0.1)} cy={k * 1140 - 30} r={2 + (i % 4) * 1.6} fill="#fff" opacity={0.85} />; })}
      </svg>
    </AbsoluteFill>
  );
};
