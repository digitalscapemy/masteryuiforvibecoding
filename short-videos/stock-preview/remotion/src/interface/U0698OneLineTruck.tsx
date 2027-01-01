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

/** satu garis melukis lori membawa kontena. */
export const U0698OneLineTruck: React.FC = () => { const t = useT(); const K = '#1f1d1b', gy = 800, b = wave(t, 6) * 3; const wh = (x: N) => `L${x - 62} ${gy}A62 62 0 1 1 ${x + 62} ${gy}A62 62 0 1 1 ${x - 62} ${gy}A62 62 0 0 0 ${x + 62} ${gy}`; const d = `M-100 ${gy + 62}H300C340 ${gy + 62} 352 ${gy} 380 ${gy}` + `L398 ${gy}` + wh(480).slice(0) + wh(640) + `L760 ${gy}V330H330V${gy - 90}H1010V330H760V${gy - 90}` + `H1060V${gy}` + wh(1180) + `L1400 ${gy}V${gy - 150}C1400 ${gy - 190} 1380 ${gy - 200} 1350 ${gy - 206}L1300 ${gy - 330}C1292 ${gy - 350} 1280 ${gy - 356} 1260 ${gy - 356}H1080V${gy - 190}H1270L1236 ${gy - 320}H1110V${gy - 190}V${gy - 40}H1420C1470 ${gy - 30} 1430 ${gy + 62} 1490 ${gy + 62}H2040`; const L = 9000;
  return <><Sv bg="#f5efe2"><circle cx={1240} cy={430} r={280} fill="#ffc145" /><path d="M330 330H1010V710H330Z" fill="#f2c94a" opacity={0.0} />
    {ra(6, (i) => { const q = md(i / 6 + t * 2), x = 2100 - q * 2400; return <path key={i} d={`M${x} ${[250, 180, 320, 220, 160, 300][i]}q40 -60 90 -20q50 -50 90 10q60 -10 50 40H${x - 30}q-30 -30 30 -30Z`} stroke={K} strokeWidth={6} fill="#f5efe2" strokeLinejoin="round" />; })}
    {ra(9, (i) => { const q = md(i / 9 + t * 3), x = 2050 - q * 2200; return <path key={i} d={`M${x} ${900 + i % 3 * 40}h${80 + i % 4 * 30}`} stroke={K} strokeWidth={7} strokeLinecap="round" opacity={0.8} />; })}
    <g transform={`translate(0 ${b})`}><rect x={346} y={346} width={648} height={348} fill="#f5efe2" /><path d={d} stroke={K} strokeWidth={10} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d={d} stroke="#e8482f" strokeWidth={10} fill="none" strokeLinejoin="round" strokeLinecap="round" strokeDasharray="420 2580" strokeDashoffset={-3000 * 2 * t} /><path d={d} stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" strokeDasharray="60 2940" strokeDashoffset={-3000 * 2 * t - 350} />
      {[480, 640, 1180].map((x) => <g key={x} transform={`translate(${x} ${gy}) rotate(${t * 360 * 8})`}><circle r={26} fill="#f5efe2" stroke={K} strokeWidth={9} /><path d="M0 -26V-56M22 13L48 28M-22 13L-48 28" stroke={K} strokeWidth={7} strokeLinecap="round" /></g>)}<path d="M470 520L400 560L470 600M590 520L660 560L590 600M548 490L512 630" stroke={K} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" transform="translate(140 -36)" /></g>
  </Sv><Gr a={0.08} /></>; };
