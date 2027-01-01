// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, pulse, useT} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Naik a..b, turun c..d. */
const hump = (t: number, a: number, b: number, c: number, d: number) => ss(a, b, t) - ss(c, d, t);
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;
/** Bayang sentuh lembut. */
const Sh: any = ({x, y, rx, ry, o = 0.35, c = '#000'}: any) => { const id = `s${Math.round(x)}_${Math.round(y)}_${Math.round(rx)}`; return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.55" stopColor={c} stopOpacity={o * 0.55} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} /></>; };

/** peti sejuk pintar dengan skrin bahan | pintu terbuka tertutup, ikon bahan menyala | dapur | depan | gouache | pudina, merah jambu | kiri */
export const U0412FridgeDoor: React.FC = () => {
  const t = useT();
  const o = hump(t, 0.1, 0.32, 0.66, 0.88), a = o * 1.9, dw = 300 * Math.cos(a), dk = 300 * Math.sin(a) * 0.28, X = 1120;
  const ic = [['#e8574a', 'M0 -12C14 -26 32 -14 26 8C20 30 6 30 0 26C-6 30 -20 30 -26 8C-32 -14 -14 -26 0 -12Z'], ['#ffb03b', 'M0 -28C22 -28 28 30 0 30C-28 30 -22 -28 0 -28Z'], ['#5cae62', 'M0 30C-30 20 -34 -14 0 -32C34 -14 30 20 0 30Z'], ['#6fa8dc', 'M-16 -14L-8 -30H8L16 -14V30H-16Z'], ['#ffd95a', 'M-30 22L26 -20L30 22Z'], ['#b07cc6', 'M-20 -10A12 12 0 1 1 0 -12A12 12 0 1 1 20 -10A12 12 0 1 1 10 12A12 12 0 1 1 -10 12A12 12 0 1 1 -20 -10Z']];
  const it = (x, y, i, s = 1.5) => <g key={`${x}${y}`} transform={`translate(${x} ${y}) scale(${s})`}><path d={ic[i][1]} fill={ic[i][0]} /><path d={ic[i][1]} fill="#fff" opacity={0.22} transform="translate(-5 -5) scale(.6)" /></g>;
  return (
    <AbsoluteFill style={{background: '#f6c3c0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="wl" c="#f9d2cb,#f1b2b3" /><LG id="mt" h c="#a7dccb,#8fcdbb,#78b8a6" /><LG id="in" c="#ffffff,#e5f4f4" /><RG id="gl" c="#fffbe6cc,#fffbe600" /><pattern id="br" width="220" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(-7)"><path d="M0 8Q110 2 220 10" stroke="#fff" strokeWidth="5" opacity=".16" fill="none" /></pattern></defs>
        <rect width={W} height={H} fill="url(#wl)" />{A(6, (i) => <path key={i} d={`M0 ${120 + i * 140}H1920`} stroke="#fff" strokeWidth={4} opacity={0.35} />)}{A(40, (i) => <path key={i} d={`M${(i % 8) * 260 + (Math.floor(i / 8) % 2) * 130} ${120 + Math.floor(i / 8) * 140}v140`} stroke="#fff" strokeWidth={4} opacity={0.35} />)}
        <rect y={940} width={W} height={140} fill="#b9705f" /><path d="M0 940H1920" stroke="#8e4d43" strokeWidth={12} /><Sh x={1290} y={962} rx={420} ry={40} o={0.45} c="#4a1f1c" />
        <rect x={X - 20} y={110} width={380} height={850} rx={40} fill="url(#mt)" /><rect x={X} y={134} width={340} height={520} rx={22} fill="url(#in)" /><ellipse cx={X + 170} cy={380} rx={330} ry={330} fill="url(#gl)" opacity={o} />
        {[270, 400, 530].map((y) => <g key={y}><rect x={X + 6} y={y} width={328} height={10} fill="#bfe0e2" /></g>)}
        {it(X + 60, 222, 3)}{it(X + 130, 222, 3)}{it(X + 210, 234, 4)}{it(X + 285, 224, 1)}{it(X + 64, 352, 0)}{it(X + 146, 352, 0)}{it(X + 230, 350, 2)}{it(X + 298, 350, 2, 1.2)}{it(X + 70, 480, 1)}{it(X + 160, 484, 5)}{it(X + 260, 484, 4, 1.8)}
        <rect x={X + 16} y={556} width={308} height={84} rx={14} fill="#d2ecee" />{it(X + 70, 596, 2, 1.1)}{it(X + 130, 600, 5, 1)}{it(X + 196, 596, 0, 1)}{it(X + 260, 596, 2, 1.1)}
        <rect x={X} y={676} width={340} height={264} rx={22} fill="#9bd5c4" stroke="#6eaa99" strokeWidth={5} /><rect x={X + 34} y={706} width={20} height={130} rx={10} fill="#fff6ea" />
        <g transform={`matrix(${Math.cos(a) * 1.0} ${dk / 300 * 1} 0 1 ${X + 340} 134)`}>{(() => { const f = Math.cos(a) > 0; return <><rect x={-340} width={340} height={520} rx={22} fill={f ? '#9bd5c4' : '#eef8f6'} stroke="#6eaa99" strokeWidth={5} />{f ? <><rect x={-306} y={190} width={20} height={200} rx={10} fill="#fff6ea" /><rect x={-250} y={70} width={200} height={300} rx={20} fill="#23433e" />{A(6, (i) => { const x = -200 + (i % 2) * 100, y = 125 + Math.floor(i / 2) * 92, g = pulse(t, 0.03 + i * 0.012, 0.03) + pulse(t, 0.92 + i * 0.01, 0.03); return <g key={i}><rect x={x - 42} y={y - 40} width={84} height={80} rx={16} fill="#35635b" stroke="#fff3b0" strokeWidth={5 * cl(g)} /><g transform={`translate(${x} ${y}) scale(${0.85 + 0.25 * cl(g)})`}><path d={ic[i][1]} fill={ic[i][0]} /></g></g>; })}</> : <>{[120, 280, 440].map((y, j) => <g key={y}><rect x={-310} y={y} width={280} height={44} rx={8} fill="#bfe0e2" />{[0, 1, 2].map((k) => <rect key={k} x={-290 + k * 88} y={y - 72 + (k % 2) * 16} width={56} height={76 - (k % 2) * 16} rx={12} fill={['#e8574a', '#ffb03b', '#5cae62', '#b07cc6'][(j + k) % 4]} />)}</g>)}</>}</>; })()}</g>
        <rect width={W} height={H} fill="url(#br)" />
      </svg>
    </AbsoluteFill>
  );
};
