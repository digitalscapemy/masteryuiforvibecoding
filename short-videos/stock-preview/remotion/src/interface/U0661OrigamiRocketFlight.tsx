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

/** roket origami terbang melalui awan kertas. */
export const U0661OrigamiRocketFlight: React.FC = () => { const t = useT(); const Cl: React.FC<{x: N; y: N; s: N; f?: N}> = ({x, y, s, f = 1}) => <g transform={`translate(${x} ${y}) scale(${s * f} ${s})`}><path d="M-190 60L-120 -30L-60 -10L-10 -100L80 -40L130 -60L200 60Z" fill="#5f8fb5" opacity={0.22} transform="translate(18 40)" /><path d="M-190 60L-120 -30L-60 60Z" fill="#fff" /><path d="M-120 -30L-60 -10L-60 60Z" fill="#dbe7f1" /><path d="M-60 -10L-10 -100L40 60H-60Z" fill="#f7fbff" /><path d="M-10 -100L80 -40L40 60Z" fill="#cddded" /><path d="M80 -40L130 -60L200 60H40Z" fill="#fff" /><path d="M130 -60L200 60H110Z" fill="#dbe7f1" /></g>;
  return <><Sv><defs><LG id="s" c={['#a9d1ea', '#dceffa', '#f8fcff']} /></defs><rect width={W} height={H} fill="url(#s)" />{ra(4, (i) => <path key={i} d={pg([[i * 560 - 200, 1080], [i * 560 + 120, 700 + i % 2 * 70], [i * 560 + 480, 1080]])} fill={i % 2 ? '#c3dded' : '#b4d3e7'} />)}{ra(4, (i) => <path key={i} d={pg([[i * 560 + 120, 700 + i % 2 * 70], [i * 560 + 480, 1080], [i * 560 + 190, 1080]])} fill="#9fc4dd" />)}
    {ra(6, (i) => { const q = md(i * 0.1667 + t); return <Cl key={i} x={2200 - q * 2700} y={120 + (i * 0.618 % 1) * 560 + q * 190} s={0.55} f={i % 2 ? 1 : -1} />; })}
    <g transform={`translate(${1180 + wave(t, 1) * 26} ${470 + wave(t, 2) * 20}) rotate(${58 + wave(t, 1, 0.2) * 4}) scale(1.35)`}><g opacity={0.2} transform="translate(70 40)"><path d="M0 -270L84 -120L90 130L170 240L0 180L-170 240L-90 130L-84 -120Z" fill="#234" /></g>
      <path d="M-90 40L-180 236L-60 160Z" fill="#a8201a" /><path d="M-90 40L-180 236L-110 130Z" fill="#d93a30" /><path d="M90 40L180 236L60 160Z" fill="#8a1813" /><path d="M90 40L180 236L120 130Z" fill="#c22d25" /><path d="M0 -270L-90 -110L-90 150L0 190Z" fill="#fff" /><path d="M0 -270L90 -110L90 150L0 190Z" fill="#d5dfe9" /><path d="M0 -270L-90 -110L0 -90Z" fill="#e8463b" /><path d="M0 -270L90 -110L0 -90Z" fill="#b52a22" /><path d="M-90 -110L0 -90L-90 20Z" fill="#eef4f9" /><path d="M0 190L-50 168L0 60L50 168Z" fill="#e8463b" /><path d="M0 190V60L50 168Z" fill="#b52a22" /><path d="M0 -50L46 0L0 50L-46 0Z" fill="#5fa9d6" /><path d="M0 -50V50L46 0Z" fill="#3b86b6" />
      {[-1, 0, 1].map((k) => { const l = 110 + 46 * (0.5 + 0.5 * wave(t, 8, k * 0.3)); return <g key={k} transform={`translate(${k * 34} ${196 - Math.abs(k) * 14})`}><path d={`M-20 0L0 ${l}L0 0Z`} fill="#ffc24a" /><path d={`M20 0L0 ${l}L0 0Z`} fill="#ef8f2a" /></g>; })}</g>
    {ra(4, (i) => { const q = md(i * 0.25 + t * 2); return <Cl key={i} x={2400 - q * 3100} y={[860, 250, 1000, 700][i] + q * 200} s={1.15 + i % 2 * 0.3} f={i % 2 ? -1 : 1} />; })}
  </Sv><Gr a={0.06} /></>; };
