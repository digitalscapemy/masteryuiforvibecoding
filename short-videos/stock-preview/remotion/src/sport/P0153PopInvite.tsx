import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kad naik dari sampul, tiga lapisan kertas (rumput, green, bendera) tegak bergilir; semuanya turun semula. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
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

export const P0153PopInvite: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.42), k = (a: number, b: number, c: number, d: number) => ss(a, b, u) * (1 - ss(c, d, u)), up = k(0.02, 0.2, 0.82, 0.98), l = [k(0.18, 0.3, 0.72, 0.82), k(0.23, 0.35, 0.7, 0.8), k(0.28, 0.42, 0.68, 0.78)], CY = 145 * (1 - up);
  return (
    <AbsoluteFill style={{background: '#f3e6d2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="b" cx={0.5} cy={0.4} r={0.9} c={['#fff8ec', '#f2e2ca', '#d9bf9a']} /><LG id="e" c={['#fff6e6', '#ecd6b4']} /><LG id="e2" c={['#e6cca4', '#cda978']} /><LG id="c" c={['#ffffff', '#f6f1e6']} /><LG id="g1" c={['#3f9a62', '#22704a']} /><LG id="g2" c={['#8fd07a', '#5aa85a']} /><LG id="go" c={['#ffe9a8', '#d9a53a']} /></defs><rect width={W} height={H} fill="url(#b)" />{A(8, (i) => <path key={i} d={`M0 ${790 + i * i * 6}H1920`} stroke="#c9a77a" strokeWidth={3} opacity={0.3} />)}<ellipse cx={960} cy={1000} rx={560} ry={34} fill="#8a6a40" opacity={0.28} />
        <path d="M470 620L960 300L1450 620V980H470Z" fill="url(#e2)" /><path d="M500 626L960 330L1420 626V700H500Z" fill="#2f8a5c" />
        <g transform={`translate(0 ${CY})`}><rect x={556} y={210} width={808} height={620} rx={12} fill="#a8875a" opacity={0.25} transform="translate(8 10)" /><rect x={556} y={210} width={808} height={620} rx={12} fill="url(#c)" /><rect x={580} y={234} width={760} height={600} rx={8} fill="none" stroke="url(#go)" strokeWidth={6} />{[[600, 254], [1320, 254]].map(([x, y], i) => <path key={i} d="M0 -13L4 -4L13 0L4 4L0 13L-4 4L-13 0L-4 -4Z" transform={`translate(${x} ${y})`} fill="#d9a53a" />)}
          <g transform="translate(960 640)"><g transform={`scale(1 ${l[0]})`}>{A(7, (i) => <g key={i} transform={`translate(${-330 + i * 110} 0)`}><path d="M-5 0H5V-60H-5Z" fill="#a8764a" /><path d={blob(i + 2, 0, -100, 46, 56, 9, 0.2)} fill={i % 2 ? '#2f7f54' : '#3f9a62'} /></g>)}<path d="M-380 20Q-200 -70 0 -40T380 20Z" fill="url(#g1)" /></g><g transform={`translate(0 24) scale(1 ${l[1]})`}><path d="M-340 20Q-220 -66 20 -62Q260 -60 340 20Z" fill="#1f5f40" opacity={0.3} transform="translate(6 -6)" /><path d="M-340 20Q-220 -66 20 -62Q260 -60 340 20Z" fill="url(#g2)" /><path d="M-220 4Q-150 -28 -80 2Z" fill="#f7e6ba" /><ellipse cx={90} cy={-26} rx={30} ry={7} fill="#1f5f40" /></g><g transform={`translate(90 0) scale(1 ${l[2]})`}><rect x={-4} y={-300} width={9} height={300} fill="#fff" stroke="#d3c9b4" strokeWidth={2} /><path d={flagD(140, 84, t, 3, 9)} transform="translate(5 -298)" fill="#d9483c" /></g><g opacity={l[2]} transform={`translate(${-60} ${4 - 60 * (1 - l[2])})`}><Ball x={0} y={0} r={22} a={0.4} /></g></g></g>
        <path d="M470 620L960 880L1450 620V1000H470Z" fill="url(#e)" /><path d="M470 1000L900 770Q960 740 1020 770L1450 1000Z" fill="url(#e)" stroke="#d3b583" strokeWidth={4} /><path d="M470 620L900 850M1450 620L1020 850" stroke="#d3b583" strokeWidth={4} /><circle cx={960} cy={830} r={54} fill="#b5322c" /><circle cx={960} cy={830} r={41} fill="#d9483c" /><path d="M952 858V800H960V858ZM960 800L990 812L960 824Z" fill="#8f2320" />
        {A(34, (i) => { const r = mulberry32(i + 5), a = -Math.PI * r(), d = 200 + r() * 420, v = ss(0.3, 0.5, u) * (1 - ss(0.55 + r() * 0.15, 0.75, u)), s = 0.5 + 0.5 * wave(t, 5, r()); return v > 0 && <path key={i} d="M0 -16L4 -4L16 0L4 4L0 16L-4 4L-16 0L-4 -4Z" transform={`translate(${1000 + Math.cos(a) * d * (0.5 + 0.5 * v) * 1.3} ${560 + Math.sin(a) * d * (0.5 + 0.5 * v)}) scale(${v * s * 1.4})`} fill={i % 3 ? '#e0ac3c' : '#fff3c4'} />; })}
      </svg>
    </AbsoluteFill>
  );
};
