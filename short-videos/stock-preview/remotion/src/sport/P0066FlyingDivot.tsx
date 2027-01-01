import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kepingan rumput berputar di udara, butir tanah bersepah; kesan divot di fairway, bola menjauh. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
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
/** Garis bukit berkala dalam lebar W. */
const ridge = (s: number, y: number, am: number, sh = 0, rough = 5) => { const r = mulberry32(s), q = A(rough, (i) => [1 + i, r() * TAU, 1 / (1 + i * 0.8)]); let d = `M0 ${H}`; for (let x = 0; x <= W; x += 24) { let v = 0; for (const [k, p, a] of q) v += a * Math.sin((TAU * k * (x + sh)) / W + p); d += `L${x} ${(y - v * am).toFixed(1)}`; } return `${d}L${W} ${H}Z`; };
/** n helai rumput dari garis y, satu path. */
const blades = (s: number, n: number, x0: number, x1: number, y: number, h: number, t: number, am = 8, w = 4, dy = 0) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) { const x = x0 + r() * (x1 - x0), g = h * (0.5 + r() * 0.7), yy = y + r() * dy, l = (r() - 0.5) * g * 0.5 + am * Math.sin(TAU * (2 * t - x / 900 + r() * 0.3)); d += `M${(x - w).toFixed(1)} ${yy.toFixed(1)}Q${(x - w * 0.4 + l * 0.25).toFixed(1)} ${(yy - g * 0.6).toFixed(1)} ${(x + l).toFixed(1)} ${(yy - g).toFixed(1)}Q${(x + w * 0.7 + l * 0.3).toFixed(1)} ${(yy - g * 0.5).toFixed(1)} ${(x + w).toFixed(1)} ${yy.toFixed(1)}Z`; } return d; };
const CR = (() => { const r = mulberry32(12); return A(120, () => [(r() - 0.15) * 1.5, -0.5 - r() * 1.1, 4 + r() * 15, r(), r() * 360]); })();

export const P0066FlyingDivot: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.3), g = cl(u / 0.86), e = 1 - (1 - g) ** 1.6, dx = lp(330, 1250, e), dy = 760 - 1500 * e * (1 - e * 0.94) * 0.98, rot = lp(-10, 330, e), o = ss(0, 0.03, u) * (1 - ss(0.84, 0.95, u));
  return (
    <AbsoluteFill style={{background: '#7ec4e6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="s" c={['#4fa8dc', '#b9e2ef', '#f2f6e0']} /><LG id="g" c={['#8fd060', '#3f9a48', '#1f6a38']} /><LG id="so" c={['#8a5a38', '#4b2c1c']} /></defs><rect width={W} height={H} fill="url(#s)" /><circle cx={1480} cy={190} r={74} fill="#fffbe4" />{[0, 0.5].map((p, i) => <path key={i} d={blob(i + 9, fr(t + p) * 2700 - 390, 250 + i * 110, 280, 56, 12, 0.5)} fill="#fff" opacity={0.8} />)}
        <path d={ridge(6, 560, 26)} fill="#8fbf9a" />{A(20, (i) => <path key={i} d={blob(i + 2, i * 106 - 30, 590, 72, 62 + (i % 4) * 14, 9, 0.35)} fill={i % 2 ? '#4f9a62' : '#5fa96c'} />)}<path d="M0 620Q960 590 1920 620V1080H0Z" fill="url(#g)" />{A(10, (i) => <path key={i} d={`M${860 + i * 26} 612L${-500 + i * 300} 1080H${-350 + i * 300}L${873 + i * 26} 612Z`} fill="#c4ef8a" opacity={0.16} />)}<rect x={1420} y={470} width={5} height={144} fill="#fff" /><path d={flagD(70, 40, t, 2, 7)} transform="translate(1425 471)" fill="#ef4438" />
        <path d={blades(3, 300, -10, 1930, 720, 26, t, 4, 3, 130)} fill="#5fb552" /><path d="M210 884Q300 842 460 852Q580 862 600 890Q560 936 400 934Q250 930 210 884Z" fill="#3a2115" /><path d="M222 886Q310 854 458 862Q566 870 590 892Q540 920 400 918Q270 914 222 886Z" fill="#6b4128" />{A(24, (i) => <circle key={i} cx={250 + ((i * 47) % 320)} cy={880 + ((i * 19) % 36)} r={4 + (i % 3) * 3} fill={i % 2 ? '#8a5a38' : '#4b2c1c'} />)}
        {(() => { const q = 1 - (1 - cl(u / 0.9)) ** 2; return <g opacity={o}><Ball x={lp(470, 1560, q)} y={lp(800, 190, q) - 200 * q * (1 - q)} r={lp(66, 15, q)} a={-q * 50} dir={-0.5} c={['#ffffff', '#fbfbf2', '#c4d0c4', '#6f8a78']} /></g>; })()}
        {CR.map(([vx, vy, s, k, a], i) => { const q = Math.max(0, cl(u / 0.8) - k * 0.06), T = q * 1.2, x = 420 + vx * 820 * T, y = 870 + vy * 1250 * T + 1150 * T * T; return q > 0 && y < 1100 && <path key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a + q * 900 * (k - 0.5)}) scale(${s / 10})`} d={i % 3 ? 'M-9 -4L0 -10L10 -5L9 6L-2 10L-10 5Z' : 'M-2 14Q-8 -6 4 -18Q2 -2 2 14Z'} fill={i % 3 === 0 ? '#63b84f' : i % 2 ? '#5a3623' : '#80523a'} opacity={o} />; })}
        <ellipse cx={dx} cy={920} rx={150} ry={16} fill="#12381e" opacity={0.25 * o} /><g transform={`translate(${dx} ${dy}) rotate(${rot}) scale(${1.25 + 0.15 * Math.sin(Math.PI * e)})`} opacity={o}><path d="M-170 4Q-120 60 -30 66Q80 74 170 20L150 46Q120 92 40 104Q-60 112 -130 70Z" fill="url(#so)" /><path d="M-176 -14Q-90 26 20 22Q110 20 180 0L170 22Q80 76 -30 66Q-130 56 -176 -14Z" fill="#6b4128" />{A(26, (i) => <path key={`r${i}`} d={`M${-140 + i * 11} ${52 + 24 * Math.sin((i / 25) * Math.PI)}q${(i % 5) - 2} 22 ${(i % 7) * 3 - 9} ${34 + (i % 4) * 10}`} stroke="#d9bd94" strokeWidth={2.4} fill="none" opacity={0.85} />)}<path d="M-180 -16Q-90 22 20 18Q110 16 184 -4L180 6Q90 34 0 34Q-110 32 -180 -16Z" fill="#3f8f3c" />{A(54, (i) => { const x = -172 + i * 6.6, y = -12 + 32 * Math.sin((i / 53) * Math.PI) - i * 0.1; return <path key={i} d={`M${x - 5} ${y + 6}Q${x - 2} ${y - 30} ${x + (i % 7) * 5 - 15 + 6 * wave(t, 6, i * 0.04)} ${y - 54 - (i % 5) * 11}Q${x + 6} ${y - 24} ${x + 6} ${y + 6}Z`} fill={['#4fa53f', '#7fce58', '#3a8a38', '#a3de6c'][i % 4]} />; })}</g>
        <path d={blades(7, 300, -10, 1930, 1010, 70, t, 8, 5, 90)} fill="#2f8a42" /><path d={blades(8, 150, -10, 1930, 1090, 130, t, 12, 8)} fill="#1b6236" />
      </svg>
    </AbsoluteFill>
  );
};
