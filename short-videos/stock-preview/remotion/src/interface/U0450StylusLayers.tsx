// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;
/** Bayang sentuh lembut. */
const Sh: any = ({x, y, rx, ry, o = 0.35, c = '#000'}: any) => { const id = `s${Math.round(x)}_${Math.round(y)}_${Math.round(rx)}`; return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.55" stopColor={c} stopOpacity={o * 0.55} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} /></>; };

/** pen digital terurai berlapis | lapisan renggang rapat, hujung berdenyut | studio | isometrik | exploded view | putih, ungu | atas */
export const U0450StylusLayers: React.FC = () => {
  const t = useT();
  const k = 0.5 - 0.5 * Math.cos(TAU * t), e = ss(0.08, 0.92, k);
  const at = (x, d) => x + d * e * 86;
  const cyl = (x, w, r, f, ch, r2 = r) => <g key={x} transform={`translate(${x} 0)`}><path d={`M0 ${-r}L${w} ${-r2}A${r2 * 0.34} ${r2} 0 0 1 ${w} ${r2}L0 ${r}A${r * 0.34} ${r} 0 0 1 0 ${-r}Z`} fill={`url(#${f})`} />{ch}<ellipse rx={r * 0.34} ry={r} fill={`url(#${f}c)`} /></g>;
  return (
    <AbsoluteFill style={{background: '#ece9f7'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="bg" cx="0.5" cy="0.55" r="0.8" c="#ffffff,#ece9f7,#cfc8ea" /><LG id="w" c="#ffffff,#f4f2fb,#b9b1d8,#8f86b8" /><LG id="p" c="#b79bff,#7a52f0,#4a28b0" /><LG id="d" c="#6b6885,#33314a,#1b1a2b" /><LG id="g" c="#ffe2a0,#e0a63a,#91621a" /><LG id="n" c="#a8efcf,#33b583,#166b4c" />{[['w', '#fbfaff', '#cfc8e6'], ['p', '#8d68f5', '#5a34c6'], ['d', '#4b4866', '#2a283f'], ['g', '#f3c566', '#b5801f'], ['n', '#5fd3a4', '#23946a']].map(([i, a, b]) => <LG key={i} id={`${i}c`} c={`${a},${b}`} />)}</defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <g transform="translate(960 640) rotate(-17)"><g transform="translate(0 210)" opacity={0.5}>{A(7, (i) => <Sh key={i} x={-660 + i * 215} y={0} rx={170} ry={22} o={0.35} c="#4a3a8a" />)}</g>
          <path d={`M${at(-540, -3.4)} 0H${at(560, 3.4)}`} stroke="#7a52f0" strokeWidth={4} strokeDasharray="10 14" strokeDashoffset={-24 * 4 * t} opacity={e} />
          {cyl(at(440, 2.9), 84, 62, 'w', <ellipse cx={84} rx={15} ry={50} fill="#d8d1ee" />, 54)}
          {cyl(at(240, 1.9), 190, 46, 'p', <>{[30, 60, 90, 120, 150].map((x) => <path key={x} d={`M${x} -46A15.6 46 0 0 1 ${x} 46`} stroke="#4a28b0" strokeWidth={5} fill="none" opacity={0.6} />)}<path d="M104 -26L84 4H100L92 30L120 -6H104Z" fill="#fff" opacity={0.6 + 0.4 * wave(t, 2)} /></>)}
          <g transform={`translate(${at(20, 0.9)} 0)`}><path d="M0 -14L200 -26V34L0 46Z" fill="#33b583" /><path d="M0 46L200 34V44L0 56Z" fill="#166b4c" />{[[18, 0, 36, 26], [72, -6, 46, 30], [136, -8, 24, 20]].map(([x, y, w, h], i) => <path key={i} d={`M${x} ${y}l${w} ${-w * 0.06}v${h}l${-w} ${w * 0.06}Z`} fill={i === 1 ? '#1b1a2b' : '#0f4a35'} />)}{A(7, (i) => <circle key={i} cx={14 + i * 28} cy={38 - i * 1.6} r={4} fill="#ffe2a0" />)}<circle cx={178} cy={4} r={7} fill="#fff" opacity={0.5 + 0.5 * wave(t, 4)} /></g>
          {cyl(at(-130, -0.2), 120, 42, 'g', <>{A(11, (i) => <path key={i} d={`M${8 + i * 10.5} -42A14 42 0 0 1 ${8 + i * 10.5} 42`} stroke="#91621a" strokeWidth={4} fill="none" />)}</>)}
          {cyl(at(-420, -1.2), 270, 62, 'w', <><rect x={90} y={-16} width={130} height={30} rx={15} fill="#cfc8e6" /><rect x={100} y={-10} width={50} height={18} rx={9} fill="#7a52f0" opacity={0.7 + 0.3 * wave(t, 2)} /></>)}
          {cyl(at(-500, -2.3), 70, 30, 'd', null, 56)}
          <g transform={`translate(${at(-500, -3.3)} 0)`}><path d="M0 -26Q-60 -14 -84 0Q-60 14 0 26Z" fill="url(#p)" /><path d="M-60 -11Q-78 -5 -84 0Q-78 5 -60 11Z" fill="#2a1a66" />{[0, 1].map((i) => <circle key={i} cx={-90} r={10 + 70 * fr(t * 2 + i / 2)} fill="none" stroke="#7a52f0" strokeWidth={4} opacity={0.6 * (1 - fr(t * 2 + i / 2))} />)}</g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
