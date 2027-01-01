import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const f1 = (n: number) => Math.round(n * 100) / 100;
const Svg: React.FC<{bg?: string; children?: React.ReactNode}> = ({bg, children}) => (
  <AbsoluteFill style={{background: bg}}>
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <defs>
        <radialGradient id="hi" cx="0.34" cy="0.28" r="0.5"><stop offset="0" stopColor="#fff" stopOpacity="0.85" /><stop offset="0.25" stopColor="#fff" stopOpacity="0.3" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        <radialGradient id="sh" cx="0.4" cy="0.35" r="0.68"><stop offset="0.35" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#0a0620" stopOpacity="0.55" /></radialGradient>
        <radialGradient id="sd"><stop offset="0" stopColor="#05030f" stopOpacity="0.55" /><stop offset="0.6" stopColor="#05030f" stopOpacity="0.22" /><stop offset="1" stopColor="#05030f" stopOpacity="0" /></radialGradient>
      </defs>
      {children}
    </svg>
  </AbsoluteFill>
);
const Lg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</linearGradient>;
const Rg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} cx={a[0]} cy={a[1]} r={a[2]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</radialGradient>;
const Full: React.FC<{f: string; o?: number}> = ({f, o}) => <rect width={W} height={H} fill={f} opacity={o} />;
const Shade: React.FC<{x: number; y: number; w: number; h: number; o?: number}> = ({x, y, w, h, o = 1}) => <ellipse cx={x} cy={y} rx={w} ry={h} fill="url(#sd)" opacity={o} />;

export const X0555LionCub: React.FC = () => {
  const t = useT(), w = wave(t, 4), b = Math.abs(wave(t, 4)), X = 1240, Y = 800, bl = Math.max(0, 1 - Math.abs(mod(t * 2 + 0.3) - 0.5) * 18), O = '#ff9a3c', C = '#fff3dc', R = '#f0503c';
  const Cb = ({x, y, r, c, ry, k}: any) => <g key={k}><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={c} /><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill="url(#cs)" /><ellipse cx={x - r * 0.3} cy={y - (ry ?? r) * 0.42} rx={r * 0.34} ry={(ry ?? r) * 0.2} fill="#fff" opacity={0.34} transform={`rotate(-24 ${x - r * 0.3} ${y - (ry ?? r) * 0.42})`} /></g>;
  return (
    <Svg bg="#a8e4d0">
      <defs><Rg id="bg" a={[0.64, 0.45, 0.8]} s={[[0, '#d8f8ea'], [0.6, '#a8e4d0'], [1, '#6fc0aa']]} /><Rg id="cs" a={[0.4, 0.34, 0.68]} s={[[0.45, '#000', 0], [1, '#5a1c2c', 0.42]]} /><Lg id="fl" s={[[0, '#8fd6c0'], [1, '#c8f2e2']]} /></defs><Full f="url(#bg)" /><path d="M0 850C500 800 1400 800 1920 850V1080H0Z" fill="url(#fl)" />
      {[[250, 900, 60, '#ffd35c'], [420, 940, 40, '#f0503c'], [1700, 900, 54, '#fff3dc'], [130, 960, 34, '#5fb4e8']].map(([x, y, r, c]: any, i) => <g key={i}><Shade x={x + 10} y={y + r * 0.9} w={r * 1.3} h={r * 0.3} /><Cb x={x} y={y - b * 6 * ((i % 2) + 1)} r={r} c={c} /></g>)}
      <Shade x={X} y={958} w={400} h={56} /><g transform={`translate(${f1(X + w * 22)} ${f1(Y - b * 16)}) rotate(${f1(w * 5)} 0 150)`}>
        <g transform={`rotate(${f1(wave(t, 8) * 16)} 150 60)`}>{ar(7, (i) => <Cb key={i} x={f1(160 + i * 20)} y={f1(70 - i * i * 4.4 - i * 6)} r={26} c={O} />)}{ar(7, (i) => <Cb key={'t' + i} x={f1(296 + Math.cos(i * 0.9) * 30)} y={f1(-142 + Math.sin(i * 0.9) * 30)} r={29} c={i % 2 ? C : R} />)}</g>
        {[-1, 1].map((s) => <g key={s}><Cb x={s * 112} y={126} r={60} ry={50} c={O} /><Cb x={s * 126} y={146} r={52} ry={30} c={C} /></g>)}<Cb x={0} y={50} r={156} ry={130} c={O} /><Cb x={0} y={80} r={98} ry={90} c={C} />{[-1, 1].map((s) => <g key={s} transform={`translate(${s * 66} ${f1(140 - Math.max(0, w * s) * 46)})`}><Cb x={0} y={-16} r={39} ry={52} c={O} /><Cb x={0} y={22} r={41} ry={27} c={C} />{[-14, 0, 14].map((u) => <path key={u} d={`M${u} 14v16`} stroke="#c98a5c" strokeWidth={5} strokeLinecap="round" />)}</g>)}
        <g transform={`translate(0 -150) rotate(${f1(-w * 7)})`}>{ar(18, (i) => { const a = (i / 18) * TAU, q = 1 + 0.03 * wave(t, 4, i * 0.11); return <Cb key={i} x={f1(Math.cos(a) * 212 * q)} y={f1(Math.sin(a) * 190 * q)} r={58} c={i % 2 ? C : '#ffc23c'} />; })}{[-1, 1].map((s) => <g key={s} transform={`translate(${s * 164} -148) rotate(${f1(s * 20 + w * 9)})`}><Cb x={0} y={0} r={60} c={O} /><Cb x={0} y={6} r={34} c="#ffb8a8" /></g>)}<Cb x={0} y={0} r={200} ry={176} c={O} />
          <path d="M-20 -176C-34 -226 10 -254 40 -250C26 -226 42 -206 34 -172Z" fill={R} /><Cb x={6} y={-172} r={32} ry={19} c={C} /><Cb x={0} y={-112} r={27} c="#9ad8f0" />
          {[-1, 1].map((s) => <g key={s}><Cb x={s * 84} y={-24} r={60} c={C} /><circle cx={s * 78} cy={-18} r={f1(40)} fill="#2a1420" /><circle cx={s * 78 - 13} cy={-34} r={14} fill="#fff" /><circle cx={s * 78 + 13} cy={-4} r={6} fill="#fff" />{bl > 0.04 && <path d={`M${s * 84 - 61} -24A61 61 0 0 1 ${s * 84 + 61} -24Q${s * 84} ${f1(lerp(-100, 60, bl))} ${s * 84 - 61} -24Z`} fill="#f08a30" />}{[0, 1, 2, 3].map((i) => <Cb key={i} x={f1(s * (40 + i * 30))} y={f1(-92 - Math.sin((i / 3) * Math.PI) * 20)} r={23} c={C} />)}<Cb x={s * 132} y={56} r={31} ry={21} c="#ff8a8a" /></g>)}
          <path d={`M-62 84C-40 ${f1(150 + b * 16)} 40 ${f1(150 + b * 16)} 62 84Z`} fill="#8a1c2c" /><path d={`M-32 ${f1(122 + b * 8)}C-16 104 16 104 32 ${f1(122 + b * 8)}C16 ${f1(138 + b * 10)} -16 ${f1(138 + b * 10)} -32 ${f1(122 + b * 8)}Z`} fill="#ff8a9a" /><Cb x={-36} y={70} r={46} ry={35} c={C} /><Cb x={36} y={70} r={46} ry={35} c={C} /><Cb x={0} y={40} r={33} ry={25} c={R} /></g>
        <Cb x={0} y={4} r={35} c="#ffd35c" /><path d="M-15 8H15M0 8V24" stroke="#a8641c" strokeWidth={6} strokeLinecap="round" />
      </g>
    </Svg>
  );
};
