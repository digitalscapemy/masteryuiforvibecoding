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

/** lengan magnet mengambil bola peristiwa dan menjatuhkan ke corong. */
export const U0783EventMagnetArm: React.FC = () => { const t = useT(); const G = '#4dffa8', O = '#ff9a3c'; const v = md(t * 2), k = Math.floor(t * 2); const X0 = [380, 640][k], XF = 1120; const go = seg(v, 0.36, 0.58), bk = seg(v, 0.74, 0.96), X1 = [640, 380][k]; const x = v < 0.66 ? lp(X0, XF, go) : lp(XF, X1, bk), dn = hold(v, 0.04, 0.16, 0.24, 0.34), y = lp(330, 690, dn), on = v > 0.16 && v < 0.64; const Ln: React.FC<{d: string; c: string; w?: N}> = ({d, c, w = 8}) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={c} strokeWidth={w * 4.4} opacity={0.1} /><path d={d} stroke={c} strokeWidth={w * 2.3} opacity={0.22} /><path d={d} stroke={c} strokeWidth={w} /><path d={d} stroke="#fff" strokeWidth={w * 0.35} opacity={0.85} /></g>; const Bl = ({x, y, c, o = 1}: {x: N; y: N; c: string; o?: N}) => <g transform={`translate(${x} ${y})`} opacity={o}><circle r={72} fill={c} opacity={0.1} /><circle r={50} fill={c} opacity={0.16} /><circle r={34} fill="#0a0f16" stroke={c} strokeWidth={8} /><circle r={14} fill={c} /><circle r={6} fill="#fff" /></g>; const pile: N[][] = [[290, 862], [380, 862], [470, 862], [560, 862], [650, 862], [740, 862], [335, 788], [425, 788], [515, 788], [605, 788], [690, 788]]; const gone = [6, 9]; const pick = (i: N) => i === 6 ? 0 : 1; const gv = (i: N) => md(t - pick(i) * 0.5); const dq = cl((v - 0.64) / 0.14), rr = (i: N) => cl((gv(i) - 0.34) / 0.12);
  const XB = [335, 605]; const xm = x + lp(XB[k] - X0, 0, 1 - 0) * (v < 0.66 ? 1 - go : 0) + (v >= 0.66 ? (XB[1 - k] - X1) * bk : 0);
  return <><Sv><defs><radialGradient id="b" cx=".5" cy=".5" r=".75"><stop offset="0" stopColor="#14212b" /><stop offset="1" stopColor="#05080c" /></radialGradient></defs><rect width={W} height={H} fill="url(#b)" />{ra(20, (i) => <path key={i} d={`M${i * 100} 0V1080M0 ${i * 100}H1920`} stroke="#4dffa8" strokeWidth={2} opacity={0.05} />)}<Ln d="M180 120H1380M180 120V920H860M1380 120V460" c={G} /><Ln d="M220 176H1340" c={O} w={5} />
    {pile.map(([px, py], i) => { if (!gone.includes(i)) return <Bl key={i} x={px} y={py} c={i % 2 ? O : G} />; const g = gv(i); return g < 0.08 || g > 0.34 ? <Bl key={i} x={px} y={g < 0.08 ? py : lp(py - 230, py, rr(i) * rr(i))} c={i % 2 ? O : G} o={g < 0.08 ? 1 : Math.min(1, rr(i) * 3)} /> : null; })}
    <Ln d={`M${xm - 60} 176H${xm + 60}M${xm} 176V${y - 90}`} c={O} /><g transform={`translate(${xm} ${y})`}><Ln d="M-70 10V-30A70 70 0 0 1 70 -30V10H32V-26A32 32 0 0 0 -32 -26V10Z" c={on ? '#ff5f6a' : '#7f8f9c'} /><Ln d="M-70 -16H-32M70 -16H32" c="#eafff5" w={6} />{on && ra(3, (i) => { const q = md(t * 10 + i / 3); return <path key={i} d={`M${-50 - q * 14} ${30 + q * 30}Q0 ${60 + q * 40} ${50 + q * 14} ${30 + q * 30}`} stroke="#ff5f6a" strokeWidth={5} fill="none" opacity={(1 - q) * 0.8} />; })}</g>
    {v > 0.08 && v < 0.64 && <Bl x={xm} y={v < 0.16 ? 788 : lp(788, y + 64, seg(v, 0.16, 0.2))} c={k ? O : G} />}{v >= 0.64 && dq < 1 && <Bl x={XF} y={lp(394, 860, dq * dq)} c={k ? O : G} o={1 - cl((dq - 0.85) / 0.15)} />}
    <Ln d="M980 560H1260L1160 720V900H1080V720Z" c={G} w={9} /><Ln d="M1040 900H1200V960H1040Z" c={O} w={6} />{ra(4, (i) => { const a = pulse(v, 0.76 + i * 0.035, 0.06); return <circle key={i} cx={1066 + i * 36} cy={930} r={9} fill={a > 0.1 ? '#fff' : O} opacity={0.35 + a * 0.65} />; })}{dq > 0.8 && v < 0.96 && <circle cx={1120} cy={800} r={60 + (v - 0.75) * 700} fill="none" stroke={G} strokeWidth={8} opacity={Math.max(0, 1 - (v - 0.75) * 5)} />}
  </Sv><Gr a={0.08} /></>; };
