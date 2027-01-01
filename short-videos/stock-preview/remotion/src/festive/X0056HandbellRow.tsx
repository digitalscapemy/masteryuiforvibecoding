import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** 0 -> 1 (a..b), kekal, 1 -> 0 (c..d). */
const hold = (t: number, a: number, b: number, c: number, d: number) => ss(a, b, t) - ss(c, d, t);
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;

const N = 7;
export const X0056HandbellRow: React.FC = () => {
  const t = useT();

  return (
    <Svg bg="#0c3329">
      <defs><RG id="b" c={['#1f6b55', '#104436 .5', '#061f19']} y={0.55} r={0.75} /><LG id="bl" h c={['#7a4f10', '#f6d27a .26', '#fff3c0 .36', '#d79f35 .58', '#8a5a14 .85', '#5c3a08']} /><LG id="hd" h c={['#2a1410', '#8f4630 .4', '#3a1c14']} /><LG id="vl" c={['#14594a', '#08281f']} /><RG id="g" c={['#ffe9a0 0 .6', '#ffd060 .5 .15', '#ffd060 1 0']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />
      {seq(29).map((i) => <path key={i} d={`M${960 + (i - 14) * 30} 1080L${960 + (i - 14) * 190} -40`} stroke="#d9ae55" strokeWidth={i % 2 ? 1.5 : 3.5} opacity={0.12} />)}
      <path d="M0 850H1920V1080H0Z" fill="url(#vl)" />{seq(16).map((i) => <path key={i} d={`M${i * 130 - 40} 850C${i * 130 + 10} 930 ${i * 130 - 60} 1000 ${i * 130 + 20} 1080H${i * 130 + 70}C${i * 130 - 10} 1000 ${i * 130 + 60} 930 ${i * 130 + 10} 850Z`} fill="#2b8a70" opacity={0.28} />)}<path d="M0 850H1920" stroke="#e8c068" strokeWidth={7} />
      {seq(N).map((i) => {
        const x = 240 + i * 240, s = 0.78 + 0.34 * Math.sin((i / (N - 1)) * Math.PI), c = i / N, d1 = mod(t - c - 0.07), ring = (v: number) => (v < 0.3 ? Math.sin(v * TAU * 12) * Math.exp(-v * 11) : 0), a = 22 * ring(d1), lift = -46 * hold(d1, 0, 0.02, 0.1, 0.2) * s;
        return <g key={i} transform={`translate(${x} 850)`}><ellipse cy={6} rx={92 * s} ry={13} fill="#03120e" opacity={0.6} /><circle cy={-190 * s} r={260 * s} fill="url(#g)" opacity={Math.exp(-d1 * 9)} />
          {[0, 1, 2].map((k) => { const p = (d1 - k * 0.025) / 0.24; return p > 0 && p < 1 && [-1, 1].map((q) => <path key={`${k}${q}`} d={`M${q * (70 + p * 130) * s} ${-20 * s}A${(120 + p * 130) * s} ${(120 + p * 130) * s} 0 0 ${q > 0 ? 0 : 1} ${q * (70 + p * 130) * s} ${-190 * s}`} stroke="#ffe39a" strokeWidth={5} fill="none" strokeLinecap="round" opacity={(1 - p) * 0.8} />); })}
          <g transform={`translate(0 ${lift}) rotate(${a} 0 ${-330 * s}) scale(${s})`}>
            <circle cx={-a * 1.6} cy={-6} r={17} fill="#8a5a14" /><path d="M-26 -214C-30 -130 -58 -90 -82 -34Q-90 -14 -92 0H92Q90 -14 82 -34C58 -90 30 -130 26 -214Q0 -228 -26 -214Z" fill="url(#bl)" /><path d="M-86 -24Q0 -6 86 -24M-76 -48Q0 -30 76 -48" stroke="#7a4f10" strokeWidth={4} fill="none" opacity={0.7} /><path d="M-92 0Q0 18 92 0Q0 -12 -92 0Z" fill="#6b430c" /><rect x={-20} y={-236} width={40} height={26} rx={6} fill="url(#bl)" /><path d="M-15 -236C-26 -300 -26 -360 0 -372C26 -360 26 -300 15 -236Z" fill="url(#hd)" /><path d="M-16 -262H16M-20 -290H20" stroke="#e8c068" strokeWidth={5} /><path d="M-38 -150C-44 -110 -58 -82 -68 -58" stroke="#fff" strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.6} />
          </g></g>;
      })}
      {rg(3, 40, (r, i) => <circle key={i} cx={r() * W} cy={mod(r() - t) * 860} r={1.5 + r() * 3} fill="#ffe39a" opacity={0.15 + 0.45 * (0.5 + 0.5 * wave(t, 2, r()))} />)}
    </Svg>
  );
};
