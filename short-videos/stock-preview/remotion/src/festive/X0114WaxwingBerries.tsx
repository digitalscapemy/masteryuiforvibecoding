import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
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

const Bird: React.FC<{pk: number; bl: number; f: number; t: number; p: number; berry: boolean}> = ({pk, bl, f, t, p, berry}) => <g transform={`scale(${f} 1)`}>
  <path d="M-70 30C-110 70 -140 110 -158 150L-128 160C-104 126 -70 90 -40 64Z" fill="#5c5a62" /><path d="M-158 150L-128 160L-136 172L-166 162Z" fill="#f2c23a" /><path d="M-14 86l-4 36M12 88l4 34" stroke="#3a3036" strokeWidth={6} strokeLinecap="round" />
  <path d="M-84 30C-90 -20 -40 -62 20 -66C66 -66 84 -30 76 16C68 66 20 98 -24 92C-62 88 -82 64 -84 30Z" fill="url(#bb)" /><path d="M-60 76C-40 92 0 98 30 84C10 70 -30 66 -60 76Z" fill="#b5623f" opacity={0.7} /><path d="M-96 44C-90 -6 -44 -36 10 -30C40 -26 40 14 10 40C-20 62 -66 74 -112 84Z" fill="#8f8a92" /><path d="M-112 84C-80 70 -50 58 -24 44L-34 30C-64 44 -90 58 -116 72Z" fill="#3f3c46" /><path d="M-62 52l20 -9M-46 46l20 -10" stroke="#fff" strokeWidth={7} /><path d="M-92 72l26 -11" stroke="#f2c23a" strokeWidth={6} /><path d="M-26 36l10 -5M-16 31l9 -5" stroke="#e23a34" strokeWidth={7} strokeLinecap="round" />
  <g transform={`translate(44 -48) rotate(${pk * 40 + 3 * wave(t, 1, p)})`}><path d="M-44 16C-50 -26 -22 -54 10 -52C-6 -74 -34 -92 -64 -96C-54 -72 -50 -50 -46 -26C-60 -10 -56 10 -44 16Z" fill="#b98a78" /><path d="M-44 20C-50 -24 -18 -52 14 -50C44 -46 58 -20 50 6C40 36 -20 44 -44 20Z" fill="#c99a86" /><path d="M-26 -20C-6 -32 30 -32 50 -12L54 2C34 -4 4 -4 -22 -8Z" fill="#211c24" /><path d="M14 10C30 6 44 4 52 4C50 22 36 36 18 36C10 28 8 18 14 10Z" fill="#211c24" /><path d="M48 -10L78 4L48 12Z" fill="#3a3540" /><ellipse cx={24} cy={-13} rx={6} ry={6 * (1 - bl)} fill="#120e14" /><circle cx={26} cy={-15} r={2} fill="#fff" opacity={1 - bl} />{berry && <circle cx={80} cy={6} r={13} fill="#d8412f" />}</g></g>;
export const X0114WaxwingBerries: React.FC = () => {
  const t = useT();

  const pk = (c: number) => pulse(t, c, 0.03), sw = 1.3 * wave(t, 1) + 0.5 * wave(t, 3);
  const cl1 = (x: number, y: number, n: number, k: number) => <g key={k} transform={`translate(${x} ${y}) rotate(${5 * wave(t, 2, k * 0.17)})`}><path d="M0 -60C4 -40 0 -20 0 0M0 -24C-20 -14 -34 0 -40 10M0 -24C20 -14 34 0 40 10" stroke="#7a4a3a" strokeWidth={5} fill="none" strokeLinecap="round" />{seq(n).map((i) => { const a = i * 2.4, R = Math.sqrt(i) * 17; return <g key={i} transform={`translate(${Math.cos(a) * R * 1.15} ${18 + Math.sin(a) * R * 0.85})`}><circle r={15} fill={['#d8412f', '#e8603f', '#c22f2a'][i % 3]} opacity={0.94} /><circle cx={-5} cy={-5} r={4} fill="#ffd9c0" opacity={0.8} /><circle cy={7} r={2.4} fill="#6b1a18" /></g>; })}<path d="M-44 -2Q-20 -26 0 -20Q24 -26 46 -2Q20 -12 0 -9Q-20 -12 -44 -2Z" fill="#fff" opacity={0.95} /></g>;
  return (
    <Svg bg="#e3ebf0">
      <defs><RG id="b" c={['#f8fafa', '#e2eaef .55', '#b5c6d3']} x={0.35} y={0.35} r={0.9} /><LG id="bb" c={['#c9a596', '#b59a98 .5', '#d9cfca']} />{[['#9fb8c9', 0], ['#e8cdbb', 1], ['#c3b9d0', 2]].map(([c, i]) => <RG key={i} id={`w${i}`} c={[`${c} 0 .5`, `${c} .7 .32`, `${c} .9 .4`, `${c} 1 0`]} />)}</defs>
      <rect width={W} height={H} fill="url(#b)" />{[[300, 300, 380, 0], [700, 820, 420, 1], [1500, 250, 460, 2], [1700, 880, 380, 0], [1050, 500, 340, 1]].map(([x, y, r, k], i) => <ellipse key={i} cx={x + 12 * wave(t, 1, i / 5)} cy={y} rx={r} ry={r * 0.7} fill={`url(#w${k})`} opacity={0.7} />)}{rg(2, 70, (r, i) => <circle key={i} cx={r() * W} cy={r() * H} r={1 + r() * 4} fill={i % 2 ? '#9fb8c9' : '#d8a58f'} opacity={0.25} />)}
      <g transform={`rotate(${sw} 1980 300)`}>
        <path d="M1980 250C1760 320 1560 420 1380 470C1200 520 1020 520 820 600" stroke="#6b4a40" strokeWidth={30} fill="none" strokeLinecap="round" /><path d="M1980 242C1760 312 1560 412 1380 462C1200 512 1020 512 820 594" stroke="#9a7466" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.7} /><path d="M1640 384C1600 500 1620 620 1570 740M1380 470C1330 560 1350 660 1290 760M1160 514C1120 590 1110 650 1060 700M1480 436C1440 340 1460 260 1410 190M1040 530C1000 460 960 430 900 400" stroke="#6b4a40" strokeWidth={13} fill="none" strokeLinecap="round" />
        <path d="M1900 262C1760 306 1560 404 1380 454C1240 492 1100 500 960 536C1100 486 1240 476 1380 436C1560 384 1740 290 1900 244Z" fill="#fff" />
        {cl1(1570, 800, 12, 1)}{cl1(1290, 820, 14, 2)}{cl1(1060, 760, 11, 3)}{cl1(1410, 236, 7, 4)}{cl1(900, 450, 8, 5)}{cl1(820, 660, 9, 6)}
        {[[1480, 210, -40], [1380, 180, -130], [930, 396, -60], [1100, 700, 60], [1620, 620, 20]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + 4 * wave(t, 2, i * 0.2)})`}>{seq(4).map((k) => <path key={k} transform={`translate(${k * 15} 0) rotate(${k % 2 ? 44 : -44})`} d="M0 0C12 -12 34 -12 46 0C34 10 12 10 0 0Z" fill={['#c98a4a', '#b5623f'][k % 2]} opacity={0.75} />)}</g>)}
        <g transform="translate(1560 316) scale(1.15)"><Bird pk={-pk(0.2) * 0.3 + pk(0.55)} bl={pulse(t, 0.1, 0.008) + pulse(t, 0.8, 0.008)} f={-1} t={t} p={0} berry={false} /></g><g transform="translate(1210 392) scale(1.25)"><Bird pk={pk(0.3) + pk(0.42) * 0.9 + pk(0.84)} bl={pulse(t, 0.62, 0.008)} f={1} t={t} p={0.4} berry={t > 0.44 && t < 0.72} /></g><g transform="translate(1770 224) scale(.95)"><Bird pk={-0.4 * pk(0.66)} bl={pulse(t, 0.35, 0.008)} f={-1} t={t} p={0.7} berry={t > 0.1 && t < 0.5} /></g>
      </g>
      {[0.44, 0.87].map((a, i) => { const p = mod(t - a) / 0.2; return p < 1 && <circle key={i} cx={1290 - i * 30} cy={800 + p * p * 420} r={13} fill="#d8412f" />; })}
      <Snow t={t} n={90} s={3} r={[2, 7]} />
    </Svg>
  );
};
