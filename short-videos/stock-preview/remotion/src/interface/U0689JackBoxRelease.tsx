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

/** kotak mainan engkol mengeluarkan roket pada spring. */
export const U0689JackBoxRelease: React.FC = () => { const t = md(useT() + 0.5); const op = t < 0.3 ? 0 : t < 0.8 ? 1 - Math.exp(-(t - 0.3) * 26) * Math.cos((t - 0.3) * 75) : 1 - seg(t, 0.8, 0.93); const lid = t < 0.3 ? 0 : t < 0.86 ? Math.min(1, (t - 0.3) * 18) : 1 - seg(t, 0.86, 0.96); const h = Math.max(0, op) * 300, sw = t > 0.3 && t < 0.85 ? Math.exp(-(t - 0.3) * 3) * Math.sin((t - 0.3) * 60) * 9 + wave(t, 2) * 3 : 0; const sk = t > 0.16 && t < 0.3 ? wave(t, 30) * 3 * seg(t, 0.16, 0.28) : 0; const bx = 760, by = 940; const K = '#4a1f1a', cr = t < 0.3 ? t / 0.3 * 3 : 3 + (t - 0.3) / 0.7;
  const spx = (q: N) => bx + Math.sin(sw * Math.PI / 180) * q * h * 0.9, spy = (q: N) => by - 330 - q * h; const tp = [spx(1), spy(1)];
  return <><Sv><defs><LG id="s" c={['#ffe9c0', '#ffc77d']} /><LG id="r" c={['#ff6b55', '#d6362a', '#9e2018']} h /><LG id="y" c={['#fff0a8', '#ffcb3a', '#d99318']} h /><LG id="b" c={['#7fc4f0', '#2f86d0', '#1b5a9e']} h /><RG id="sh" c="#7a3a14" a={0.6} /></defs><rect width={W} height={H} fill="url(#s)" />{ra(24, (i) => <path key={i} d={pg([[bx, 420], [bx + Math.cos(i / 24 * TAU) * 1700, 420 + Math.sin(i / 24 * TAU) * 1700], [bx + Math.cos((i + 0.5) / 24 * TAU) * 1700, 420 + Math.sin((i + 0.5) / 24 * TAU) * 1700]])} fill="#fff3d6" opacity={0.25 + lid * 0.35} />)}<rect y={900} width={W} height={180} fill="#c9783f" /><rect y={900} width={W} height={12} fill="#e9a568" /><ellipse cx={bx} cy={965} rx={330} ry={34} fill="url(#sh)" />
    <g transform={`translate(${bx - 190} ${by - 330}) scale(1 ${1})`}><g transform={`rotate(${-lid * 112})`}><path d="M0 0H380V-34H0Z" fill="url(#y)" stroke={K} strokeWidth={8} /></g></g>
    {h > 12 && ra(13, (i) => { const q = i / 12, q2 = (i + 0.5) / 12; return <g key={i}><ellipse cx={spx(q)} cy={spy(q)} rx={64 - q * 14} ry={9 + h / 60} fill="none" stroke="#5c6a7a" strokeWidth={15} /><ellipse cx={spx(q)} cy={spy(q) - 3} rx={64 - q * 14} ry={9 + h / 60} fill="none" stroke="#dbe4ee" strokeWidth={6} /></g>; })}
    {h > 12 && <g transform={`translate(${tp[0]} ${tp[1]}) rotate(${sw}) scale(${cl(0.5 + h / 500, 0.5, 1.25)})`}><path d="M-60 -20L-120 50L-50 30ZM60 -20L120 50L50 30Z" fill="url(#b)" stroke={K} strokeWidth={8} strokeLinejoin="round" /><path d="M0 -250C66 -190 78 -90 58 34H-58C-78 -90 -66 -190 0 -250Z" fill="url(#y)" stroke={K} strokeWidth={9} /><path d="M0 -250C32 -221 52 -183 63 -140H-63C-52 -183 -32 -221 0 -250Z" fill="url(#r)" stroke={K} strokeWidth={8} /><circle cy={-74} r={33} fill="#dff3ff" stroke={K} strokeWidth={9} /><path d="M-14 -84a16 16 0 0 1 14 -10" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" /><path d="M-60 -16H60" stroke="#d6362a" strokeWidth={14} /><rect x={-46} y={28} width={92} height={20} rx={6} fill="#5c6a7a" stroke={K} strokeWidth={7} /></g>}
    <g transform={`rotate(${sk * 0.4} ${bx} ${by}) translate(${sk} 0)`}><rect x={bx - 190} y={by - 330} width={380} height={330} rx={10} fill="url(#r)" stroke={K} strokeWidth={11} />{[[-130, -270], [0, -270], [130, -270], [-130, -60], [0, -60], [130, -60]].map(([x, y], i) => <path key={i} d="M0 -24L6 -7L24 -7L10 4L15 22L0 11L-15 22L-10 4L-24 -7L-6 -7Z" fill="#ffcb3a" transform={`translate(${bx + x} ${by + y})`} />)}<circle cx={bx} cy={by - 165} r={82} fill="url(#y)" stroke={K} strokeWidth={9} /><path d="M-26 0V-32L30 0L-26 32Z" fill="#d6362a" stroke={K} strokeWidth={6} strokeLinejoin="round" transform={`translate(${bx + 4} ${by - 165})`} /><path d={`M${bx - 170} ${by - 310}V${by - 20}`} stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.35} /><path d={`M${bx - 190} ${by - 318}H${bx + 190}M${bx - 190} ${by - 12}H${bx + 190}`} stroke="#2f86d0" strokeWidth={22} />
      <g transform={`translate(${bx + 190} ${by - 165})`}><path d="M0 0H44" stroke={K} strokeWidth={22} /><path d={`M44 0L${44} ${-Math.cos(cr * TAU) * 78}`} stroke={K} strokeWidth={20} strokeLinecap="round" /><path d={`M44 ${-Math.cos(cr * TAU) * 78}h60`} stroke={K} strokeWidth={34} strokeLinecap="round" /><path d={`M50 ${-Math.cos(cr * TAU) * 78}h48`} stroke="#2f86d0" strokeWidth={20} strokeLinecap="round" /></g></g>
    {t > 0.3 && t < 0.7 && ra(40, (i) => { const q = (t - 0.3) / 0.4, a = -Math.PI * (0.15 + 0.7 * (i * 0.618 % 1)), v = 500 + i * 71 % 600; return <rect key={i} x={bx + Math.cos(a) * v * (1 - Math.exp(-q * 4))} y={by - 360 + Math.sin(a) * v * (1 - Math.exp(-q * 4)) + q * q * 900} width={22} height={12} fill={['#d6362a', '#ffcb3a', '#2f86d0', '#fff'][i % 4]} transform={`rotate(${q * 900 + i * 40} ${bx + Math.cos(a) * v * (1 - Math.exp(-q * 4)) + 11} ${by - 354 + Math.sin(a) * v * (1 - Math.exp(-q * 4)) + q * q * 900})`} opacity={1 - q} />; })}
  </Sv><Gr a={0.09} s={2} /></>; };
