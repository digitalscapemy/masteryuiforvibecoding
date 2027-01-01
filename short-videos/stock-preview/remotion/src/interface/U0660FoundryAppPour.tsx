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

/** Ikon app generik dalam kotak 100x100 berpusat 0,0. */
const GL = ['M-28 20L-8 -8L6 10L14 0L30 20ZM12 -22a7 7 0 1 0 .1 0Z', 'M-16 -24L26 0L-16 24Z', 'M-22 -28H10L24 -14V28H-22Z', 'M-28 26V4H-14V26ZM-7 26V-12H7V26ZM14 26V-28H28V26Z', 'M-28 -22H28V14H-4L-18 28V14H-28Z', 'M0 26C-40 -2 -24 -28 -8 -24C-3 -23 0 -18 0 -14C0 -18 3 -23 8 -24C24 -28 40 -2 0 26Z', 'M0 30C-14 10 -22 2 -22 -8A22 22 0 1 1 22 -8C22 2 14 10 0 30ZM0 -16a8 8 0 1 0 .1 0Z', 'M-10 20V-26L22 -32V12A9 8 0 1 1 14 5V-18L-2 -15V20A9 8 0 1 1 -10 13Z', 'M-30 -24H-20L-14 8H18L26 -14H-10ZM-10 16a6 6 0 1 0 .1 0ZM14 16a6 6 0 1 0 .1 0Z', 'M0 -30L8 -9L30 -8L12 6L19 28L0 15L-19 28L-12 6L-30 -8L-8 -9Z'];
const Ap: React.FC<{x?: N; y?: N; s?: N; k: N; c: string; g?: string; r?: N; st?: string; sw?: N; a?: N}> = ({x = 0, y = 0, s = 1, k, c, g = '#fff', r = 22, st, sw = 4, a = 0}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><rect x={-50} y={-50} width={100} height={100} rx={r} fill={c} stroke={st} strokeWidth={st ? sw : 0} /><path d={GL[md(k, 10)]} fill={g} fillRule="evenodd" /></g>;

const gr = (n: N, r: N, k = 0.16) => { const p: N[][] = []; for (let i = 0; i < n; i++) for (const [o, q] of [[-0.27, 1 - k / 2], [-0.15, 1 + k / 2], [0.15, 1 + k / 2], [0.27, 1 - k / 2]]) { const a = TAU * (i + o) / n; p.push([Math.cos(a) * r * q, Math.sin(a) * r * q]); } return pg(p); };

/** logam cair dituang ke acuan berbentuk ikon app. */
export const U0660FoundryAppPour: React.FC = () => { const t = useT(); const n = 6, sp = 330, v = md(t * 3), pour = cl(Math.min((v - 0.02) * 12, (0.62 - v) * 12)), tl = lp(-8, -34, pour); const mvv = es((v - 0.68) / 0.3); const px = 930;
  return <><Sv><defs><radialGradient id="b" cx=".5" cy=".55"><stop offset="0" stopColor="#6b2a1c" /><stop offset=".6" stopColor="#2c1218" /><stop offset="1" stopColor="#12080c" /></radialGradient><LG id="br" c={['#f0cf86', '#b27a30', '#5f3a12']} /><LG id="m" c={['#fff4c0', '#ffb02e', '#ff5a1a']} /><RG id="g" c="#ff8a2a" a={0.9} m="#ffe9a8" /></defs><rect width={W} height={H} fill="url(#b)" />{ra(10, (i) => <path key={i} d={`M${i * 210} 0V800`} stroke="#12080c" strokeWidth={36} opacity={0.4} />)}<path d="M0 110H1920" stroke="url(#br)" strokeWidth={42} />{ra(20, (i) => <circle key={i} cx={40 + i * 100} cy={110} r={8} fill="#5f3a12" />)}
    <g transform="translate(1610 330)"><g transform={`rotate(${t * 120})`}><path d={gr(18, 190)} fill="#8a5a22" /><circle r={130} fill="#2c1218" />{ra(6, (i) => <path key={i} d="M0 -30V-140" stroke="#8a5a22" strokeWidth={26} transform={`rotate(${i * 60})`} />)}<circle r={44} fill="#8a5a22" /></g></g><g transform="translate(1385 496)"><g transform={`rotate(${-t * 240 + 15})`}><path d={gr(9, 95)} fill="#b27a30" /><circle r={36} fill="#2c1218" /></g></g>
    <circle cx={px} cy={600} r={620} fill="url(#g)" opacity={0.35 + pour * 0.35} />
    {pour > 0.01 && <path d={`M${px - 15} 404C${px - 8} 480 ${px - 11} 600 ${px - 11} 800H${px + 11}C${px + 11} 600 ${px + 12} 480 ${px + 13} 404Z`} fill="url(#m)" transform={`translate(${px} 0) scale(${pour * (1 + wave(t, 21) * 0.07)} 1) translate(${-px} 0)`} />}
    <path d={`M${px + 222} 110V330`} stroke="#8b6a3a" strokeWidth={12} strokeDasharray="20 8" /><g transform={`translate(${px + 222} 380) rotate(${tl})`}><path d="M-150 -90H150L120 110Q0 160 -120 110Z" fill="url(#br)" stroke="#3b210b" strokeWidth={8} /><path d="M-150 -90L-196 -104L-140 -50Z" fill="#b27a30" stroke="#3b210b" strokeWidth={8} /><ellipse cy={-90} rx={150} ry={26} fill="#3b210b" /><ellipse cy={-86} rx={134} ry={19} fill="url(#m)" />{ra(7, (i) => <circle key={i} cx={-112 + i * 37} cy={30 + Math.abs(i - 3) * -3} r={9} fill="#f0cf86" stroke="#3b210b" strokeWidth={3} />)}<path d="M-170 -10H170" stroke="#3b210b" strokeWidth={18} /><circle r={22} cy={-10} fill="#f0cf86" stroke="#3b210b" strokeWidth={6} /></g>
    <rect y={930} width={W} height={150} fill="#1a0c10" /><rect y={916} width={W} height={34} fill="url(#br)" />{ra(18, (i) => <g key={i} transform={`translate(${i * 120} 966)`}><circle r={30} fill="#5f3a12" /><path d="M-24 0H24M0 -24V24" stroke="#b27a30" strokeWidth={7} transform={`rotate(${-(t * 3 - v + mvv) * 360})`} /></g>)}
    {ra(n + 3, (i) => { const x = px + (i - 4) * sp - mvv * -sp, filled = i === 4 ? cl(v / 0.62) : i > 4 ? 1 : 0, hot = i < 4 ? 0 : Math.exp(-Math.max(0, i - 4 - 0.62 + v) * 1.5), kk = md(i - Math.floor(t * 3), 3); return <g key={i} transform={`translate(${x} 850)`}><rect x={-120} y={-58} width={240} height={126} rx={12} fill="#4a3038" stroke="#20101a" strokeWidth={7} /><rect x={-120} y={-58} width={240} height={20} rx={9} fill="#6d4a52" /><rect x={-62} y={-44} width={124} height={104} rx={26} fill="#170b10" /><g opacity={filled}><rect x={-62} y={-44} width={124} height={104} rx={26} fill={mx('#d9a24a', '#ffd45a', hot)} /><path d={GL[[9, 5, 1][kk]]} transform="translate(0 8) scale(1.2)" fill={mx('#7a4a16', '#fff6cf', hot)} /></g>{hot > 0.1 && <circle cy={6} r={200} fill="url(#g)" opacity={hot * filled * 0.45} />}</g>; })}</Sv>
    <Cv t={t} d={(c, t) => { const r = mulberry32(5); for (let i = 0; i < 80; i++) { const p = md(r() + t * (3 + Math.floor(r() * 4))), a = -Math.PI * r(), vv = 90 + r() * 260; c.globalAlpha = (1 - p) * pour; c.fillStyle = '#ffd27a'; c.beginPath(); c.arc(px + Math.cos(a) * vv * p, 830 + Math.sin(a) * vv * p + p * p * 190, 4, 0, TAU); c.fill(); } for (let i = 0; i < 50; i++) { const p = md(r() + t), x = r() * W + wave(t, 2, r()) * 24; c.globalAlpha = Math.sin(Math.PI * p) * 0.7; c.fillStyle = '#ff9a4a'; c.fillRect(x, 950 - p * 900, 4, 4); } }} /></>; };
