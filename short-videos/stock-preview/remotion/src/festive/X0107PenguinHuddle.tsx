import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;

type P = {x: number; y: number; s: number; p: number; b: boolean; f: number};
const PN: P[] = (() => { const r = mulberry32(8), o: P[] = []; [[560, 0.6, 15], [650, 0.76, 13], [760, 0.96, 11], [895, 1.2, 8]].forEach(([y, s, n], k) => { for (let i = 0; i < n; i++) o.push({x: 960 + ((i + 0.5) / n - 0.5) * (1180 + k * 190) + (r() - 0.5) * 26, y: y + (r() - 0.5) * 14, s: s * (0.94 + r() * 0.1), p: r(), b: k > 1 && (i * 7 + k) % 4 === 1, f: r() > 0.5 ? 1 : -1}); }); return o; })();
export const X0107PenguinHuddle: React.FC = () => {
  const t = useT();

  return (
    <Svg bg="#cfe2f2">
      <defs><LG id="s" c={['#b5d3ea', '#dfeefa .6', '#f4f9fd']} /><LG id="be" h c={['#dfe8f2', '#ffffff .4', '#cfdcea']} /><LG id="ck" c={['#ffc24a', '#fff3cf']} /></defs>
      <rect width={W} height={H} fill="url(#s)" /><path d="M0 470L240 380L420 440L700 330L900 430L1180 350L1420 440L1660 370L1920 460V1080H0Z" fill="#c3dbee" /><path d="M0 540C500 500 1300 510 1920 540V1080H0Z" fill="#e6f1fa" />
      {PN.map((q, i) => { const w = 5 * wave(t, 2, q.x / 2600 + q.y / 900), dx = 10 * wave(t, 1, q.x / 2600), hop = Math.abs(wave(t, 2, q.x / 2600 + q.y / 900 + 0.25)) * 5, hd = 9 * wave(t, 1, q.p), bl = pulse(t, q.p, 0.007) + pulse(t, mod(q.p + 0.4), 0.007); return <g key={i} transform={`translate(${q.x + dx} ${q.y + 100 * q.s - hop}) scale(${q.s}) rotate(${w})`}>
        <ellipse cy={6 + hop} rx={74} ry={13} fill="#9fbdd8" opacity={0.6} /><path d="M-40 2Q-58 2 -52 -10H-8Q-10 4 -24 4ZM40 2Q58 2 52 -10H8Q10 4 24 4Z" fill="#4a5168" /><path d="M-70 -60C-84 -150 -60 -236 0 -240C60 -236 84 -150 70 -60C64 -14 40 0 0 0C-40 0 -64 -14 -70 -60Z" fill="#39415c" /><path d="M-50 -62C-60 -140 -38 -196 0 -198C38 -196 60 -140 50 -62C46 -24 30 -10 0 -10C-30 -10 -46 -24 -50 -62Z" fill="url(#be)" /><path d="M-46 -130C-40 -180 -20 -198 0 -198C20 -198 40 -180 46 -130C20 -158 -20 -158 -46 -130Z" fill="#ffe2a0" opacity={0.75} />
        <g transform={`rotate(${-7 - w * 0.8} -66 -170)`}><path d="M-62 -178C-92 -140 -96 -90 -84 -52C-68 -74 -58 -120 -56 -160Z" fill="#2e354d" /></g><g transform={`rotate(${7 - w * 0.8} 66 -170)`}><path d="M62 -178C92 -140 96 -90 84 -52C68 -74 58 -120 56 -160Z" fill="#2e354d" /></g>
        <g transform={`translate(0 -232) rotate(${hd * 0.5}) translate(${hd * 0.7} 0)`}><path d="M-46 12C-50 -40 -28 -66 0 -66C28 -66 50 -40 46 12C30 30 -30 30 -46 12Z" fill="#2e354d" /><path d="M-44 2C-48 -20 -36 -30 -26 -26C-22 -6 -26 12 -36 18ZM44 2C48 -20 36 -30 26 -26C22 -6 26 12 36 18Z" fill="url(#ck)" /><ellipse cx={-17} cy={-26} rx={5.5} ry={6.5 * (1 - bl)} fill="#fff" /><ellipse cx={17} cy={-26} rx={5.5} ry={6.5 * (1 - bl)} fill="#fff" /><circle cx={-17 + hd * 0.15} cy={-26} r={3.4 * (1 - bl)} fill="#10131f" /><circle cx={17 + hd * 0.15} cy={-26} r={3.4 * (1 - bl)} fill="#10131f" /><path d={`M${-8 + hd * 0.3} -14Q${hd * 0.5} -20 ${8 + hd * 0.3} -14L${hd * 0.6} 6Z`} fill="#f08a4a" /><path d="M-30 -60Q0 -80 30 -60Q0 -66 -30 -60Z" fill="#fff" /></g>
        {q.b && <g transform={`translate(${q.f * 18} 2) rotate(${-w * 1.3})`}><path d="M-34 -30C-38 -70 -22 -92 0 -92C22 -92 38 -70 34 -30C32 -6 20 0 0 0C-20 0 -32 -6 -34 -30Z" fill="#aebbcf" /><path d="M-20 -30C-22 -54 -12 -64 0 -64C12 -64 22 -54 20 -30C18 -14 10 -8 0 -8C-10 -8 -18 -14 -20 -30Z" fill="#dfe7f2" /><path d="M-26 -84C-28 -118 26 -118 26 -84C24 -66 -24 -66 -26 -84Z" fill="#39415c" /><path d="M-20 -84C-20 -102 -2 -100 0 -90C2 -100 20 -102 20 -84C18 -72 -18 -72 -20 -84Z" fill="#fff" /><circle cx={-9} cy={-87} r={3.6} fill="#10131f" /><circle cx={9} cy={-87} r={3.6} fill="#10131f" /><path d="M-5 -82H5L0 -74Z" fill="#f08a4a" /></g>}</g>; })}
      <path d="M0 1010C400 980 900 1020 1300 996C1600 980 1800 1004 1920 1000V1080H0Z" fill="#fff" />
      {rg(5, 190, (r, i) => { const k = 1 + (i % 3), p = mod(r() + t * k), y = r() * 1080 + p * 200 - 100, L = 10 + r() * 34; return <path key={i} d={`M${W + 60 - p * (W + 200)} ${y}l${-L} ${L * 0.16}`} stroke="#fff" strokeWidth={3 + r() * 5} strokeLinecap="round" opacity={0.5 + r() * 0.45} />; })}
    </Svg>
  );
};
