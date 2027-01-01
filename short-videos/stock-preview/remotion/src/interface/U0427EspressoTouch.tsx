// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, pulse, useT} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Naik a..b, turun c..d. */
const hump = (t: number, a: number, b: number, c: number, d: number) => ss(a, b, t) - ss(c, d, t);
const mx = (a: number, b: number, k: number) => a + (b - a) * k;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;
/** Bayang sentuh lembut. */
const Sh: any = ({x, y, rx, ry, o = 0.35, c = '#000'}: any) => { const id = `s${Math.round(x)}_${Math.round(y)}_${Math.round(rx)}`; return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.55" stopColor={c} stopOpacity={o * 0.55} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} /></>; };

/** mesin kopi bertouchscreen | kopi menuang, cawan naik isi | kafe | sisi | gouache | coklat, krim | kanan */
export const U0427EspressoTouch: React.FC = () => {
  const t = useT();
  const on = hump(t, 0.1, 0.14, 0.58, 0.62), lv = ss(0.13, 0.6, t), ex = ss(0.74, 0.86, t), nw = ss(0.88, 0.99, t), X = 700;
  const cup = (x, l) => <g transform={`translate(${x} 0)`}><path d="M-88 720H88Q92 850 40 868H-40Q-92 850 -88 720Z" fill="#fffaf0" /><path d="M30 720H88Q92 850 40 868H0Q50 820 30 720Z" fill="#e6d3b5" /><path d="M86 745Q150 740 142 790Q134 832 72 822" fill="none" stroke="#fffaf0" strokeWidth={20} /><ellipse cy={720} rx={88} ry={18} fill="#d9c19b" /><clipPath id={`k${Math.round(x < 800 ? 1 : 2)}`}><path d="M-84 720A84 16 0 0 0 84 720V868H-84Z" /></clipPath><ellipse cy={722 + 26 * (1 - l)} rx={80 - 10 * (1 - l)} ry={14} fill="#6b3718" opacity={cl(l * 8)} /><ellipse cy={720 + 26 * (1 - l)} rx={(62 - 10 * (1 - l))} ry={9} fill="#c98a4b" opacity={cl(l * 8)} /><ellipse cy={884} rx={124} ry={16} fill="#f4e5cb" /><ellipse cy={880} rx={80} ry={9} fill="#d9c19b" /></g>;
  return (
    <AbsoluteFill style={{background: '#ecd3b0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="wl" c="#f4dfbf,#e3bf92" /><LG id="bd" h c="#8a3d2a,#b4553a,#7a3222" /><LG id="st" h c="#9c8f84,#f4eee6,#a69a90" /><pattern id="br" width="260" height="30" patternUnits="userSpaceOnUse" patternTransform="rotate(4)"><path d="M0 10Q130 2 260 12" stroke="#fff" strokeWidth="6" opacity=".15" fill="none" /><path d="M0 24Q130 30 260 22" stroke="#5a2a12" strokeWidth="4" opacity=".07" fill="none" /></pattern><clipPath id="bay"><rect x={X - 260} y={500} width={520} height={420} /></clipPath></defs>
        <rect width={W} height={H} fill="url(#wl)" /><circle cx={1560} cy={300} r={180} fill="#fff0cf" opacity={0.55} /><rect y={910} width={W} height={170} fill="#7d4a2b" /><path d="M0 910H1920" stroke="#a56a40" strokeWidth={18} />
        <Sh x={X} y={936} rx={420} ry={30} o={0.5} c="#2e1508" />
        <path d={`M${X - 300} 200Q${X - 300} 140 ${X - 240} 140H${X + 240}Q${X + 300} 140 ${X + 300} 200V920H${X - 300}Z`} fill="url(#bd)" /><path d={`M${X - 260} 500H${X + 260}V890H${X - 260}Z`} fill="#3d1a10" /><path d={`M${X - 260} 500H${X + 260}V540H${X - 260}Z`} fill="#220c06" />
        <path d={`M${X - 200} 140L${X - 170} 50H${X + 170}L${X + 200} 140Z`} fill="#d9b58a" opacity={0.75} />{A(26, (i) => { const r = mulberry32(i + 3); const x = X - 150 + r() * 300, y = 88 + r() * 40; return <ellipse key={i} cx={x} cy={y} rx={17} ry={11} fill={i % 2 ? '#5a2c14' : '#75401f'} transform={`rotate(${r() * 180} ${x} ${y})`} />; })}<rect x={X - 180} y={38} width={360} height={18} rx={9} fill="#5c2416" />
        <rect x={X - 230} y={190} width={460} height={240} rx={26} fill="#1f130e" /><rect x={X - 214} y={206} width={428} height={208} rx={16} fill="#f8ead2" />
        {[0, 1, 2].map((i) => <g key={i} transform={`translate(${X - 136 + i * 136} 282)`}><rect x={-56} y={-56} width={112} height={112} rx={22} fill={i === 1 ? '#c75b3a' : '#ead0a6'} transform={`scale(${i === 1 ? 1 - 0.08 * pulse(t, 0.07, 0.025) : 1})`} /><path d="M-24 -14H24Q26 22 0 24Q-26 22 -24 -14Z" fill={i === 1 ? '#fff' : '#8a5a34'} /><path d="M24 -8q20 2 8 20l-10 2" fill="none" stroke={i === 1 ? '#fff' : '#8a5a34'} strokeWidth={6} />{i > 0 && <path d={`M-8 -22q-8 -10 0 -18M8 -22q-8 -10 0 -18`} stroke={i === 1 ? '#fff' : '#8a5a34'} strokeWidth={5} fill="none" />}</g>)}
        <rect x={X - 192} y={366} width={384} height={18} rx={9} fill="#ead0a6" /><rect x={X - 192} y={366} width={384 * lv * (1 - ss(0.8, 0.9, t)) + 18 * hump(t, 0.1, 0.13, 0.8, 0.9)} height={18} rx={9} fill="#c75b3a" />
        <path d={`M${X - 70} 500H${X + 70}V570L${X + 30} 600H${X - 30}L${X - 70} 570Z`} fill="url(#st)" />
        <g clipPath="url(#bay)">{cup(X + 600 * ex * ex - 0, lv)}{cup(X - 600 * (1 - nw), 0)}</g>
        {[-14, 14].map((d) => <path key={d} d={`M${X + d} 600V${mx(600, 728, cl(on * 1.5))}`} stroke="#6b3718" strokeWidth={9 * on + 0.01} strokeDasharray="44 4" strokeDashoffset={-48 * 14 * t} opacity={on} />)}
        {[0, 1, 2].map((i) => { const o = hump(t, 0.25, 0.4, 0.68, 0.76); return <path key={i} d={'M' + A(14, (k) => `${X - 50 + i * 50 + 14 * Math.sin(k * 0.6 + i - TAU * t * 3)} ${700 - k * 9}`).join('L')} stroke="#fff6e4" strokeWidth={12} strokeLinecap="round" fill="none" opacity={0.35 * o} />; })}
        <rect x={X - 270} y={888} width={540} height={34} rx={10} fill="url(#st)" />{A(14, (i) => <rect key={i} x={X - 240 + i * 36} y={898} width={18} height={12} rx={4} fill="#5b5048" />)}
        <path d="M1150 910V800Q1150 770 1190 770H1280Q1320 770 1320 800V910Z" fill="#5f8a6a" /><path d="M1235 770Q1180 660 1200 590M1235 770V560M1235 770Q1290 680 1280 610" stroke="#43694d" strokeWidth={12} fill="none" /><ellipse cx={1200} cy={590} rx={26} ry={44} fill="#6ea077" /><ellipse cx={1235} cy={550} rx={26} ry={48} fill="#7fb388" /><ellipse cx={1282} cy={606} rx={26} ry={44} fill="#6ea077" />
        <rect width={W} height={H} fill="url(#br)" />
      </svg>
    </AbsoluteFill>
  );
};
