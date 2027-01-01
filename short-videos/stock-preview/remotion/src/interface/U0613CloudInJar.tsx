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

const Cv: React.FC<{t: N; d: (c: CanvasRenderingContext2D, t: N) => void}> = ({t, d}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); d(c, t); });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};

/** Tekstur bintik pegun, dilukis sekali. */
const Gr: React.FC<{a?: N; n?: N; c?: string[]; s?: N}> = ({a = 0.07, n = 26000, c = ['#000', '#fff'], s = 1.6}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const g = ref.current!.getContext('2d')!, r = mulberry32(9); g.clearRect(0, 0, W, H); for (let i = 0; i < n; i++) { g.fillStyle = c[i % c.length]; g.globalAlpha = a * (0.4 + r()); const k = s * (0.5 + r()); g.fillRect(r() * W, r() * H, k, k); } }, []);
  return <canvas ref={ref} width={W} height={H} style={{position: 'absolute', inset: 0}} />;
};

/** awan kecil terperangkap dalam balang kaca dengan kilat lembut. */
export const U0613CloudInJar: React.FC = () => { const t = useT(); const fl = Math.max(pulse(t, 0.3, 0.012), pulse(t, 0.34, 0.01), 0.8 * pulse(t, 0.78, 0.012));
  return <><Sv><defs><LG id="s" c={['#7f95b5', '#b7c6d6', '#e9e2d3']} /><LG id="w" c={['#efe4d0', '#c8b497']} /><LG id="gl" c={['#ffffff', '#b9cfe0', '#ffffff']} h /><RG id="g" c="#ffe9b0" /></defs><rect width={W} height={H} fill="url(#s)" />
    {ra(9, (i) => <ellipse key={i} cx={i * 260 + 40} cy={720 - (i * 71 % 190)} rx={220} ry={130} fill={['#6f8aa8', '#8da4b8', '#7c9a97'][i % 3]} opacity={0.35} />)}
    {ra(44, (i) => { const p = md(i * 0.61 + t * (1 + i % 2)), x = i * 89 % 1920; return <path key={i} d={`M${x} ${p * 1000 - 120}v${30 + i % 30}`} stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.35 * Math.sin(Math.PI * p)} />; })}
    <path d="M0 0H1920V40H0ZM940 0h44V860h-44ZM0 430H1920v30H0Z" fill="#f6efe2" /><path d="M984 40v820M0 460H1920" stroke="#b7a88e" strokeWidth={6} /><rect y={850} width={W} height={230} fill="url(#w)" /><rect y={850} width={W} height={12} fill="#fff8ea" /><ellipse cx={640} cy={980} rx={330} ry={42} fill="#7d6b55" opacity={0.4} /><circle cx={640} cy={640} r={420} fill="url(#g)" opacity={0.35 + fl * 0.6} /></Sv>
    <Cv t={t} d={(c, t) => { const r = mulberry32(8); for (let i = 0; i < 520; i++) { const a0 = r() * TAU, q = Math.sqrt(r()), h = r(), a = a0 + TAU * t * (r() > 0.5 ? 1 : 2), x = 640 + Math.cos(a) * q * 150, y = 700 - h * 150 * (1 - q * 0.45) + Math.sin(a) * q * 34 + wave(t, 1, h) * 8, R = 24 + r() * 42; c.globalAlpha = 0.1; c.fillStyle = mx(mx('#7c93b8', '#ffffff', cl(h * 1.3)), '#ffe9a8', fl * (1 - q)); c.beginPath(); c.arc(x, y, R, 0, TAU); c.fill(); } for (let i = 0; i < 40; i++) { const p = md(r() + t * 2); c.globalAlpha = 0.55 * Math.sin(Math.PI * p); c.fillStyle = '#5b7fae'; c.fillRect(520 + r() * 240, 720 + p * 190, 3.5, 15); } }} />
    <Sv><path d="M460 470C440 500 420 530 420 570V900Q420 960 480 960H800Q860 960 860 900V570C860 530 840 500 820 470Z" fill="url(#gl)" opacity={0.25} /><path d="M460 470C440 500 420 530 420 570V900Q420 960 480 960H800Q860 960 860 900V570C860 530 840 500 820 470Z" fill="none" stroke="#fff" strokeWidth={7} opacity={0.85} /><path d="M424 912Q640 950 856 912V900Q850 958 800 958H480Q430 958 424 900Z" fill="#8fb4d3" opacity={0.75} /><path d="M456 600V860" stroke="#fff" strokeWidth={16} strokeLinecap="round" opacity={0.6} /><path d="M822 620V740" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.5} /><rect x={440} y={380} width={400} height={92} rx={16} fill="#c58a4f" /><rect x={440} y={380} width={400} height={26} rx={13} fill="#e0ad73" />{ra(19, (i) => <path key={i} d={`M${456 + i * 20.5} 412v54`} stroke="#9c6735" strokeWidth={4} />)}{fl > 0.05 && <path d="M650 640l-34 66h34l-26 62 78 -84h-38l24 -44Z" fill="#fff3bd" opacity={fl} />}</Sv><Gr a={0.09} c={['#fff', '#6b5d47']} s={2.2} /></>; };
