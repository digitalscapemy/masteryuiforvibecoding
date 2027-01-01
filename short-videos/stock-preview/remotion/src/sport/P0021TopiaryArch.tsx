import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Gerbang topiari gaya clay: bola pagar hijau di atas tiang, sepanduk kosong beralun, rama-rama terbang. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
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
const LV = (() => { const r = mulberry32(6); return A(420, () => { const a = r() * TAU, q = Math.sqrt(r()); return [Math.cos(a) * q, Math.sin(a) * q, r(), r() * TAU]; }); })();
const Bush: React.FC<{x: number; y: number; r: number; t: number; n?: number}> = ({x, y, r, t, n = 210}) => <g transform={`translate(${x} ${y})`}><circle r={r} fill="url(#b)" />{LV.slice(0, n).map(([a, b, k, h], i) => { const s = r * 0.085, l = (-a - b) * 0.5 + 0.5; return <ellipse key={i} cx={a * r * 0.95} cy={b * r * 0.95} rx={s * 1.3} ry={s * 0.75} transform={`rotate(${(h * 57 + 8 * wave(t, 2, k)).toFixed(1)} ${(a * r * 0.95).toFixed(1)} ${(b * r * 0.95).toFixed(1)})`} fill={l > 0.75 ? '#a5dc8e' : l > 0.45 ? '#6dbb72' : l > 0.15 ? '#449a61' : '#2c7753'} />; })}</g>;

export const P0021TopiaryArch: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#ffe3d3'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="s" c={['#bfe6ea', '#fdeee2', '#ffdcc8']} /><RG id="b" cx={0.35} cy={0.3} r={0.8} c={['#9ad98a', '#56a968', '#2a7150']} /><LG id="g" c={['#a8dc97', '#6cb87a']} /><LG id="pt" c={['#fff3e6', '#f2cdb3']} /><LG id="pot" x={1} y={0} c={['#ffb098', '#f07f6a', '#b9503f']} /><LG id="bn" c={['#fffdf8', '#f6e6d6']} /></defs>
        <rect width={W} height={H} fill="url(#s)" />{A(5, (i) => <path key={i} d={blob(i + 9, fr(t + i * 0.22) * 2500 - 290, 130 + (i % 3) * 84, 150 - i * 12, 40, 8, 0.2)} fill="#fff" opacity={0.75} />)}<path d={ridge(5, 690, 34)} fill="#a9dbbd" /><path d={ridge(8, 742, 22)} fill="#86cb9b" />
        <path d="M0 800Q960 740 1920 800V1080H0Z" fill="url(#g)" /><path d="M850 770H1070Q1130 900 1330 1080H590Q790 900 850 770Z" fill="url(#pt)" />{A(6, (i) => <ellipse key={i} cx={960 + (i % 2 ? 30 : -34)} cy={800 + i * i * 9 + i * 8} rx={52 + i * 26} ry={12 + i * 5} fill="#ffe3cf" stroke="#e9b99b" strokeWidth={3} />)}
        <ellipse cx={560} cy={948} rx={190} ry={28} fill="#3b8560" opacity={0.4} /><ellipse cx={1410} cy={948} rx={190} ry={28} fill="#3b8560" opacity={0.4} />
        {[540, 1380].map((x) => <g key={x}><path d={`M${x - 86} 800H${x + 86}L${x + 64} 944Q${x} 964 ${x - 64} 944Z`} fill="url(#pot)" /><path d={`M${x - 98} 780H${x + 98}V820Q${x} 842 ${x - 98} 820Z`} fill="url(#pot)" />{A(7, (i) => <ellipse key={i} cx={x - 78 + i * 26} cy={852 + 4 * Math.sin(i * 1.3)} rx={8} ry={13} fill="#fff3e6" opacity={0.8} />)}<path d={`M${x - 15} 800V360H${x + 15}V800Z`} fill="#b57a55" /></g>)}
        {[540, 1380].map((x) => A(3, (j) => <Bush key={`${x}${j}`} x={x} y={690 - j * 138} r={104 - j * 8} t={t} n={170} />))}
        {A(9, (i) => { const a = Math.PI + (i / 8) * Math.PI; return <Bush key={i} x={960 + Math.cos(a) * 420} y={420 + Math.sin(a) * 250} r={76} t={t} n={110} />; })}
        <circle cx={960} cy={130} r={96} fill="#3b8560" opacity={0.25} transform="translate(10 12)" /><Ball x={960} y={128} r={96} a={t * TAU} c={['#ffffff', '#fdf4ee', '#e6cfc4', '#b3958c']} dk="#c3a59a" />
        <path d="M600 420Q960 470 1320 420" stroke="#b57a55" strokeWidth={6} fill="none" /><path d={`M610 420Q960 ${470} 1310 420L${1304 + 8 * wave(t, 2)} 590Q${960 + 20 * wave(t, 2, 0.2)} ${640 + 14 * wave(t, 2, 0.1)} ${616 + 8 * wave(t, 2, 0.4)} 590Z`} fill="#c98f74" opacity={0.3} transform="translate(8 14)" /><path d={`M610 420Q960 470 1310 420L${1304 + 8 * wave(t, 2)} 590Q${960 + 20 * wave(t, 2, 0.2)} ${640 + 14 * wave(t, 2, 0.1)} ${616 + 8 * wave(t, 2, 0.4)} 590Z`} fill="url(#bn)" stroke="#f07f6a" strokeWidth={9} strokeLinejoin="round" />
        {A(5, (i) => { const g = t + i * 0.2, x = 960 + 760 * Math.sin(TAU * g) * (i % 2 ? 1 : 0.8), y = 560 + 170 * Math.sin(TAU * 2 * g + i) - i * 30, f = 0.3 + 0.7 * Math.abs(wave(t, 12, i * 0.17)), c = ['#ff9f7d', '#ffd166', '#b79cf0', '#7cc8ee', '#ff8fb0'][i]; return <g key={i} transform={`translate(${x} ${y}) rotate(${18 * Math.cos(TAU * g)})`}>{[-1, 1].map((k) => <g key={k} transform={`scale(${k * f} 1)`}><ellipse cx={21} cy={-11} rx={22} ry={17} fill={c} /><ellipse cx={16} cy={13} rx={15} ry={12} fill={c} opacity={0.8} /><circle cx={24} cy={-12} r={7} fill="#fff" opacity={0.6} /></g>)}<ellipse rx={4} ry={17} fill="#6d4b42" /></g>; })}
        {A(26, (i) => { const x = (i * 177) % W, y = 900 + ((i * 61) % 170); return Math.abs(x - 960) < 220 + (y - 800) ? null : <g key={i} transform={`translate(${x} ${y})`}>{A(5, (k) => <circle key={k} cx={Math.cos(k * 1.257 + 0.3) * 11} cy={Math.sin(k * 1.257 + 0.3) * 9} r={8} fill={['#fff', '#ffc4b3', '#ffe08f'][i % 3]} />)}<circle r={6} fill="#f6a93b" /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
