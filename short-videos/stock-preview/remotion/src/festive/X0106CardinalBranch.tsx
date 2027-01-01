import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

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
const Snow: React.FC<{t: number; n?: number; s?: number; c?: string; r?: number[]; o?: number; w?: number}> = ({t, n = 120, s = 5, c = '#ffffff', r = [1.5, 5], o = 0.9, w = 26}) => <g fill={c}>{rg(s, n, (q, i) => {
  const a = q(), b = q(), d = q(), k = d > 0.6 ? 2 : 1;
  return <circle key={i} cx={a * W + wave(t, 1 + (i % 2), q()) * w} cy={mod(b + k * t) * (H + 40) - 20} r={r[0] + d * d * (r[1] - r[0])} opacity={o * (0.45 + 0.55 * q())} />;
})}</g>;

export const X0106CardinalBranch: React.FC = () => {
  const t = useT();

  const hd = hold(t, 0.1, 0.14, 0.34, 0.38) - hold(t, 0.56, 0.6, 0.78, 0.82), sx = 1 - 1.0 * Math.abs(0) , bl = pulse(t, 0.22, 0.008) + pulse(t, 0.66, 0.008), bob = 2.4 * wave(t, 2), tl = 4 * wave(t, 3) * (0.4 + 0.6 * pulse(t, 0.5, 0.1)); void sx;
  const clump = (x: number, y: number, a: number) => { const p = (mod(t - a)) / 0.3; return p < 1 && <g>{seq(9).map((i) => <circle key={i} cx={x + Math.sin(i * 2.7) * (22 + p * 46)} cy={y + p * p * 700 + Math.cos(i * 1.9) * 16} r={(16 - i) * (1 - p * 0.5)} fill="#fff" opacity={1 - p * 0.8} />)}</g>; };
  return (
    <Svg bg="#aebccb">
      <defs><RG id="b" c={['#e6ebef', '#b7c4d2 .5', '#7f92a8']} x={0.4} y={0.35} r={0.85} /><LG id="bd" d c={['#ff6a52', '#d3202a .45', '#8c0f1f']} /><LG id="wg" c={['#a81a26', '#5f0d1a']} /><LG id="br" c={['#7a5a46', '#3c2a22']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />{rg(4, 30, (r, i) => <ellipse key={i} cx={r() * W} cy={r() * H} rx={50 + r() * 170} ry={26 + r() * 80} fill={i % 2 ? '#fff' : '#8799b0'} opacity={0.13} transform={`rotate(${r() * 50 - 25} ${W / 2} ${H / 2})`} />)}
      {[[250, -40, 1120, 26], [520, -40, 1120, 15], [1760, -40, 1120, 34]].map(([x, a, b, w], i) => <path key={i} d={`M${x} ${a}C${x + 20} 300 ${x - 30} 700 ${x + 14} ${b}`} stroke="#8b9cb0" strokeWidth={w} fill="none" opacity={0.55} />)}
      <g transform={`rotate(${0.5 * wave(t, 1)} 1940 760)`}>
        <path d="M1940 720C1700 770 1400 760 1120 800C960 822 800 800 660 840C900 850 1000 850 1140 846C1420 832 1700 836 1940 800Z" fill="url(#br)" /><path d="M1300 784C1220 720 1140 700 1060 640M1560 766C1500 660 1520 600 1480 540M900 820C840 780 800 720 740 700M1420 800C1380 880 1300 920 1240 1000" stroke="#4a342a" strokeWidth={15} fill="none" strokeLinecap="round" /><path d="M1060 640C1020 620 1000 590 990 560M1480 540C1450 500 1460 470 1440 430M740 700C700 690 680 660 650 650" stroke="#4a342a" strokeWidth={8} fill="none" strokeLinecap="round" />
        <path d="M1940 712C1700 756 1420 744 1120 788C960 808 820 790 690 828C660 832 700 806 740 800C900 766 1000 790 1120 762C1300 726 1420 738 1520 726C1700 712 1800 700 1940 672Z" fill="#fff" /><path d="M1940 720C1700 764 1420 752 1120 794C960 812 820 796 690 830C900 820 1000 822 1120 804C1420 766 1700 774 1940 732Z" fill="#c3d0de" /><path d="M1296 776C1230 716 1150 690 1066 630L1076 620C1160 672 1240 700 1310 764ZM1552 752C1494 650 1512 600 1474 542L1488 536C1524 600 1510 650 1570 748Z" fill="#fff" />
        {[[990, 556, 3], [650, 648, 2], [1440, 428, 3], [1240, 1004, 4], [1076, 660, 2], [740, 712, 3]].map(([x, y, n], k) => <g key={k} transform={`rotate(${3 * wave(t, 2, k * 0.17)} ${x} ${y})`}>{seq(n).map((i) => <g key={i} transform={`translate(${x + (i - (n - 1) / 2) * 24} ${y + 26 + (i % 2) * 15})`}><path d="M0 -30Q4 -20 0 -10" stroke="#4a342a" strokeWidth={4} fill="none" /><circle r={14} fill="#c4242c" /><path d="M-13 -6Q0 -22 13 -6Q0 -10 -13 -6Z" fill="#fff" /><circle cx={-4} cy={-1} r={3} fill="#ffb0a0" /></g>)}</g>)}
        <g transform={`translate(1360 ${590 + bob * 0.4})`}>
          <g transform={`rotate(${tl} 70 90)`}><path d="M60 60C110 130 150 240 176 330L140 344C110 260 60 170 20 110Z" fill="#8c0f1f" /><path d="M70 90C110 150 140 240 160 330" stroke="#5f0d1a" strokeWidth={5} fill="none" /></g>
          <path d="M-20 148v32M20 146v34M-34 184h32M6 184h32M-20 180l-16 10M20 180l-14 10" stroke="#3c2a22" strokeWidth={9} strokeLinecap="round" />
          <path d={`M-104 -20C-108 ${60 + bob} -70 ${140 + bob} 0 ${158 + bob}C60 166 104 120 106 60C108 0 80 -60 30 -84C-30 -100 -100 -80 -104 -20Z`} fill="url(#bd)" /><path d="M-92 30C-80 100 -40 146 10 154C-20 120 -40 80 -40 30Z" fill="#ff8a6a" opacity={0.5} /><path d="M30 -40C96 -20 128 50 110 140C100 190 80 196 62 172C20 120 -6 40 30 -40Z" fill="url(#wg)" /><path d="M44 10C74 50 90 100 88 160M62 -6C96 40 108 90 102 146M32 40C54 80 70 120 74 160" stroke="#3f0812" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.6} />
          <g transform={`translate(-22 -86) scale(${Math.abs(hd) > 0.5 && hd < 0 ? -1 : 1} 1) rotate(${-5 * Math.abs(hd) - 3 * wave(t, 1)}) scale(${0.62 + 0.38 * Math.abs(Math.abs(hd) * 2 - 1)} 1)`}><path d="M-64 20C-76 -30 -40 -66 -6 -74C6 -110 40 -140 72 -150C62 -110 66 -80 62 -50C84 -10 60 46 10 52C-30 56 -58 48 -64 20Z" fill="#dc2a30" /><path d="M-4 -74C8 -106 40 -138 72 -150C60 -116 54 -90 40 -64Z" fill="#a81a26" /><path d="M-66 -8C-50 -34 -18 -30 -8 -6C0 20 -14 44 -42 42C-60 38 -72 16 -66 -8Z" fill="#23161c" /><path d="M-52 -12C-80 -22 -112 -6 -120 10C-104 30 -76 30 -50 22Z" fill="#f39a3a" /><path d="M-118 10Q-84 6 -50 8" stroke="#a85a14" strokeWidth={4} fill="none" /><ellipse cx={-20} cy={-18} rx={10} ry={11 * (1 - bl)} fill="#0e0a10" /><circle cx={-23} cy={-22} r={3.4} fill="#fff" opacity={1 - bl} /></g>
          <path d="M40 -96Q70 -104 92 -80Q62 -84 40 -96Z" fill="#fff" opacity={0} />
        </g>
        {clump(1100, 770, 0.04)}{clump(1660, 720, 0.42)}{clump(860, 796, 0.7)}
      </g>
      <Snow t={t} n={130} s={9} r={[2, 8]} />
    </Svg>
  );
};
