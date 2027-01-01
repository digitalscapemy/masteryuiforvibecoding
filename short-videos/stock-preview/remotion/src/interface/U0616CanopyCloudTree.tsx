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
const mx = (a: string, b: string, k: N) => { const p = (s: string, i: N) => parseInt(s.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lp(p(a, i), p(b, i), cl(k))).toString(16).padStart(2, '0')).join(''); };
const pg = (p: N[][], close = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (close ? 'Z' : '');
const Sv: React.FC<{bg?: string; children?: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const LG: React.FC<{id: string; c: string[]; h?: boolean; o?: N[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const RG: React.FC<{id: string; c: string; a?: N; m?: string}> = ({id, c, a = 1, m}) => <radialGradient id={id}><stop offset="0" stopColor={m ?? c} stopOpacity={a} /><stop offset=".45" stopColor={c} stopOpacity={a * 0.4} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient>;

/** Garis luar awan: n bonggol atas elips w x h, tapak rata di y=0. */
const cd = (w: N, h: N, n: N, sd = 1) => { const r = mulberry32(sd), p = ra(n + 1, (i) => { const a = Math.PI * (1 - i / n), k = 0.86 + r() * 0.28; return [Math.cos(a) * w / 2, -Math.pow(Math.max(0, Math.sin(a)), 0.8) * h * (i % n ? k : 1)]; }); p[0][1] = p[n][1] = 0;
  return `M${p[0][0]} 0` + p.slice(1).map((q, i) => { const l = Math.hypot(q[0] - p[i][0], q[1] - p[i][1]) * 0.56; return `A${l} ${l} 0 0 1 ${q[0]} ${q[1]}`; }).join('') + 'Z'; };

const Fo: React.FC<{x?: N; y?: N; s?: N; a?: N; c?: string; b?: string; st?: string; sw?: N}> = ({x = 0, y = 0, s = 1, a = 0, c = '#ffc145', b = '#e09a1f', st, sw = 4}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={st} strokeWidth={st ? sw : 0} strokeLinejoin="round"><path d="M-50 32V-34a7 7 0 0 1 7 -7H-14l11 12H43a7 7 0 0 1 7 7V32Z" fill={b} /><rect x={-40} y={-30} width={80} height={44} rx={3} fill="#fff" /><path d="M-50 -12H50V33a7 7 0 0 1 -7 7H-43a7 7 0 0 1 -7 -7Z" fill={c} /></g>;
/** Rak pelayan hadapan w x h dari kiri atas; lampu berkelip ikut t. */
const Rk: React.FC<{x?: N; y?: N; w?: N; h?: N; n?: N; t: N; c?: string; u?: string; l?: string[]; st?: string; sw?: N}> = ({x = 0, y = 0, w = 150, h = 240, n = 5, t, c = '#2b3358', u = '#3f4a7d', l = ['#5ef2b0', '#ffd166'], st, sw = 4}) => { const k = (h - 16) / n; return <g transform={`translate(${x} ${y})`}><rect width={w} height={h} rx={10} fill={c} stroke={st} strokeWidth={st ? sw : 0} />{ra(n, (i) => <g key={i}><rect x={9} y={10 + i * k} width={w - 18} height={k - 6} rx={5} fill={u} />{ra(3, (j) => <circle key={j} cx={w - 24 - j * k * 0.42} cy={7 + (i + 0.5) * k} r={k * 0.11} fill={l[(i + j) % l.length]} opacity={0.35 + 0.65 * (wave(t, 3 + ((i * 2 + j) % 4), i * 0.31 + j * 0.17) > 0 ? 1 : 0.15)} />)}<path d={`M${20} ${7 + (i + 0.5) * k}h${w * 0.36}`} stroke={c} strokeWidth={k * 0.14} strokeLinecap="round" strokeDasharray={`${k * 0.02} ${k * 0.24}`} /></g>)}</g>; };
/** Komputer riba hadapan, tapak di y=0. */
const Lt: React.FC<{x?: N; y?: N; s?: N; c?: string; k?: string; e?: string; children?: React.ReactNode}> = ({x = 0, y = 0, s = 1, c = '#3a4268', k = '#c9d2ea', e = '#eef3ff', children}) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-170} y={-230} width={340} height={218} rx={16} fill={c} /><rect x={-156} y={-216} width={312} height={190} rx={6} fill={e} />{children}<path d="M-215 -12H215L226 6a12 12 0 0 1 -10 12H-216a12 12 0 0 1 -10 -12Z" fill={k} /><path d="M-36 -12h72l-6 10h-60Z" fill={c} opacity={0.5} /></g>;

const Cv: React.FC<{t: N; d: (c: CanvasRenderingContext2D, t: N) => void}> = ({t, d}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); d(c, t); });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};

/** pokok besar bermahkotakan awan dengan pondok pelayan. */
export const U0616CanopyCloudTree: React.FC = () => { const t = useT(); const sw = wave(t, 2) * 12;
  return <><Sv><defs><LG id="s" c={['#2d2b63', '#7a4f93', '#e59aa0', '#ffd9a8']} /><LG id="h" c={['#4f7f5a', '#1e3f3d']} /><LG id="k" c={['#8a5a44', '#4a2c33']} h /><RG id="g" c="#ffdf8a" /></defs><rect width={W} height={H} fill="url(#s)" />{ra(60, (i) => <circle key={i} cx={i * 173 % 1920} cy={i * 97 % 520} r={1.6 + i % 3} fill="#fff" opacity={0.3 + 0.6 * (0.5 + 0.5 * wave(t, 1 + i % 3, i * 0.17))} />)}<circle cx={360} cy={300} r={70} fill="#ffe9c9" /><circle cx={392} cy={284} r={62} fill="#5a4584" />
    <path d="M0 830Q300 700 620 800T1300 760T1920 820V1080H0Z" fill="#5d5a8a" opacity={0.7} /><path d="M0 950Q500 800 1100 850T1920 900V1080H0Z" fill="url(#h)" />
    <path d="M1160 880C1220 800 1215 640 1180 470L1290 450C1290 640 1330 800 1420 890Q1290 850 1160 880Z" fill="url(#k)" /><path d="M1215 640C1130 600 1060 560 1010 480L1040 470C1090 540 1160 570 1214 580ZM1290 600C1400 560 1450 500 1480 430L1510 440C1480 540 1400 620 1292 660Z" fill="#6b4340" />{ra(6, (i) => <path key={i} d={`M${1225 + i * 13} 840Q${1215 + i * 14} 700 ${1208 + i * 12} 520`} stroke="#3a2230" strokeWidth={4} fill="none" opacity={0.45} />)}</Sv>
    <Cv t={t} d={(c, t) => { const r = mulberry32(15), L = [[960, 400, 170], [1120, 300, 200], [1330, 260, 220], [1520, 370, 180], [1240, 400, 200], [1400, 420, 160]]; const A: N[][] = []; for (const [x, y, q] of L) for (let i = 0; i < 90; i++) { const a = r() * TAU, d = Math.sqrt(r()) * q; A.push([x + Math.cos(a) * d * 1.15, y + Math.sin(a) * d * 0.72, 30 + r() * 46, r()]); } A.sort((a, b) => b[1] - a[1]); for (const [x, y, R, p] of A) { c.globalAlpha = 0.5; c.fillStyle = mx('#ffffff', '#a98cc9', cl((y - 170) / 330 + p * 0.14 - 0.1)); c.beginPath(); c.arc(x + wave(t, 1, p) * 9, y + wave(t, 1, p + 0.3) * 6, R, 0, TAU); c.fill(); }
      for (let i = 0; i < 26; i++) { const p = md(r() + t), x = 900 + r() * 700 - p * 260 + wave(t, 3, r()) * 20; c.globalAlpha = Math.sin(Math.PI * p) * 0.9; c.fillStyle = '#fff4e0'; c.beginPath(); c.arc(x, 480 + p * 430, 5, 0, TAU); c.fill(); } }} />
    <Sv><path d="M1060 640H1460L1440 664H1080Z" fill="#a8704c" /><path d="M1090 664L1200 760M1430 664L1320 760" stroke="#6b4340" strokeWidth={14} /><path d="M1150 480L1260 410L1370 480Z" fill="#c75b5b" /><rect x={1166} y={478} width={190} height={164} fill="#f0c98f" /><circle cx={1260} cy={560} r={230} fill="url(#g)" opacity={0.35 + 0.08 * wave(t, 2)} /><g transform="translate(1186 494)"><Rk w={84} h={148} n={5} t={t} c="#3b3566" u="#564f92" /></g><rect x={1284} y={520} width={54} height={60} rx={27} fill="#fff0b3" stroke="#8a5a44" strokeWidth={6} /><path d="M1080 640V604M1120 640V604M1400 640V604M1440 640V604M1070 606H1150M1376 606H1450" stroke="#8a5a44" strokeWidth={8} />
      <path d="M1108 664V900M1140 664V900" stroke="#d9b184" strokeWidth={6} />{ra(8, (i) => <path key={i} d={`M1108 ${690 + i * 28}h32`} stroke="#d9b184" strokeWidth={7} />)}
      <g transform={`rotate(${sw} 1486 520)`}><path d="M1462 520V800M1510 520V800" stroke="#e8d2ab" strokeWidth={4} /><rect x={1446} y={796} width={80} height={14} rx={6} fill="#a8704c" /><Fo x={1486} y={768} s={0.68} /></g>
      {ra(30, (i) => <path key={i} d={`M${i * 66} 1085q${8 + wave(t, 2, i * 0.1) * 10} -40 ${14 + wave(t, 2, i * 0.1) * 18} ${-70 - i * 31 % 40}`} stroke={i % 2 ? '#183634' : '#2f5a48'} strokeWidth={9} fill="none" strokeLinecap="round" />)}</Sv></>; };
