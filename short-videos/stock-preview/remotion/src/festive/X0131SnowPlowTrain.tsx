import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const Snow: React.FC<{t: number; n?: number; s?: number; c?: string; r?: number[]; o?: number; w?: number}> = ({t, n = 120, s = 5, c = '#ffffff', r = [1.5, 5], o = 0.9, w = 26}) => <g fill={c}>{rg(s, n, (q, i) => {
  const a = q(), b = q(), d = q(), k = d > 0.6 ? 2 : 1;
  return <circle key={i} cx={a * W + wave(t, 1 + (i % 2), q()) * w} cy={mod(b + k * t) * (H + 40) - 20} r={r[0] + d * d * (r[1] - r[0])} opacity={o * (0.45 + 0.55 * q())} />;
})}</g>;

const rl = (s: number, n: number, f: (r: () => number, i: number) => React.ReactNode) => rg(s, n, f);
const MT = (y: number, a: number, n: number, s: number) => { const r = mulberry32(s), p: number[][] = []; for (let i = 0; i < n; i++) p.push([(i / n) * W, y - (i % 2 ? 0.5 + r() * 0.5 : r() * 0.25) * a]); return [...p, ...p.map(([x, q]) => [x + W, q]), [2 * W, p[0][1]]]; };
const M1 = MT(640, 330, 8, 3), M2 = MT(740, 200, 10, 6);
export const X0131SnowPlowTrain: React.FC = () => {
  const t = useT();

  const jig = 2 * wave(t, 20) + 1.4 * wave(t, 13), TX = 980;
  return (
    <Svg bg="#f3dcb4">
      <defs><LG id="s" c={['#3f8f9c', '#8fc4b8 .45', '#f6dfb2']} /><LG id="sn" c={['#ffffff', '#cfe3e6']} /></defs>
      <rect width={W} height={H} fill="url(#s)" /><circle cx={420} cy={380} r={130} fill="#f2b04a" />{seq(20).map((i) => <path key={i} transform={`rotate(${i * 18 + t * 18} 420 380)`} d="M420 220L408 150H432Z" fill="#f2b04a" />)}
      <g transform={`translate(${-mod(t) * W} 0)`}><path d={poly([...M1, [2 * W, 1080], [0, 1080]])} fill="#6fa3ac" />{M1.map(([x, y], i) => i % 2 === 1 && <g key={i}><path d={poly([[x, y], [x + 120, y + 130], [x + 60, y + 104], [x + 24, y + 150], [x - 20, y + 110], [x - 66, y + 140], [x - 104, y + 112]])} fill="#fdf6e6" /><path d={poly([[x, y], [x + 120, y + 130], [x + 60, y + 104], [x + 24, y + 150]])} fill="#dbe8e4" /></g>)}</g>
      <g transform={`translate(${-mod(t * 2) * W} 0)`}><path d={poly([...M2, [2 * W, 1080], [0, 1080]])} fill="#3f7a86" />{rl(8, 16, (r, i) => { const x = (i / 16) * W + r() * 60, h = 110 + r() * 130; return [0, W].map((o) => <g key={`${i}${o}`} transform={`translate(${x + o} 770)`}><path d={`M0 ${-h}L${h * 0.26} 0H${-h * 0.26}Z`} fill="#1f5560" /><path d={`M0 ${-h}L${h * 0.26} 0H0Z`} fill="#17424d" /><path d={`M0 ${-h}L${h * 0.1} ${-h * 0.6}L0 ${-h * 0.66}L${-h * 0.1} ${-h * 0.6}Z`} fill="#fdf6e6" /></g>); })}</g>
      <path d="M0 770C400 740 900 780 1300 758C1600 744 1800 760 1920 756V1080H0Z" fill="#e6f0ee" /><g transform={`translate(${-mod(t * 6) * 480} 0)`}>{seq(6).map((i) => <g key={i} transform={`translate(${i * 480 + 60} 790)`}><path d="M0 60V-190M-34 -160H34M-26 -130H26" stroke="#5c4436" strokeWidth={9} /><path d="M-34 -166q3 -8 6 0M28 -166q3 -8 6 0" stroke="#fff" strokeWidth={5} /></g>)}</g>{[0, 1].map((k) => <path key={k} d={seq(6).map((i) => { const x = i * 480 + 60 - mod(t * 6) * 480; return `M${x + (k ? 26 : -30)} ${630 + k * 28}Q${x + 240} ${690 + k * 28} ${x + 480 + (k ? 26 : -30)} ${630 + k * 28}`; }).join('')} stroke="#5c4436" strokeWidth={2.4} fill="none" />)}
      <path d="M0 880H1920V1080H0Z" fill="url(#sn)" /><path d={`M0 906H${TX + 640}`} stroke="#4a4f57" strokeWidth={9} /><path d={`M${-mod(t * 32) * 60} 918H${TX + 640}`} stroke="#6b4a3a" strokeWidth={13} strokeDasharray="30 30" />
      <path d={`M${TX + 560} 1080V800C${TX + 620} 760 ${TX + 700} 776 ${TX + 780} 752C${TX + 860} 730 1900 750 1960 740V1080Z`} fill="#ffffff" /><path d={`M${TX + 600} 1080V850C${TX + 680} 800 ${TX + 780} 830 1960 790V1080Z`} fill="#dbe9ec" />
      {rl(4, 150, (r, i) => { const p = mod(r() + t * (4 + (i % 3))), v = 640 + r() * 380, a = -1.02 - r() * 0.56, x = TX + 560 + Math.cos(a) * v * p * 0.9 - p * p * 560, y = 720 + Math.sin(a) * v * p * 1.2 + 760 * p * p; return <circle key={i} cx={x} cy={y} r={(9 + r() * 24) * (0.5 + p * 0.9) * (1 - p * 0.35)} fill={['#ffffff', '#f3f8f8', '#d9e8ea'][i % 3]} opacity={Math.min(1, (1 - p) * 2.4)} />; })}
      <g transform={`translate(${TX} ${878 + jig})`}>
        {[-1340, -900].map((x, i) => <g key={i}><rect x={x} y={-208} width={410} height={176} rx={14} fill={i ? '#f0e0bf' : '#c9452f'} /><rect x={x} y={-96} width={410} height={64} rx={10} fill={i ? '#c9452f' : '#9c3224'} /><path d={`M${x - 8} -208Q${x + 205} -246 ${x + 418} -208V-194H${x - 8}Z`} fill="#fff" />{seq(5).map((k) => <rect key={k} x={x + 28 + k * 76} y={-178} width={52} height={58} rx={5} fill={mix('#3f7a86', '#ffe3a0', 0.55 + 0.35 * wave(t, 3, k * 0.17))} />)}<rect x={x + 404} y={-60} width={40} height={12} fill="#33383f" /></g>)}
        <path d="M-430 -40V-250H-170V-150H360Q420 -150 420 -96V-40Z" fill="#c9452f" /><path d="M-430 -96H420V-40H-430Z" fill="#9c3224" /><path d="M-450 -250H-150L-166 -282H-434Z" fill="#fff" /><rect x={-400} y={-228} width={86} height={80} rx={6} fill="#ffe3a0" /><rect x={-292} y={-228} width={86} height={80} rx={6} fill="#ffe3a0" /><rect x={-170} y={-120} width={580} height={16} fill="#f0e0bf" />{seq(7).map((i) => <path key={i} d={`M${-120 + i * 66} -140v34`} stroke="#9c3224" strokeWidth={8} />)}<rect x={120} y={-210} width={54} height={62} fill="#33383f" /><rect x={110} y={-224} width={74} height={18} rx={4} fill="#4a4f57" /><rect x={250} y={-176} width={90} height={28} rx={12} fill="#f2b04a" />
        {seq(8).map((i) => { const p = mod(t * 5 + i / 8); return <circle key={i} cx={147 - p * 420} cy={-230 - p * 150 - 14 * Math.sin(p * 9)} r={18 + p * 56} fill="#fdf6e6" opacity={(1 - p) * 0.85} />; })}
        <path d="M420 -190H520V-20H420Z" fill="#4a4f57" /><g transform="translate(520 -106)"><ellipse rx={56} ry={130} fill="#33383f" /><ellipse cx={8} rx={46} ry={112} fill="#f2b04a" />{seq(8).map((i) => { const a = (i / 8) * TAU + TAU * 10 * t; return <path key={i} d={poly([[8, 0], [8 + Math.cos(a) * 46, Math.sin(a) * 112], [8 + Math.cos(a + 0.42) * 44, Math.sin(a + 0.42) * 106]])} fill="#c9452f" />; })}<ellipse cx={10} rx={11} ry={24} fill="#33383f" /></g><path d="M420 -200L560 -262L588 -236L520 -190Z" fill="#9c3224" />
        {[-380, -300, -60, 20, 100, 260, 340, -1270, -1190, -1010, -830, -750, -570].map((x, i) => <g key={i} transform={`translate(${x} -14) rotate(${t * 360 * 16})`}><circle r={i > 1 && i < 5 ? 42 : 34} fill="#33383f" /><circle r={i > 1 && i < 5 ? 30 : 23} fill="none" stroke="#f0e0bf" strokeWidth={5} /><path d="M-26 0H26M0 -26V26" stroke="#f0e0bf" strokeWidth={5} /></g>)}<path d={`M${-60 + 22 * Math.cos(TAU * 16 * t)} ${-14 + 22 * Math.sin(TAU * 16 * t)}h160`} stroke="#d9dde0" strokeWidth={11} strokeLinecap="round" />
      </g>
      <path d={`M${-mod(t * 10) * 480} 990H2500`} stroke="#b9d3d8" strokeWidth={10} strokeDasharray="160 80 50 190" strokeLinecap="round" /><Snow t={t} n={60} s={3} r={[3, 7]} w={60} />
    </Svg>
  );
};
