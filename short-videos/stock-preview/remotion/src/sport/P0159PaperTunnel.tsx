import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Sepuluh lapisan kertas berlubang membesar eksponen dari jauh ke dekat; warna ikut kedalaman; bendera dalam cahaya. */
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
const HOLE = A(10, (k) => { const r = mulberry32(k * 7 + 3), n = 14; return spl(A(n, (i) => { const a = (i / n) * TAU, q = 300 * (0.86 + 0.3 * r()); return [Math.cos(a) * q * 1.55, Math.sin(a) * q] as [number, number]; }), true); });
const mix = (k: number) => { const S = [[214, 240, 190], [140, 206, 140], [70, 158, 104], [30, 104, 74], [12, 58, 44]], x = cl(k) * 4, i = Math.min(3, Math.floor(x)), f = x - i; return `rgb(${[0, 1, 2].map((j) => Math.round(lp(S[i][j], S[i + 1][j], f))).join(',')})`; };

export const P0159PaperTunnel: React.FC = () => {
  const t = useT();
  const L = A(10, (i) => ({i, u: fr(i / 10 + t)})).sort((p, q) => p.u - q.u);
  return (
    <AbsoluteFill style={{background: '#0f4a34'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="b" cx={0.5} cy={0.5} r={0.5} c={['#fffef0', '#f6f7cf', '#d6efbe']} /><RG id="gl" c={['#fffde0cc', '#fffde000']} /></defs><rect width={W} height={H} fill="url(#b)" /><g transform={`translate(960 ${540}) scale(${1 + 0.02 * wave(t, 1)})`}><circle cy={-10} r={34} cx={-70} fill="#ffe28a" /><path d="M-260 50Q0 10 260 50V200H-260Z" fill="#a5d98f" /><ellipse cx={10} cy={56} rx={90} ry={13} fill="#c9efae" /><ellipse cx={20} cy={55} rx={12} ry={3.500} fill="#1f5f40" /><rect x={18.500} y={-62} width={3.500} height={117} fill="#fff" /><path d={flagD(56, 34, t, 3, 5)} transform="translate(22 -61)" fill="#e0503a" /><Ball x={-26} y={53} r={6.500} a={0.3} n={40} /></g>
        {L.map(({i, u}) => { const s = 0.34 * Math.exp(u * 2.35), o = ss(0, 0.07, u), R = `M-3000 -2000H3000V2000H-3000Z${HOLE[i]}`, rot = (i % 2 ? 1 : -1) * 6 * u + i * 40 * 0; return <g key={i} transform={`translate(960 540) scale(${s.toFixed(4)}) rotate(${rot.toFixed(2)})`} opacity={o}><path d={R} fillRule="evenodd" fill="#06281c" opacity={0.24} transform={`scale(0.965) translate(0 ${14})`} /><path d={R} fillRule="evenodd" fill={mix(0.05 + u * 0.95)} /><path d={HOLE[i]} fill="none" stroke="#fff" strokeWidth={4} opacity={0.3} /></g>; })}<circle cx={960} cy={520} r={430} fill="url(#gl)" opacity={0.35 + 0.1 * wave(t, 1)} />
      </svg>
    </AbsoluteFill>
  );
};
