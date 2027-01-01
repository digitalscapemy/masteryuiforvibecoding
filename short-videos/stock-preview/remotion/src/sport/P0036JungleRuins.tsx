import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Hutan hujan gaya gouache: piramid batu berlumut, cahaya serong bergerak, tukan melintas, daun depan beralun. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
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
const leaf = (L: number, w: number, n = 6) => { let a = `M0 0C${L * 0.2} ${-w} ${L * 0.75} ${-w} ${L} 0`, b = `C${L * 0.75} ${w} ${L * 0.2} ${w} 0 0Z`; void n; return a + b; };
const Mon: React.FC<{x: number; y: number; r: number; s: number; c: string; d: string}> = ({x, y, r, s, c, d}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M0 0C-20 -60 40 -130 130 -120C200 -112 260 -60 290 0C260 60 200 112 130 120C40 130 -20 60 0 0Z" fill={c} />{[-1, 1].map((k) => A(4, (i) => <path key={`${k}${i}`} d={`M${90 + i * 46} ${k * (34 - i * 4)}L${120 + i * 48} ${k * 140}L${132 + i * 48} ${k * (36 - i * 6)}Z`} fill={d} />))}<path d="M0 0H280" stroke="#a9dc8a" strokeWidth={6} />{[-1, 1].map((k) => A(4, (i) => <path key={`v${k}${i}`} d={`M${40 + i * 50} 0L${84 + i * 50} ${k * (88 - i * 14)}`} stroke="#a9dc8a" strokeWidth={3} opacity={0.6} />))}</g>;
const Tou: React.FC<{t: number; p: number}> = ({t, p}) => { const f = wave(t, 7, p); return <g><path d="M-96 6L-40 -12Q0 -30 34 -18Q52 -10 44 6Q20 30 -30 20Z" fill="#14201f" /><path d="M14 -16Q46 -22 48 0Q36 20 14 14Z" fill="#fff6dc" /><path d="M42 -14Q96 -30 122 6Q92 4 48 8Z" fill="#ff9d2e" /><path d="M100 -10Q116 -4 122 6Q110 6 98 5Z" fill="#1a1a1a" /><path d="M44 3L112 5Q90 12 46 12Z" fill="#e8592f" /><circle cx={34} cy={-6} r={7} fill="#4fb6e6" /><circle cx={34} cy={-6} r={3.5} fill="#111" /><path d={`M-20 -8Q-50 ${-60 * f - 20} -6 ${-96 * f - 6}Q26 ${-50 * f - 10} 20 -6Z`} fill="#22312f" /></g>; };

export const P0036JungleRuins: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#1f5a48'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="s" c={['#dff3c4', '#8fcfa0', '#2f8a6a']} /><LG id="st" c={['#a9a78c', '#6c7a68']} /><LG id="ry" c={['#fffbd8bb', '#fffbd800']} /><LG id="gr" x={1} c={['#b9ee7c', '#55b45a']} /></defs><rect width={W} height={H} fill="url(#s)" />
        {A(16, (i) => <g key={i}><path d={`M${i * 126 - 10} 760V${180 + (i * 53) % 130}`} stroke="#4f9c7c" strokeWidth={24 + (i % 3) * 9} opacity={0.6} /><path d={blob(i + 2, i * 126, 150 + (i * 61) % 110, 140, 96, 10, 0.4)} fill={i % 2 ? '#4f9c7c' : '#5fae86'} opacity={0.75} /></g>)}
        {A(7, (j) => { const w = 620 - j * 78, y = 720 - j * 68; return <g key={j}><path d={`M${960 - w} ${y}L${960 - w + 20} ${y - 68}H${960 + w - 20}L${960 + w} ${y}Z`} fill="url(#st)" /><path d={`M${960 + w * 0.3} ${y}V${y - 68}H${960 + w - 20}L${960 + w} ${y}Z`} fill="#4f6153" opacity={0.45} />{A(9, (i) => <path key={i} d={`M${960 - w + 40 + i * (w * 2 - 80) / 8} ${y - (i % 2 ? 0 : 34)}v-34`} stroke="#4f5c4e" strokeWidth={3} opacity={0.6} />)}<path d={`M${960 - w + 16} ${y - 34}H${960 + w - 16}`} stroke="#4f5c4e" strokeWidth={3} opacity={0.5} /><path d={`M${960 - w + 16} ${y - 68}H${960 + w - 20}${A(12, (i) => `q${-w / 14} ${14 + ((i * 7 + j * 5) % 5) * 5} ${-w / 6.4} 0`).join('')}Z`} fill="#5f9c50" /></g>; })}
        <path d="M850 720L905 248H1015L1070 720Z" fill="#b9b698" />{A(19, (i) => <path key={i} d={`M${852 + i * 2.9} ${706 - i * 25}H${1068 - i * 2.9}`} stroke="#6b705a" strokeWidth={6} />)}<path d="M860 250V150H1060V250Z" fill="#a9a78c" /><path d="M836 152H1084V126H836ZM866 126H1054V98H866Z" fill="#8d917a" /><path d="M918 250V180H1002V250Z" fill="#23322c" />{[886, 1034].map((x) => <path key={x} d={`M${x - 11} 178h22v22h-22ZM${x - 11} 212h22v14h-22Z`} fill="#6b705a" />)}<path d="M836 126Q900 112 960 126T1084 126L1078 142Q960 148 836 140Z" fill="#5f9c50" />
        {[700, 800, 1120, 1216].map((x, i) => <path key={x} d={`M${x} ${260 + (i % 2) * 70}q${10 + 5 * wave(t, 1, i * 0.2)} 60 0 110t${6 * wave(t, 1, i * 0.2 + 0.1)} 80`} stroke="#3f7d3f" strokeWidth={8} fill="none" strokeLinecap="round" strokeDasharray="3 12" />)}
        {[0, 1, 2].map((i) => <path key={i} d={`M${220 + i * 330} -20h${120 + i * 20}L${860 + i * 340 + 60 * wave(t, 1, i * 0.2)} 860h-${260}Z`} fill="url(#ry)" opacity={0.35 + 0.2 * wave(t, 1, i * 0.33)} />)}
        <path d="M0 730Q960 670 1920 740V1080H0Z" fill="#2f7d4c" /><path d={blob(5, 960, 850, 660, 118, 12, 0.14)} fill="#3f9a58" /><path d={blob(8, 980, 838, 520, 82, 11, 0.18)} fill="url(#gr)" /><path d="M1180 832L1320 872" stroke="#2f8a4b" strokeWidth={8} opacity={0.6} /><ellipse cx={1180} cy={832} rx={21} ry={8} fill="#123a26" /><rect x={1176} y={540} width={8} height={292} fill="#fffbe8" /><path d={flagD(144, 84, t, 2, 13)} transform="translate(1184 543)" fill="#ff7a2e" /><ellipse cx={790} cy={864} rx={25} ry={7} fill="#2c7a44" opacity={0.6} /><Ball x={784} y={846} r={20} a={0.3} />
        {[0, 0.42].map((p, i) => { const u = fr(t + p), d = i ? -1 : 1; return <g key={i} transform={`translate(${i ? 2080 - u * 2240 : u * 2240 - 160} ${300 + i * 130 + 34 * wave(t, 2, p)}) scale(${d * (1 - i * 0.25)} ${1 - i * 0.25})`}><Tou t={t} p={p} /></g>; })}
        <Mon x={-40} y={930} r={-38 + 3 * wave(t, 1)} s={1.5} c="#17543f" d="#2f7d4c" /><Mon x={-30} y={1060} r={-12 + 3 * wave(t, 1, 0.2)} s={1.5} c="#1f6b4a" d="#2f7d4c" /><Mon x={1960} y={940} r={218 + 3 * wave(t, 1, 0.3)} s={1.5} c="#17543f" d="#2f7d4c" /><Mon x={1950} y={1070} r={192 + 3 * wave(t, 1, 0.5)} s={1.4} c="#1f6b4a" d="#2f7d4c" />
        {A(14, (i) => <g key={i} transform={`translate(${i < 7 ? 330 + i * 30 : 1420 + i * 24} 1100) rotate(${-90 + (i % 7 - 3) * 19 + 4 * wave(t, 1, i * 0.1)})`}><path d={leaf(210, 24)} fill={i % 2 ? '#2a8055' : '#3f9a62'} /><path d="M0 0H200" stroke="#8fd48a" strokeWidth={4} /></g>)}{A(24, (i) => { const u = fr(t + i * 0.21); return <circle key={i} cx={(i * 331) % W + 40 * wave(t, 1, i * 0.1)} cy={820 - u * 620} r={3 + (i % 3)} fill="#fff8c4" opacity={0.7 * Math.sin(Math.PI * u)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
