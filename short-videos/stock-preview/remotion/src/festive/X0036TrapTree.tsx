import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;
const Snow: React.FC<{t: number; n?: number; s?: number; c?: string; r?: number[]; o?: number; w?: number}> = ({t, n = 120, s = 5, c = '#ffffff', r = [1.5, 5], o = 0.9, w = 26}) => <g fill={c}>{rg(s, n, (q, i) => {
  const a = q(), b = q(), d = q(), k = d > 0.6 ? 2 : 1;
  return <circle key={i} cx={a * W + wave(t, 1 + (i % 2), q()) * w} cy={mod(b + k * t) * (H + 40) - 20} r={r[0] + d * d * (r[1] - r[0])} opacity={o * (0.45 + 0.55 * q())} />;
})}</g>;
const star = (x: number, y: number, R: number, r: number, n = 5, a = -Math.PI / 2) => poly(seq(n * 2).map((i) => { const q = i % 2 ? r : R, b = a + (i * Math.PI) / n; return [x + Math.cos(b) * q, y + Math.sin(b) * q]; }));

const CX = 1330;
const Trap: React.FC<{x: number; y: number; w: number; h: number; c: string}> = ({x, y, w, h, c}) => <g transform={`translate(${x} ${y})`}><rect width={w} height={h} rx={4} fill={mix(c, '#22313a', 0.62)} /><path d={seq(Math.floor(w / 13)).map((i) => `M${i * 13 + 6} 0V${h}`).join('') + seq(Math.floor(h / 12)).map((i) => `M0 ${i * 12 + 6}H${w}`).join('')} stroke={c} strokeWidth={2.4} /><rect width={w} height={h} rx={4} fill="none" stroke={mix(c, '#ffffff', 0.25)} strokeWidth={5} /><ellipse cx={w / 2} cy={h / 2} rx={h * 0.26} ry={h * 0.28} fill="#1b2830" opacity={0.7} /><path d={`M2 1C${w * 0.3} -11 ${w * 0.7} -10 ${w - 2} 1L${w - 2} 6H2Z`} fill="#fdfefe" /></g>;
const ROW = [6, 5, 4, 3, 2, 1];
const BU = ROW.flatMap((n, r) => seq(n).map((i) => ({x: CX - (n * 118) / 2 + i * 118 + 59 + (r % 2 ? 24 : -18), y: 946 - r * 112 - 66, i: r * 3 + i})));
const Boat: React.FC<{x: number; y: number; s: number; t: number; p: number; c: string}> = ({x, y, s, t, p, c}) => <g transform={`translate(${x} ${y + 7 * wave(t, 2, p)}) rotate(${2.2 * wave(t, 2, p + 0.2)}) scale(${s})`}><path d="M-130 0L150 -14L112 54H-100Z" fill={c} /><path d="M-130 0L150 -14L146 2L-126 16Z" fill="#fff" /><path d="M-100 54L112 54L104 66H-92Z" fill="#8f3a32" /><rect x={-20} y={-76} width={84} height={72} fill="#f6f1e6" /><path d="M-30 -76H76L66 -92H-22Z" fill={mix(c, '#1d2c38', 0.3)} /><rect x={-8} y={-62} width={26} height={28} fill="#6f9fb5" /><rect x={28} y={-62} width={26} height={28} fill="#6f9fb5" /><path d="M-60 -6V-150M-60 -146L140 -16M-60 -146L-126 0" stroke="#5a4a3c" strokeWidth={4} fill="none" />{seq(9).map((i) => <circle key={i} cx={-60 + i * 22} cy={-146 + i * 14.3} r={6} fill={['#e8553a', '#ffd25e', '#5ec2a0'][i % 3]} opacity={0.55 + 0.45 * wave(t, 2, i * 0.25)} />)}</g>;
export const X0036TrapTree: React.FC = () => {
  const t = useT();

  return (
    <Svg bg="#e9eef0">
      <defs><LG id="s" c={['#b9cfdb', '#e3e9ea .5', '#f7e4d6']} /><LG id="sea" c={['#9fc0cb', '#5f95a8 .5', '#3f7488']} /><RG id="wc" c={['#ffffff 0 .8', '#ffffff .6 .4', '#ffffff 1 0']} /><RG id="g" c={['#ffe7a6 0 .9', '#ffd070 .4 .3', '#ffd070 1 0']} /><LG id="dk" c={['#b59a80', '#86694f']} /></defs>
      <rect width={W} height={700} fill="url(#s)" />{[[200, 160, 1.4], [700, 90, 1.1], [1700, 170, 1.3], [1100, 220, 0.9]].map(([x, y, s], i) => <ellipse key={i} cx={x + 34 * wave(t, 1, i * 0.25)} cy={y} rx={240 * s} ry={56 * s} fill="url(#wc)" />)}
      <path d="M0 560C160 500 260 520 380 540C520 500 640 530 760 548C900 520 1000 540 1100 556H1920V640H0Z" fill="#8fa9a6" opacity={0.6} /><path d="M0 590C200 556 420 570 620 584C760 576 900 586 1000 596H0Z" fill="#6c8a84" opacity={0.6} />
      {[[90, '#c9635a', 60], [170, '#f4efe2', 74], [262, '#7f9fb0', 62], [350, '#e6c98f', 70], [450, '#f4efe2', 58], [540, '#c9635a', 66]].map(([x, c, h], i) => <g key={i} transform={`translate(${x} 592)`}><rect y={-h} width={74} height={+h} fill={c as string} /><path d={`M-8 ${-h}L37 ${-h - 42}L82 ${-h}Z`} fill="#fdfefe" /><path d={`M-8 ${-h}L37 ${-h - 42}L82 ${-h}Z`} fill="none" stroke="#6b7f86" strokeWidth={3} /><rect x={14} y={-+h + 16} width={16} height={20} fill={mix('#ffd57a', '#fff2c8', 0.5 + 0.5 * wave(t, 1, i * 0.3))} /><rect x={44} y={-+h + 16} width={16} height={20} fill="#ffd57a" /></g>)}
      <rect y={592} width={W} height={490} fill="url(#sea)" />{rg(5, 70, (r, i) => { const y = 604 + r() ** 1.3 * 330, L = 40 + (y - 600) * 0.5; return <path key={i} d={`M${r() * W + 26 * wave(t, 1, r())} ${y}q${L / 2} ${-5} ${L} 0`} stroke={i % 3 ? '#dcebee' : '#2f6074'} strokeWidth={2 + (y - 600) / 110} fill="none" strokeLinecap="round" opacity={0.3 + 0.3 * wave(t, 2, r())} />; })}
      <Boat x={300} y={735} s={1.05} t={t} p={0} c="#3f6f8f" /><Boat x={760} y={662} s={0.6} t={t} p={0.4} c="#b5483c" />
      <path d={`M860 950H${W}V${H}H820Z`} fill="url(#dk)" />{seq(8).map((i) => <path key={i} d={`M${858 - i * 6} ${958 + i * 17}H${W}`} stroke="#6b5340" strokeWidth={3} opacity={0.6} />)}{[900, 1140, 1600, 1860].map((x) => <g key={x}><rect x={x - 16} y={870} width={32} height={120} fill="#7a5f48" /><path d={`M${x - 20} 872Q${x} 846 ${x + 20} 872Z`} fill="#fdfefe" /></g>)}<path d="M844 950C1100 938 1500 944 1920 940V960H844Z" fill="#fdfefe" />
      <circle cx={CX} cy={560} r={520} fill="url(#g)" opacity={0.45} />
      {ROW.map((n, r) => seq(n).map((i) => <Trap key={`${r}-${i}`} x={CX - (n * 118) / 2 + i * 118 + 3} y={946 - (r + 1) * 112 + 6} w={112} h={104} c={['#4f8a6a', '#e0b24a', '#5f8fa8', '#4f8a6a'][(r + i) % 4]} />))}
      {BU.map((b) => { const c = [['#e8553a', '#fff'], ['#3f86a8', '#ffd25e'], ['#ffd25e', '#e8553a'], ['#fff', '#4f8a6a']][b.i % 4]; return <g key={b.i + '-' + b.x} transform={`translate(${b.x} ${b.y}) rotate(${9 * wave(t, 2, b.i * 0.11)})`}><path d="M0 -14V10" stroke="#6b5340" strokeWidth={3.5} /><path d="M-13 14Q0 4 13 14L15 46Q0 66 -15 46Z" fill={c[0]} /><path d="M-14 26H14L15 40H-15Z" fill={c[1]} /><path d="M-8 16V46" stroke="#fff" strokeWidth={3.5} opacity={0.5} /></g>; })}
      {BU.map((b) => <circle key={b.x + b.y} cx={b.x - 46} cy={b.y + 20} r={22} fill="url(#g)" opacity={0.5 + 0.5 * wave(t, 2, b.i * 0.3)} />)}
      <circle cx={CX} cy={216} r={110} fill="url(#g)" /><g transform={`translate(${CX} 222) rotate(${5 * wave(t, 1)})`}><path d={star(0, 0, 56, 24)} fill="#e8553a" stroke="#b53a28" strokeWidth={4} strokeLinejoin="round" /></g>
      {[[0.1, 260, 1], [0.6, 360, 0.7]].map(([p, y, s], i) => { const q = mod(p + t), f = 26 * wave(t, 6, p); return <g key={i} transform={`translate(${q * 2300 - 190} ${y + 30 * wave(t, 2, p)}) scale(${s})`}><path d={`M0 0Q-40 ${-34 - f} -96 ${-10 - f * 1.5}Q-46 ${-14 - f * 0.4} 0 12Q46 ${-14 - f * 0.4} 96 ${-10 - f * 1.5}Q40 ${-34 - f} 0 0Z`} fill="#fdfefe" stroke="#7f949c" strokeWidth={2} /><path d="M-8 2L44 4L-4 14Z" fill="#fdfefe" /><path d="M40 2L58 6L40 9Z" fill="#e0a33c" /></g>; })}
      <Snow t={t} n={80} s={6} r={[2, 6]} />
    </Svg>
  );
};
