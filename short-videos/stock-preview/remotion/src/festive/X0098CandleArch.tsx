import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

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
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;
const Snow: React.FC<{t: number; n?: number; s?: number; c?: string; r?: number[]; o?: number; w?: number}> = ({t, n = 120, s = 5, c = '#ffffff', r = [1.5, 5], o = 0.9, w = 26}) => <g fill={c}>{rg(s, n, (q, i) => {
  const a = q(), b = q(), d = q(), k = d > 0.6 ? 2 : 1;
  return <circle key={i} cx={a * W + wave(t, 1 + (i % 2), q()) * w} cy={mod(b + k * t) * (H + 40) - 20} r={r[0] + d * d * (r[1] - r[0])} opacity={o * (0.45 + 0.55 * q())} />;
})}</g>;
const star = (x: number, y: number, R: number, r: number, n = 5, a = -Math.PI / 2) => poly(seq(n * 2).map((i) => { const q = i % 2 ? r : R, b = a + (i * Math.PI) / n; return [x + Math.cos(b) * q, y + Math.sin(b) * q]; }));

const CX = 960, BY = 850, R = 470;
const DEER = 'M-40 0L-36 -52C-50 -58 -48 -84 -26 -86H16L30 -112L24 -142M30 -112L52 -138M26 -128L12 -146M40 -124L58 -124M16 -86L36 -122L58 -112L36 -86L32 -58L38 0H26L20 -48H-20L-28 0Z';
export const X0098CandleArch: React.FC = () => {
  const t = useT();

  const on = (i: number) => 1 - hold(t, 0.4 + Math.abs(i - 3.5) * 0.015, 0.44 + Math.abs(i - 3.5) * 0.015, 0.5 + i * 0.035, 0.54 + i * 0.035), all = seq(8).reduce((s, i) => s + on(i), 0) / 8;
  return (
    <Svg bg="#101a33">
      <defs><LG id="s" c={['#0d1730', '#233763 .6', '#41588f']} /><RG id="g" c={['#ffdc8a 0 .95', '#ffae4a .25 .4', '#ff9a3a 1 0']} /><RG id="in" c={['#ffd27a 0 .85', '#ffab4a .6 .4', '#ffab4a 1 0']} y={0.8} r={0.8} /><RG id="fr" c={['#fff .55 0', '#eaf3ff .85 .25', '#fff 1 .6']} r={0.72} /><LG id="sl" c={['#3a2a24', '#1a110e']} /></defs>
      <rect width={W} height={H} fill="url(#s)" /><path d="M0 700C300 630 600 690 900 660C1300 620 1600 690 1920 650V1080H0Z" fill="#8fa5d0" opacity={0.55} />{rg(3, 20, (r, i) => { const h = 150 + r() * 220, x = i * 100 + r() * 30; return <path key={i} transform={`translate(${x} ${700 + r() * 20})`} d={`M0 ${-h}L${h * 0.2} ${-h * 0.5}H${h * 0.1}L${h * 0.3} 0H${-h * 0.3}L${-h * 0.1} ${-h * 0.5}H${-h * 0.2}Z`} fill="#1a294f" />; })}
      <Snow t={t} n={170} s={4} r={[2, 6]} c="#dfe9ff" />
      <path d={`M954 0h12v900h-12ZM0 330h1920v12H0Z`} fill="#2a1e1a" /><path d={`M0 0H${W}V${H}H0ZM54 44V890H${W - 54}V44Z`} fill="#33251f" fillRule="evenodd" />{[[54, 44, 900, 286], [966, 44, 900, 286], [54, 342, 900, 548], [966, 342, 900, 548]].map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} fill="url(#fr)" opacity={0.5} />)}
      <circle cx={CX} cy={640} r={760} fill="url(#g)" opacity={0.42 * all + 0.03 * wave(t, 5)} />
      <path d={`M${CX - R + 30} ${BY}A${R - 30} ${R - 30} 0 0 1 ${CX + R - 30} ${BY}Z`} fill="url(#in)" opacity={0.25 + 0.65 * all} />
      <g fill="#150d0b">
        <path d={`M${CX - R} ${BY}A${R} ${R} 0 0 1 ${CX + R} ${BY}H${CX + R - 46}A${R - 46} ${R - 46} 0 0 0 ${CX - R + 46} ${BY}Z`} /><rect x={CX - R - 50} y={BY - 8} width={2 * R + 100} height={44} rx={6} />
        {seq(29).map((i) => { const a = Math.PI + ((i + 0.5) / 29) * Math.PI; return <circle key={i} cx={CX + Math.cos(a) * (R - 54)} cy={BY + Math.sin(a) * (R - 54)} r={15} />; })}
        {[[-330, 210], [-270, 250], [290, 240], [345, 200], [-150, 190], [190, 200]].map(([x, h], i) => <g key={i} transform={`translate(${CX + x} ${BY - 4})`}>{seq(5).map((k) => <path key={k} d={`M0 ${-h + k * h * 0.17}L${h * (0.1 + k * 0.045)} ${-h + h * (0.28 + k * 0.17)}H${-h * (0.1 + k * 0.045)}Z`} />)}<rect x={-7} y={-h * 0.1} width={14} height={h * 0.1} /></g>)}
        <g transform={`translate(${CX + 30} ${BY - 30}) scale(1.5)`}><path d={DEER} stroke="#150d0b" strokeWidth={5} strokeLinejoin="round" /></g><g transform={`translate(${CX - 86} ${BY - 14}) scale(-1 1)`}><path d={DEER} stroke="#150d0b" strokeWidth={5} strokeLinejoin="round" /></g><path d={`M${CX - 240} ${BY}Q${CX - 60} ${BY - 50} ${CX + 130} ${BY - 26}Q${CX + 220} ${BY - 30} ${CX + 290} ${BY}Z`} />
        <path d={star(CX, BY - R + 108, 44, 18, 6)} /><path d={`M${CX - 3} ${BY - R + 40}h6v40h-6Z`} />
      </g>
      {seq(8).map((i) => { const a = Math.PI + ((i + 0.5) / 8) * Math.PI, x = CX + Math.cos(a) * (R + 4), y = BY + Math.sin(a) * (R + 4), k = on(i); return <g key={i} transform={`translate(${x} ${y})`}><circle cy={-96} r={130} fill="url(#g)" opacity={k * (0.85 + 0.1 * wave(t, 5, i * 0.2))} /><path d="M-19 8H19L13 -12H-13Z" fill="#150d0b" /><rect x={-9} y={-76} width={18} height={66} fill={mix('#5c4a44', '#ffeec8', k)} /><g transform={`translate(0 -78) scale(${k})`}><path d={`M0 0C-12 -14 ${-5 + 3 * wave(t, 5, i * 0.3)} -32 ${4 * wave(t, 4, i * 0.2)} -50C9 -30 12 -14 0 0Z`} fill="#ffb347" /><path d="M0 -2C-5 -10 -2 -20 1 -28C5 -18 5 -10 0 -2Z" fill="#fff6d0" /></g></g>; })}
      <rect y={886} width={W} height={194} fill="url(#sl)" /><path d="M0 888H1920" stroke="#ffb86a" strokeWidth={4} opacity={0.25 + 0.5 * all} /><ellipse cx={CX} cy={930} rx={620} ry={36} fill="#ffb04a" opacity={0.22 * all} />
    </Svg>
  );
};
