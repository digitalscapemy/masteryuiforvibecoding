import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const f1 = (n: number) => Math.round(n * 100) / 100;
const leaf = (l: number, w: number) => `M0 0C${f1(l * 0.25)} ${f1(-w)} ${f1(l * 0.75)} ${f1(-w * 0.8)} ${f1(l)} 0C${f1(l * 0.75)} ${f1(w * 0.8)} ${f1(l * 0.25)} ${f1(w)} 0 0Z`;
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
const Stars: React.FC<{t: number; n: number; seed: number; h?: number; c?: string; r?: number}> = ({t, n, seed, h = H, c = '#fff', r = 2.4}) => <g fill={c}>{rng(seed, n, (q, i) => { const x = q() * W, y = q() * h, s = q(), p = q(); return <circle key={i} cx={f1(x)} cy={f1(y)} r={f1(r * (0.35 + 0.65 * s * s))} opacity={Math.round((0.35 + 0.6 * (0.5 + 0.5 * wave(t, 1 + Math.floor(p * 4), p))) * 100) / 100} />; })}</g>;
const T: React.FC<{x?: number; y?: number; s?: number | string; r?: number; o?: number; children?: React.ReactNode}> = ({x = 0, y = 0, s, r, o, children}) => <g transform={`translate(${f1(x)} ${f1(y)})${r ? ` rotate(${Math.round(r * 100) / 100})` : ''}${s !== undefined ? ` scale(${s})` : ''}`} opacity={o}>{children}</g>;

export const X0517BanyanLights: React.FC = () => {
  const t = useT(), K = '#150b2c', r0 = mulberry32(8), sw = (p: number) => wave(t, 1, p) * 6;
  const can = ar(64, (i) => { const a = r0() * TAU, d = Math.sqrt(r0()); return {x: 1270 + Math.cos(a) * d * 600, y: 300 + Math.sin(a) * d * 190 - Math.max(0, 1 - Math.abs(Math.cos(a) * d)) * 40, r: 62 + r0() * 74, p: r0()}; }), L = ar(21, (i) => { const u = i / 20, x = 720 + u * 1120; return {x, y0: 400 - 120 * Math.sin(u * Math.PI) + 120 * 0.5, l: 70 + ((i * 83) % 190), s: 0.66 + ((i * 37) % 40) / 90, p: (i * 0.37) % 1, c: i % 5 === 3}; });
  return (
    <Svg>
      <defs><Lg id="sk" s={[[0, '#2a1258'], [0.45, '#7a2c8a'], [0.75, '#e2627a'], [1, '#ffb574']]} /><Rg id="la" a={[0.42, 0.4, 0.62]} s={[[0, '#fff0b0'], [0.45, '#ff8a3c'], [1, '#c8241f']]} /><Rg id="lb" a={[0.42, 0.4, 0.62]} s={[[0, '#fffbe0'], [0.5, '#ffd76a'], [1, '#d98a2a']]} /></defs><Full f="url(#sk)" /><Stars t={t} n={80} seed={5} h={420} /><Glow x={520} y={800} r={640} c="#ffd28a" /><circle cx={520} cy={770} r={84} fill="#fff0c4" />
      {[[280, 300, 1], [900, 600, 0.7], [140, 520, 0.8]].map(([x, y, s], i) => <path key={i} transform={`translate(${f1(x + wave(t, 1, i * 0.3) * 30)} ${y}) scale(${s})`} d="M-230 6C-160 -20 -90 -12 -40 -22C40 -40 120 -10 230 8C120 18 -120 18 -230 6Z" fill="#ff9a8a" opacity={0.5} />)}
      <path d="M0 850C200 780 360 800 560 840C800 790 1100 820 1920 790V1080H0Z" fill="#4a1f5e" />{[[120, 1.1], [330, 0.8], [620, 0.7]].map(([x, s], i) => <T key={i} x={x} y={860 - i * 6} s={s}><path d="M-80 0V-70H80V0Z" fill="#2a1340" /><path d="M-112 -62C-70 -76 -50 -110 0 -118C50 -110 70 -76 112 -62Z" fill="#1f0e34" />{[-46, 0, 46].map((u) => <rect key={u} x={u - 12} y={-50} width={24} height={28} fill="#ffc46a" />)}</T>)}
      {[...Array(7)].map((_, i) => <path key={i} d={`M${640 - 60 * i} 870l-10 -50M${640 - 60 * i} 870l9 -42`} stroke="#2a1340" strokeWidth={5} />)}
      <path d="M0 930C400 890 900 950 1300 915C1600 900 1800 920 1920 905V1080H0Z" fill={K} />
      <path d="M1130 1000C1160 920 1180 840 1176 740C1170 640 1100 560 980 480L1010 462C1100 510 1160 560 1200 620C1196 540 1160 450 1110 380L1146 366C1210 440 1240 520 1250 600C1260 500 1270 420 1262 320H1300C1310 420 1306 520 1310 600C1330 520 1370 440 1440 370L1474 392C1410 460 1370 540 1362 630C1420 560 1500 510 1600 480L1620 504C1500 560 1410 640 1396 740C1390 850 1420 930 1470 1010Z" fill={K} /><path d="M1140 1000C1060 960 1000 990 920 1010H1560C1520 980 1480 950 1420 960Z" fill={K} />
      {ar(17, (i) => { const x = 860 + i * 52 + ((i * 29) % 30), y0 = 440, e = i % 4 === 0 ? 940 : 560 + (i * 71) % 240, s = sw(i * 0.17) * (e > 900 ? 0 : 1); return Math.abs(x - 1280) < 90 ? null : <path key={i} d={`M${x} ${y0}C${x + 6} ${lerp(y0, e, 0.4)} ${f1(x - 8 + s)} ${lerp(y0, e, 0.7)} ${f1(x + s * 1.6)} ${e}`} stroke={K} strokeWidth={e > 900 ? 13 : 5 + (i % 3) * 2} fill="none" strokeLinecap="round" />; })}
      {can.map((q, i) => <g key={i}><circle cx={f1(q.x + sw(q.p) * 0.7)} cy={f1(q.y)} r={f1(q.r)} fill={i % 3 ? K : '#24123f'} />{ar(7, (k) => { const a = k * 0.9 + q.p * 6; return <path key={k} d={leaf(34, 11)} fill={i % 3 ? K : '#24123f'} transform={`translate(${f1(q.x + sw(q.p) * 0.7 + Math.cos(a) * q.r * 0.93)} ${f1(q.y + Math.sin(a) * q.r * 0.93)}) rotate(${f1((a * 180) / Math.PI + wave(t, 2, q.p + k * 0.1) * 14)})`} />; })}</g>)}
      {can.filter((_, i) => i % 4 === 0).map((q, i) => <path key={i} d={`M${f1(q.x - q.r * 0.6)} ${f1(q.y - q.r * 0.5)}q${f1(q.r * 0.5)} ${f1(-q.r * 0.4)} ${f1(q.r * 1.1)} 0`} stroke="#8a3a8a" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.4} />)}
      {L.map((l, i) => { const a = wave(t, 1, l.p) * 5 + wave(t, 2, l.p * 2) * 1.5, g = 0.82 + 0.16 * wave(t, 3, l.p), yy = l.y0 + 60; return <g key={i} transform={`rotate(${f1(a)} ${f1(l.x)} ${f1(yy)})`}><path d={`M${f1(l.x)} ${f1(yy)}V${f1(yy + l.l)}`} stroke={K} strokeWidth={3} /><Glow x={l.x} y={yy + l.l + 36 * l.s} r={150 * l.s} c="#ff9a4a" o={f1(g * 0.8)} /><g transform={`translate(${f1(l.x)} ${f1(yy + l.l + 34 * l.s)}) scale(${f1(l.s)})`}><ellipse rx={38} ry={34} fill={`url(#${l.c ? 'lb' : 'la'})`} /><path d="M-14 -33Q-30 0 -14 33M14 -33Q30 0 14 33M0 -34V34" stroke="#8a1a16" strokeWidth={2.4} fill="none" opacity={0.45} /><path d="M-16 -40H16V-31H-16ZM-16 31H16V40H-16Z" fill={K} /><path d={`M-6 40v30M0 40v36M6 40v30`} stroke="#e2402c" strokeWidth={4} /></g></g>; })}
      {rng(9, 20, (r, i) => { const k = mod(r() + t), x = 700 + r() * 1100; return <path key={i} d={leaf(22, 8)} fill="#3a1a50" transform={`translate(${f1(x + wave(t, 2, r()) * 50 - k * 120)} ${f1(480 + k * 480)}) rotate(${f1(k * 500 + i * 40)})`} opacity={f1(Math.min(1, k * 8, (1 - k) * 8))} />; })}
    </Svg>
  );
};
