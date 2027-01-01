import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Piring hitam berputar 5 kali; bola berpusar mengikut alur ke lubang label lalu muncul semula di tepi; kilauan tetap. */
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
/** Bentuk organik tertutup di sekitar (x,y). */
const blob = (s: number, x: number, y: number, rx: number, ry: number, n = 9, j = 0.25) => { const r = mulberry32(s); return spl(A(n, (i) => { const a = (i / n) * TAU, k = 1 - j / 2 + r() * j; return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]; }), true); };

export const P0192VinylPutt: React.FC = () => {
  const t = useT();
  const CX = 790, CY = 540, a = t * 360 * 5, u = fr(t + 0.3), v = cl(u / 0.86), R = lp(430, 0, v ** 1.15), g = -v * TAU * 5 + 0.9, bx = CX + Math.cos(g) * R, by = CY + Math.sin(g) * R, k = ss(0, 0.05, u) * (1 - ss(0.985, 1, v)), arm = lp(23, 33, ss(0, 0.86, u)) - 10 * ss(0.88, 1, u);
  return (
    <AbsoluteFill style={{background: '#d98a4a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="b" x={1} c={['#e9a560', '#c9753a']} /><RG id="d" c={['#2a2a2e', '#141416', '#1e1e22', '#0c0c0e']} /><LG id="w" x={1} c={['#8a5230', '#5a3018']} /><LG id="m" x={1} y={0} c={['#8f9aa4', '#ffffff', '#b9c3cc', '#6f7a84']} /><RG id="l" c={['#8fdc7a', '#4fb05a', '#2f8a48']} /></defs><rect width={W} height={H} fill="url(#b)" />{A(7, (i) => <path key={i} d={`M0 ${80 + i * 160}H1920`} stroke="#b5662e" strokeWidth={70} opacity={0.25} />)}<rect x={246} y={42} width={1400} height={1010} rx={44} fill="#3a1c0a" opacity={0.3} /><rect x={230} y={26} width={1400} height={1010} rx={44} fill="url(#w)" /><rect x={250} y={46} width={1360} height={970} rx={34} fill="none" stroke="#a86c40" strokeWidth={4} /><circle cx={CX} cy={CY} r={486} fill="#2c1508" /><circle cx={CX} cy={CY} r={476} fill="#c3ccd4" />{A(90, (i) => <rect key={i} x={-4} y={-474} width={8} height={12} fill="#5f6a74" transform={`translate(${CX} ${CY}) rotate(${i * 4 + a})`} />)}<circle cx={CX} cy={CY} r={458} fill="url(#d)" />{A(30, (i) => <circle key={i} cx={CX} cy={CY} r={186 + i * 9} fill="none" stroke="#fff" strokeWidth={i % 7 ? 1.300 : 3.500} opacity={i % 7 ? 0.1 : 0.05} />)}
        {[0, 180].map((q) => A(3, (i) => <path key={`${q}${i}`} d={`M0 0L${-70 + i * 22} -452A458 458 0 0 1 ${70 - i * 22} -452Z`} fill="#fff" opacity={0.055} transform={`translate(${CX} ${CY}) rotate(${q + 42 + 2.5 * wave(t, 5)})`} />))}<g transform={`translate(${CX} ${CY}) rotate(${a})`}>{A(3, (i) => <path key={i} d={`M${Math.cos(i * 2.1) * (250 + i * 60)} ${Math.sin(i * 2.1) * (250 + i * 60)}A${250 + i * 60} ${250 + i * 60} 0 0 1 ${Math.cos(i * 2.1 + 0.6) * (250 + i * 60)} ${Math.sin(i * 2.1 + 0.6) * (250 + i * 60)}`} stroke="#fff" strokeWidth={5} fill="none" opacity={0.17} />)}<circle r={170} fill="url(#l)" />{A(6, (i) => <path key={i} d={`M0 0L${Math.cos(i * 1.047) * 170} ${Math.sin(i * 1.047) * 170}A170 170 0 0 1 ${Math.cos(i * 1.047 + 0.52) * 170} ${Math.sin(i * 1.047 + 0.52) * 170}Z`} fill="#fff" opacity={0.12} />)}<path d={blob(5, -86, 62, 44, 24, 9, 0.3)} fill="#f4e2ac" /><path d={blob(7, 88, -70, 40, 24, 9, 0.3)} fill="#5fc0e8" /><path d={blob(9, 70, 90, 26, 20, 8, 0.3)} fill="#f4e2ac" /><circle r={170} fill="none" stroke="#fffaf0" strokeWidth={7} /><circle r={23} fill="#0c1a10" /><circle r={23} fill="none" stroke="#d6f5b0" strokeWidth={4} /></g>
        <g opacity={k}><circle cx={bx + 6} cy={by + 9} r={25} fill="#000" opacity={0.4} /></g>{k > 0.01 && <Ball x={bx} y={by} r={25 * k} a={-t * TAU * 12} dir={g + 1.57} />}<g transform={`translate(${CX} ${CY})`}><path d="M3 -6L50 -150" stroke="#000" strokeWidth={8} opacity={0.22} transform="translate(14 16)" /><path d="M0 0L26 -176" stroke="#fff" strokeWidth={8} strokeLinecap="round" /><path d={flagD(104, 62, t, 3, 8)} transform="translate(27 -176) rotate(8)" fill="#f0503f" /></g>
        <circle cx={1450} cy={190} r={92} fill="#1c0e06" opacity={0.5} /><circle cx={1444} cy={182} r={88} fill="url(#m)" /><circle cx={1444} cy={182} r={60} fill="#3a434c" /><g transform={`translate(1444 182) rotate(${arm})`}><path d="M-10 -96H10V0H-10Z" fill="url(#m)" /><rect x={-26} y={-136} width={52} height={54} rx={9} fill="#26303a" /><path d="M0 0V430Q0 480 -30 520" stroke="#1c0e06" strokeWidth={18} fill="none" opacity={0.35} transform="translate(12 14)" /><path d="M0 0V430Q0 480 -30 520" stroke="#dfe6ec" strokeWidth={17} fill="none" strokeLinecap="round" /><path d="M-4 0V430" stroke="#fff" strokeWidth={4} /><rect x={-24} y={-4} width={48} height={92} rx={8} fill="#26303a" transform="translate(-32 512) rotate(28)" /><circle r={28} fill="url(#m)" /></g><rect x={1490} y={640} width={40} height={280} rx={20} fill="#2c1508" /><rect x={1476} y={760 + 30 * wave(t, 1)} width={68} height={34} rx={9} fill="url(#m)" /><circle cx={320} cy={950} r={36} fill="url(#m)" /><circle cx={320} cy={950} r={13} fill="#ff5a3a" opacity={0.7 + 0.3 * wave(t, 5)} />
      </svg>
    </AbsoluteFill>
  );
};
