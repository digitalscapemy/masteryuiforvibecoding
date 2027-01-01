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

/** rantaian rumah api menyampaikan cahaya sepanjang pantai. */
export const U0717LighthouseRelay: React.FC = () => { const t = useT(); const LH = [[250, 640, 0.5], [620, 560, 0.66], [1060, 620, 0.86], [1590, 520, 1.15]]; const Sh: React.FC<{d: string; c: string; o?: N}> = ({d, c, o = 14}) => <><path d={d} fill="#03081c" opacity={0.35} transform={`translate(0 ${-o})`} /><path d={d} fill={c} /></>; const wv = (y: N, a: N, n: N, k: N) => `M-120 1100V${y}` + ra(n + 2, (i) => `q${1920 / n / 4} ${-a} ${1920 / n / 2} 0t${1920 / n / 2} 0`).join('') + 'V1100Z';
  return <><Sv><defs><LG id="s" c={['#0b1540', '#1f2f6e', '#3f4f98']} /><linearGradient id="b" x1="0" x2="1"><stop stopColor="#fff0b0" stopOpacity=".85" /><stop offset="1" stopColor="#fff0b0" stopOpacity="0" /></linearGradient><RG id="g" c="#ffe08a" m="#fff" /></defs><rect width={W} height={H} fill="url(#s)" />{ra(56, (i) => <path key={i} d="M0 -7L2 -2L7 0L2 2L0 7L-2 2L-7 0L-2 -2Z" fill="#fff3cf" opacity={0.3 + 0.6 * Math.abs(wave(t, 1 + i % 3, i * 0.19))} transform={`translate(${i * 197 % 1920} ${i * 71 % 420}) scale(${0.6 + i % 3 * 0.4})`} />)}<circle cx={980} cy={200} r={84} fill="#ffeec2" /><circle cx={1014} cy={184} r={74} fill="#182560" />
    {ra(3, (i) => <g key={i} transform={`translate(${md(i * 0.34 + t) * 2500 - 300} ${150 + i * 90})`}><path d={cd(330, 80, 6, i + 4)} fill="#03081c" opacity={0.3} transform="translate(6 12)" /><path d={cd(330, 80, 6, i + 4)} fill={['#56669f', '#4a5a96', '#6473ad'][i]} /></g>)}
    {LH.map(([x, y, s], i) => { const on = pulse(t, 0.1 + i * 0.2, 0.13), ang = lp(-26, 16, cl((md(t - (i * 0.2 - 0.1) + 0.5) - 0.5) / 0.4)); return <g key={i}><Sh d={`M${x - 420 * s} 1100L${x - 300 * s} ${y + 170 * s}Q${x - 200 * s} ${y + 30 * s} ${x - 80 * s} ${y + 10 * s}H${x + 90 * s}Q${x + 220 * s} ${y + 60 * s} ${x + 300 * s} ${y + 210 * s}L${x + 430 * s} 1100Z`} c={['#3a4a8a', '#2f3f7c', '#26346c', '#1c285a'][i]} /><g transform={`translate(${x} ${y + 14 * s}) scale(${s})`}><path d="M-44 0L-28 -270H28L44 0Z" fill="#03081c" opacity={0.35} transform="translate(12 8)" /><path d="M-44 0L-28 -270H28L44 0Z" fill="#f4ecda" />{[0, 1, 2].map((k) => <path key={k} d={`M${-40 + k * 5.5} ${-66 - k * 82}H${40 - k * 5.5}L${37.5 - k * 5.5} ${-108 - k * 82}H${-37.5 + k * 5.5}Z`} fill="#d9503f" />)}<path d="M-42 -270H42V-286H-42Z" fill="#26346c" /><rect x={-22} y={-330} width={44} height={46} fill={mx('#8a7a4a', '#fff6c9', on)} /><path d="M-32 -330L0 -372L32 -330Z" fill="#d9503f" /><path d="M-10 0V-40Q0 -54 10 -40V0Z" fill="#26346c" /></g>
      <g transform={`translate(${x} ${y + 14 * s - 307 * s})`} opacity={on}><circle r={150 * s} fill="url(#g)" opacity={0.8} /><path d="M0 0L900 -95V95Z" fill="url(#b)" transform={`rotate(${ang})`} /><path d="M0 0L-420 -50V50Z" fill="url(#b)" opacity={0.3} transform={`rotate(${ang})`} /></g></g>; })}
    <g transform={`translate(${wave(t, 1) * 40} ${wave(t, 2) * 5})`}><Sh d={wv(850, 26, 9, 0)} c="#34539a" /></g><g transform={`translate(${650 + wave(t, 1) * 50} ${876 + wave(t, 2) * 8}) rotate(${wave(t, 2, 0.2) * 3})`}><path d="M-70 -14H74L50 26H-48Z" fill="#d9503f" /><path d="M0 -20V-120L64 -28Z" fill="#f4ecda" /><path d="M-8 -20V-100L-50 -28Z" fill="#ffe08a" /></g><g transform={`translate(${-wave(t, 1, 0.2) * 50} ${wave(t, 2, 0.3) * 6})`}><Sh d={wv(930, 32, 7, 1)} c="#27427f" /></g><g transform={`translate(${wave(t, 1, 0.5) * 56} ${wave(t, 2, 0.6) * 7})`}><Sh d={wv(1010, 36, 6, 2)} c="#1b3066" /></g>
  </Sv><Gr a={0.07} /></>; };
