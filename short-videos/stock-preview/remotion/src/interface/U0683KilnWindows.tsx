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

const Cv: React.FC<{t: N; d: (c: CanvasRenderingContext2D, t: N) => void}> = ({t, d}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); d(c, t); });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};

/** ketuhar tembikar membakar jubin tetingkap app. */
export const U0683KilnWindows: React.FC = () => { const t = md(useT() + 0.35); const dr = hold(t, 0.12, 0.3, 0.72, 0.9), heat = 0.75 + 0.1 * wave(t, 5) + 0.06 * wave(t, 11); const Ti: React.FC<{x: N; y: N; i: N; h: N; s?: N}> = ({x, y, i, h, s = 1}) => { const c = mx(['#d9734a', '#4f9a94', '#e0ae55'][i % 3], '#ff9a3c', h * 0.75); return <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-66} y={-46} width={132} height={98} rx={10} fill="#1f0f0c" opacity={0.5} /><rect x={-66} y={-50} width={132} height={96} rx={10} fill={c} /><rect x={-66} y={-50} width={132} height={24} rx={9} fill={mx(c, '#fff0c9', 0.5)} />{ra(3, (k) => <circle key={k} cx={-52 + k * 15} cy={-38} r={4.5} fill={mx('#5a2a1c', '#fff3b0', h)} />)}<path d={i % 2 ? 'M-50 -8H-4V32H-50ZM12 -4H50M12 12H42M12 28H50' : 'M-50 -8H50V10H-50ZM-50 26H10'} fill={mx(c, '#fff0c9', 0.35)} stroke={mx(c, '#fff0c9', 0.35)} strokeWidth={6} strokeLinecap="round" /></g>; };
  return <><Sv><defs><radialGradient id="b" cx=".62" cy=".52"><stop offset="0" stopColor="#8a4a33" /><stop offset=".6" stopColor="#43261f" /><stop offset="1" stopColor="#21120f" /></radialGradient><RG id="g" c="#ff8a2a" a={0.95} m="#ffe9a0" /><LG id="in" c={['#7a1f0c', '#e8541a', '#ffb13a']} /><clipPath id="k"><path d="M980 830V470Q980 300 1180 300T1380 470V830Z" /></clipPath><pattern id="br" width="96" height="52" patternUnits="userSpaceOnUse"><rect width="96" height="52" fill="#a3573c" /><path d="M0 0H96M0 26H96M24 0V26M72 26V52" stroke="#7a3b28" strokeWidth="6" /></pattern></defs><rect width={W} height={H} fill="url(#b)" />
    <path d="M1100 210V-10H1260V210Z" fill="url(#br)" /><path d="M820 900V440Q820 180 1180 180T1540 440V900Z" fill="url(#br)" stroke="#5a2a1c" strokeWidth={14} /><path d="M940 850V470Q940 262 1180 262T1420 470V850Z" fill="#c9744f" stroke="#5a2a1c" strokeWidth={8} />{ra(15, (i) => { const a = Math.PI * (1 - i / 14); return <path key={i} d={`M${1180 + Math.cos(a) * 204} ${470 - Math.sin(a) * 172}L${1180 + Math.cos(a) * 238} ${470 - Math.sin(a) * 206}`} stroke="#7a3b28" strokeWidth={6} />; })}
    <g clipPath="url(#k)"><rect x={980} y={300} width={400} height={530} fill="url(#in)" /><circle cx={1180} cy={720} r={380} fill="url(#g)" opacity={heat} />
      {ra(13, (i) => { const x = 990 + i * 32, h = 150 + 90 * Math.abs(Math.sin(i * 1.9)) + 44 * wave(t, 6 + i % 4, i * 0.23), s = wave(t, 5 + i % 3, i * 0.31) * 16; return <path key={i} d={`M${x - 30} 840C${x - 30} ${840 - h * 0.5} ${x + s} ${840 - h * 0.6} ${x + s * 1.4} ${840 - h}C${x + s + 12} ${840 - h * 0.6} ${x + 30} ${840 - h * 0.5} ${x + 30} 840Z`} fill={['#ff6a1f', '#ffb02e', '#ffe48a'][i % 3]} opacity={0.75} />; })}
      {[470, 620, 770].map((y, r) => <g key={r}><rect x={980} y={y} width={400} height={12} fill="#3a1710" /><Ti x={1085} y={y - 48} i={r} h={heat} s={0.92} /><Ti x={1275} y={y - 48} i={r + 1} h={heat} s={0.92} /></g>)}</g>
    <g transform={`translate(1390 0) scale(${lp(1, -0.34, dr)} 1)`}><path d="M10 842V470Q10 292 -210 292T-430 470V842Z" fill="#6b3a2c" stroke="#3a1a12" strokeWidth={12} /><path d="M-60 470V820M-360 470V820M-210 320V830" stroke="#3a1a12" strokeWidth={9} />{[420, 700].map((y) => <rect key={y} x={-424} y={y} width={430} height={28} fill="#2b1712" />)}<circle cx={-210} cy={560} r={36} fill="url(#g)" opacity={1 - dr} /><circle cx={-210} cy={560} r={20} fill="#ffb13a" stroke="#2b1712" strokeWidth={9} /><rect x={-414} y={560} width={24} height={90} rx={10} fill="#c9a05a" /></g>
    <circle cx={1180} cy={650} r={700} fill="url(#g)" opacity={dr * 0.35 * heat} /><rect y={900} width={W} height={180} fill="#2e1913" /><path d="M0 900H1920" stroke="#5a2a1c" strokeWidth={10} /><ellipse cx={1180} cy={930} rx={420} ry={34} fill="#ff8a2a" opacity={dr * 0.28} />
    <g transform="translate(330 900)"><rect x={-230} y={-210} width={480} height={18} fill="#7a4a2f" /><path d="M-210 -192V0M230 -192V0" stroke="#7a4a2f" strokeWidth={20} /><rect x={-230} y={-70} width={480} height={16} fill="#7a4a2f" /><Ti x={-130} y={-256} i={0} h={0} /><Ti x={20} y={-256} i={1} h={0} /><Ti x={166} y={-256} i={2} h={0} />{[-140, 0, 140].map((x, i) => <path key={x} d={`M${x - 36} -72Q${x - 56} -130 ${x - 20} -152H${x + 20}Q${x + 56} -130 ${x + 36} -72Z`} fill={['#4f9a94', '#e0ae55', '#d9734a'][i]} />)}</g></Sv>
    <Cv t={t} d={(c, t) => { const r = mulberry32(9); for (let i = 0; i < 90; i++) { const p = md(r() + t * (1 + Math.floor(r() * 3))), x = 1180 + (r() - 0.5) * 300 * (1 + p) + wave(t, 2, r()) * 40, y = 780 - p * 760; c.globalAlpha = Math.sin(Math.PI * p) * (0.25 + dr * 0.75); c.fillStyle = r() > 0.5 ? '#ffc86a' : '#ff8a3a'; c.beginPath(); c.arc(x, y, 2.5 + r() * 3, 0, TAU); c.fill(); } }} /><Gr a={0.13} s={2.2} n={34000} /></>; };
