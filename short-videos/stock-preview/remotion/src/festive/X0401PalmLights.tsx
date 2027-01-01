import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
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
const Glow: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'g' + c.slice(1)}><stop offset="0" stopColor={c} stopOpacity="0.95" /><stop offset="0.18" stopColor={c} stopOpacity="0.55" /><stop offset="0.5" stopColor={c} stopOpacity="0.16" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#g${c.slice(1)})`} /></g>;
const Ball: React.FC<{x: number; y: number; r: number; c: string; ry?: number}> = ({x, y, r, c, ry}) => <g>{[c, 'url(#sh)', 'url(#hi)'].map((f) => <ellipse key={f} cx={x} cy={y} rx={r} ry={ry ?? r} fill={f} />)}</g>;
const Shade: React.FC<{x: number; y: number; w: number; h: number; o?: number}> = ({x, y, w, h, o = 1}) => <ellipse cx={x} cy={y} rx={w} ry={h} fill="url(#sd)" opacity={o} />;
const Stars: React.FC<{t: number; n: number; seed: number; h?: number; c?: string; r?: number}> = ({t, n, seed, h = H, c = '#fff', r = 2.4}) => <g fill={c}>{rng(seed, n, (q, i) => { const x = q() * W, y = q() * h, s = q(), p = q(); return <circle key={i} cx={f1(x)} cy={f1(y)} r={f1(r * (0.35 + 0.65 * s * s))} opacity={Math.round((0.35 + 0.6 * (0.5 + 0.5 * wave(t, 1 + Math.floor(p * 4), p))) * 100) / 100} />; })}</g>;
const T: React.FC<{x?: number; y?: number; s?: number | string; r?: number; o?: number; children?: React.ReactNode}> = ({x = 0, y = 0, s, r, o, children}) => <g transform={`translate(${f1(x)} ${f1(y)})${r ? ` rotate(${Math.round(r * 100) / 100})` : ''}${s !== undefined ? ` scale(${s})` : ''}`} opacity={o}>{children}</g>;

const COL = ['#ff4d5e', '#ffd23f', '#3ee08f', '#4cc9ff', '#ff8be0'];
const trunk = (k: number, sw: number) => [1290 + 210 * k * k - 40 * k + sw * k * k, 1010 - 690 * k];
const Palm: React.FC<{t: number}> = ({t}) => {
  const sw = wave(t, 1) * 14, top = trunk(1, sw);
  const L = ar(30, (i) => trunk(i / 29, sw)), w = (i: number) => lerp(36, 17, i / 29) + (i < 3 ? (3 - i) * 9 : 0);
  return (
    <g>
      <path d={sm([...L.map((p, i) => [p[0] - w(i), p[1]]), ...[...L].map((p, i) => [p[0] + w(i), p[1]]).reverse()], true)} fill="url(#tr)" />
      {L.slice(1).map((p, i) => <path key={i} d={`M${f1(p[0] - w(i + 1))} ${f1(p[1])}Q${f1(p[0])} ${f1(p[1] + 13)} ${f1(p[0] + w(i + 1))} ${f1(p[1] - 3)}`} stroke="#2a1630" strokeWidth={3.5} fill="none" opacity={0.55} />)}
      {ar(13, (j) => {
        const a = (-205 + j * 19.2 + (j === 6 ? 24 : 0)) * (Math.PI / 180), len = 330 + 60 * Math.sin(j * 2.3), dr = 210 + 70 * Math.cos(j * 1.7), b = wave(t, 2, j * 0.13) * 13 + wave(t, 1, j * 0.07) * 9, front = j % 2;
        const q = (k: number) => [top[0] + Math.cos(a) * len * k, top[1] + Math.sin(a) * len * k * 0.85 + dr * k * k + b * k * k];
        return <g key={j}>{ar(17, (i) => { const k = 0.08 + (i / 17) * 0.92, p = q(k), n = q(k + 0.02), d = Math.atan2(n[1] - p[1], n[0] - p[0]), l = 105 * Math.sin(Math.PI * (0.16 + k * 0.78)); return [1, -1].map((s) => { const e = d + s * (1.02 - k * 0.45); return <path key={i + '' + s} d={`M${f1(p[0])} ${f1(p[1])}Q${f1(p[0] + Math.cos(e) * l * 0.6)} ${f1(p[1] + Math.sin(e) * l * 0.5)} ${f1(p[0] + Math.cos(e) * l)} ${f1(p[1] + Math.sin(e) * l + 24)}L${f1(n[0])} ${f1(n[1])}Z`} fill={front ? (s > 0 ? '#1d4a4a' : '#2c6a58') : (s > 0 ? '#172f43' : '#1e4450')} />; }); })}<path d={sm(ar(7, (i) => q(i / 6)))} stroke={front ? '#5c8a5a' : '#2d5560'} strokeWidth={5} fill="none" strokeLinecap="round" /></g>;
      })}
      {[[-26, 22], [8, 34], [34, 16]].map(([x, y], i) => <Ball key={i} x={top[0] + x} y={top[1] + y} r={25} c="#7a4a2c" />)}
      {ar(46, (i) => { const k = 0.05 + (i / 46) * 0.88, p = trunk(k, sw), s = Math.sin(i * 1.05), c = COL[i % 5], on = 0.35 + 0.65 * Math.max(0, wave(t, 5, -i / 10)); const x = p[0] + s * w(Math.round(k * 29)) * 0.96, y = p[1] + Math.cos(i * 1.05) * 7; return <g key={i}><Glow x={x} y={y} r={52} c={c} o={on} /><ellipse cx={f1(x)} cy={f1(y)} rx={7} ry={9} fill={mix(c, '#ffffff', on * 0.7)} /></g>; })}
    </g>
  );
};
export const X0401PalmLights: React.FC = () => {
  const t = useT();
  return (
    <Svg>
      <defs>
        <Lg id="sk" s={[[0, '#1b1446'], [0.35, '#5a2a7a'], [0.62, '#d5527c'], [0.82, '#ff9a5c'], [1, '#ffd58a']]} />
        <Lg id="se" s={[[0, '#e98a6e'], [0.12, '#a5487c'], [0.6, '#3b2468'], [1, '#2a1d57']]} /><Lg id="sa" s={[[0, '#6b3f63'], [1, '#2a1838']]} />
        <Lg id="tr" a={[0, 0, 1, 0]} s={[[0, '#c97c56'], [0.4, '#7d4a4a'], [1, '#33203f']]} />
      </defs>
      <rect width={W} height={700} fill="url(#sk)" /><Stars t={t} n={70} seed={4} h={330} />
      <Glow x={700} y={690} r={620} c="#ffcf7a" ry={430} /><circle cx={700} cy={664} r={82} fill="#fff0c2" />
      {[[240, 470, 1.3], [1000, 400, 0.9], [1620, 520, 1.5], [620, 300, 0.8]].map(([x, y, s], i) => <T key={i} x={x + wave(t, 1, i * 0.3) * 22} y={y} s={s} o={0.55}><path d="M-210 14C-160 -14 -120 -8 -90 -20C-40 -44 20 -36 52 -16C100 -26 170 -10 220 14C120 24 -120 24 -210 14Z" fill={i % 2 ? '#ffb38a' : '#f0789a'} /></T>)}
      <path d="M0 700L0 668C60 640 130 622 190 634C250 610 300 640 360 655C420 670 470 690 500 700Z" fill="#6b2f6e" />
      <rect y={690} width={W} height={400} fill="url(#se)" />
      {rng(8, 90, (r, i) => { const y = 700 + r() ** 1.6 * 250, k = (y - 690) / 260, near = Math.exp(-(((r() - 0.5) * 2) ** 2)), x = 700 + (r() - 0.5) * (160 + k * 1500), w = (20 + 90 * k) * (0.5 + r()); return <ellipse key={i} cx={f1(x + wave(t, 1, r()) * 20)} cy={f1(y)} rx={f1(w * (0.75 + 0.25 * wave(t, 2, r())))} ry={f1(1.2 + k * 3.4)} fill={near > 0.7 ? '#ffd79a' : '#f58fa0'} opacity={0.5} />; })}
      {[0, 1].map((j) => { const k = mod(t * 2 + j / 2), y = 890 + 62 * Math.sin(Math.PI * k) ; const pts = ar(13, (i) => [i * 165 - 30, y + Math.sin(i * 1.3 + j * 2) * 15 + i * 2.4 - 10]); return <g key={j} opacity={Math.sin(Math.PI * k)}><path d={sm(pts) + 'L2000 860L-40 860Z'} fill="#57357d" opacity={0.6} /><path d={sm(pts)} stroke="#ffe6dc" strokeWidth={9} fill="none" strokeLinecap="round" /><path d={sm(pts.map((p) => [p[0], p[1] - 17]))} stroke="#ffc6c9" strokeWidth={4} fill="none" strokeDasharray="60 26 14 30" /></g>; })}
      <path d="M0 1000C300 950 640 985 980 965C1300 945 1660 960 1920 930L1920 1080L0 1080Z" fill="url(#sa)" />
      {rng(3, 120, (r, i) => <ellipse key={i} cx={f1(r() * W)} cy={f1(1000 + r() * 78)} rx={f1(3 + r() * 8)} ry={2} fill={r() > 0.5 ? '#9c6278' : '#1e122c'} opacity={0.6} />)}
      <Shade x={1320} y={1015} w={210} h={26} /><Palm t={t} />
      <T x={1120} y={1012} r={-8}><path d={star(0, 0, 44, 5, 0.5)} fill="#f4a04e" stroke="#c96a3a" strokeWidth={4} strokeLinejoin="round" /></T>
      {[1390, 1470].map((x, i) => <g key={x}><Shade x={x} y={1020} w={80} h={14} /><rect x={x - 42} y={940 + i * 16} width={84} height={82 - i * 16} rx={4} fill={['#d23a55', '#2d9c83'][i]} /><rect x={x + 8} y={940 + i * 16} width={34} height={82 - i * 16} fill="#000" opacity={0.2} /><rect x={x - 8} y={940 + i * 16} width={16} height={82 - i * 16} fill="#ffe2a0" /><path d={`M${x} ${940 + i * 16}C${x - 50} ${905 + i * 16} ${x - 36} ${890 + i * 16} ${x} ${938 + i * 16}C${x + 36} ${890 + i * 16} ${x + 50} ${905 + i * 16} ${x} ${940 + i * 16}Z`} fill="#ffe2a0" /></g>)}
    </Svg>
  );
};
