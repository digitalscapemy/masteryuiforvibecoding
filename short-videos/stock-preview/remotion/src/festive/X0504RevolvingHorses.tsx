import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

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
const Glow: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'g' + c.slice(1)}><stop offset="0" stopColor={c} stopOpacity="0.95" /><stop offset="0.18" stopColor={c} stopOpacity="0.55" /><stop offset="0.5" stopColor={c} stopOpacity="0.16" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#g${c.slice(1)})`} /></g>;
const Shade: React.FC<{x: number; y: number; w: number; h: number; o?: number}> = ({x, y, w, h, o = 1}) => <ellipse cx={x} cy={y} rx={w} ry={h} fill="url(#sd)" opacity={o} />;

const HORSE = 'M-78 -8C-96 -14 -114 -4 -134 28C-140 -10 -114 -38 -82 -36C-52 -46 -14 -36 18 -42C40 -48 50 -70 58 -96C62 -108 74 -116 86 -116L90 -130L98 -115C112 -106 124 -90 130 -78C128 -68 116 -66 106 -73C98 -72 93 -62 89 -46C84 -22 74 -4 54 4';
export const X0504RevolvingHorses: React.FC = () => {
  const t = useT(), X = 620, rot2 = t * TAU, fl = 0.86 + 0.07 * wave(t, 6) + 0.05 * wave(t, 11);
  const horse = (i: number, back: boolean) => { const a = (i / 5) * TAU + rot2, z = Math.cos(a), x = Math.sin(a) * 268; if ((z < 0) !== back) return null; const g = TAU * (t * 10 + i * 0.3), L = (bx: number, ph: number) => { const q = Math.sin(g + ph) * 0.75, kn = [bx + Math.sin(q) * 46, 4 + Math.cos(q) * 46], q2 = q - 0.5 - 0.5 * Math.cos(g + ph); return `M${bx} -8L${f1(kn[0])} ${f1(kn[1])}L${f1(kn[0] + Math.sin(q2) * 44)} ${f1(kn[1] + Math.cos(q2) * 44)}`; }, up = Math.abs(Math.sin(g)) * 8; return <g key={i} transform={`translate(${f1(X + x)} ${f1(570 + z * 20 - up)}) scale(${f1((back ? -1 : 1) * Math.max(0.12, Math.abs(z)) * 1.02)} 1.02)`} opacity={back ? 0.34 : 0.92}><path d={HORSE + 'C20 16 -40 16 -78 -8Z'} fill="#3a0e08" /><path d={`M84 -116C50 -118 ${f1(34 + Math.sin(g) * 6)} -92 ${f1(6 + Math.sin(g) * 9)} -62C26 -66 40 -58 54 -52Z`} fill="#3a0e08" />{[L(-74, 0), L(-58, 2.4), L(44, 0.9), L(30, 3.6)].map((d, k) => <path key={k} d={d} stroke="#3a0e08" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />)}</g>; };
  return (
    <Svg bg="#1a0c08">
      <defs><Rg id="bg" a={[X, 560, 1400]} u s={[[0, '#a8521f'], [0.35, '#5a2612'], [1, '#150806']]} /><Lg id="pa" a={[0, 0, 1, 0]} s={[[0, '#c8541c'], [0.3, '#ffb44a'], [0.5, '#fff0b0'], [0.7, '#ffb44a'], [1, '#b8461a']]} /><Lg id="wd" s={[[0, '#7a3a1e'], [1, '#2c120a']]} /></defs><Full f="url(#bg)" />
      {ar(7, (i) => { const a = (i / 7) * TAU + rot2 * 1, x = 1320 + Math.sin(a) * 620, z = Math.cos(a); return z > 0 ? <g key={i} transform={`translate(${f1(x)} 420) scale(${f1(1.9 * Math.max(0.2, z))} 1.9)`} opacity={f1(0.3 * z)}><path d={HORSE + 'C20 16 -40 16 -78 -8Z'} fill="#1a0806" /><path d="M-70 -6L-96 40L-120 76M-58 -6L-40 46L-56 88M48 -4L88 30L80 72M34 0L40 50L26 90" stroke="#1a0806" strokeWidth={13} strokeLinecap="round" /></g> : null; })}
      <path d="M0 850H1920V1080H0Z" fill="url(#wd)" />{ar(7, (i) => <path key={i} d={`M0 ${868 + i * 32}C600 ${860 + i * 34} 1300 ${878 + i * 30} 1920 ${866 + i * 32}`} stroke="#1c0a06" strokeWidth={3} opacity={0.5} fill="none" />)}<ellipse cx={X} cy={890} rx={620} ry={90} fill="#ffa84a" opacity={0.3 * fl} /><Shade x={X} y={902} w={380} h={42} />
      <Glow x={X} y={560} r={620} c="#ff9a3c" o={0.7 * fl} />
      <path d={`M${X - 300} 300V760C${X - 300} 820 ${X + 300} 820 ${X + 300} 760V300C${X + 300} 360 ${X - 300} 360 ${X - 300} 300Z`} fill="url(#pa)" /><ellipse cx={X} cy={300} rx={300} ry={52} fill="#ffdc8a" />{ar(5, (i) => horse(i, true))}
      <Glow x={X} y={600} r={250} c="#fff8d0" o={fl} /><rect x={X - 17} y={640} width={34} height={140} fill="#fff1cf" opacity={0.75} /><path d={`M${X} 644C${X - 22} 610 ${f1(X - 14 + wave(t, 7) * 6)} 580 ${f1(X + wave(t, 6) * 7)} 540C${f1(X + 16 + wave(t, 7) * 6)} 580 ${X + 22} 610 ${X} 644Z`} fill="#fffdf0" />{ar(5, (i) => horse(i, false))}
      <path d={`M${X - 300} 300V760C${X - 300} 820 ${X + 300} 820 ${X + 300} 760V300C${X + 300} 360 ${X - 300} 360 ${X - 300} 300Z`} fill="url(#pa)" opacity={0.16} />{ar(7, (i) => { const u = -1 + (i / 6) * 2, x = X + 300 * Math.sin(u * 1.5), y = 46 * Math.cos(u * 1.5); return <path key={i} d={`M${f1(x)} ${f1(300 + y)}V${f1(760 + y)}`} stroke="#6b1f12" strokeWidth={i % 6 ? 7 : 15} />; })}
      {[[752, 806, 306, 52], [806, 850, 330, 56]].map(([a, b, r, e], i) => <path key={i} d={`M${X - r} ${a}C${X - r} ${a + e * 1.35} ${X + r} ${a + e * 1.35} ${X + r} ${a}V${b}C${X + r} ${b + e * 1.35} ${X - r} ${b + e * 1.35} ${X - r} ${b}Z`} fill={['#a5301c', '#7a2014'][i]} stroke="#e9b94a" strokeWidth={5} />)}
      <path d={`M${X - 330} 300C${X - 330} 240 ${X + 330} 240 ${X + 330} 300C${X + 330} 372 ${X - 330} 372 ${X - 330} 300Z`} fill="#a5301c" stroke="#e9b94a" strokeWidth={6} /><path d={`M${X - 300} 292C${X - 200} 200 ${X - 90} 170 ${X - 60} 130H${X + 60}C${X + 90} 170 ${X + 200} 200 ${X + 300} 292C${X + 200} 330 ${X - 200} 330 ${X - 300} 292Z`} fill="#c8402a" stroke="#e9b94a" strokeWidth={6} />{ar(6, (i) => <path key={i} d={`M${X + (i - 2.5) * 20} 132Q${X + (i - 2.5) * 60} 200 ${X + (i - 2.5) * 110} ${314 - Math.abs(i - 2.5) * 6}`} stroke="#e9b94a" strokeWidth={4} fill="none" opacity={0.8} />)}<g transform={`translate(${X} 118)`}>{ar(8, (i) => { const a = (i / 8) * TAU + rot2 * 2; return <path key={i} d={`M0 0L${f1(Math.sin(a) * 76)} ${f1(Math.cos(a) * 16 - 12)}L${f1(Math.sin(a + 0.4) * 76)} ${f1(Math.cos(a + 0.4) * 16)}Z`} fill={Math.cos(a) > 0 ? '#ffd98a' : '#b8862e'} />; })}<circle r={13} fill="#e9b94a" /></g>
      {[-1, 1].map((s) => <g key={s} transform={`rotate(${f1(wave(t, 2, s * 0.2) * 5)} ${X + s * 330} 306)`}><path d={`M${X + s * 330} 306v70`} stroke="#e9b94a" strokeWidth={5} />{ar(7, (k) => <path key={k} d={`M${X + s * 330 + (k - 3) * 3} 372q${k - 3} 60 ${(k - 3) * 3} ${110 - Math.abs(k - 3) * 4}`} stroke={k % 2 ? '#e0352f' : '#a81f1c'} strokeWidth={5} fill="none" strokeLinecap="round" />)}</g>)}
    </Svg>
  );
};
