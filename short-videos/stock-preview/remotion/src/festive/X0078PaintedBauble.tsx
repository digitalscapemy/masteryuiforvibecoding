import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;

const CX = 1290, CY = 520, R = 290;
const BD = [{y: -0.62, h: 0.1, c: '#ef8f7a', p: 0}, {y: -0.36, h: 0.14, c: '#f2c14e', p: 1}, {y: 0, h: 0.26, c: '#2f8f8a', p: 2}, {y: 0.36, h: 0.14, c: '#f2c14e', p: 1}, {y: 0.62, h: 0.1, c: '#ef8f7a', p: 0}];
export const X0078PaintedBauble: React.FC = () => {
  const t = useT();

  const u = mod(t + 0.7), act = (i: number) => cl((u - 0.05 - i * 0.14) / 0.12), er = ss(0.9, 0.99, u), cur = Math.min(4, Math.max(0, Math.floor((u - 0.05) / 0.14))), on = u > 0.05 && u < 0.75, bp = ss(0, 0.05, u) - ss(0.75, 0.82, u), by = CY + BD[cur].y * R;
  const ly = (v: number) => CY + v * R, hw = (v: number) => Math.sqrt(Math.max(0, 1 - v * v)) * R;
  const band = (b: typeof BD[0], k: number, o: number) => { const a = b.y - b.h / 2, c = b.y + b.h / 2, wa = hw(a), wc = hw(c), e = 0.09; if (k <= 0) return null; return <g opacity={o} clipPath="url(#sp)"><path d={`M${CX - wa} ${ly(a)}Q${CX} ${ly(a) + wa * e} ${CX + wa} ${ly(a)}L${CX + wc} ${ly(c)}Q${CX} ${ly(c) + wc * e} ${CX - wc} ${ly(c)}Z`} fill={b.c} opacity={0.25 + 0.75 * k} />
    {k > 0.5 && seq(b.p === 2 ? 12 : 18).map((i, _, A) => { const q = (i / A.length) * TAU + TAU * t * 3, z = Math.cos(q), x = Math.sin(q) * hw(b.y); if (z < 0.05) return null; const y = ly(b.y) + z * hw(b.y) * e * 0.9, s = (k - 0.5) * 2; return <g key={i} transform={`translate(${CX + x} ${y}) scale(${z * s} ${s})`}>{b.p === 2 ? <><path d="M0 -27C16 -12 16 12 0 27C-16 12 -16 -12 0 -27Z" fill="#fff3dc" /><circle r={7} fill="#ef6a5a" /></> : b.p === 1 ? <path d="M0 -14L14 0L0 14L-14 0Z" fill="#c9483e" /> : <circle r={8} fill="#fff3dc" />}</g>; })}</g>; };
  return (
    <Svg bg="#dbe9ee">
      <defs><LG id="b" c={['#cfe2ea', '#eef4f2']} /><RG id="gl" c={['#ffffff', '#e6f2f6 .45', '#b3d0dc .85', '#8fb4c4']} x={0.38} y={0.34} r={0.75} /><RG id="sh" c={['#fff 0 .45', '#fff .4 0', '#2f4a66 .8 .12', '#2f4a66 1 .42']} x={0.38} y={0.32} r={0.78} /><clipPath id="sp"><circle cx={CX} cy={CY} r={R} /></clipPath><LG id="tb" c={['#e6c49a', '#c79a68']} /><LG id="br" c={['#f4cf96', '#c98f4e']} /></defs>
      <rect width={W} height={H} fill="url(#b)" /><rect x={120} y={90} width={520} height={520} fill="#fff" opacity={0.7} /><path d="M140 110H370V590H140ZM390 110H620V590H390Z" fill="#bcdcea" /><path d="M140 480Q260 420 370 470V590H140ZM390 450Q500 420 620 480V590H390Z" fill="#fff" />{rg(3, 44, (r, i) => { const x = 142 + r() * 476; return <circle key={i} cx={x} cy={112 + mod(r() + t * (1 + (i % 2))) * 474} r={2 + r() * 3.4} fill="#fff" />; })}<path d="M380 100V600" stroke="#fff" strokeWidth={22} />
      <rect y={880} width={W} height={200} fill="url(#tb)" /><path d="M0 880H1920" stroke="#f7e2c2" strokeWidth={5} />
      {[[180, '#ef8f7a'], [320, '#2f8f8a'], [460, '#f2c14e'], [600, '#8a7ac9']].map(([x, c], i) => <g key={i} transform={`translate(${x} 930)`}><ellipse cx={8} cy={4} rx={62} ry={12} fill="#7a5230" opacity={0.3} /><path d="M-52 -78H52V-8Q52 4 40 4H-40Q-52 4 -52 -8Z" fill="#fff" opacity={0.85} /><path d={`M-46 ${-56 + 2 * wave(t, 1, i / 4)}H46V-10Q46 -2 38 -2H-38Q-46 -2 -46 -10Z`} fill={c as string} /><rect x={-58} y={-92} width={116} height={18} rx={6} fill="#cfd9de" /></g>)}
      <ellipse cx={CX} cy={960} rx={260} ry={26} fill="#7a5230" opacity={0.35} /><path d={`M${CX - 190} 958Q${CX - 180} 906 ${CX - 30} 900V800H${CX + 30}V900Q${CX + 180} 906 ${CX + 190} 958Z`} fill="#a97848" /><path d={`M${CX - 190} 958H${CX + 190}`} stroke="#7a5230" strokeWidth={8} /><path d={`M${CX - 66} ${CY + R - 20}Q${CX} ${CY + R + 30} ${CX + 66} ${CY + R - 20}L${CX + 40} ${CY + R + 24}H${CX - 40}Z`} fill="#8a5c34" />
      <circle cx={CX} cy={CY} r={R} fill="url(#gl)" />{BD.map((b, i) => <React.Fragment key={i}>{band(b, act(i), 1 - er)}</React.Fragment>)}<circle cx={CX} cy={CY} r={R} fill="url(#sh)" /><ellipse cx={CX - 120} cy={CY - 150} rx={56} ry={30} fill="#fff" opacity={0.75} transform={`rotate(-38 ${CX - 120} ${CY - 150})`} /><path d={`M${CX - 40} ${CY - R + 8}Q${CX} ${CY - R + 20} ${CX + 40} ${CY - R + 8}V${CY - R - 34}Q${CX} ${CY - R - 42} ${CX - 40} ${CY - R - 34}Z`} fill="#d9a94a" /><path d={`M${CX - 12} ${CY - R - 36}C${CX - 20} ${CY - R - 70} ${CX + 20} ${CY - R - 70} ${CX + 12} ${CY - R - 36}`} stroke="#b0822a" strokeWidth={7} fill="none" />
      {(() => { const tx = CX + (on ? hw(BD[cur].y) * 0.55 : R * 0.55) + (1 - bp) * 260, y0 = by + 14 + (1 - bp) * -60 + (on ? 5 * wave(t, 20) : 0); return <g transform={`translate(${tx} ${y0}) rotate(-24)`}><path d="M0 0Q20 -18 66 -17V17Q20 18 0 0Z" fill={on ? BD[cur].c : '#8a5c34'} /><path d="M40 -17H70V17H40Z" fill="#7a4f30" /><rect x={68} y={-20} width={70} height={40} fill="#c3cdd3" /><path d="M84 -20V20M118 -20V20" stroke="#8fa0aa" strokeWidth={4} /><path d="M138 -17C260 -28 420 -14 560 -5V5C420 14 260 28 138 17Z" fill="url(#br)" /></g>; })()}
    </Svg>
  );
};
