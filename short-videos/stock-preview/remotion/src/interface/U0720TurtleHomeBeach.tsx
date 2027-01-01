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

/** penyu kembali ke pantai asal yang betul. */
export const U0720TurtleHomeBeach: React.FC = () => { const t = useT(); const K = '#17324a', P = '#f5ead0', B = '#2f6f96', S = '#d9843f'; const Tu: React.FC<{x: N; y: N; a: N; s: N; f: N}> = ({x, y, a, s, f}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><g stroke={K} strokeWidth={6} strokeLinejoin="round" fill={P}><path d="M40 -40C60 -90 20 -140 -30 -150C-20 -110 -10 -80 10 -44Z" transform={`rotate(${f * 26} 24 -40)`} /><path d="M40 40C60 90 20 140 -30 150C-20 110 -10 80 10 44Z" transform={`rotate(${-f * 26} 24 40)`} /><path d="M-60 -30C-80 -60 -110 -66 -124 -60C-112 -40 -96 -22 -70 -14Z" transform={`rotate(${-f * 18} -60 -24)`} /><path d="M-60 30C-80 60 -110 66 -124 60C-112 40 -96 22 -70 14Z" transform={`rotate(${f * 18} -60 24)`} /><path d="M74 -18C104 -30 130 -14 130 0S104 30 74 18Z" /><path d="M-82 -8L-112 0L-82 8Z" /></g><ellipse rx={88} ry={66} fill={S} stroke={K} strokeWidth={8} /><path d="M-30 -24L0 -36L34 -22V22L0 36L-30 24ZM-30 -24L-58 -46M0 -36V-64M34 -22L60 -44M-30 24L-58 46M0 36V64M34 22L60 44M-30 0H-88M34 0H88" stroke={K} strokeWidth={6} fill="none" /><circle cx={108} cy={-9} r={4.5} fill={K} /><circle cx={108} cy={9} r={4.5} fill={K} /></g>;
  const RT: N[][][] = [[[-160, 300], [420, 60], [700, 620], [1390, 430]], [[-160, 760], [500, 980], [800, 380], [1400, 600]], [[300, 1260], [420, 800], [1000, 1000], [1380, 760]]]; const bz = (p: N[][], q: N) => { const m = 1 - q; return [0, 1].map((i) => m * m * m * p[0][i] + 3 * m * m * q * p[1][i] + 3 * m * q * q * p[2][i] + q * q * q * p[3][i]); };
  return <><Sv bg={B}>{ra(24, (j) => <path key={j} d={`M-40 ${j * 48}` + ra(21, (i) => `q26 ${(i + j) % 2 ? 11 : -11} 52 0t52 0`).join('')} stroke={j % 2 ? '#4f92b5' : '#235a7d'} strokeWidth={6} fill="none" strokeDasharray="150 40" strokeDashoffset={-190 * (j % 2 ? 2 : -2) * t} />)}
    {ra(4, (i) => { const q = (i + md(t * 3)) / 4; return <path key={i} d={`M1960 -60L${1500 - q * 120} -40C${1380 - q * 130} 200 ${1470 - q * 120} 380 ${1390 - q * 120} 600S${1500 - q * 120} 900 ${1420 - q * 120} 1140H1960Z`} fill="none" stroke={P} strokeWidth={10 * (1 - q) + 2} opacity={1 - q} />; })}
    <path d="M1960 -60L1500 -40C1380 200 1470 380 1390 600S1500 900 1420 1140H1960Z" fill="#f2cf8a" stroke={K} strokeWidth={10} />{ra(70, (i) => <path key={i} d={`M${1510 + (i * 97 % 400)} ${i * 61 % 1080}h${10 + i % 4 * 9}`} stroke={K} strokeWidth={4} strokeLinecap="round" opacity={0.5} />)}<path d="M1960 -60L1720 -40C1640 180 1760 380 1690 600S1780 900 1700 1140H1960Z" fill="#5f8f5a" stroke={K} strokeWidth={9} />{ra(8, (i) => { const x = 1810 + (i % 2) * 70, y = 60 + i * 140; return <g key={i} transform={`translate(${x} ${y}) rotate(${i * 40 + wave(t, 1, i * 0.2) * 5})`}>{ra(7, (k) => <path key={k} d="M0 0Q34 -26 92 -10Q40 10 0 0Z" fill={k % 2 ? '#3f6f45' : '#8fb56a'} stroke={K} strokeWidth={5} transform={`rotate(${k * 51})`} />)}<circle r={9} fill={S} stroke={K} strokeWidth={4} /></g>; })}
    {RT.map((p, i) => <path key={i} d={`M${p[0].join(' ')}C${p[1].join(' ')} ${p[2].join(' ')} ${p[3].join(' ')}`} stroke={P} strokeWidth={6} fill="none" strokeDasharray="4 26" strokeLinecap="round" />)}
    {[430, 600, 760].map((y, i) => <g key={i} transform={`translate(${1500 + i * 14} ${y})`}><circle r={lp(20, 52, md(t * 3 + i / 3))} fill="none" stroke={S} strokeWidth={6} opacity={1 - md(t * 3 + i / 3)} /><path d="M0 16C-20 -8 -24 -18 -24 -28A24 24 0 0 1 24 -28C24 -18 20 -8 0 16Z" fill="#c8402f" stroke={K} strokeWidth={6} /><circle cy={-28} r={8} fill={P} /></g>)}
    {RT.map((p, i) => ra(2, (k) => { const q = md(t + k / 2 + i * 0.17), a = bz(p, q), b = bz(p, Math.min(1, q + 0.01)), c = bz(p, Math.max(0, q - 0.01)); return <Tu key={i + '-' + k} x={a[0]} y={a[1]} a={Math.atan2(b[1] - c[1], b[0] - c[0]) * 180 / Math.PI} s={(0.72 + (i % 2) * 0.16) * Math.min(1, (1 - q) * 12)} f={wave(t, 6, i * 0.3 + k * 0.4)} />; }))}
  </Sv><Gr a={0.26} n={30000} c={['#f5ead0', '#17324a']} s={1.9} /></>; };
