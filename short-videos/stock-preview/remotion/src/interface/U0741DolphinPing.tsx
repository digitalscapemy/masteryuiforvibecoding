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

/** ikan lumba-lumba menghantar gelombang ping ke pelampung. */
export const U0741DolphinPing: React.FC = () => { const t = md(useT() + 0.14); const v = md(t * 2), y = 560 + wave(t, 2) * 40, a = -Math.cos(TAU * t * 2) * 7, tl = wave(t, 6), bd = wave(t, 6, 0.15) * 4; const X = 620 + wave(t, 1) * 50; const bx = 1620, by = 600 + wave(t, 2, 0.3) * 16; const go = cl(v / 0.44), rt = cl((v - 0.46) / 0.44); const rg = (x: N, yy: N, q: N, d: N, c: string, k: string) => q > 0 && q < 1 && ra(4, (i) => { const r = q * 860 - i * 50; return r > 20 && <path key={k + i} d={`M${x + d * Math.cos(0.42) * r} ${yy - Math.sin(0.42) * r}A${r} ${r} 0 0 ${d > 0 ? 1 : 0} ${x + d * Math.cos(0.42) * r} ${yy + Math.sin(0.42) * r}`} stroke={c} strokeWidth={11 - i * 2} fill="none" strokeLinecap="round" opacity={(1 - i * 0.22) * (1 - q * 0.4)} />; });
  return <><Sv><defs><LG id="s" c={['#4fc6ea', '#1f86c9', '#0f4a94', '#08245a']} /><LG id="d" c={['#3f5f86', '#6f93bd', '#dfeaf5']} o={[0, 0.5, 0.86]} /><LG id="ry" c={['#eafcff', '#eafcff00']} /></defs><rect width={W} height={H} fill="url(#s)" />{ra(8, (i) => <path key={i} d={`M${i * 260 - 40} -20h${110 + i % 3 * 40}l${-260 + wave(t, 1, i * 0.13) * 60} 1000h${-240}Z`} fill="url(#ry)" opacity={0.14 + 0.05 * wave(t, 2, i * 0.2)} />)}
    {ra(7, (i) => { const q = md(i / 7 + t); return <g key={i} transform={`translate(${2000 - q * 2200} ${240 + i * 41 % 200})`}>{ra(4, (k) => <path key={k} d="M-16 0Q0 -12 18 0Q0 12 -16 0ZM-14 0L-28 -9V9Z" fill="#bfe9f7" opacity={0.45} transform={`translate(${k * 44} ${(k % 2) * 26}) scale(-1 1)`} />)}</g>; })}<path d="M0 960Q300 900 640 970T1300 940T1920 980V1080H0Z" fill="#06204d" />{ra(12, (i) => <path key={i} d={`M${60 + i * 165} 1080C${40 + i * 165} 1000 ${80 + i * 165 + wave(t, 1, i * 0.1) * 20} 960 ${60 + i * 165 + wave(t, 1, i * 0.1) * 34} ${880 + i * 37 % 70}`} stroke={i % 2 ? '#1f7a86' : '#2f9a8c'} strokeWidth={17} fill="none" strokeLinecap="round" opacity={0.75} />)}
    {rg(X + 300, y + 10, go, 1, '#ffffff', 'a')}{rg(bx - 40, by, rt, -1, '#8ffff0', 'b')}
    <g transform={`translate(${bx} ${by}) rotate(${wave(t, 2) * 4})`}><path d={`M0 110Q${wave(t, 1) * 30} 240 0 500`} stroke="#0a2f66" strokeWidth={8} fill="none" strokeDasharray="16 9" /><circle r={82} fill="#ffb53a" /><path d="M-82 0A82 82 0 0 0 82 0Z" fill="#e0622f" /><rect x={-84} y={-14} width={168} height={28} fill="#fff" /><path d="M-12 -80H12V-140H-12Z" fill="#2b4f7a" /><circle cy={-150} r={20} fill={mx('#2b4f7a', '#8ffff0', pulse(v, 0.46, 0.06))} /><circle cy={-150} r={60} fill="#8ffff0" opacity={pulse(v, 0.46, 0.06) * 0.35} /><circle cx={-28} cy={-38} r={14} fill="#fff" opacity={0.5} /></g>
    <g transform={`translate(${X} ${y}) rotate(${a})`}><g transform={`rotate(${tl * 15} -210 6)`}><path d="M-200 -16C-250 -10 -280 -2 -306 6C-280 14 -250 22 -200 26Z" fill="#4f739e" /><path d="M-292 4C-330 -40 -390 -62 -420 -56C-404 -28 -380 -2 -350 6C-384 18 -404 40 -412 66C-376 64 -326 42 -292 10Z" fill="#3f5f86" /></g><path d={`M-226 ${4 + bd}C-170 ${-50 + bd} -60 -96 50 -90C120 -88 180 -60 214 -24C236 -20 276 -14 300 2C306 14 286 22 250 24C220 30 190 46 150 58C60 84 -110 70 -226 ${24 + bd}Z`} fill="url(#d)" /><path d="M-20 -88C-40 -140 -70 -164 -112 -172C-104 -130 -104 -104 -94 -78Z" fill="#3f5f86" /><path d="M74 50C50 96 14 132 -26 144C-22 104 0 70 24 54Z" fill="#4f739e" transform={`rotate(${wave(t, 4) * 9} 50 50)`} /><path d="M206 8Q250 18 290 10" stroke="#2b4568" strokeWidth={5} fill="none" strokeLinecap="round" /><circle cx={166} cy={-22} r={10} fill="#14253f" /><circle cx={169} cy={-26} r={3.5} fill="#fff" /><path d="M-120 -44Q0 -78 110 -70" stroke="#fff" strokeWidth={9} fill="none" opacity={0.25} strokeLinecap="round" /></g>
    {ra(18, (i) => { const q = md(i * 0.618 + t * (1 + i % 2)); return <circle key={i} cx={X + 120 - (i * 47 % 400) + wave(t, 3, i * 0.2) * 12} cy={y - 90 - q * 480} r={5 + i % 4 * 4} fill="none" stroke="#eafcff" strokeWidth={4} opacity={Math.sin(Math.PI * q) * 0.7} />; })}
  </Sv><Gr a={0.05} /></>; };
