import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = clamp((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const mod = (v: number, m = 1) => ((v % m) + m) % m;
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
const leaf = (l: number, w: number) => `M0 0C${f1(l * 0.25)} ${f1(-w)} ${f1(l * 0.75)} ${f1(-w * 0.8)} ${f1(l)} 0C${f1(l * 0.75)} ${f1(w * 0.8)} ${f1(l * 0.25)} ${f1(w)} 0 0Z`;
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
const Lg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</linearGradient>;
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

export const X0553LionLettuce: React.FC = () => {
  const t = useT(), u = mod(t * 2), up = ss(0.1, 0.34, u) * (1 - ss(0.52, 0.8, u)), K = '#3a1a20', bite = up > 0.9 ? Math.sin(u * 90) * 6 : 0, lx = 1570, ly = 285;
  return (
    <Svg bg="#ffe0a8">
      <defs><Lg id="wl" s={[[0, '#ffe7b8'], [1, '#ffd08a']]} /></defs><Full f="url(#wl)" />{ar(12, (r) => ar(13, (i) => <rect key={r + '-' + i} x={i * 160 - (r % 2) * 80} y={r * 74} width={152} height={66} rx={6} fill={(i + r * 2) % 5 ? '#ffd99a' : '#ffcf86'} opacity={0.7} />))}
      <path d="M1240 300H1920V900H1240Z" fill="#a8402c" /><path d="M1290 420H1900V900H1290Z" fill="#5a2018" /><path d="M1310 440H1590V900H1310ZM1610 440H1890V900H1610Z" fill="#7a3020" /><path d="M1340 480H1560V660H1340ZM1640 480H1860V660H1640Z" fill="#ffc86a" />{[1340, 1640].map((x) => <path key={x} d={`M${x + 55} 480V660M${x + 110} 480V660M${x + 165} 480V660M${x} 540H${x + 220}M${x} 600H${x + 220}`} stroke="#7a3020" strokeWidth={8} />)}<path d="M1200 130H1920V290H1200Z" fill="#2f8a5c" stroke={K} strokeWidth={8} /><path d="M1226 156H1920V264H1226Z" fill="none" stroke="#ffd35c" strokeWidth={7} />{[1340, 1560, 1780].map((x, i) => <path key={x} d={star(x, 210, 32, 8, 0.5, i * 20)} fill="#ffd35c" />)}{ar(8, (i) => <path key={i} d={`M${1180 + i * 100} 290h100v56a50 42 0 0 1 -100 0Z`} fill={i % 2 ? '#fff4dc' : '#e8402f'} stroke={K} strokeWidth={6} />)}
      <path d="M0 900H1920V1080H0Z" fill="#d99a5c" /><path d="M0 900H1920V916H0Z" fill="#a8683a" />{ar(9, (i) => <path key={i} d={`M${i * 240 - 40} 916L${i * 300 - 290} 1080`} stroke="#b87a44" strokeWidth={6} />)}<ellipse cx={1290} cy={962} rx={440} ry={34} fill="#7a4424" opacity={0.35} />
      <g transform={`translate(1262 960) rotate(${f1(-24 * up)} -240 -60)`}><Lion c={['#3aa85c', '#fff8ea', '#e8402f', '#ffc83c']} k={K} w={7} L={[[40 * up, -60 * up], [20 * up + 10, -84 * up], [0, 20 * up * 0], [0, 0]]} jaw={f1(8 + 26 * ss(0.1, 0.3, u) * (1 - ss(0.38, 0.44, u)) + (wave(t, 8) * 4 + 4) * (1 - up))} hr={f1(-26 * up + wave(t, 4) * 4 * (1 - up) + bite * 0.5)} hy={-84 * up + (30 + Math.abs(wave(t, 4)) * -14) * (1 - up)} hx={34 * up} b={f1(Math.abs(wave(t, 4)) * -12)} tl={f1(wave(t, 8))} bl={f1(Math.max(0, 1 - Math.abs(u - 0.92) * 20))} /></g>
      <g transform={`rotate(${f1(wave(t, 2, 0.1) * 5 + bite)} ${lx} 130)`}><path d={`M${lx} 340V${ly + 70}`} stroke="#e8402f" strokeWidth={9} /><g transform={`translate(${lx} ${ly + 120}) scale(${f1(1 - 0.16 * up)})`} stroke={K} strokeWidth={6} strokeLinejoin="round">{[-76, 76, -46, 46, -20, 20, 0].map((a, i) => <path key={i} d="M0 -50C-54 -30 -64 30 -48 70C-36 94 -20 84 0 104C20 84 36 94 48 70C64 30 54 -30 0 -50Z" fill={['#3f9a3c', '#3f9a3c', '#5fb848', '#5fb848', '#7fd05a', '#7fd05a', '#a8e070'][i]} transform={`rotate(${-a}) translate(0 20) scale(${i > 3 ? 0.86 : 1})`} />)}<path d="M0 -10V90M-20 20L0 50L20 24" stroke="#e6f8c8" strokeWidth={5} fill="none" /></g><path d={`M${lx - 22} ${ly + 58}h44v18h-44Z`} fill="#ffd35c" stroke={K} strokeWidth={5} /></g>
      {rng(4, 18, (r, i) => { const v = mod(u - 0.34 - r() * 0.14), a = -Math.PI * (0.1 + r() * 0.95), sp = 300 + r() * 420, vt = v * 1.6; if (v > 0.62) return null; return <path key={i} d={leaf(54, 21)} transform={`translate(${f1(lx - 30 + Math.cos(a) * sp * vt)} ${f1(ly + 130 + Math.sin(a) * sp * vt + 760 * vt * vt)}) rotate(${f1(r() * 360 + v * 900)}) scale(${f1(0.8 + r() * 0.7)})`} fill={['#5fb848', '#8fd860', '#3f9a3c'][i % 3]} stroke={K} strokeWidth={4} opacity={f1(1 - ss(0.5, 0.62, v))} />; })}
    </Svg>
  );
};
