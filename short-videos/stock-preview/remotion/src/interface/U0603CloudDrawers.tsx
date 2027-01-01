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

/** awan dengan laci fail yang membuka dan menutup. */
export const U0603CloudDrawers: React.FC = () => { const t = useT(); const D = [[-215, -250, 200], [25, -250, 200], [-325, -130, 200], [-95, -130, 200], [135, -130, 200]], C = ['#ff8f7a', '#ffd06b', '#7ed0c3', '#8fa8ff', '#ff9fc0'];
  return <><Sv bg="#bfe0f2"><defs><radialGradient id="b" cx=".35" cy=".3" r="1"><stop offset="0" stopColor="#dff3fb" /><stop offset="1" stopColor="#93c4e4" /></radialGradient><radialGradient id="c" cx=".4" cy=".2" r=".9"><stop offset="0" stopColor="#fff" /><stop offset=".7" stopColor="#f1f4fb" /><stop offset="1" stopColor="#c8d4ea" /></radialGradient><RG id="sh" c="#3d6a90" a={0.5} /></defs><rect width={W} height={H} fill="url(#b)" /><ellipse cx={1260} cy={905} rx={620} ry={80} fill="url(#sh)" />
    <g transform={`translate(1260 ${850 + wave(t, 1) * 8})`}><path d={cd(1000, 560, 7, 21)} fill="#a9bddc" transform="translate(12 18)" /><path d={cd(1000, 560, 7, 21)} fill="url(#c)" />{ra(4, (i) => <ellipse key={i} cx={-250 + i * 160} cy={-420 - (i % 2) * 50} rx={60} ry={26} fill="#fff" opacity={0.8} transform={`rotate(${-20 + i * 14} ${-250 + i * 160} -420)`} />)}
      {D.map(([x, y, w], i) => { const o = Math.max(0, hold(t, i * 0.17 + 0.02, i * 0.17 + 0.1, i * 0.17 + 0.22, i * 0.17 + 0.3)) , e = 1 + o * 0.16, dy = o * 46; return <g key={i}><rect x={x} y={y} width={w} height={98} rx={22} fill="#8b9fc4" /><rect x={x + 8} y={y + 10} width={w - 16} height={80} rx={16} fill="#5e719b" />
        {o > 0.01 && ra(3, (j) => <Fo key={j} x={x + 50 + j * 50} y={y + 46 - o * (62 + (j % 2) * 16)} s={0.82} a={(j - 1) * 7 + wave(t, 4, j * 0.2) * 3} c={C[(i + j + 1) % 5]} b={mx(C[(i + j + 1) % 5], '#3b2a66', 0.25)} />)}
        <g transform={`translate(${x + w / 2} ${y + 49 + dy}) scale(${e})`}><rect x={-w / 2} y={-40} width={w} height={98} rx={24} fill="#55648c" opacity={o * 0.28} /><rect x={-w / 2} y={-49} width={w} height={98} rx={24} fill={mx(C[i], '#4b2f66', 0.22)} /><rect x={-w / 2} y={-49} width={w} height={90} rx={24} fill={C[i]} /><rect x={-w / 2 + 16} y={-40} width={w - 60} height={12} rx={6} fill="#fff" opacity={0.45} /><rect x={-34} y={-8} width={68} height={22} rx={11} fill={mx(C[i], '#4b2f66', 0.35)} /><rect x={-34} y={-12} width={68} height={20} rx={10} fill="#fff" /></g></g>; })}
    </g>{ra(3, (i) => <path key={i} d={cd(170 + i * 40, 80, 4, i + 31)} fill="#fff" opacity={0.75} transform={`translate(${200 + i * 210} ${[300, 860, 190][i] + wave(t, 1, i * 0.3) * 16})`} />)}
  </Sv><Gr a={0.05} /></>; };
