import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Empat lapisan kertas bangun dari lipatan buku secara bergilir kemudian rebah; awan pada batang kertas berayun. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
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
/** Bentuk organik tertutup di sekitar (x,y). */
const blob = (s: number, x: number, y: number, rx: number, ry: number, n = 9, j = 0.25) => { const r = mulberry32(s); return spl(A(n, (i) => { const a = (i / n) * TAU, k = 1 - j / 2 + r() * j; return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]; }), true); };

export const P0160PopupBook: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.45), k = (i: number) => { const a = 0.04 + i * 0.05, x = ss(a, a + 0.16, u) * (1 - ss(0.94 - i * 0.045 - 0.12, 0.94 - i * 0.045, u)); return x; }, up = (i: number) => k(i) * (1 + 0.05 * Math.sin(Math.PI * k(i) * 3) * (1 - k(i)));
  return (
    <AbsoluteFill style={{background: '#cfe9ec'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="b" c={['#eaf8f4', '#bfe2e6', '#9fccd6']} /><LG id="t" c={['#d99a66', '#a8683c']} /><LG id="p" c={['#fffdf4', '#f0e6cf']} /><LG id="pl" x={1} y={0} c={['#fffdf4', '#f6eedb', '#cdbd9a']} /><LG id="pr" x={1} y={0} c={['#cdbd9a', '#f6eedb', '#fffdf4']} /><LG id="w" c={['#fff6e6', '#eed9b4']} /></defs><rect width={W} height={H} fill="url(#b)" /><path d="M0 800H1920V1080H0Z" fill="url(#t)" />{A(6, (i) => <path key={i} d={`M0 ${830 + i * i * 9}H1920`} stroke="#8a5230" strokeWidth={4} opacity={0.35} />)}<ellipse cx={960} cy={1000} rx={800} ry={46} fill="#5a3418" opacity={0.35} />
        <path d="M150 1000L420 700H1500L1770 1000Q1400 1020 960 1030Q520 1020 150 1000Z" fill="#c9483c" /><path d="M190 980L440 690Q720 660 960 700V1000Q560 950 190 980Z" fill="url(#pl)" /><path d="M1730 980L1480 690Q1200 660 960 700V1000Q1360 950 1730 980Z" fill="url(#pr)" />{[0, 1, 2].map((i) => <path key={i} d={`M190 ${984 + i * 6}Q560 ${954 + i * 7} 960 ${1004 + i * 6}Q1360 ${954 + i * 7} 1730 ${984 + i * 6}`} stroke="#b9a67f" strokeWidth={2.500} fill="none" />)}<path d="M330 930L500 740Q740 716 960 748Q1180 716 1420 740L1590 930Q1260 900 960 950Q660 900 330 930Z" fill="#a9d99a" /><path d="M560 890Q760 800 960 812Q1160 800 1360 890Q1160 872 960 906Q760 872 560 890Z" fill="#c9f0ae" />
        <g transform={`translate(960 742) scale(1 ${up(0)})`}>{[[-430, -400, 90], [340, -430, 110], [-60, -500, 76]].map(([x, y, w], i) => <g key={i} transform={`rotate(${2.500 * wave(t, 2, i * 0.3)} ${x} 0)`}><path d={`M${x} 0V${y}`} stroke="#e6dcc4" strokeWidth={6} /><path d={blob(i + 3, x, y, w, w * 0.42, 10, 0.25)} fill="#fff" stroke="#cfe0e2" strokeWidth={4} /></g>)}<path d="M-520 0L-400 -190L-300 -90L-170 -260L-30 -80L110 -230L260 -70L380 -180L520 0Z" fill="#8fc4b4" stroke="#fff" strokeWidth={7} strokeLinejoin="round" /></g>
        <g transform={`translate(960 790) scale(1 ${up(1)})`}><path d="M-330 0V-170H-290V-200L-230 -250L-170 -200V-150H-60V0Z" fill="url(#w)" stroke="#fff" strokeWidth={6} /><path d="M-300 -196L-230 -262L-160 -196Z" fill="#d9604a" /><path d="M-180 -146L-120 -196L-48 -146Z" fill="#d9604a" />{[-280, -210, -140, -96].map((x) => <rect key={x} x={x} y={-120} width={24} height={40} rx={12} fill="#7fb5c4" />)}<path d="M-210 0V-50Q-190 -72 -170 -50V0Z" fill="#a8683c" />{[-470, -400, 150, 240, 330, 430].map((x, i) => <g key={x}><path d={`M${x - 7} 0V-60H${x + 7}V0Z`} fill="#a8683c" /><path d={blob(i + 8, x, -125 - (i % 2) * 26, 56, 74, 9, 0.2)} fill={['#4f9a68', '#6fb57a', '#3f8a5c'][i % 3]} stroke="#fff" strokeWidth={6} /></g>)}</g>
        <g transform={`translate(960 850) scale(1 ${up(2)})`}><path d="M-480 0Q-380 -70 -230 -46Q-60 -110 100 -60Q280 -96 480 0Z" fill="#7cc47a" stroke="#fff" strokeWidth={6} />{[-370, 400].map((x, i) => <path key={x} d={`M${x - 46} -20L${x} -190L${x + 46} -20Z`} fill={i ? '#3f8a5c' : '#2f7a54'} stroke="#fff" strokeWidth={6} strokeLinejoin="round" />)}</g><g transform={`translate(960 890) scale(1 ${up(3)})`}><path d="M-330 0Q-180 -56 40 -50Q240 -50 330 0Z" fill="#c2ec9c" stroke="#fff" strokeWidth={6} /><path d="M-230 -6Q-170 -34 -100 -8Z" fill="#f7e2ac" /><ellipse cx={110} cy={-26} rx={28} ry={6} fill="#1f5f40" /><rect x={106} y={-300} width={8} height={274} fill="#fff" stroke="#d3c9b4" strokeWidth={2} /><path d={flagD(140, 84, t, 3, 9)} transform="translate(114 -298)" fill="#e0503a" /><Ball x={0} y={-50} r={20} a={0.4} /></g>
        {A(24, (i) => { const r = mulberry32(i + 6), v = k(3), q = fr(t * 2 + r()); return <path key={i} d="M0 -12L3 -3L12 0L3 3L0 12L-3 3L-12 0L-3 -3Z" transform={`translate(${460 + r() * 1000} ${760 - q * 560}) scale(${v * Math.sin(Math.PI * q) * 1.3})`} fill={i % 2 ? '#ffd35a' : '#fff'} />; })}
      </svg>
    </AbsoluteFill>
  );
};
