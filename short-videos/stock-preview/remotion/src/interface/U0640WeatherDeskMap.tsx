import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

type N = number;
const cl = (x: N, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const es = (x: N) => { const k = cl(x); return k * k * (3 - 2 * k); };
const md = (x: N, m = 1) => ((x % m) + m) % m;
const lp = (a: N, b: N, k: N) => a + (b - a) * k;
const ra = <T,>(n: N, f: (i: N) => T) => Array.from({length: n}, (_, i) => f(i));
/** 0..1 licin antara fasa a dan b; hold = naik a-b, turun c-d. */
const seg = (t: N, a: N, b: N) => es((t - a) / (b - a));
const hold = (t: N, a: N, b: N, c: N, d: N) => seg(t, a, b) - seg(t, c, d);
const mx = (a: string, b: string, k: N) => { const p = (s: string, i: N) => parseInt(s.length < 6 ? s[i + 1] + s[i + 1] : s.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lp(p(a, i), p(b, i), cl(k))).toString(16).padStart(2, '0')).join(''); };
const pg = (p: N[][], close = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (close ? 'Z' : '');
const Sv: React.FC<{bg?: string; children?: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const LG: React.FC<{id: string; c: string[]; h?: boolean; o?: N[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const RG: React.FC<{id: string; c: string; a?: N; m?: string}> = ({id, c, a = 1, m}) => <radialGradient id={id}><stop offset="0" stopColor={m ?? c} stopOpacity={a} /><stop offset=".45" stopColor={c} stopOpacity={a * 0.4} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient>;

/** Tekstur bintik pegun, dilukis sekali. */
const Gr: React.FC<{a?: N; n?: N; c?: string[]; s?: N}> = ({a = 0.07, n = 26000, c = ['#000', '#fff'], s = 1.6}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const g = ref.current!.getContext('2d')!, r = mulberry32(9); g.clearRect(0, 0, W, H); for (let i = 0; i < n; i++) { g.fillStyle = c[i % c.length]; g.globalAlpha = a * (0.4 + r()); const k = s * (0.5 + r()); g.fillRect(r() * W, r() * H, k, k); } }, []);
  return <canvas ref={ref} width={W} height={H} style={{position: 'absolute', inset: 0}} />;
};

/** Garis luar awan: n bonggol atas elips w x h, tapak rata di y=0. */
const cd = (w: N, h: N, n: N, sd = 1) => { const r = mulberry32(sd), p = ra(n + 1, (i) => { const a = Math.PI * (1 - i / n), k = 0.86 + r() * 0.28; return [Math.cos(a) * w / 2, -Math.pow(Math.max(0, Math.sin(a)), 0.8) * h * (i % n ? k : 1)]; }); p[0][1] = p[n][1] = 0;
  return `M${p[0][0]} 0` + p.slice(1).map((q, i) => { const l = Math.hypot(q[0] - p[i][0], q[1] - p[i][1]) * 0.56; return `A${l} ${l} 0 0 1 ${q[0]} ${q[1]}`; }).join('') + 'Z'; };

/** peta cuaca dengan awan data bergerak antara nod. */
export const U0640WeatherDeskMap: React.FC = () => { const t = useT(); const N0 = [[430, 360], [760, 640], [1120, 330], [1470, 560], [1180, 800], [420, 800]]; const E = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 1], [5, 1]]; const land = 'M180 420C200 260 420 190 560 250S800 220 900 200S1180 130 1300 210S1620 250 1700 400S1740 640 1640 740S1380 940 1200 920S900 980 760 900S420 960 280 880S140 600 180 420Z';
  return <><Sv bg="#cfe3ea"><defs><clipPath id="l"><path d={land} /></clipPath><pattern id="g" width="80" height="80" patternUnits="userSpaceOnUse"><path d="M80 0H0V80" fill="none" stroke="#a9c9d4" strokeWidth="2.5" /></pattern></defs><rect width={W} height={H} fill="url(#g)" /><path d={land} fill="#9fbfca" transform="translate(10 18)" /><path d={land} fill="#f7efd9" stroke="#3a5a78" strokeWidth={6} />
    <g clipPath="url(#l)" fill="none"><path d="M180 300Q600 460 560 1000M1000 100Q900 500 1300 620T1700 900M560 560Q900 420 1300 620" stroke="#cdbf9b" strokeWidth={5} strokeDasharray="4 12" strokeLinecap="round" />{ra(9, (i) => { const q = (i + md(t * 2)) / 9; return <ellipse key={i} cx={620} cy={470} rx={60 + q * 620} ry={44 + q * 470} stroke="#4a86c9" strokeWidth={4} opacity={Math.sin(Math.PI * q) * 0.65} transform="rotate(-18 620 470)" />; })}{ra(8, (i) => { const q = 1 - (i + md(t * 2)) / 8; return <ellipse key={i} cx={1420} cy={720} rx={40 + q * 420} ry={34 + q * 330} stroke="#df5b45" strokeWidth={4} opacity={Math.sin(Math.PI * q) * 0.6} transform="rotate(14 1420 720)" />; })}</g>
    {(() => { const p = (i: N) => [560 + i * 70, 300 + Math.sin(i * 0.55) * 60 + i * 16 + wave(t, 1, i * 0.05) * 10]; return <g><path d={'M' + ra(13, (i) => p(i).join(' ')).join('L')} stroke="#4a86c9" strokeWidth={9} fill="none" strokeLinejoin="round" />{ra(12, (i) => { const a = p(i), b = p(i + 1), an = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI; return <path key={i} d={i % 2 ? 'M-20 0A20 20 0 0 1 20 0Z' : 'M-20 0L0 -30L20 0Z'} fill={i % 2 ? '#df5b45' : '#4a86c9'} transform={`translate(${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2}) rotate(${an + 180})`} />; })}</g>; })()}
    {E.map(([a, b], i) => <path key={i} d={`M${N0[a].join(' ')}L${N0[b].join(' ')}`} stroke="#23395b" strokeWidth={6} strokeDasharray="16 14" strokeDashoffset={-30 * 5 * t} opacity={0.75} />)}
    {N0.map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><circle r={44 + 26 * md(t * 2 + i / 6)} fill="none" stroke="#23395b" strokeWidth={4} opacity={1 - md(t * 2 + i / 6)} /><circle r={40} fill="#23395b" />{[-15, 0, 15].map((k) => <g key={k}><rect x={-22} y={k - 5.5} width={44} height={11} rx={3} fill="#f7efd9" /><circle cx={15} cy={k} r={3} fill={k ? '#df5b45' : '#4a86c9'} /></g>)}</g>)}
    {ra(5, (i) => { const x = md(i * 0.2 + t) * 2400 - 260, y = 270 + (i * 0.618 % 1) * 560 + wave(t, 1, i * 0.2) * 16; return <g key={i} transform={`translate(${x} ${y}) scale(${0.85 + (i % 3) * 0.2})`}><path d={cd(230, 104, 5, i + 4)} fill="#23395b" opacity={0.2} transform="translate(16 44)" /><path d={cd(230, 104, 5, i + 4)} fill="#fff" stroke="#23395b" strokeWidth={6} />{ra(3, (k) => <path key={k} d={`M${-50 + k * 50} ${14 + md(t * 6 + k * 0.3) * 14}l-7 18`} stroke="#4a86c9" strokeWidth={7} strokeLinecap="round" />)}</g>; })}
    <g transform="translate(1740 190)"><g transform={`rotate(${t * 45})`}>{ra(8, (i) => <path key={i} d="M-12 -66L0 -100L12 -66Z" fill="#f2b233" transform={`rotate(${i * 45})`} />)}</g><circle r={56} fill="#f2b233" stroke="#23395b" strokeWidth={6} /></g>
  </Sv><Gr a={0.08} /></>; };
