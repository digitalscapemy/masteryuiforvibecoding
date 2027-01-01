import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = clamp((v - a) / (b - a)); return k * k * (3 - 2 * k); };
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

export const X0546PopUpCard: React.FC = () => {
  const t = useT(), k = ss(0.02, 0.24, t) * (1 - ss(0.74, 0.97, t)), ov = k + 0.05 * Math.sin(Math.PI * ss(0.2, 0.34, t)) * (t < 0.4 ? 1 : 0), X = 960, Y = 690, a = lerp(0.1, 1.05, ov), hw = 560, up = Math.sin(a * 1.45);
  const back = [[X - hw, Y], [X + hw, Y], [X + hw * 0.93, Y - 430 * up], [X - hw * 0.93, Y - 430 * up]], front = [[X - hw, Y], [X + hw, Y], [X + hw * 1.12, Y + 250], [X - hw * 1.12, Y + 250]];
  const pop = (x: number, z: number, h: number, ch: React.ReactNode, i: any, sw = 0) => <g key={i} transform={`translate(${x} ${f1(Y + z)}) scale(1 ${f1(Math.max(0.02, up * ov))}) rotate(${f1(sw)})`}><path d={`M-5 0V${-h}H5V0Z`} fill="#e9dcc4" />{ch}</g>;
  const lan = (h: number, s: number, c: string, d: string, p: number) => <g transform={`translate(0 ${-h}) scale(${s})`}><path d="M0 -96V-80" stroke="#c9963c" strokeWidth={5} /><path d="M10 14C80 14 110 -30 104 -60L10 60Z" fill="#000" opacity={0.1} /><path d="M-30 -66C-112 -40 -112 40 -30 66H30C112 40 112 -40 30 -66Z" fill={c} /><path d="M6 -66C48 -40 48 40 6 66H30C112 40 112 -40 30 -66Z" fill={d} /><path d="M-22 -66C-76 -30 -76 30 -22 66M0 -66V66M22 -66C76 -30 76 30 22 66" stroke="#ffe0b0" strokeWidth={4} fill="none" opacity={0.8} /><path d="M-36 -82H36V-62H-36ZM-36 62H36V82H-36Z" fill="#f2c050" />{[-20, -7, 7, 20].map((u) => <path key={u} d={`M${u} 82v${f1(40 + wave(t, 2, p) * 2)}`} stroke={c} strokeWidth={7} />)}</g>;
  const cl = (s: number, c: string) => <path transform={`scale(${s})`} d="M-130 0C-170 0 -170 -56 -124 -56C-120 -104 -50 -112 -30 -72C-6 -110 64 -104 70 -56C120 -68 150 -10 110 0Z" fill={c} />;
  return (
    <Svg bg="#e9cda8">
      <defs><Lg id="ds" a={[0, 0, 1, 1]} s={[[0, '#f2dcbc'], [1, '#d9b084']]} /><Lg id="bk" s={[[0, '#d8343a'], [1, '#a81e2c']]} /><Lg id="ft" s={[[0, '#b8242f'], [0.3, '#dd3a40'], [1, '#e84a4c']]} /></defs><Full f="url(#ds)" />{ar(8, (i) => <path key={i} d={`M0 ${80 + i * 140}C500 ${70 + i * 142} 1300 ${100 + i * 136} 1920 ${84 + i * 140}`} stroke="#b88a5c" strokeWidth={4} fill="none" opacity={0.28} />)}
      <path d={poly([[X - hw * 1.08, Y + 40], [X + hw * 1.1, Y + 40], [X + hw * 1.22, Y + 300], [X - hw * 1.18, Y + 300]])} fill="#7a4a24" opacity={0.26} />
      <g transform="translate(210 800) rotate(-24)"><rect x={-16} y={-210} width={32} height={380} rx={8} fill="#2f7f78" /><path d="M-16 170H16L0 220Z" fill="#f2dcbc" /><path d="M-6 200H6L0 220Z" fill="#2c2430" /><rect x={-16} y={-226} width={32} height={26} fill="#e84a4c" /></g><g transform="translate(1730 820) rotate(16)"><rect x={-110} y={-76} width={220} height={152} rx={6} fill="#fbf0dc" /><path d="M-110 -76L0 20L110 -76" stroke="#d9b084" strokeWidth={5} fill="#f4e2c4" /><circle cy={14} r={23} fill="#c8282f" /></g>
      <path d={poly(back)} fill="url(#bk)" stroke="#8a1822" strokeWidth={3} /><path d={poly(back.map(([x, y]) => [lerp(X, x, 0.95), lerp(Y - 215 * up, y, 0.92)]))} fill="none" stroke="#f2c050" strokeWidth={4} />{ar(9, (i) => { const u = (i - 4) / 4.6; return <path key={i} d={`M${X} ${Y}L${f1(X + u * hw * 1.0 - 15)} ${f1(Y - 400 * up)}H${f1(X + u * hw + 15)}Z`} fill="#f2c050" opacity={0.17} />; })}<ellipse cx={X} cy={f1(Y - 180 * up)} rx={170} ry={f1(Math.max(2, 170 * up))} fill="#f6cf6a" />
      <path d={poly(front)} fill="url(#ft)" stroke="#8a1822" strokeWidth={3} /><path d={poly(front.map(([x, y]) => [lerp(X, x, 0.95), lerp(Y + 125, y, 0.88)]))} fill="none" stroke="#f2c050" strokeWidth={4} />
      {[-330, 0, 330].map((u, i) => <g key={i} transform={`translate(${X + u} ${Y + 176})`}>{ar(5, (j) => <ellipse key={j} cx={0} cy={-19} rx={12} ry={16} fill="#f6cf6a" transform={`scale(1 0.62) rotate(${j * 72})`} />)}<circle r={7} fill="#c8282f" /></g>)}<path d={poly([[X - hw, Y], [X + hw, Y], [X + hw * 1.04, Y + 76], [X - hw * 1.04, Y + 76]])} fill="#5a0e18" opacity={f1(0.34 * ov)} />
      {pop(-10 + X - 330, 10, 210, cl(1.35, '#ffe6c8'), 'c1')}{pop(X + 340, 10, 190, cl(1.2, '#ffd9b4'), 'c2')}{pop(X - 200, 34, 330, lan(330, 0.96, '#f2803c', '#d8602a', 0.2), 'l1', wave(t, 2, 0.1) * 2 * ov)}{pop(X + 200, 34, 350, lan(350, 1, '#f2803c', '#d8602a', 0.4), 'l2', wave(t, 2, 0.4) * 2 * ov)}{pop(X, 64, 390, lan(390, 1.4, '#e8383c', '#b8202c', 0), 'l3', wave(t, 2) * 1.6 * ov)}{pop(X - 410, 84, 180, lan(180, 0.66, '#e8383c', '#b8202c', 0.5), 'l4', wave(t, 2, 0.6) * 3 * ov)}{pop(X + 420, 84, 190, lan(190, 0.7, '#e8383c', '#b8202c', 0.7), 'l5', wave(t, 2, 0.8) * 3 * ov)}{pop(X - 230, 110, 60, cl(0.9, '#fff3e0'), 'c3')}{pop(X + 240, 116, 60, cl(1, '#fff3e0'), 'c4')}
      {rng(7, 34, (r, i) => { const u = clamp((t - 0.14 - r() * 0.06) / 0.5), an = -Math.PI / 2 + (r() - 0.5) * 2, v = 300 + r() * 420; if (u <= 0 || u >= 1) return null; return <rect key={i} x={-7} y={-11} width={14} height={22} rx={2} fill={['#f6cf6a', '#e8383c', '#fff3e0', '#f2803c'][i % 4]} transform={`translate(${f1(X + Math.cos(an) * v * Math.sqrt(u) * 1.5)} ${f1(Y - 120 + Math.sin(an) * v * Math.sqrt(u) + 560 * u * u)}) rotate(${f1(r() * 360 + u * 720)}) scale(${f1(Math.cos(u * 20 + i))} 1)`} opacity={f1(1 - ss(0.8, 1, u))} />; })}
    </Svg>
  );
};
