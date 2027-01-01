import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Golf di bulan: bola melambung perlahan dari kawah ke bendera, Bumi berputar, rover kecil memandu. */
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
const CRT = (() => { const r = mulberry32(18); return A(46, () => { const u = Math.pow(r(), 1.2); return [r() * W, 700 + u * 370, 12 + u * 70 * (0.4 + r())]; }).filter(([x, y]) => Math.hypot((x - 1290) / 330, (y - 830) / 90) > 1 && Math.hypot((x - 420) / 190, (y - 900) / 70) > 1); })();
const LAND = (() => { const r = mulberry32(5); return A(15, () => [r() * TAU, (r() - 0.5) * 2.1, 0.26 + r() * 0.36, Math.floor(r() * 99)]); })();

export const P0040LunarGolf: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.1), v = cl(u / 0.72), bx = lp(430, 1290, v), by = lp(856, 826, v) - 4 * 560 * v * (1 - v), on = u < 0.74 ? 1 : 0, rx = lp(-160, 2080, fr(t + 0.5)), ry = 742 + 5 * wave(t, 8);
  return (
    <AbsoluteFill style={{background: '#05070f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="bg" cx={0.75} cy={0.2} r={0.9} c={['#1a2244', '#0a0e20', '#04050c']} /><LG id="m" c={['#c3c6cf', '#8a8e9a', '#4a4d5a']} /><RG id="e" cx={0.34} cy={0.32} r={0.8} c={['#7cc8ff', '#2f7fd6', '#123a86', '#050a22']} o={[0, 0.4, 0.75, 1]} /><RG id="at" c={['#6fb8ff00', '#6fb8ff00', '#6fb8ff99', '#6fb8ff00']} o={[0, 0.78, 0.84, 1]} /><clipPath id="ec"><circle cx={470} cy={290} r={170} /></clipPath><RG id="nt" cx={0.3} cy={0.3} r={0.85} c={['#00000000', '#00000000', '#02030ddd']} o={[0, 0.55, 1]} /><RG id="dm" cx={0.35} cy={0.25} r={0.9} c={['#dff3ff99', '#6fa8d855', '#2a4a7a88']} /></defs><rect width={W} height={H} fill="url(#bg)" />
        {A(170, (i) => <circle key={i} cx={(i * 467) % W} cy={(i * 283) % 720} r={0.9 + (i % 4) * 0.55} fill={i % 7 ? '#fff' : '#ffd9a0'} opacity={0.45 + 0.4 * wave(t, 1 + (i % 3), i * 0.17)} />)}<path d="M900 -20L1960 560" stroke="#8f9fe0" strokeWidth={230} opacity={0.05} /><path d="M940 -20L1960 530" stroke="#c0b0ff" strokeWidth={90} opacity={0.06} />
        <circle cx={470} cy={290} r={208} fill="url(#at)" /><circle cx={470} cy={290} r={170} fill="url(#e)" /><g clipPath="url(#ec)">{LAND.map(([lo, la, s, k], i) => { const a = lo + TAU * t, z = Math.cos(a) * Math.cos(la); if (z < 0.02) return null; const x = 470 + 170 * Math.sin(a) * Math.cos(la), y = 290 - 170 * Math.sin(la); return <path key={i} d={blob(k, x, y, 170 * s * Math.max(0.1, Math.cos(a)), 170 * s * 0.7, 9, 0.6)} fill={la > 0.85 || la < -0.9 ? '#f2f8ff' : i % 3 ? '#5fae62' : '#c9ac6a'} opacity={cl(z * 6)} />; })}{A(9, (i) => { const a = (i / 9) * TAU + TAU * 2 * t, la = -1 + ((i * 5) % 9) * 0.24, z = Math.cos(a); return z > 0 && <path key={i} d={blob(i + 40, 470 + 170 * Math.sin(a) * Math.cos(la), 290 - 170 * Math.sin(la), 74 * z + 8, 12, 9, 0.5)} fill="#fff" opacity={0.75 * cl(z * 4)} />; })}</g><circle cx={470} cy={290} r={171} fill="url(#nt)" />
        <path d={ridge(3, 690, 30)} fill="#5d616e" /><path d={ridge(3, 696, 30, 30)} fill="#7b7f8c" opacity={0.6} /><path d="M0 740Q500 690 1000 730T1920 710V1080H0Z" fill="url(#m)" />
        <g transform="translate(1640 722)"><path d="M-150 6V-20A150 130 0 0 1 150 -20V6Z" fill="url(#dm)" stroke="#dff3ff" strokeWidth={5} /><path d="M-150 -20A150 130 0 0 1 150 -20M-100 -116L-60 6M100 -116L60 6M0 -150V6M-140 -62H140" stroke="#dff3ff" strokeWidth={3} fill="none" opacity={0.6} /><path d="M-160 -4H160V14H-160Z" fill="#c9ced8" />{[-80, 0, 80].map((x, i) => <g key={x}><path d={`M${x} -4v-34`} stroke="#6a4a3c" strokeWidth={6} /><circle cx={x} cy={-50} r={22 + 2 * wave(t, 1, i * 0.3)} fill="#58b96a" /></g>)}<path d="M150 4h60v-40h-46" fill="#aab0bd" /></g>
        {CRT.map(([x, y, r], i) => <g key={i}><ellipse cx={x} cy={y} rx={r} ry={r * 0.34} fill="#d3d6de" /><ellipse cx={x + r * 0.05} cy={y + r * 0.04} rx={r * 0.9} ry={r * 0.28} fill="#4d505d" /><path d={`M${x - r * 0.85} ${y + r * 0.06}A${r * 0.9} ${r * 0.28} 0 0 0 ${x + r * 0.9} ${y + r * 0.1}A${r * 0.8} ${r * 0.16} 0 0 1 ${x - r * 0.85} ${y + r * 0.06}Z`} fill="#8f93a0" /></g>)}
        <g transform={`translate(${rx} ${ry})`}><path d="M-64 -34H60L74 -14H-70Z" fill="#e9ecf2" /><path d="M-54 -58H-4V-34H-54Z" fill="#f2b23c" /><path d="M14 -34L30 -92" stroke="#c9ced8" strokeWidth={6} /><path d="M4 -96L60 -104L44 -82Z" fill="#dfe4ee" />{[-50, 0, 52].map((x) => <g key={x} transform={`translate(${x} 2) rotate(${t * 360 * 9})`}><circle r={21} fill="#3a3d49" /><path d="M-15 0H15M0 -15V15" stroke="#9aa0ae" strokeWidth={5} /></g>)}</g>
        <ellipse cx={1290} cy={834} rx={300} ry={78} fill="#d9dce4" /><ellipse cx={1296} cy={842} rx={282} ry={68} fill="#5a5e6c" /><ellipse cx={1300} cy={852} rx={250} ry={52} fill="#9a9eac" /><ellipse cx={1290} cy={846} rx={20} ry={7} fill="#14161f" /><path d="M1290 846L1470 884" stroke="#5a5e6c" strokeWidth={9} /><rect x={1286} y={548} width={8} height={298} fill="#f4f6fa" /><path d={`M1294 552H1440V${640 + 3 * wave(t, 1)}H1294Z`} fill="#ff5a3c" /><path d="M1290 552H1446" stroke="#f4f6fa" strokeWidth={6} />{[1330, 1372, 1410].map((x) => <path key={x} d={`M${x} 556q6 42 0 82`} stroke="#c93a24" strokeWidth={6} fill="none" opacity={0.6} />)}
        <path d="M408 886H440L430 900L427 944H421L418 900Z" fill="#f2b23c" /><ellipse cx={430} cy={946} rx={60} ry={9} fill="#4a4d5a" opacity={0.6} />{A(16, (i) => { const k = cl(u / 0.3), a = (i / 16) * Math.PI; return <circle key={i} cx={424 - Math.cos(a) * k * (60 + (i % 4) * 26)} cy={940 - 150 * k * (1 - k) * (1 + (i % 3) * 0.4)} r={5 - k * 2} fill="#d9dce4" opacity={(1 - k) * 0.9} />; })}
        {A(26, (i) => { const q = v - i * 0.018; return q > 0 && on ? <circle key={i} cx={lp(430, 1290, q)} cy={lp(856, 826, q) - 2240 * q * (1 - q)} r={4.5} fill="#bfe0ff" opacity={0.7 - i * 0.026} /> : null; })}{on === 1 ? <Ball x={bx} y={by} r={27 - 7 * v} a={t * TAU * 6} c={['#ffffff', '#eef1f8', '#a9aec0', '#4a4e62']} /> : <Ball x={424} y={860} r={27 * ss(0.78, 0.9, u)} a={0} c={['#ffffff', '#eef1f8', '#a9aec0', '#4a4e62']} />}
      </svg>
    </AbsoluteFill>
  );
};
