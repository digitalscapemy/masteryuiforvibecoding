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

const Fo: React.FC<{x?: N; y?: N; s?: N; a?: N; c?: string; b?: string; st?: string; sw?: N}> = ({x = 0, y = 0, s = 1, a = 0, c = '#ffc145', b = '#e09a1f', st, sw = 4}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={st} strokeWidth={st ? sw : 0} strokeLinejoin="round"><path d="M-50 32V-34a7 7 0 0 1 7 -7H-14l11 12H43a7 7 0 0 1 7 7V32Z" fill={b} /><rect x={-40} y={-30} width={80} height={44} rx={3} fill="#fff" /><path d="M-50 -12H50V33a7 7 0 0 1 -7 7H-43a7 7 0 0 1 -7 -7Z" fill={c} /></g>;
/** Rak pelayan hadapan w x h dari kiri atas; lampu berkelip ikut t. */
const Rk: React.FC<{x?: N; y?: N; w?: N; h?: N; n?: N; t: N; c?: string; u?: string; l?: string[]; st?: string; sw?: N}> = ({x = 0, y = 0, w = 150, h = 240, n = 5, t, c = '#2b3358', u = '#3f4a7d', l = ['#5ef2b0', '#ffd166'], st, sw = 4}) => { const k = (h - 16) / n; return <g transform={`translate(${x} ${y})`}><rect width={w} height={h} rx={10} fill={c} stroke={st} strokeWidth={st ? sw : 0} />{ra(n, (i) => <g key={i}><rect x={9} y={10 + i * k} width={w - 18} height={k - 6} rx={5} fill={u} />{ra(3, (j) => <circle key={j} cx={w - 24 - j * k * 0.42} cy={7 + (i + 0.5) * k} r={k * 0.11} fill={l[(i + j) % l.length]} opacity={0.35 + 0.65 * (wave(t, 3 + ((i * 2 + j) % 4), i * 0.31 + j * 0.17) > 0 ? 1 : 0.15)} />)}<path d={`M${20} ${7 + (i + 0.5) * k}h${w * 0.36}`} stroke={c} strokeWidth={k * 0.14} strokeLinecap="round" strokeDasharray={`${k * 0.02} ${k * 0.24}`} /></g>)}</g>; };
/** Komputer riba hadapan, tapak di y=0. */
const Lt: React.FC<{x?: N; y?: N; s?: N; c?: string; k?: string; e?: string; children?: React.ReactNode}> = ({x = 0, y = 0, s = 1, c = '#3a4268', k = '#c9d2ea', e = '#eef3ff', children}) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-170} y={-230} width={340} height={218} rx={16} fill={c} /><rect x={-156} y={-216} width={312} height={190} rx={6} fill={e} />{children}<path d="M-215 -12H215L226 6a12 12 0 0 1 -10 12H-216a12 12 0 0 1 -10 -12Z" fill={k} /><path d="M-36 -12h72l-6 10h-60Z" fill={c} opacity={0.5} /></g>;

/** teko yang wapnya jadi awan berisi folder. */
export const U0619TeapotSteamCloud: React.FC = () => { const t = useT(); const I = '#2f2317', hat = (x0: N, y0: N, n: N, f: (i: N) => string) => ra(n, (i) => <path key={i} d={f(i)} stroke={I} strokeWidth={2.6} fill="none" />);
  return <><Sv bg="#efe2c4"><defs><RG id="v" c="#8a6a3c" a={0.35} /><clipPath id="p"><path d="M600 620C560 680 540 760 570 830C600 890 700 910 790 910S980 890 1010 830C1040 760 1020 680 980 620Z" /></clipPath></defs><path d="M40 40H1880V1040H40ZM58 58H1862V1022H58Z" fill="none" stroke={I} strokeWidth={4} /><ellipse cx={800} cy={930} rx={620} ry={70} fill="url(#v)" />{hat(0, 0, 9, (i) => `M${240 + i * 26} ${918 + i * 9}H${1500 - i * 40}`)}
    {ra(5, (i) => { const p = (i / 5), w = 20 + i * 5; return <path key={i} d={'M1150 560' + ra(20, (k) => { const q = (k + 1) / 20; return `L${1150 + q * 130 + Math.sin(TAU * (q * 1.4 - t * 2 + p * 0.25)) * (14 + q * 50) + (i - 2) * 12 * q} ${560 - q * 190}`; }).join('')} stroke={I} strokeWidth={2.4} fill="none" strokeDasharray={`${w} 6`} strokeDashoffset={-(w + 6) * 6 * t} />; })}
    <g transform={`translate(1310 ${390 + wave(t, 1) * 6})`}><path d={cd(820, 300, 8, 26)} fill="#f7eed9" stroke={I} strokeWidth={6} /><path d={cd(820, 300, 8, 26)} fill="none" stroke={I} strokeWidth={2} transform="translate(0 -10) scale(.95 .93)" strokeDasharray="60 14 20 14" strokeDashoffset={-108 * 2 * t} />{ra(13, (i) => <path key={i} d={`M${-330 + i * 52} -14q20 -22 44 0`} stroke={I} strokeWidth={3} fill="none" />)}
      {ra(5, (i) => <Fo key={i} x={-240 + i * 120} y={-96 - (i % 2) * 54 + wave(t, 2, i * 0.2) * 10} s={0.95} a={wave(t, 1, i * 0.2) * 8} c={['#c98a3a', '#3f6b57', '#efe2c4', '#3f6b57', '#c98a3a'][i]} b="#b59a6a" st={I} sw={4} />)}</g>
    <g stroke={I} strokeWidth={6} strokeLinejoin="round"><path d="M984 700C1060 700 1080 640 1100 590L1160 560L1172 584C1150 660 1110 790 1004 800Z" fill="#3f6b57" /><path d="M596 680C480 620 420 700 440 770S540 860 580 850" fill="none" strokeWidth={30} /><path d="M596 680C480 620 420 700 440 770S540 860 580 850" fill="none" stroke="#3f6b57" strokeWidth={18} /><path d="M600 620C560 680 540 760 570 830C600 890 700 910 790 910S980 890 1010 830C1040 760 1020 680 980 620Z" fill="#3f6b57" /><path d="M700 908h180l16 24H684Z" fill="#c98a3a" />
      <g transform={`translate(0 ${-Math.abs(wave(t, 8)) * 7}) rotate(${wave(t, 8) * 1.2} 790 600)`}><path d="M590 622Q790 520 990 622Q790 660 590 622Z" fill="#4f8069" /><circle cx={790} cy={556} r={24} fill="#c98a3a" /></g></g>
    <g clipPath="url(#p)">{hat(0, 0, 26, (i) => `M${560 + i * 8} 600Q${536 + i * 7} 760 ${600 + i * 7} 920`)}{hat(0, 0, 14, (i) => `M${1020 - i * 9} 620Q${1040 - i * 9} 760 ${960 - i * 8} 920`)}<path d="M540 720Q790 790 1040 720V750Q790 822 540 750Z" fill="#c98a3a" stroke={I} strokeWidth={4} /></g>
    <g transform="translate(1330 850)" stroke={I} strokeWidth={5}><ellipse cy={66} rx={150} ry={22} fill="#c98a3a" /><path d="M-96 -40C-94 30 -50 60 0 60S94 30 96 -40Z" fill="#f7eed9" /><path d="M94 -20q56 -6 40 32t-60 22" fill="none" /><ellipse cy={-40} rx={96} ry={18} fill="#8a4f24" />{ra(8, (i) => <path key={i} d={`M${-84 + i * 9} -14Q${-76 + i * 9} 34 ${-40 + i * 7} 52`} strokeWidth={2.4} fill="none" />)}</g>
  </Sv><Gr a={0.12} c={['#7a5a30', '#fff']} s={2} /></>; };
