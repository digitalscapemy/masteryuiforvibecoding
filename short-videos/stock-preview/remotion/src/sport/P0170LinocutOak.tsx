import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Gaya ukiran lino: gugusan daun dengan alur putih berayun, garis bukit tebal, burung melintas; bola di celah akar. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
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
const DK = '#143a2a', LV = (() => { const r = mulberry32(14), o: number[][] = []; for (const [cx, cy, rx, ry, n] of [[1330, 290, 420, 200, 150], [1010, 400, 200, 130, 60], [1640, 410, 210, 130, 60], [1330, 470, 330, 90, 60]]) for (let i = 0; i < n; i++) { const a = r() * TAU, q = Math.sqrt(r()); o.push([cx + Math.cos(a) * rx * q, cy + Math.sin(a) * ry * q, (a * 180) / Math.PI + 90 + (r() - 0.5) * 70, 0.8 + r() * 0.7, r()]); } return o; })();

export const P0170LinocutOak: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#f4ecd8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <rect width={W} height={H} fill="#f4ecd8" />{A(11, (i) => <path key={i} d={`M${40 + (i * 173) % 300} ${90 + i * 46}Q${500 + 60 * Math.sin(i)} ${70 + i * 46 + 9 * wave(t, 1, i * 0.1)} ${900 + (i * 97) % 300} ${94 + i * 46}`} stroke={DK} strokeWidth={4 + (i % 3) * 2} strokeLinecap="round" strokeDasharray={`${150 + i * 20} ${70 + (i % 4) * 30}`} fill="none" opacity={0.16} />)}<circle cx={420} cy={330} r={120} fill="#e0a83a" />{A(9, (i) => <path key={i} d={`M${310 + i * 3} ${262 + i * 17}H${530 - i * 3}`} stroke="#f4ecd8" strokeWidth={4 + i * 0.6} strokeLinecap="round" />)}
        <path d="M0 740Q300 660 640 720T1300 700T1920 720V1080H0Z" fill="#7fa37a" />{A(15, (i) => <path key={i} d={`M${i * 140 - 60} ${790 + (i % 3) * 14}Q${i * 140 + 10} ${752 + (i % 3) * 14} ${i * 140 + 90} ${784 + (i % 3) * 14}`} stroke="#f4ecd8" strokeWidth={7} fill="none" strokeLinecap="round" />)}<g><rect x={246} y={500} width={8} height={232} fill={DK} /><path d={flagD(116, 70, t, 2, 9)} transform="translate(254 502)" fill="#c9432e" /></g>
        <path d="M0 860Q500 790 1000 850T1920 830V1080H0Z" fill={DK} />{A(46, (i) => { const x = (i * 211) % 1960 - 20, y = 890 + ((i * 61) % 180); return <path key={i} d={`M${x} ${y}q${40 + (i % 4) * 14} ${-16 - (i % 3) * 6} ${100 + (i % 4) * 30} 0`} stroke="#f4ecd8" strokeWidth={4 + (i % 3)} fill="none" strokeLinecap="round" opacity={0.8} />; })}
        <path d="M1230 900Q1270 780 1262 640Q1250 560 1120 470L1140 450Q1250 510 1290 570Q1290 470 1230 340L1262 330Q1320 430 1330 520Q1360 420 1440 330L1466 348Q1400 450 1390 560Q1450 490 1580 450L1592 476Q1440 540 1412 660Q1404 790 1450 900Q1520 930 1580 940L1440 930L1400 960L1350 926L1290 960L1250 924L1090 948Q1190 920 1230 900Z" fill={DK} />{A(7, (i) => <path key={i} d={`M${1282 + i * 18} ${600 + (i % 3) * 30}Q${1276 + i * 20} 760 ${1266 + i * 27} ${870 + (i % 2) * 20}`} stroke="#f4ecd8" strokeWidth={4 + (i % 2) * 2} fill="none" strokeLinecap="round" />)}
        {[[1330, 290, 430, 200, 3], [1010, 400, 206, 128, 5], [1640, 410, 216, 128, 8], [1330, 455, 330, 90, 4]].map(([x, y, a, b, s], i) => <path key={i} d={blob(s, x + 5 * wave(t, 2, i * 0.2), y, a, b, 15, 0.22)} fill={i % 2 ? '#1f5a3c' : DK} />)}{LV.map(([x, y, r, s, p], i) => <g key={i} transform={`translate(${(x + 7 * wave(t, 2, x / 1900 + p * 0.1)).toFixed(1)} ${y.toFixed(1)}) rotate(${(r + 9 * wave(t, 2, x / 1900 + p * 0.3)).toFixed(1)}) scale(${s.toFixed(2)})`}><path d="M0 -24C6 -20 5 -15 11 -14C10 -6 13 -2 11 4C6 6 8 12 0 18C-8 12 -6 6 -11 4C-13 -2 -10 -6 -11 -14C-5 -15 -6 -20 0 -24Z" fill={i % 9 === 0 ? '#e0a83a' : i % 3 ? '#f4ecd8' : '#7fa37a'} /><path d="M0 -14V26" stroke={DK} strokeWidth={3} /></g>)}
        <Ball x={1196} y={900} r={42} a={0.4} c={['#fffdf4', '#fffdf4', '#e6dcc0', '#b5ad90']} dk={DK} n={80} op={0.6} />{A(5, (i) => { const u = fr(t + i * 0.035), x = -200 + u * 2400 - (i % 3) * 30, y = 220 + i * 44 - 90 * Math.sin(u * Math.PI), f = wave(t, 10, i * 0.2) * 22; return <path key={i} d={`M${x - 46} ${y - f}Q${x - 20} ${y - f * 0.6 - 16} ${x} ${y}Q${x + 20} ${y - f * 0.6 - 16} ${x + 46} ${y - f}Q${x + 18} ${y - f * 0.3} ${x + 8} ${y + 11}L${x - 8} ${y + 11}Q${x - 18} ${y - f * 0.3} ${x - 46} ${y - f}Z`} fill={DK} />; })}{A(7, (i) => { const u = fr(t + i / 7), x = 1100 + i * 90 - u * 260, y = 480 + u * 420; return <path key={`f${i}`} d="M0 -14Q11 0 0 14Q-11 0 0 -14Z" transform={`translate(${x + 30 * wave(t, 2, i * 0.3)} ${y}) rotate(${u * 540})`} fill="#e0a83a" opacity={Math.min(1, 6 * u, 8 * (1 - u))} />; })}
      </svg>
    </AbsoluteFill>
  );
};
