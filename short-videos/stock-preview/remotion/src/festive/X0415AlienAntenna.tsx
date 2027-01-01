import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = clamp((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const mix = (a: string, b: string, k: number) => { const p = (c: string, i: number) => c.length < 5 ? parseInt(c[1 + i] + c[1 + i], 16) : parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lerp(p(a, i), p(b, i), clamp(k))).toString(16).padStart(2, '0')).join(''); };
const f1 = (n: number) => Math.round(n * 100) / 100;
const poly = (p: number[][], close = true) => 'M' + p.map((q) => f1(q[0]) + ' ' + f1(q[1])).join('L') + (close ? 'Z' : '');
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
const Lg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</linearGradient>;
const Full: React.FC<{f: string; o?: number}> = ({f, o}) => <rect width={W} height={H} fill={f} opacity={o} />;
const Glow: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'g' + c.slice(1)}><stop offset="0" stopColor={c} stopOpacity="0.95" /><stop offset="0.18" stopColor={c} stopOpacity="0.55" /><stop offset="0.5" stopColor={c} stopOpacity="0.16" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#g${c.slice(1)})`} /></g>;
const Shade: React.FC<{x: number; y: number; w: number; h: number; o?: number}> = ({x, y, w, h, o = 1}) => <ellipse cx={x} cy={y} rx={w} ry={h} fill="url(#sd)" opacity={o} />;
const Stars: React.FC<{t: number; n: number; seed: number; h?: number; c?: string; r?: number}> = ({t, n, seed, h = H, c = '#fff', r = 2.4}) => <g fill={c}>{rng(seed, n, (q, i) => { const x = q() * W, y = q() * h, s = q(), p = q(); return <circle key={i} cx={f1(x)} cy={f1(y)} r={f1(r * (0.35 + 0.65 * s * s))} opacity={Math.round((0.35 + 0.6 * (0.5 + 0.5 * wave(t, 1 + Math.floor(p * 4), p))) * 100) / 100} />; })}</g>;
/** Topi merah berbulu putih; asas di (0,0), lebar ~100. */
const Hat: React.FC<{x: number; y: number; s?: number; r?: number; w?: number; c?: string}> = ({x, y, s = 1, r = 0, w = 0, c = '#d3222f'}) => (
  <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) scale(${s})`}>
    <path d={`M-50 -6C-46 -60 -12 -98 26 -96C58 -92 ${78 + w} -66 ${82 + w} -32C64 -52 50 -56 40 -52C48 -36 50 -20 50 -6Z`} fill={c} />
    <path d={`M40 -52C22 -62 4 -58 -8 -44C10 -52 26 -44 34 -6L50 -6C50 -20 48 -36 40 -52Z`} fill="#000" opacity={0.18} />
    <circle cx={82 + w} cy={-26} r={15} fill="#fff" /><circle cx={85 + w} cy={-22} r={11} fill="#dfe6f2" />
    <rect x={-60} y={-18} width={120} height={28} rx={14} fill="#fff" /><rect x={-52} y={-2} width={106} height={10} rx={5} fill="#d9e1ee" />
  </g>
);

const tri = (seed: number, y0: number, a: number, n: number, c1: string, c2: string, rows: number, dy: number) => { const r = mulberry32(seed), P = ar(rows + 1, (j) => ar(n + 1, (i) => [(i / n) * 2100 - 90 + (r() - 0.5) * 60 * (i > 0 && i < n ? 1 : 0), y0 + j * dy + (j === 0 ? -a * r() : (r() - 0.5) * dy * 0.5)])), o: any[] = []; for (let j = 0; j < rows; j++) for (let i = 0; i < n; i++) { const [A, B, C, D] = [P[j][i], P[j][i + 1], P[j + 1][i], P[j + 1][i + 1]], k = clamp(0.5 + (A[1] - B[1]) / 180) * 0.7 + r() * 0.3; o.push(<path key={`${j}-${i}`} d={poly([A, B, C])} fill={mix(c1, c2, k)} stroke={mix(c1, c2, k)} />, <path key={`${j}-${i}b`} d={poly([B, D, C])} fill={mix(c1, c2, k * 0.72)} stroke={mix(c1, c2, k * 0.72)} />); } return o; };
export const X0415AlienAntenna: React.FC = () => {
  const t = useT(), bl = pulse(t, 0.3, 0.014) + pulse(t, 0.74, 0.014), rs = wave(t, 1) * 7, C = ['#ff5f8f', '#ffe25f', '#5ff0ff', '#a6ff5f'];
  const fac = (x: number, y: number, rx: number, ry: number, n: number, a: string, b: string, k: string) => ar(n, (i) => { const q = (i / n) * TAU, e = ((i + 1) / n) * TAU, m = (q + e) / 2, o = clamp(0.5 - 0.5 * Math.cos(m - 0.8)); return [0, 1].map((h) => <path key={k + i + h} d={h ? poly([[x + Math.cos(q) * rx * 0.55 - rx * 0.1, y + Math.sin(q) * ry * 0.55 - ry * 0.1], [x + Math.cos(e) * rx * 0.55 - rx * 0.1, y + Math.sin(e) * ry * 0.55 - ry * 0.1], [x - rx * 0.1, y - ry * 0.1]]) : poly([[x + Math.cos(q) * rx, y + Math.sin(q) * ry], [x + Math.cos(e) * rx, y + Math.sin(e) * ry], [x + Math.cos(e) * rx * 0.55 - rx * 0.1, y + Math.sin(e) * ry * 0.55 - ry * 0.1], [x + Math.cos(q) * rx * 0.55 - rx * 0.1, y + Math.sin(q) * ry * 0.55 - ry * 0.1]])} fill={mix(b, a, clamp(o + h * 0.18))} stroke={mix(b, a, clamp(o + h * 0.18))} strokeWidth={1.4} />); });
  const AX = 1400, coil = (i: number) => { const k = i / 90, y = 210 + k * 620, r = 18 + k * 180, a = i * 0.56; return [AX + Math.cos(a) * r, y + Math.sin(a) * r * 0.16, Math.sin(a)]; };
  const hx = 1216, hy = 560 + rs;
  return (
    <Svg>
      <defs><Lg id="sk" s={[[0, '#1c0b45'], [0.5, '#5a1f8a'], [1, '#f26ca7']]} /></defs><Full f="url(#sk)" /><Stars t={t} n={90} seed={3} h={560} />
      <g>{fac(380, 250, 130, 130, 11, '#ffd98a', '#d4478a', 'p')}<path d="M190 300C260 340 470 270 560 190" stroke="#ffe7b8" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.9} /></g>{fac(700, 150, 46, 46, 8, '#8affea', '#3a5fc0', 'q')}
      {tri(4, 640, 200, 9, '#3a1470', '#a447b8', 2, 120)}{tri(9, 800, 70, 11, '#2b0e5c', '#7c35b0', 3, 110)}
      <Shade x={AX} y={900} w={260} h={34} /><path d={poly([[AX - 90, 905], [AX + 90, 905], [AX + 50, 840], [AX - 50, 840]])} fill="#c9d4f0" /><path d={poly([[AX + 10, 905], [AX + 90, 905], [AX + 50, 840], [AX + 10, 840]])} fill="#7f8cc0" />
      {ar(89, (i) => i).filter((i) => coil(i)[2] < 0).map((i) => { const a = coil(i), b = coil(i + 1); return <path key={i} d={`M${f1(a[0])} ${f1(a[1])}L${f1(b[0])} ${f1(b[1])}`} stroke="#4fa88a" strokeWidth={9} strokeLinecap="round" />; })}
      <path d={poly([[AX - 9, 850], [AX + 9, 850], [AX + 4, 190], [AX - 4, 190]])} fill="#eaf0ff" />
      {ar(89, (i) => i).filter((i) => coil(i)[2] >= 0).map((i) => { const a = coil(i), b = coil(i + 1); return <path key={i} d={`M${f1(a[0])} ${f1(a[1])}L${f1(b[0])} ${f1(b[1])}`} stroke="#7dffc4" strokeWidth={11} strokeLinecap="round" />; })}
      {ar(23, (i) => { const p = coil(i * 4), c = C[i % 4], on = 0.3 + 0.7 * Math.max(0, wave(t, 3, -i / 12)); return p[2] > -0.3 ? <g key={i}><Glow x={p[0]} y={p[1]} r={58} c={c} o={on} /><path d={poly(ar(6, (j) => [p[0] + Math.cos(j * TAU / 6) * 15, p[1] + Math.sin(j * TAU / 6) * 15]))} fill={mix(c, '#ffffff', on * 0.5)} /></g> : null; })}
      {[0, 1, 2].map((i) => { const k = mod(t * 2 + i / 3); return <circle key={i} cx={AX} cy={170} r={f1(30 + k * 260)} stroke="#ffe25f" strokeWidth={5} fill="none" opacity={f1(0.7 * (1 - k) * ss(0, 0.1, k))} />; })}<path d={star(AX, 170, 50, 5, 0.45)} fill="#ffe25f" /><path d={poly([[AX, 120], [AX, 170], [AX - 12, 154]]) + poly([[AX + 47, 155], [AX, 170], [AX + 15, 150]])} fill="#fff7c0" />
      <Shade x={1030} y={912} w={200} h={28} />
      <g transform={`translate(0 ${f1(rs * 0.5)})`}>
        <path d={poly([[985, 830], [955, 905], [1010, 908], [1028, 840]])} fill="#3fae5a" /><path d={poly([[1060, 840], [1068, 908], [1122, 903], [1100, 826]])} fill="#2a8a58" />
        {fac(1040, 740, 112, 124, 10, '#c9ff7a', '#1f8060', 'b')}<path d={`M960 720L884 ${f1(780 + rs)}L910 ${f1(846 - rs)}`} stroke="#4fbf62" strokeWidth={28} fill="none" strokeLinejoin="round" strokeLinecap="round" />
        <path d={`M1120 720L1180 ${f1(690 + rs * 0.4)}L${hx} ${f1(hy)}`} stroke="#7fdc6a" strokeWidth={28} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d={`M${hx} ${f1(hy - 12)}v-26`} stroke="#eaf0ff" strokeWidth={5} /><Glow x={hx} y={hy - 64} r={80} c="#ff5f8f" o={0.8} /><path d={poly(ar(8, (j) => [hx + Math.cos(j * TAU / 8) * 32, hy - 64 + Math.sin(j * TAU / 8) * 32]))} fill="#ff5f8f" /><path d={poly([[hx - 28, hy - 76], [hx - 10, hy - 94], [hx, hy - 70]])} fill="#fff" opacity={0.7} />
        <g transform={`rotate(${f1(wave(t, 1, 0.1) * 4)} 1040 620)`}><path d="M960 480L930 410M1118 480L1150 404" stroke="#4fbf62" strokeWidth={11} strokeLinecap="round" /><circle cx={930} cy={404} r={17} fill="#ffe25f" /><circle cx={1150} cy={398} r={17} fill="#ffe25f" />{fac(1040, 560, 168, 122, 12, '#d6ff8a', '#2a9460', 'h')}
          {[[960, 556, 36], [1040, 530, 44], [1122, 556, 36]].map(([x, y, r], i) => <g key={i}><ellipse cx={x} cy={y} rx={r} ry={f1(Math.max(3, r * (1 - bl)))} fill="#fff" />{bl < 0.5 && <g><circle cx={x + 8} cy={y} r={r * 0.55} fill="#2a1150" /><circle cx={x + 2} cy={y - 8} r={r * 0.2} fill="#fff" /></g>}</g>)}
          <path d="M992 618Q1040 656 1090 618Q1040 640 992 618Z" fill="#145040" stroke="#145040" strokeWidth={6} strokeLinejoin="round" /><Hat x={1046} y={452} s={1.2} r={6} w={wave(t, 2) * 3} /></g>
      </g>
    </Svg>
  );
};
