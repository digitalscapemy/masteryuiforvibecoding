import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const mix = (a: string, b: string, k: number) => { const p = (c: string, i: number) => c.length < 5 ? parseInt(c[1 + i] + c[1 + i], 16) : parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lerp(p(a, i), p(b, i), clamp(k))).toString(16).padStart(2, '0')).join(''); };
const f1 = (n: number) => Math.round(n * 100) / 100;
const poly = (p: number[][], close = true) => 'M' + p.map((q) => f1(q[0]) + ' ' + f1(q[1])).join('L') + (close ? 'Z' : '');
/** Lengkung licin (Catmull-Rom) melalui titik. */
const sm = (p: number[][], close = false) => {
  const n = p.length, g = (i: number) => close ? p[(i + n) % n] : p[clamp(i, 0, n - 1)];
  let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 0; i < (close ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`; }
  return d + (close ? 'Z' : '');
};
const star = (x: number, y: number, r: number, n = 5, k = 0.42, a = -90) => poly(ar(n * 2, (i) => { const q = ((a + (i * 180) / n) * Math.PI) / 180, R = i % 2 ? r * k : r; return [x + Math.cos(q) * R, y + Math.sin(q) * R]; }));
const Svg: React.FC<{bg?: string; children?: React.ReactNode}> = ({bg, children}) => (
  <AbsoluteFill style={{background: bg}}>
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <defs>
        <radialGradient id="hi" cx="0.34" cy="0.28" r="0.5"><stop offset="0" stopColor="#fff" stopOpacity="0.85" /><stop offset="0.25" stopColor="#fff" stopOpacity="0.3" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        <radialGradient id="sh" cx="0.4" cy="0.35" r="0.68"><stop offset="0.35" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#0a0620" stopOpacity="0.55" /></radialGradient>
        <radialGradient id="sd"><stop offset="0" stopColor="#05030f" stopOpacity="0.55" /><stop offset="0.6" stopColor="#05030f" stopOpacity="0.22" /><stop offset="1" stopColor="#05030f" stopOpacity="0" /></radialGradient>
      </defs>
      {children}
    </svg>
  </AbsoluteFill>
);
const Full: React.FC<{f: string; o?: number}> = ({f, o}) => <rect width={W} height={H} fill={f} opacity={o} />;
/** Titik elips (arah jam). */
const el = (x: number, y: number, a: number, b: number, n = 40, s = 0, e = TAU) => ar(n + 1, (i) => { const q = s + ((e - s) * i) / n; return [x + Math.cos(q) * a, y + Math.sin(q) * b]; });
/** Bulu: gerigi lembut di sebelah luar garisan titik p (arah jam), panjang l, n helai, condong s. */
const tuft = (p: number[][], l: number, n: number, s = 0) => { const at = (u: number) => { const q = Math.min(0.99999, u) * (p.length - 1), m = Math.floor(q); return [lerp(p[m][0], p[m + 1][0], q - m), lerp(p[m][1], p[m + 1][1], q - m)]; }; let d = ''; for (let i = 0; i < n; i++) { const a = at(i / n), b = at((i + 1) / n), dx = b[0] - a[0], dy = b[1] - a[1], h = Math.hypot(dx, dy) || 1, X = dy / h, Y = -dx / h, k = l * (i % 2 ? 0.82 : 1); d += `${i ? '' : `M${f1(a[0])} ${f1(a[1])}`}Q${f1(a[0] + X * k * 0.6)} ${f1(a[1] + Y * k * 0.6)} ${f1((a[0] + b[0]) / 2 + X * k + (dx / h) * s)} ${f1((a[1] + b[1]) / 2 + Y * k + (dy / h) * s)}Q${f1(b[0] + X * k * 0.45)} ${f1(b[1] + Y * k * 0.45)} ${f1(b[0])} ${f1(b[1])}`; } return d + 'Z'; };
/** Singa selatan pandang sisi (hadap kanan), asas di (0,0), ~760 x 520. c = [badan, bulu, aksen, emas], k = garis luar. L = [dx, dy] empat kaki (depan1, depan2, belakang1, belakang2). */
const Lion: React.FC<{c: string[]; k?: string; w?: number; L?: number[][]; jaw?: number; hr?: number; hx?: number; hy?: number; b?: number; tl?: number; bl?: number}> = ({c, k = 'none', w = 0, L = [[0, 0], [0, 0], [0, 0], [0, 0]], jaw = 0, hr = 0, hx = 0, hy = 0, b = 0, tl = 0, bl = 0}) => {
  const o = {stroke: k, strokeWidth: w, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const}, leg = (x: number, q: number[], d: number) => { const fx = x + q[0], fy = q[1]; return <g key={x} opacity={1}><path d={`M${x - 34} -170L${f1(fx - 26)} ${f1(fy - 40)}H${f1(fx + 30)}L${x + 40} -170Z`} fill={d ? mix(c[2], '#000000', 0.22) : c[2]} {...o} /><path d={tuft(el(fx + 2, fy - 50, 36, 16, 20, Math.PI, 0), 22, 6)} fill={c[1]} {...o} /><path d={tuft(el(fx + 2, fy - 56, 40, 14, 20, Math.PI, 0), -30, 7)} fill={c[1]} {...o} /><path d={`M${f1(fx - 34)} ${f1(fy)}C${f1(fx - 40)} ${f1(fy - 42)} ${f1(fx + 46)} ${f1(fy - 46)} ${f1(fx + 58)} ${f1(fy)}Z`} fill={d ? mix(c[3], '#000000', 0.2) : c[3]} {...o} /></g>; };
  const P = [[-286, -150], [-262, -250 + b * 0.5], [-120, -318 + b], [40, -322 + b], [170 + hx * 0.5, -310 + hy * 0.5]], bot = [[180 + hx * 0.3, -130], [60, -112], [-120, -112], [-286, -130]], N = 9;
  return (
    <g>{leg(70, L[1], 1)}{leg(-190, L[3], 1)}
      <path d={`M-262 -222C-350 ${f1(-250 + tl * 10)} ${f1(-370 + tl * 24)} ${f1(-330 + tl * 8)} ${f1(-330 + tl * 36)} -390`} stroke={k === 'none' ? c[2] : k} strokeWidth={26 + w * 2} fill="none" strokeLinecap="round" /><path d={`M-262 -222C-350 ${f1(-250 + tl * 10)} ${f1(-370 + tl * 24)} ${f1(-330 + tl * 8)} ${f1(-330 + tl * 36)} -390`} stroke={c[2]} strokeWidth={26} fill="none" strokeLinecap="round" /><path d={tuft(el(-326 + tl * 38, -412, 30, 34), 30, 12)} fill={c[1]} {...o} />
      <path d={tuft(bot, 34, 16)} fill={c[1]} {...o} /><path d={tuft(P, 34, 15)} fill={c[1]} {...o} /><path d={sm(P) + 'L' + sm(bot).slice(1) + 'Z'} fill={c[0]} {...o} />{[0, 1, 2].map((r) => ar(N, (i) => { const x = -236 + i * 43 + (r % 2) * 21, y = -262 + r * 42 + b * 0.5 + Math.abs(i - 4.5) * 4; return x > 120 || (r === 0 && i < 1) ? null : <path key={r + '-' + i} d={`M${x} ${f1(y)}a21 21 0 0 0 42 0`} fill={(i + r) % 2 ? c[3] : 'none'} stroke={c[3]} strokeWidth={5} />; }))}
      {leg(130, L[0], 0)}{leg(-240, L[2], 0)}
      <g transform={`translate(${f1(190 + hx)} ${f1(-270 + hy)}) rotate(${f1(hr)})`}><path d={tuft(el(10, 10, 128, 132), 48, 26)} fill={c[1]} {...o} /><path d="M-64 -66C-120 -96 -140 -70 -130 -34C-110 -12 -76 -20 -50 -34Z" fill={c[2]} {...o} />
        <g transform={`rotate(${f1(jaw)} 30 46)`}><path d={tuft([[150, 92], [90, 112], [20, 104]], 58, 8)} fill={c[1]} {...o} /><path d="M10 40C40 60 130 52 176 62C176 104 100 124 40 110C10 100 0 70 10 40Z" fill={c[0]} {...o} /><path d="M34 54C70 66 130 58 160 68C150 84 90 90 50 82Z" fill={c[2]} /></g><path d={`M20 40L${f1(160 - jaw)} 50L60 ${f1(60 + jaw * 1.5)}Z`} fill={mix(c[2], '#200410', 0.55)} />
        <path d="M-96 20C-110 -90 -30 -140 50 -128C130 -116 150 -60 168 -30C200 -28 212 10 190 34C130 54 70 44 20 60C-40 76 -90 70 -96 20Z" fill={c[0]} {...o} /><path d={tuft([[20, 52], [70, 42], [130, 44], [188, 30]].reverse(), 20, 9)} fill={c[1]} {...o} />
        <path d="M-14 -124C-20 -170 0 -200 34 -206C28 -180 44 -160 60 -128Z" fill={c[3]} {...o} /><circle cx={104} cy={-98} r={19} fill={c[3]} {...o} /><circle cx={104} cy={-98} r={10} fill="#ffffff" />
        <path d={`M-40 30q-26 -10 -22 -34q22 -16 36 4q0 18 -18 14`} stroke={c[3]} strokeWidth={7} fill="none" strokeLinecap="round" /><circle cx={62} cy={-38} r={45} fill={c[1]} {...o} /><circle cx={66} cy={-36} r={34} fill="#ffffff" {...o} /><circle cx={76} cy={-34} r={18} fill="#1a1020" /><circle cx={83} cy={-41} r={6} fill="#ffffff" />{bl > 0.05 && <path d={`M26 -38A38 38 0 0 1 104 -38Q66 ${f1(-38 + (bl - 0.5) * 70)} 26 -38Z`} fill={c[2]} {...o} />}<path d={tuft([[10, -66], [50, -92], [110, -72]], 32, 8)} fill={c[1]} {...o} />
        <circle cx={186} cy={-18} r={25} fill={c[2]} {...o} /><circle cx={178} cy={-26} r={7} fill="#ffffff" opacity={0.7} /></g>
    </g>
  );
};

export const X0560LionRiso: React.FC = () => {
  const t0 = useT(), F = Math.floor(t0 * 80), q = F % 20, t = F / 80, P = '#ff4f8a', B = '#2b56c8', s1 = [0, -18, -40, -50, -40, -18, 0, 10, 4, 0][Math.floor(q / 2)], ph = Math.floor(F / 20) % 4, st = (i: number) => ((Math.floor(F / 10) + i) % 2 ? [[14, -52]] : [[0, 0]])[0], j = [[0, 0], [2, -1], [-1, 2], [1, 1]][Math.floor(F / 5) % 4];
  const Ln = (c: string[]) => <Lion c={c} L={[st(0), st(1), st(1), st(0)]} jaw={q < 10 ? 20 : 4} hr={[-9, 4, -5, 9][ph]} hy={s1} b={s1 * 0.5} tl={q < 10 ? 1 : -1} />;
  return (
    <Svg bg="#f8f0e2">
      <defs><pattern id="ht" width={18} height={18} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx={9} cy={9} r={5} fill={P} /></pattern><pattern id="hb" width={16} height={16} patternUnits="userSpaceOnUse" patternTransform="rotate(20)"><circle cx={8} cy={8} r={3.4} fill={B} /></pattern><pattern id="gn" width={220} height={220} patternUnits="userSpaceOnUse">{rng(3, 170, (r, i) => <circle key={i} cx={f1(r() * 220)} cy={f1(r() * 220)} r={f1(0.8 + r() * 1.6)} fill="#f8f0e2" />)}</pattern></defs>
      <circle cx={960 + j[0]} cy={690 + j[1]} r={470} fill={P} opacity={0.9} /><circle cx={974} cy={700} r={470} fill="url(#hb)" opacity={0.5} />{ar(24, (i) => <path key={i} d="M0 -500V-560" stroke={B} strokeWidth={17} strokeLinecap="round" transform={`translate(${960 + j[1]} 690) rotate(${i * 15 + (Math.floor(F / 10) % 2) * 7.5})`} />)}
      <path d="M0 930H1920V1080H0Z" fill={B} /><path d="M0 930H1920V1080H0Z" fill="url(#gn)" /><path d={`M0 ${944 + j[1]}H1920`} stroke={P} strokeWidth={8} />
      <g transform={`translate(${940 + 12 + j[0]} ${948 + 8 + j[1]}) scale(1.5)`}>{Ln([P, '#ffc4d2', P, P])}</g><g transform={`translate(940 948) scale(1.5)`}>{Ln([B, '#ffd6de', '#1d3f9c', P])}</g>
      {[[220, 640, 1, 0], [1700, 640, -1, 1]].map(([x, y, s, k], i) => <g key={i} transform={`translate(${x} ${y + ((Math.floor(F / 10) + k) % 2) * 10}) scale(${s} 1)`}><path d="M-110 60C-160 60 -160 -10 -108 -12C-104 -66 -26 -70 -10 -20C26 -44 78 -24 70 20C106 14 120 60 84 60Z" fill={P} /><path d="M-102 68C-152 68 -152 -2 -100 -4C-96 -58 -18 -62 -2 -12C34 -36 86 -16 78 28C114 22 128 68 92 68Z" fill="none" stroke={B} strokeWidth={8} /><path d="M-70 34c0 -30 42 -30 42 0c0 18 -24 18 -24 2" stroke={B} strokeWidth={8} fill="none" strokeLinecap="round" /></g>)}
      {[[300, 250], [150, 460], [1610, 210], [1780, 440]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${(Math.floor(F / 10) % 2 ? 14 : -8) + i * 20})`}><path d={star(6, 5, 42, 4, 0.34)} fill={i % 2 ? B : P} /><path d={star(0, 0, 42, 4, 0.34)} fill="none" stroke={i % 2 ? P : B} strokeWidth={6} /></g>)}<Full f="url(#gn)" o={0.3} /><rect x={22} y={22} width={1876} height={1036} fill="none" stroke={B} strokeWidth={13} />
    </Svg>
  );
};
