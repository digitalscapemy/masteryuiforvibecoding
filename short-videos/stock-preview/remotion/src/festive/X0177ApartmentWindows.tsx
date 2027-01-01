import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** 0 -> 1 (a..b), kekal, 1 -> 0 (c..d). */
const hold = (t: number, a: number, b: number, c: number, d: number) => ss(a, b, t) - ss(c, d, t);
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const Snow: React.FC<{t: number; n?: number; s?: number; c?: string; r?: number[]; o?: number; w?: number}> = ({t, n = 120, s = 5, c = '#ffffff', r = [1.5, 5], o = 0.9, w = 26}) => <g fill={c}>{rg(s, n, (q, i) => {
  const a = q(), b = q(), d = q(), k = d > 0.6 ? 2 : 1;
  return <circle key={i} cx={a * W + wave(t, 1 + (i % 2), q()) * w} cy={mod(b + k * t) * (H + 40) - 20} r={r[0] + d * d * (r[1] - r[0])} opacity={o * (0.45 + 0.55 * q())} />;
})}</g>;
const star = (x: number, y: number, R: number, r: number, n = 5, a = -Math.PI / 2) => poly(seq(n * 2).map((i) => { const q = i % 2 ? r : R, b = a + (i * Math.PI) / n; return [x + Math.cos(b) * q, y + Math.sin(b) * q]; }));

const BG = ['#f2b04a', '#e5785a', '#f4d28a', '#3f8a94', '#d9637a', '#f7c06a', '#7a6ab0', '#f0956a'];
export const X0177ApartmentWindows: React.FC = () => {
  const t = useT();

  const cw = 240, ch = 216;
  const In = (i: number) => { const k = (i * 7 + Math.floor(i / 8) * 3) % 12, p = i * 0.137, c = BG[(i * 5 + Math.floor(i / 8)) % 8], dk = mix(c, '#1a1838', 0.55), md = mix(c, '#1a1838', 0.28), lt = mix(c, '#ffffff', 0.5), P = mod(t + p), off = k === 9 ? 1 - hold(P, 0.1, 0.13, 0.7, 0.73) : 0;
    const fig: Record<number, React.ReactNode> = {
      0: <g><path d="M84 130h-8v14h-16v-14h-8ZM68 20L96 62H84L104 96H90L112 130H24L46 96H32L52 62H40Z" fill="#2f7a58" />{seq(11).map((j) => <circle key={j} cx={68 + Math.sin(j * 2.4) * (6 + j * 3)} cy={38 + j * 8.6} r={4.6} fill={mix(['#ff6a4a', '#ffe07a', '#8fd0ff'][j % 3], '#ffffff', 0.5 + 0.5 * wave(t, 3, j * 0.3 + p))} />)}<path d={star(68, 18, 12, 5, 5)} fill="#fff0a0" /></g>,
      1: <g><path d="M24 144V112Q24 100 40 100H76V144Z" fill={dk} /><g transform={`translate(100 144)`}><path d={`M20 -6C44 -10 40 ${-44 - 8 * wave(t, 2, p)} ${30 + 9 * wave(t, 2, p)} -58`} stroke="#1a1838" strokeWidth={9} fill="none" strokeLinecap="round" /><path d="M-24 0C-30 -40 -18 -66 0 -66C18 -66 30 -40 24 0Z" fill="#1a1838" /><circle cy={-74} r={19} fill="#1a1838" /><path d="M-18 -80L-16 -106L-3 -90ZM18 -80L16 -106L3 -90Z" fill="#1a1838" />{pulse(P, 0.5, 0.012) < 0.5 && <><circle cx={-7} cy={-75} r={3.6} fill="#ffe07a" /><circle cx={7} cy={-75} r={3.6} fill="#ffe07a" /></>}</g></g>,
      2: <g><path d="M68 0V34" stroke={dk} strokeWidth={4} /><g transform={`rotate(${4 * wave(t, 1, p)} 68 0)`}><path d="M68 34L36 66H100Z" fill={dk} /><path d="M40 66L10 144H126L96 66Z" fill="#fff6cc" opacity={0.4} /></g><rect x={20} y={124} width={96} height={7} fill={dk} /><path d="M30 131V144M106 131V144" stroke={dk} strokeWidth={6} /><path d="M50 124v-18h20v18ZM78 124a10 10 0 0 1 20 0Z" fill={lt} /></g>,
      3: <g>{seq(4).map((r) => <g key={r}><rect x={10} y={34 + r * 34} width={116} height={5} fill={dk} />{seq(11).map((j) => { const h = 16 + ((j * 7 + r * 5) % 9); return <rect key={j} x={14 + j * 10} y={34 + r * 34 - h} width={8} height={h} fill={[dk, lt, md, '#fff3dc', '#c9402f'][(j + r * 2) % 5]} />; })}</g>)}</g>,
      4: <g><path d="M50 144V112H88V144Z" fill="#a8503c" />{seq(7).map((j) => { const a = -1.57 + (j - 3) * 0.42, s = 2.2 * wave(t, 2, j * 0.1 + p), L = 74 - Math.abs(j - 3) * 6; return <path key={j} transform={`rotate(${s} 69 112)`} d={`M69 112Q${69 + Math.cos(a) * L * 0.5 - 8} ${112 + Math.sin(a) * L * 0.6} ${69 + Math.cos(a) * L} ${112 + Math.sin(a) * L}Q${69 + Math.cos(a) * L * 0.6 + 12} ${112 + Math.sin(a) * L * 0.5} 69 112Z`} fill={j % 2 ? '#2f7a58' : '#3f9a6e'} />; })}</g>,
      5: <g>{seq(5).map((j) => <g key={j}><rect x={18 + j * 23} y={144 - 26 - Math.abs(j - 2) * -10 - 24} width={11} height={60} fill="#fff6e6" /><path transform={`translate(${23.5 + j * 23} ${94 - (2 - Math.abs(j - 2)) * -10 + 0})`} d={`M-5 -2C-7 -12 ${3 * wave(t, 4, j * 0.3)} -16 ${2 * wave(t, 5, j * 0.2)} ${-24 - 4 * wave(t, 6, j * 0.2)}C4 -14 7 -10 5 -2Z`} fill="#fff0a0" /></g>)}<rect x={10} y={136} width={116} height={9} fill={dk} /></g>,
      6: <g><rect x={16} y={62} width={104} height={64} rx={5} fill="#1a1838" /><rect x={22} y={68} width={92} height={52} fill={mix('#3f6fd0', '#a0e0ff', 0.5 + 0.5 * wave(t, 5, p))} /><path d={`M22 120L${50 + 16 * wave(t, 2, p)} 84L${76} 104L${96 + 10 * wave(t, 3, p)} 78L114 120Z`} fill="#fff" opacity={0.55} /><path d="M50 126L40 144M86 126L96 144" stroke="#1a1838" strokeWidth={5} /></g>,
      7: <g><path d="M0 0H136V12Q102 40 68 12Q34 40 0 12Z" fill={lt} /><path d="M0 0C34 40 30 90 6 144H0ZM136 0C102 40 106 90 130 144H136Z" fill={lt} /><path d="M52 144V100L68 78L84 100V144Z" fill={dk} /><rect x={60} y={106} width={16} height={18} fill="#ffe9a0" opacity={0.6 + 0.4 * wave(t, 2, p)} /></g>,
      8: <g transform={`translate(68 72)`}><circle r={38} fill="none" stroke="#2f7a58" strokeWidth={17} />{seq(16).map((j) => <circle key={j} cx={38 * Math.cos(j * 0.3927)} cy={38 * Math.sin(j * 0.3927)} r={4.6} fill={mix('#ff6a4a', '#fff3a0', 0.5 + 0.5 * wave(t, 4, j / 8 + p))} />)}<path d="M0 34C-26 16 -38 36 -24 48C-10 54 -4 44 0 38C4 44 10 54 24 48C38 36 26 16 0 34Z" fill="#d9402f" /></g>,
      9: <g><path d="M34 144V90H102V144Z" fill={dk} /><path d="M26 90H110V80H26Z" fill={lt} /><path d="M44 80V58h16v22ZM76 80l6 -30l14 30Z" fill={lt} /></g>,
      10: <g><path d="M22 144V96Q22 60 54 60H88Q116 60 116 96V144H94V100H44V144Z" fill={dk} /><path d="M44 144V112H94V144Z" fill="#3a1a24" />{seq(4).map((j) => <path key={j} d={`M${50 + j * 11} 144C${44 + j * 11} 130 ${52 + j * 11 + 4 * wave(t, 4, j * 0.3)} 124 ${56 + j * 11} ${114 - 6 * wave(t, 5, j * 0.27 + p)}C${62 + j * 11} 126 ${66 + j * 11} 134 ${60 + j * 11} 144Z`} fill={j % 2 ? '#ffcf5a' : '#ff8a3a'} />)}{[32, 60, 88].map((x, j) => <path key={j} d={`M${x} 60h15v20h9q0 11 -14 9h-10Z`} fill={j % 2 ? '#fff6e6' : '#c9402f'} />)}</g>,
      11: <g><path d="M68 0V20" stroke={dk} strokeWidth={3} /><g transform={`translate(68 20) scale(${Math.cos(TAU * (t + p))} 1)`}><path d={star(0, 44, 44, 18, 8)} fill="#fff6dc" /><path d={star(0, 44, 24, 10, 8)} fill={c} /></g></g>};
    return <g><rect width={136} height={144} fill={mix(c, '#1f2450', off)} /><rect y={112} width={136} height={32} fill={md} opacity={(1 - off) * 0.6} /><g opacity={1 - 0.75 * off}>{fig[k]}</g></g>; };
  return (
    <Svg bg="#1c2450">
      {seq(37).map((j) => <path key={j} d={`M0 ${j * 30}H1920`} stroke="#141a3e" strokeWidth={3} />)}{seq(37).map((j) => seq(33).map((i) => (i * 3 + j * 5) % 7 === 0 && <rect key={`${i}${j}`} x={i * 60 + (j % 2) * 30} y={j * 30 + 2} width={58} height={26} fill="#26306a" opacity={0.6} />))}
      {seq(40).map((i) => { const x = (i % 8) * cw + 52, y = Math.floor(i / 8) * ch + 32; return <g key={i} transform={`translate(${x} ${y})`}><rect x={-15} y={-15} width={166} height={174} fill="#0f1536" /><rect x={-11} y={-11} width={158} height={166} fill="#f4ead8" />{In(i)}<path d="M68 0V144M0 40H136" stroke="#f4ead8" strokeWidth={6} /><rect x={-20} y={154} width={176} height={13} fill="#cfd6ec" /><path d="M-22 155Q20 138 70 149Q120 138 158 155V160H-22Z" fill="#fff" /><path d="M-15 -15H151V-9H-15Z" fill="#fff" /></g>; })}<Snow t={t} n={180} s={6} r={[3, 7]} />
    </Svg>
  );
};
