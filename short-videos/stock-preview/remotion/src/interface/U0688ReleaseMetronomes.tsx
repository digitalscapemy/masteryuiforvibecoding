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

/** deretan metronom berayun sebagai rentak keluaran. */
export const U0688ReleaseMetronomes: React.FC = () => { const t = useT(); const n = 7, C = ['#ff8f8a', '#ffa98a', '#ffc48f', '#ffd9a8', '#c9c0e8', '#93a3e0', '#6f86d9'];
  return <><Sv><defs><LG id="s" c={['#1c2a6b', '#4a4f9e', '#c98aa0', '#ffc9a3']} /><LG id="f" c={['#3a3f86', '#1b2256']} />{C.map((c, i) => <LG key={i} id={'c' + i} c={[mx(c, '#fff', 0.25), c, mx(c, '#2a2560', 0.35)]} />)}<RG id="g" c="#ffe3c4" /></defs><rect width={W} height={H} fill="url(#s)" /><circle cx={960} cy={640} r={620} fill="url(#g)" opacity={0.7} /><rect y={890} width={W} height={190} fill="url(#f)" /><rect y={884} width={W} height={10} fill="#8f8fd0" opacity={0.7} />
    {ra(n, (i) => { const a = wave(t, 4, -i / n) * 27, x = 222 + i * 246, rad = a * Math.PI / 180; const tick = Math.pow(1 - Math.abs(wave(t, 4, -i / n)), 6); return <g key={i} transform={`translate(${x} 890)`}><ellipse cy={10} rx={110} ry={12} fill="#0f1440" opacity={0.5} /><path d="M-92 0L-42 -330Q0 -366 42 -330L92 0Z" fill={`url(#c${i})`} /><path d="M-62 -40L-26 -300Q0 -318 26 -300L62 -40Z" fill="#1c2256" opacity={0.85} />{ra(9, (k) => <path key={k} d={`M-9 ${-80 - k * 24}H9`} stroke={C[i]} strokeWidth={3} opacity={0.6} />)}{ra(5, (k) => { const aa = -27 * Math.cos(k / 4 * 0) ; return null; })}
      <path d={`M0 -60L${Math.sin(rad) * 430} ${-60 - Math.cos(rad) * 430}`} stroke="#fff" strokeWidth={8} strokeLinecap="round" /><g transform={`rotate(${a} 0 -60)`}><path d="M-24 -380H24L17 -330H-17Z" fill={C[i]} stroke="#fff" strokeWidth={4} /></g><circle cy={-60} r={13} fill="#fff" /><path d="M-94 0L-88 -38H88L94 0Z" fill={mx(C[i], '#2a2560', 0.25)} />{[1, -1].map((s) => <circle key={s} cx={Math.sin(s * 27 * Math.PI / 180) * 452} cy={-60 - Math.cos(27 * Math.PI / 180) * 452} r={10 + 26 * (1 - Math.min(1, Math.abs(a - s * 27) / 9))} fill="none" stroke="#fff" strokeWidth={4} opacity={Math.max(0, 1 - Math.abs(a - s * 27) / 9) * 0.9} />)}{tick > 2 && null}</g>; })}
    {ra(n, (i) => { const a = wave(t, 4, -i / n); return <ellipse key={i} cx={222 + i * 246} cy={960 + a * 0} rx={16 + 8 * Math.abs(a)} ry={7} fill={C[i]} opacity={0.35 + 0.6 * Math.abs(a)} />; })}
  </Sv><Gr a={0.05} /></>; };
