import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** 0 -> 1 (a..b), kekal, 1 -> 0 (c..d). */
const hold = (t: number, a: number, b: number, c: number, d: number) => ss(a, b, t) - ss(c, d, t);
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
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

const SP = (x: number, y: number, w: number, h: number) => `M${x - w} ${y}L${x - w * 0.55} ${y - h * 0.3}L${x} ${y - h}L${x + w * 0.55} ${y - h * 0.3}L${x + w} ${y}Z`;
export const X0157GatehouseLights: React.FC = () => {
  const t = useT();

  const P = mod(t + 0.45), lt = (k: number) => hold(P, 0.03 + k * 0.42, 0.06 + k * 0.42, 0.72 + k * 0.2, 0.77 + k * 0.2);
  const Wn = (x: number, y: number, w: number, h: number, k: number) => { const q = lt(k) * (0.86 + 0.14 * wave(t, 4, k * 3)); return <g key={`${x}${y}`}><circle cx={x} cy={y - h / 2} r={h * 1.3} fill="url(#g)" opacity={0.5 * q} /><path d={`M${x - w} ${y}V${y - h * 0.6}Q${x - w} ${y - h * 0.9} ${x} ${y - h}Q${x + w} ${y - h * 0.9} ${x + w} ${y - h * 0.6}V${y}Z`} fill={mix('#2a1c4a', '#ffd06a', q)} /><path d={`M${x} ${y}V${y - h}M${x - w} ${y - h * 0.45}H${x + w}`} stroke="#140c2c" strokeWidth={w > 12 ? 5 : 3} /></g>; };
  const La = (x: number, y: number, k: number, s = 1) => { const q = lt(k); return <g key={`l${x}`} transform={`translate(${x} ${y}) scale(${s})`}><circle cy={-112} r={110} fill="url(#g)" opacity={0.75 * q} /><ellipse cy={4} rx={80} ry={13} fill="#ffcf7a" opacity={0.35 * q} /><path d="M0 0V-88" stroke="#0c0720" strokeWidth={9} /><path d="M-12 0H12L6 -20H-6Z" fill="#0c0720" /><path d="M-13 -88L-18 -130H18L13 -88Z" fill={mix('#2a1c4a', '#ffe39a', q)} stroke="#0c0720" strokeWidth={4} /><path d="M-24 -130L0 -154L24 -130Z" fill="#0c0720" /><path d="M-24 -131Q0 -160 24 -131Q0 -142 -24 -131Z" fill="#cfc2ee" /></g>; };
  return (
    <Svg bg="#3a2468">
      <defs><LG id="s" c={['#1c1244', '#4a2c7c .45', '#a85a94 .8', '#f0a07a']} /><RG id="g" c={['#ffdc8a 0 .9', '#ffb84a .35 .35', '#ffb84a 1 0']} /><LG id="mi" c={['#c98ab0 0 0', '#c98ab0 .5 .5', '#c98ab0 1 0']} /></defs><rect width={W} height={H} fill="url(#s)" />
      {rg(4, 80, (r, i) => <circle key={i} cx={r() * W} cy={r() * 460} r={1.2 + r() * 2.2} fill="#fff" opacity={0.3 + 0.7 * (0.5 + 0.5 * wave(t, 1 + (i % 4), r()))} />)}<circle cx={1390} cy={300} r={96} fill="#f6dcc8" opacity={0.95} /><circle cx={1360} cy={286} r={18} fill="#e6c4ba" opacity={0.7} /><circle cx={1420} cy={330} r={12} fill="#e6c4ba" opacity={0.7} />
      <path d={`M0 800V640H60V600L90 540L120 600V650H200V610H260L290 530L320 610V660H420V590L450 500L480 590V800ZM1440 800V600L1470 500L1500 600V650H1590V620L1625 540L1660 620V640H1760V580L1790 490L1820 580V650H1920V800Z`} fill="#5a3580" opacity={0.75} />{rg(8, 12, (r, i) => Wn(i < 6 ? 30 + i * 76 : 1450 + (i - 6) * 84, 740 + (i % 2) * 20, 7, 24, r() * 0.9))}
      <g transform={`translate(${60 * wave(t, 1)} 0)`}><rect x={-100} y={660} width={2120} height={170} fill="url(#mi)" opacity={0.8} /></g>
      <path d="M0 900V752H24V732H56V752H88V732H120V752H152V732H184V752H216V732H248V752H280V732H312V752H344V732H376V752H408V732H440V752H472V732H504V752H536V732H568V752H600V732H632V752H664V900ZM1256 900V752H1288V732H1320V752H1352V732H1384V752H1416V732H1448V752H1480V732H1512V752H1544V732H1576V752H1608V732H1640V752H1672V732H1704V752H1736V732H1768V752H1800V732H1832V752H1864V732H1896V752H1920V900Z" fill="#1c1138" />
      <path d="M690 900V430H660V396H1260V430H1230V900Z" fill="#150d2e" /><path d="M700 396L760 210H1160L1220 396Z" fill="#1f1440" />{seq(11).map((i) => <path key={i} d={`M${712 + i * 50} 392L${764 + i * 39} 214`} stroke="#150d2e" strokeWidth={4} />)}<path d={SP(960, 214, 60, 150)} fill="#150d2e" /><path d="M896 214H1024V176H896Z" fill="#150d2e" />{[676, 1244].map((x) => <g key={x}><rect x={x - 34} y={250} width={68} height={190} fill="#150d2e" /><path d={SP(x, 256, 50, 190)} fill="#1f1440" /><path d={`M${x - 20} 200L${x} 66L${x + 16} 190L${x} 176Z`} fill="#dccff5" opacity={0.9} /></g>)}{[800, 1120].map((x) => <path key={x} d={SP(x, 300, 30, 120)} fill="#150d2e" />)}
      <path d="M758 214Q960 190 1162 214L1166 226Q960 206 754 226ZM650 396Q960 376 1270 396V406Q960 390 650 406Z" fill="#dccff5" /><path d="M940 196L960 62L976 180L960 168Z" fill="#dccff5" />{seq(13).map((i) => <path key={i} d={`M${686 + i * 44} 430v24h20v-24Z`} fill="#0c0720" />)}
      <path d="M820 900V700Q820 560 960 520Q1100 560 1100 700V900Z" fill="#f0a07a" opacity={0.55} /><path d="M820 900V700Q820 560 960 520Q1100 560 1100 700V900" stroke="#3a2468" strokeWidth={13} fill="none" />{seq(6).map((i) => <path key={i} d={`M${846 + i * 46} ${560 + Math.abs(i - 2.5) * 22}V${690}l-6 14h12l-6 -14`} stroke="#0c0720" strokeWidth={7} fill="#0c0720" />)}<path d="M836 612H1084M824 660H1096" stroke="#0c0720" strokeWidth={7} /><circle cx={960} cy={780} r={130} fill="url(#g)" opacity={0.7 * lt(0.5)} />
      {[756, 1164].flatMap((x, j) => [560, 690, 820].map((y, i) => Wn(x, y, 15, 66, 0.15 + i * 0.16 + j * 0.08)))}{[780, 870, 960, 1050, 1140].map((x, i) => Wn(x, 366, 15, 72, 0.5 + i * 0.09))}{[676, 1244].map((x, i) => Wn(x, 380, 10, 50, 0.9 + i * 0.06))}{Wn(960, 490, 17, 44, 0.45)}
      <path d="M0 892C300 866 700 896 960 880C1300 866 1600 896 1920 876V1080H0Z" fill="#4a3478" /><path d="M0 892C300 866 700 896 960 880C1300 866 1600 896 1920 876V896C1600 912 1300 886 960 900C700 912 300 886 0 910Z" fill="#dccff5" /><path d="M830 884L640 1080H1280L1090 884Z" fill="#8a5a94" opacity={0.6} />{rg(5, 44, (r, i) => { const v = r(), y = 900 + v * 170; return <ellipse key={i} cx={960 + (r() - 0.5) * (250 + v * 360)} cy={y} rx={10 + v * 16} ry={3 + v * 5} fill={i % 2 ? '#b98ab8' : '#4a3478'} opacity={0.6} />; })}
      {La(560, 930, 0.1)}{La(1360, 930, 0.16)}{La(330, 984, 0.02, 1.3)}{La(1590, 984, 0.06, 1.3)}{La(90, 1046, 0, 1.6)}{La(1830, 1046, 0.03, 1.6)}
      {seq(9).map((i) => { const a = TAU * (t * (i % 2 ? 1 : 1) + i / 9), R = 300 + (i % 3) * 90, x = 960 + Math.cos(a) * R, y = 260 + Math.sin(a) * R * 0.3 + (i % 3) * 20, s = 0.7 + 0.4 * (Math.sin(a) * 0.5 + 0.5), f = Math.sin(TAU * (t * 14 + i * 0.37)), d = Math.sin(a) > 0 ? -1 : 1; return <g key={i} transform={`translate(${x} ${y}) scale(${s * d} ${s})`}><path d={`M-26 2Q-6 -8 16 -4L32 0L16 6Q-4 10 -26 2L-44 8L-40 -2Z`} fill="#0c0720" /><path d={`M8 -2Q-4 ${-20 * f - 8} -24 ${-46 * f}Q-18 ${-14 * f} -14 4Z`} fill="#0c0720" /><path d={`M12 0Q6 ${-16 * f} -4 ${-38 * f - 4}Q-6 ${-8 * f} -4 4Z`} fill="#1a1238" /></g>; })}<Snow t={t} n={120} s={5} r={[2, 5]} o={0.75} />
    </Svg>
  );
};
