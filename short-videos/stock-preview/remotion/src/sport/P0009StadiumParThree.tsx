import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Lubang stadium dari atas: cincin tempat duduk kosong, bola jatuh dari ketinggian, mendarat dan bergolek ke cawan. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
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
const CX = 1120, CY = 540;
const arc = (r: number, a: number, b: number) => `${CX + r * Math.cos(a)} ${CY + r * Math.sin(a)}A${r} ${r} 0 ${b - a > Math.PI ? 1 : 0} 1 ${CX + r * Math.cos(b)} ${CY + r * Math.sin(b)}`;
const SECT = A(22, (i) => i).filter((i) => i < 10 || i > 12);

export const P0009StadiumParThree: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.08), alt = u < 0.45 ? Math.sin(Math.PI * Math.pow(u / 0.45, 0.8)) * 1 : u < 0.56 ? 0.13 * Math.sin((Math.PI * (u - 0.45)) / 0.11) : 0, k2 = ss(0.45, 0.8, u), lx = CX - 120, ly = CY + 110, hx = CX + 60, hy = CY - 40;
  const bx = u < 0.45 ? lp(-60, lx, u / 0.45) : lp(lx, hx, k2), by = u < 0.45 ? lp(620, ly, u / 0.45) : lp(ly, hy, k2) - 24 * Math.sin(Math.PI * k2), R = 15 + alt * 44, gone = ss(0.79, 0.82, u);
  return (
    <AbsoluteFill style={{background: '#2d7a45'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><pattern id="st" width={120} height={120} patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><rect width={120} height={120} fill="#3b9250" /><rect width={60} height={120} fill="#46a25a" /></pattern><RG id="gr" c={['#a5e27d', '#7fcf68', '#63b859']} /><pattern id="gs" width={44} height={44} patternUnits="userSpaceOnUse" patternTransform="rotate(-20)"><rect width={22} height={44} fill="#fff" opacity={0.1} /></pattern></defs>
        <rect width={W} height={H} fill="url(#st)" />{A(34, (i) => { const x = (i * 421) % 2000 - 30, y = (i * 263) % 1120 - 20; return Math.hypot(x - CX, y - CY) < 560 || Math.abs(y - 600) < 120 ? null : <g key={i}><circle cx={x + 16} cy={y + 20} r={50} fill="#1c5230" opacity={0.5} /><path d={blob(i, x, y, 52, 52, 9, 0.35)} fill="#1f6b3c" /><path d={blob(i + 9, x - 10, y - 12, 32, 32, 8, 0.35)} fill="#2f8a4d" /></g>; })}
        <path d="M-20 560H330V660H-20Z" fill="#6cc05c" opacity={0.7} /><rect x={110} y={580} width={120} height={60} rx={10} fill="#8bd86f" /><circle cx={150} cy={586} r={8} fill="#e6433b" /><circle cx={150} cy={634} r={8} fill="#e6433b" />
        <circle cx={CX + 18} cy={CY + 24} r={520} fill="#184a2b" opacity={0.45} />
        {SECT.map((i) => { const a = (i / 22) * TAU + 0.012, b = ((i + 1) / 22) * TAU - 0.012; return <g key={i}><path d={`M${arc(512, a, b)}L${arc(340, b, a).split('A')[0]}A340 340 0 0 0 ${CX + 340 * Math.cos(a)} ${CY + 340 * Math.sin(a)}Z`} fill="#dfe7ea" />{A(9, (j) => { const r = 352 + j * 18; return <path key={j} d={`M${arc(r, a + 0.008, b - 0.008)}`} stroke={(i + (j > 5 ? 1 : 0)) % 3 === 0 ? '#f0b93a' : (i + j) % 2 ? '#3d6fa8' : '#4a80bb'} strokeWidth={12} strokeDasharray="11 4" fill="none" />; })}</g>; })}
        <circle cx={CX} cy={CY} r={338} fill="#3f9a52" /><path d={blob(6, CX, CY, 290, 262, 11, 0.2)} fill="#57b159" /><path d={blob(14, CX + 10, CY - 6, 214, 190, 10, 0.3)} fill="url(#gr)" /><path d={blob(14, CX + 10, CY - 6, 214, 190, 10, 0.3)} fill="url(#gs)" />
        {[[CX - 236, CY - 70, 62, 90, 2], [CX + 216, CY + 150, 92, 54, 5], [CX - 40, CY + 264, 104, 38, 9]].map(([x, y, a, b, s], i) => <g key={i}><path d={blob(s, x, y, a, b, 9, 0.4)} fill="#2f7f43" /><path d={blob(s, x + 3, y + 4, a * 0.9, b * 0.88, 9, 0.4)} fill="#f6e4b4" /><path d={blob(s, x + 8, y + 9, a * 0.6, b * 0.55, 9, 0.4)} fill="#fff1cd" /></g>)}
        <circle cx={hx} cy={hy} r={19} fill="#123f22" /><path d={`M${hx} ${hy}l92 66`} stroke="#2f7f43" strokeWidth={7} opacity={0.6} /><path d={flagD(66, 40, t, 2, 7)} transform={`translate(${hx + 88} ${hy + 64}) skewX(20)`} fill="#2f7f43" opacity={0.5} /><path d={flagD(84, 50, t, 2, 9)} transform={`translate(${hx} ${hy - 54})`} fill="#e6433b" /><circle cx={hx} cy={hy - 2} r={7} fill="#fff" />
        {[0, 1, 2].map((i) => { const k = (u - 0.45 - i * 0.03) / 0.1; return k > 0 && k < 1 && <circle key={i} cx={lx} cy={ly} r={16 + k * 50} fill="none" stroke="#eaffd6" strokeWidth={5 * (1 - k)} />; })}{[0, 1, 2, 3].map((i) => { const k = (u - 0.8 - i * 0.03) / 0.1; return k > 0 && k < 1 && <circle key={i} cx={hx} cy={hy} r={18 + k * 170} fill="none" stroke="#fff6c0" strokeWidth={8 * (1 - k)} />; })}
        <ellipse cx={bx + 10 + alt * 150} cy={by + 12 + alt * 190} rx={R * (0.9 - alt * 0.3)} ry={R * (0.9 - alt * 0.3)} fill="#123f22" opacity={(0.5 - alt * 0.28) * (1 - gone)} /><g opacity={1 - ss(0.81, 0.83, u)} transform={`translate(${bx} ${by}) scale(${1 - gone * 0.5})`}><Ball x={0} y={0} r={R} a={u * TAU * 5} dir={-0.3} /></g>
      </svg>
    </AbsoluteFill>
  );
};
