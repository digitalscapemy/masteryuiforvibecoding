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

const Cv: React.FC<{t: N; d: (c: CanvasRenderingContext2D, t: N) => void}> = ({t, d}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); d(c, t); });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};

const Fo: React.FC<{x?: N; y?: N; s?: N; a?: N; c?: string; b?: string; st?: string; sw?: N}> = ({x = 0, y = 0, s = 1, a = 0, c = '#ffc145', b = '#e09a1f', st, sw = 4}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={st} strokeWidth={st ? sw : 0} strokeLinejoin="round"><path d="M-50 32V-34a7 7 0 0 1 7 -7H-14l11 12H43a7 7 0 0 1 7 7V32Z" fill={b} /><rect x={-40} y={-30} width={80} height={44} rx={3} fill="#fff" /><path d="M-50 -12H50V33a7 7 0 0 1 -7 7H-43a7 7 0 0 1 -7 -7Z" fill={c} /></g>;
/** Rak pelayan hadapan w x h dari kiri atas; lampu berkelip ikut t. */
const Rk: React.FC<{x?: N; y?: N; w?: N; h?: N; n?: N; t: N; c?: string; u?: string; l?: string[]; st?: string; sw?: N}> = ({x = 0, y = 0, w = 150, h = 240, n = 5, t, c = '#2b3358', u = '#3f4a7d', l = ['#5ef2b0', '#ffd166'], st, sw = 4}) => { const k = (h - 16) / n; return <g transform={`translate(${x} ${y})`}><rect width={w} height={h} rx={10} fill={c} stroke={st} strokeWidth={st ? sw : 0} />{ra(n, (i) => <g key={i}><rect x={9} y={10 + i * k} width={w - 18} height={k - 6} rx={5} fill={u} />{ra(3, (j) => <circle key={j} cx={w - 24 - j * k * 0.42} cy={7 + (i + 0.5) * k} r={k * 0.11} fill={l[(i + j) % l.length]} opacity={0.35 + 0.65 * (wave(t, 3 + ((i * 2 + j) % 4), i * 0.31 + j * 0.17) > 0 ? 1 : 0.15)} />)}<path d={`M${20} ${7 + (i + 0.5) * k}h${w * 0.36}`} stroke={c} strokeWidth={k * 0.14} strokeLinecap="round" strokeDasharray={`${k * 0.02} ${k * 0.24}`} /></g>)}</g>; };
/** Komputer riba hadapan, tapak di y=0. */
const Lt: React.FC<{x?: N; y?: N; s?: N; c?: string; k?: string; e?: string; children?: React.ReactNode}> = ({x = 0, y = 0, s = 1, c = '#3a4268', k = '#c9d2ea', e = '#eef3ff', children}) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-170} y={-230} width={340} height={218} rx={16} fill={c} /><rect x={-156} y={-216} width={312} height={190} rx={6} fill={e} />{children}<path d="M-215 -12H215L226 6a12 12 0 0 1 -10 12H-216a12 12 0 0 1 -10 -12Z" fill={k} /><path d="M-36 -12h72l-6 10h-60Z" fill={c} opacity={0.5} /></g>;

/** pelembap udara meniup kabus menjadi awan di atas pelayan mini. */
export const U0636CloudHumidifier: React.FC = () => { const t = useT(); return <><Sv><defs><LG id="s" c={['#0c2530', '#13404a', '#0e2c36']} /><LG id="b" c={['#8ea7ad', '#ffffff', '#dfe9ea', '#7f999f']} h o={[0, 0.3, 0.65, 1]} /><LG id="d" c={['#24505a', '#0a1f27']} /><RG id="g" c="#43e0d0" a={0.65} /></defs><rect width={W} height={H} fill="url(#s)" /><circle cx={700} cy={420} r={700} fill="url(#g)" opacity={0.55} /><rect y={850} width={W} height={230} fill="url(#d)" /><rect y={850} width={W} height={4} fill="#5fb9b6" opacity={0.6} /><ellipse cx={420} cy={905} rx={220} ry={28} fill="#04110f" opacity={0.6} /><ellipse cx={980} cy={905} rx={220} ry={28} fill="#04110f" opacity={0.6} /></Sv>
    <Sv><path d="M320 900C290 900 282 870 286 820C296 690 330 620 360 560Q380 524 420 524T480 560C510 620 544 690 554 820C558 870 550 900 520 900Z" fill="url(#b)" /><path d="M288 800H552" stroke="#8ea7ad" strokeWidth={4} /><ellipse cx={420} cy={532} rx={36} ry={10} fill="#1a3b43" /><rect x={384} y={826} width={72} height={18} rx={9} fill="#43e0d0" opacity={0.7 + 0.3 * wave(t, 2)} /><path d="M330 760C336 690 356 630 376 590" stroke="#fff" strokeWidth={12} strokeLinecap="round" fill="none" opacity={0.9} /><g transform="translate(890 640)"><Rk w={180} h={262} n={6} t={t} c="#0a1c22" u="#1d4651" l={['#43e0d0', '#d6fff6', '#ffbf66']} /></g></Sv>
    <Cv t={t} d={(c, t) => { const r = mulberry32(7); for (let i = 0; i < 300; i++) { const p = md(r() + t * 2), o = r() - 0.5, x = lp(420, 860, es(p * 1.05)) + Math.sin(TAU * (t * 2 + p * 1.5 + r() * 0.2)) * 36 * p + o * 110 * p, y = 528 - Math.sin(p * Math.PI * 0.62) * 300 + p * 60 + o * 60 * p, R = 9 + p * 62; const g = c.createRadialGradient(x, y, 0, x, y, R); g.addColorStop(0, 'rgba(225,250,248,.34)'); g.addColorStop(1, 'rgba(225,250,248,0)'); c.globalAlpha = Math.sin(Math.PI * Math.min(1, p * 1.02)) * 0.7; c.fillStyle = g; c.fillRect(x - R, y - R, R * 2, R * 2); }
      for (let i = 0; i < 240; i++) { const a = r() * TAU, q = Math.sqrt(r()), x = 980 + Math.cos(a) * q * 300 + wave(t, 1, r()) * 18, yy = Math.sin(a), y = 400 + (yy > 0 ? yy * 60 : yy * 150 * (1 - 0.45 * Math.abs(Math.cos(a) * q))) * q + wave(t, 1, r()) * 9, R = 50 + r() * 60; const g = c.createRadialGradient(x - R * 0.2, y - R * 0.25, 0, x, y, R), w = cl((470 - y) / 220); g.addColorStop(0, mx('#8fc4c8', '#ffffff', w)); g.addColorStop(1, mx('#8fc4c8', '#ffffff', w) + '00'); c.globalAlpha = 0.34; c.fillStyle = g; c.fillRect(x - R, y - R, R * 2, R * 2); }
      for (let i = 0; i < 24; i++) { const p = md(r() + t * 2); c.globalAlpha = Math.sin(Math.PI * p) * 0.8; c.fillStyle = '#8ffcf0'; c.fillRect(800 + r() * 360, 480 + p * 150, 4, 14); } }} /></>; };
