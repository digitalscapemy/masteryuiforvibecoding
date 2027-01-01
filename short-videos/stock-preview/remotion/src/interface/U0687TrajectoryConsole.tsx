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

/** peta trajektori pelancaran dengan kapsul bergerak pada lengkung. */
export const U0687TrajectoryConsole: React.FC = () => { const t = md(useT() + 0.3); const G = '#58e0a0', A = '#ffb84a'; const P = (u: N) => { const a = lp(Math.PI * 0.98, -Math.PI * 0.16, u); return [1180 + Math.cos(a) * 560, 930 - Math.sin(a) * 620]; }; const q = t < 0.86 ? es(t / 0.86) * 0.5 + t / 0.86 * 0.5 : 1, p = P(q), p2 = P(Math.min(1, q + 0.01)), an = Math.atan2(p2[1] - p[1], p2[0] - p[0]) * 180 / Math.PI, fo = Math.min(1, t * 20, (0.97 - t) * 14); const Pn: React.FC<{x: N; y: N; w: N; h: N; children?: React.ReactNode}> = ({x, y, w, h, children}) => <g transform={`translate(${x} ${y})`}><path d={`M0 18L18 0H${w}V${h - 18}L${w - 18} ${h}H0Z`} fill="#0b2a22" fillOpacity={0.7} stroke={G} strokeOpacity={0.55} strokeWidth={3} /><path d={`M18 0h70`} stroke={A} strokeWidth={7} />{children}</g>;
  return <><Sv><defs><radialGradient id="b" cx=".6" cy=".7"><stop offset="0" stopColor="#0f3a2e" /><stop offset="1" stopColor="#04110e" /></radialGradient><RG id="g" c={A} a={0.9} m="#fff" /></defs><rect width={W} height={H} fill="url(#b)" />{ra(25, (i) => <path key={i} d={`M${i * 80} 0V1080M0 ${i * 80}H1920`} stroke={G} strokeOpacity={0.09} strokeWidth={2} />)}
    <g fill="none" stroke={G}><circle cx={1180} cy={1180} r={430} strokeWidth={5} fill="#0b2a22" />{ra(7, (i) => <ellipse key={i} cx={1180} cy={1180} rx={Math.abs(430 * Math.cos(Math.PI * md(i / 7 + t * 1 / 7 * 7 / 7)))} ry={430} strokeWidth={2} opacity={0.4} />)}{[-250, -130, 0].map((y, i) => <path key={i} d={`M${1180 - Math.sqrt(430 * 430 - y * y)} ${1180 + y}H${1180 + Math.sqrt(430 * 430 - y * y)}`} strokeWidth={2} opacity={0.4} />)}<path d={pg(ra(61, (i) => P(i / 60)), false)} strokeWidth={4} strokeDasharray="6 14" opacity={0.7} /></g><path d={pg(ra(61, (i) => P(i / 60 * q)), false)} stroke={A} strokeWidth={8} fill="none" opacity={fo} strokeLinecap="round" />
    {[0.12, 0.34, 0.58, 0.82, 1].map((u, i) => { const z = P(u), on = q >= u - 0.004 && fo > 0.2; return <g key={i} transform={`translate(${z[0]} ${z[1]})`}><circle r={18} fill="#04110e" stroke={on ? A : G} strokeWidth={5} /><circle r={8} fill={on ? A : 'none'} />{on && <circle r={18 + 46 * md(t * 5)} stroke={A} strokeWidth={3} fill="none" opacity={1 - md(t * 5)} />}<path d={`M14 -14L40 -40H110`} stroke={G} strokeWidth={3} fill="none" opacity={0.7} /><rect x={48} y={-62} width={54 + i * 9} height={9} rx={4} fill={on ? A : G} opacity={0.8} /></g>; })}
    <circle cx={p[0]} cy={p[1]} r={90} fill="url(#g)" opacity={0.6 * fo} /><g transform={`translate(${p[0]} ${p[1]}) rotate(${an})`} opacity={fo}><path d="M-34 -18H10Q40 -12 46 0Q40 12 10 18H-34Z" fill="#fff" /><path d="M-34 -18L-52 -30V30L-34 18Z" fill={A} /><circle cx={8} r={7} fill="#0f3a2e" /></g>
    <Pn x={80} y={90} w={430} h={210}>{<path d={'M20 120' + ra(40, (i) => `L${20 + i * 10} ${120 - 52 * Math.exp(-(((i / 40 - 0.5) * 3) ** 2)) * wave(t, 6, -i / 9) - 14 * wave(t, 3, i / 20)}`).join('')} stroke={G} strokeWidth={5} fill="none" />}<path d="M20 180H410" stroke={G} strokeOpacity={0.4} strokeWidth={3} /></Pn>
    <Pn x={80} y={340} w={430} h={190}>{ra(12, (i) => { const h = 20 + 100 * Math.abs(wave(t, 2, i * 0.083)); return <rect key={i} x={26 + i * 32} y={160 - h} width={20} height={h} fill={h > 95 ? A : G} opacity={0.85} />; })}</Pn>
    <Pn x={80} y={570} w={200} h={200}><g transform="translate(100 104)"><circle r={66} fill="none" stroke={G} strokeOpacity={0.3} strokeWidth={14} /><circle r={66} fill="none" stroke={A} strokeWidth={14} strokeDasharray={`${q * fo * 414} 420`} transform="rotate(-90)" /><path d="M-20 0L-5 16L22 -16" stroke={G} strokeWidth={9} fill="none" opacity={q > 0.98 && fo > 0.1 ? 1 : 0.25} /></g></Pn><Pn x={310} y={570} w={200} h={200}>{ra(5, (i) => <g key={i}><circle cx={34} cy={36 + i * 33} r={8} fill={q > i * 0.2 && fo > 0.2 ? G : '#1f4a3c'} /><rect x={58} y={30 + i * 33} width={[110, 80, 100, 60, 90][i]} height={11} rx={5} fill={G} opacity={0.5} /></g>)}</Pn>
  </Sv><Gr a={0.05} /></>; };
