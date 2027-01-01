import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const f1 = (n: number) => Math.round(n * 100) / 100;
const poly = (p: number[][], close = true) => 'M' + p.map((q) => f1(q[0]) + ' ' + f1(q[1])).join('L') + (close ? 'Z' : '');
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
const Full: React.FC<{f: string; o?: number}> = ({f, o}) => <rect width={W} height={H} fill={f} opacity={o} />;
const iso = (x: number, y: number, z = 0) => [(x - y) * 0.866, (x + y) * 0.5 - z];
/** Kotak isometrik: sudut (x,y,z), saiz (a,b,h). c = [atas, kiri, kanan]. */
const Box: React.FC<{x: number; y: number; z?: number; a: number; b: number; h: number; c: string[]}> = ({x, y, z = 0, a, b, h, c}) => { const P = (i: number, j: number, k: number) => iso(x + i * a, y + j * b, z + k * h); return <g><path d={poly([P(0, 0, 1), P(1, 0, 1), P(1, 1, 1), P(0, 1, 1)])} fill={c[0]} stroke={c[0]} /><path d={poly([P(0, 1, 1), P(1, 1, 1), P(1, 1, 0), P(0, 1, 0)])} fill={c[1]} stroke={c[1]} /><path d={poly([P(1, 1, 1), P(1, 0, 1), P(1, 0, 0), P(1, 1, 0)])} fill={c[2]} stroke={c[2]} /></g>; };

export const X0597ParadeFloat: React.FC = () => {
  const t = useT(), off = mod(t * 4) * 300, bob = Math.abs(wave(t, 8)) * 5, R = ['#ff8a5c', '#e8402c', '#b82820'], Y = ['#ffe29a', '#ffc23c', '#d9922c'], G = ['#7ad0a8', '#3fa880', '#2c7f60'], C = ['#fff8e6', '#f2e2c4', '#dcc6a0'];
  const wh = (x: number, y: number, k: number) => { const [a, b] = iso(x, y, 34); return <g key={k} transform={`translate(${f1(a)} ${f1(b)}) matrix(0.866 0.5 0 1 0 0)`}><circle r={37} fill="#3a1c24" /><circle r={25} fill="#ffc23c" /><g transform={`rotate(${f1(t * 360 * 5)})`}>{[0, 45, 90, 135].map((q) => <path key={q} d="M-24 0H24" stroke="#b82820" strokeWidth={6} transform={`rotate(${q})`} />)}</g><circle r={9} fill="#b82820" /></g>; };
  const hs = (x: number, y: number, h: number, c: string[], r: string[], k: any) => <g key={k}><Box x={x} y={y} a={220} b={170} h={h} c={c} />{[0, 1, 2].map((i) => <path key={i} d={poly([iso(x + 24 + i * 66, y + 170, h - 34), iso(x + 64 + i * 66, y + 170, h - 34), iso(x + 64 + i * 66, y + 170, h - 92), iso(x + 24 + i * 66, y + 170, h - 92)])} fill="#ffe29a" />)}<Box x={x - 20} y={y - 20} z={h} a={260} b={210} h={22} c={r} /><Box x={x + 20} y={y + 20} z={h + 22} a={180} b={130} h={26} c={r} /></g>;
  return (
    <Svg bg="#ffdf9c">
      <defs><Lg id="bg" a={[0, 0, 1, 1]} s={[[0, '#fff0c4'], [1, '#ffcf7a']]} /></defs><Full f="url(#bg)" /><g transform="translate(960 620)">
        <path d={poly([iso(-1500, -260), iso(1500, -260), iso(1500, 260), iso(-1500, 260)])} fill="#c86a4c" /><path d={poly([iso(-1500, 260), iso(1500, 260), iso(1500, 290), iso(-1500, 290)])} fill="#fff0d0" /><path d={poly([iso(-1500, -290), iso(1500, -290), iso(1500, -260), iso(-1500, -260)])} fill="#fff0d0" />{ar(14, (i) => { const x = -1800 + i * 300 - off; return <g key={i}><path d={poly([iso(x, 222), iso(x + 130, 222), iso(x + 130, 240), iso(x, 240)])} fill="#ffe29a" /><path d={poly([iso(x, -240), iso(x + 130, -240), iso(x + 130, -222), iso(x, -222)])} fill="#ffe29a" /></g>; })}
        {ar(9, (i) => { const x = -1500 + i * 300 - off + 0; return hs(x, -530, 170, C, i < 99 ? R : Y, 'h' + i); })}{ar(9, (i) => { const [a, b] = iso(-1380 + i * 300 - off, -300, 0), [c, d] = iso(-1380 + i * 300 - off, -300, 130); return <g key={'p' + i}><path d={`M${f1(a)} ${f1(b)}L${f1(c)} ${f1(d)}`} stroke="#8a3a28" strokeWidth={9} /><ellipse cx={f1(c)} cy={f1(d)} rx={27} ry={23} fill="#e8402c" /><path d={`M${f1(c - 11)} ${f1(d - 23)}h22M${f1(c - 11)} ${f1(d + 23)}h22`} stroke="#ffc23c" strokeWidth={7} /></g>; })}
        <path d={poly([iso(-280, -130), iso(330, -130), iso(330, 190), iso(-280, 190)])} fill="#7a2c20" opacity={0.3} />{[[-170, 120], [180, 120]].map(([x, y], i) => wh(x, y, i))}<g transform={`translate(0 ${f1(-bob)})`}>
          <Box x={-280} y={-130} z={34} a={560} b={250} h={60} c={Y} />{ar(9, (i) => <path key={i} d={poly([iso(-280 + i * 62.2, 120, 94), iso(-280 + (i + 1) * 62.2, 120, 94), iso(-280 + (i + 0.5) * 62.2, 120, 54)])} fill={i % 2 ? '#3fa880' : '#e8402c'} />)}{ar(4, (i) => <path key={'s' + i} d={poly([iso(280, 120 - i * 62.5, 94), iso(280, 120 - (i + 1) * 62.5, 94), iso(280, 120 - (i + 0.5) * 62.5, 54)])} fill={i % 2 ? '#2c7f60' : '#b82820'} />)}
          {[[-264, -116], [-264, 84], [-60, -116]].map(([x, y], i) => i === 1 ? null : <Box key={i} x={x} y={y} z={94} a={22} b={22} h={200} c={R} />)}<Box x={-230} y={-70} z={94} a={150} b={140} h={34} c={C} />
          {(() => { const [a, b] = iso(-155, 0, 128), hit = Math.exp(-mod(t * 8) * 5), T0 = b - 96; return <g><path d={`M${f1(a - 78)} ${f1(T0)}C${f1(a - 104)} ${f1(T0 + 40)} ${f1(a - 100)} ${f1(T0 + 76)} ${f1(a - 70)} ${f1(b + 8)}A78 38 0 0 0 ${f1(a + 70)} ${f1(b + 8)}C${f1(a + 100)} ${f1(T0 + 76)} ${f1(a + 104)} ${f1(T0 + 40)} ${f1(a + 78)} ${f1(T0)}Z`} fill="#e8402c" /><path d={`M${f1(a + 10)} ${f1(T0 + 38)}V${f1(b + 46)}A78 38 0 0 0 ${f1(a + 70)} ${f1(b + 8)}C${f1(a + 100)} ${f1(T0 + 76)} ${f1(a + 104)} ${f1(T0 + 40)} ${f1(a + 78)} ${f1(T0)}Z`} fill="#b82820" /><ellipse cx={a} cy={T0} rx={80} ry={40} fill="#ffc23c" /><ellipse cx={a} cy={T0} rx={68} ry={33} fill="#fff8e6" /><ellipse cx={a} cy={T0} rx={f1(68 * (1 - hit * 0.5))} ry={f1(33 * (1 - hit * 0.5))} fill="none" stroke="#d9922c" strokeWidth={3} />{[-1, 1].map((s) => { const v = Math.max(0, wave(t, 4, s > 0 ? 0 : 0.5)); return <g key={s} transform={`translate(${f1(a + s * 34)} ${f1(T0 - 4 - v * 50)}) rotate(${f1(s * (24 - v * 16))})`}><path d="M-6 0V-90H6V0Z" fill="#d9922c" /><circle r={13} fill="#ffe29a" /></g>; })}</g>; })()}
          <Box x={-286} y={-138} z={294} a={270} b={260} h={16} c={R} /><Box x={-250} y={-102} z={310} a={198} b={188} h={22} c={G} /><Box x={-190} y={-42} z={332} a={78} b={68} h={30} c={Y} />
          {(() => { const j = Math.abs(wave(t, 4)) * 32, z = 94 + j, B = (x: number, y: number, zz: number, a: number, b: number, h: number, c: string[], k: any) => <Box key={k} x={70 + x} y={-50 + y} z={z + zz} a={a} b={b} h={h} c={c} />; return <g>{B(-10, 10, 0, 30, 26, 40, Y, 1)}{B(-10, 74, 0, 30, 26, 40, Y, 2)}{B(70, 10, 0, 30, 26, 40, Y, 3)}{B(70, 74, 0, 30, 26, 40, Y, 4)}{B(-16, 6, 36, 120, 98, 54, R, 5)}{B(-16, 6, 90, 120, 98, 10, C, 6)}{B(-44, 42, 70, 30, 26, 52, R, 7)}{B(-50, 36, 120, 42, 38, 30, C, 8)}{B(74, -14, 62, 66, 136, 104, C, 9)}{B(92, 0, 70, 74, 108, 84, R, 10)}{B(150, 10, 66, 40, 88, 30, Y, 11)}{B(164, 18, 118, 8, 28, 28, ['#fff', '#fff', '#fff'], 12)}{B(164, 64, 118, 8, 28, 28, ['#fff', '#fff', '#fff'], 13)}{B(170, 26, 122, 5, 14, 15, ['#2c1420', '#2c1420', '#2c1420'], 14)}{B(170, 72, 122, 5, 14, 15, ['#2c1420', '#2c1420', '#2c1420'], 15)}{B(100, 44, 154, 24, 22, 36, Y, 16)}{B(188, 44, 86, 14, 20, 17, G, 17)}</g>; })()}
          {[-70, 20, 110, 200].map((x, i) => { const [a, b] = iso(x + 50, 108, 94); return <g key={x}><path d={`M${f1(a)} ${f1(b)}v-60`} stroke="#8a3a28" strokeWidth={6} /><path d={`M${f1(a)} ${f1(b - 60)}q${f1(18)} ${f1(-10 + wave(t, 8, i * 0.2) * 7)} 38 ${f1(4 + wave(t, 8, i * 0.2 + 0.2) * 7)}q-16 14 -38 24Z`} fill={i % 2 ? '#3fa880' : '#e8402c'} /></g>; })}</g>
        {ar(9, (i) => { const x = -1380 + i * 300 - off, [a, b] = iso(x, 330); return <g key={'b' + i}><ellipse cx={f1(a)} cy={f1(b)} rx={54} ry={25} fill="#c8783c" opacity={0.4} /><path d={`M${f1(a - 30)} ${f1(b - 34)}L${f1(a - 22)} ${f1(b + 4)}H${f1(a + 22)}L${f1(a + 30)} ${f1(b - 34)}Z`} fill="#3f78b0" /><circle cx={f1(a)} cy={f1(b - 74)} r={46} fill="#3fa880" />{[[-20, -90], [14, -62], [22, -94], [-16, -58]].map(([u, v], j) => <circle key={j} cx={f1(a + u)} cy={f1(b + v)} r={11} fill="#ffa03c" />)}</g>; })}
      </g>{rng(6, 30, (r, i) => { const k = mod(r() + t), x = r() * W; return <rect key={i} x={-9} y={-6} width={18} height={12} fill={['#e8402c', '#ffc23c', '#3fa880', '#fff8e6'][i % 4]} transform={`translate(${f1(x + wave(t, 1, r()) * 30)} ${f1(-30 + k * 1140)}) rotate(${f1(k * 720 + i * 30)}) scale(1 ${f1(Math.cos(k * 24 + i))})`} />; })}
    </Svg>
  );
};
