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

/** botol kaca diisi cecair kod bercahaya dan ditutup. */
export const U0671BottlingLine: React.FC = () => { const t = useT(); const n = 9, sp = 250, v = md(t * 3), mv = es((v - 0.55) / 0.42), f = cl(v / 0.5), K = '#4a2415', nz = hold(v, 0, 0.08, 0.5, 0.58); const X = (i: N) => -200 + (i + mv) * sp; const bt = 'M-22 -230H22V-170C22 -150 62 -130 62 -90V0Q62 14 48 14H-48Q-62 14 -62 0V-90C-62 -130 -22 -150 -22 -170Z';
  return <><Sv bg="#f6e2b8"><defs><clipPath id="b"><path d={bt} /></clipPath></defs>{['#8a3b1c', '#c9592a', '#ec8b33', '#f6b64f'].map((c, i) => <path key={i} d={`M-40 ${300 + i * 62}H640Q${830 - i * 40} ${300 + i * 62} ${830 - i * 40} ${120 + i * 20}V-40`} stroke={c} strokeWidth={62} fill="none" />)}<circle cx={1500} cy={300} r={190} fill="#ec8b33" /><circle cx={1500} cy={300} r={130} fill="#f6b64f" /><circle cx={1500} cy={300} r={70} fill="#f6e2b8" />
    <rect x={880} y={120} width={440} height={210} rx={34} fill="#c9592a" stroke={K} strokeWidth={10} /><rect x={920} y={156} width={170} height={100} rx={20} fill="#4a2415" />{ra(6, (i) => <rect key={i} x={936} y={170 + i * 13} width={50 + ((i * 37 + Math.floor(t * 30) * 29) % 90)} height={6} rx={3} fill="#a8f06a" />)}{ra(3, (i) => <circle key={i} cx={1150 + i * 54} cy={206} r={18} fill={i === Math.floor(t * 12) % 3 ? '#ffe07a' : '#8a3b1c'} stroke={K} strokeWidth={6} />)}
    {[3, 4].map((i) => <g key={i} transform={`translate(${-200 + (i + 1) * sp - 0} ${nz * 46})`}><rect x={-20} y={326} width={40} height={130} fill="#8a3b1c" stroke={K} strokeWidth={8} /><path d="M-30 440H30L12 486H-12Z" fill="#f6b64f" stroke={K} strokeWidth={8} /></g>)}
    <g transform={`translate(${-200 + 6 * sp} ${hold(v, 0.1, 0.24, 0.3, 0.44) * 82})`}><rect x={-26} y={180} width={52} height={230} fill="#ec8b33" stroke={K} strokeWidth={8} /><rect x={-46} y={400} width={92} height={42} rx={8} fill="#8a3b1c" stroke={K} strokeWidth={8} /></g><path d="M1240 180H1360" stroke={K} strokeWidth={26} />
    {ra(n, (i) => { const fl = i < 4 ? 0 : i === 4 ? f * 0.5 : i === 5 ? 0.5 + f * 0.5 : 1, cap = i > 6 || (i === 6 && v > 0.24), c = ['#a8f06a', '#ff9d5c', '#7fe0d2'][md(i - Math.floor(t * 3), 3)]; const h = 200 * fl; return <g key={i} transform={`translate(${X(i)} 800)`}><path d={bt} fill="#fff" opacity={0.45} /><g clipPath="url(#b)"><path d={`M-70 20V${14 - h}q17 ${-8 * wave(t, 6, i * 0.2)} 35 0t35 0t35 0t35 0V20Z`} fill={c} />{fl > 0 && ra(7, (k) => { const q = md(k / 7 + t * 4); return <rect key={k} x={-46 + (k * 29 % 84)} y={10 - q * h * 0.9} width={16 + k % 3 * 7} height={6} rx={3} fill="#fff" opacity={0.75 * Math.sin(Math.PI * q)} />; })}</g>{(i === 4 || i === 5) && f > 0 && f < 1 && <rect x={-7} y={-300} width={14} height={310 - h} fill={c} />}<path d={bt} fill="none" stroke={K} strokeWidth={8} /><path d="M-40 -84V-20" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.9} /><rect x={-34} y={-62} width={68} height={48} rx={9} fill="#f6e2b8" stroke={K} strokeWidth={5} /><path d="M-12 -48L-22 -38L-12 -28M12 -48L22 -38L12 -28" stroke={K} strokeWidth={5} fill="none" />{cap && <path d="M-30 -226H30L26 -256H-26Z" fill="#c9592a" stroke={K} strokeWidth={7} />}</g>; })}
    <rect y={814} width={W} height={46} fill="#8a3b1c" stroke={K} strokeWidth={10} />{ra(18, (i) => <g key={i} transform={`translate(${i * 120 + 20} 837) rotate(${mv * 360 * 1})`}><circle r={15} fill="#f6b64f" /><path d="M-9 0H9" stroke={K} strokeWidth={5} /></g>)}<rect y={860} width={W} height={220} fill="#5d2c18" />{ra(9, (i) => <rect key={i} x={i * 240 + 30} y={860} width={40} height={220} fill="#4a2415" />)}
  </Sv><Gr a={0.13} s={2} /></>; };
