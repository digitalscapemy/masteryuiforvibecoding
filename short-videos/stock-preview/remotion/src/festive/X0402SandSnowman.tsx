import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const f1 = (n: number) => Math.round(n * 100) / 100;
const poly = (p: number[][], close = true) => 'M' + p.map((q) => f1(q[0]) + ' ' + f1(q[1])).join('L') + (close ? 'Z' : '');
/** Lengkung licin (Catmull-Rom) melalui titik. */
const sm = (p: number[][], close = false) => {
  const n = p.length, g = (i: number) => close ? p[(i + n) % n] : p[clamp(i, 0, n - 1)];
  let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 0; i < (close ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`; }
  return d + (close ? 'Z' : '');
};
const star = (x: number, y: number, r: number, n = 5, k = 0.42, a = -90) => poly(ar(n * 2, (i) => { const q = ((a + (i * 180) / n) * Math.PI) / 180, R = i % 2 ? r * k : r; return [x + Math.cos(q) * R, y + Math.sin(q) * R]; }));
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
const Glow: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'g' + c.slice(1)}><stop offset="0" stopColor={c} stopOpacity="0.95" /><stop offset="0.18" stopColor={c} stopOpacity="0.55" /><stop offset="0.5" stopColor={c} stopOpacity="0.16" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#g${c.slice(1)})`} /></g>;
const Shade: React.FC<{x: number; y: number; w: number; h: number; o?: number}> = ({x, y, w, h, o = 1}) => <ellipse cx={x} cy={y} rx={w} ry={h} fill="url(#sd)" opacity={o} />;
/** Topi merah berbulu putih; asas di (0,0), lebar ~100. */
const Hat: React.FC<{x: number; y: number; s?: number; r?: number; w?: number; c?: string}> = ({x, y, s = 1, r = 0, w = 0, c = '#d3222f'}) => (
  <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) scale(${s})`}>
    <path d={`M-50 -6C-46 -60 -12 -98 26 -96C58 -92 ${78 + w} -66 ${82 + w} -32C64 -52 50 -56 40 -52C48 -36 50 -20 50 -6Z`} fill={c} />
    <path d={`M40 -52C22 -62 4 -58 -8 -44C10 -52 26 -44 34 -6L50 -6C50 -20 48 -36 40 -52Z`} fill="#000" opacity={0.18} />
    <circle cx={82 + w} cy={-26} r={15} fill="#fff" /><circle cx={85 + w} cy={-22} r={11} fill="#dfe6f2" />
    <rect x={-60} y={-18} width={120} height={28} rx={14} fill="#fff" /><rect x={-52} y={-2} width={106} height={10} rx={5} fill="#d9e1ee" />
  </g>
);
const T: React.FC<{x?: number; y?: number; s?: number | string; r?: number; o?: number; children?: React.ReactNode}> = ({x = 0, y = 0, s, r, o, children}) => <g transform={`translate(${f1(x)} ${f1(y)})${r ? ` rotate(${Math.round(r * 100) / 100})` : ''}${s !== undefined ? ` scale(${s})` : ''}`} opacity={o}>{children}</g>;

const SCALLOP = ar(7, (i) => { const a = Math.PI * (1.12 + i * 0.127); return `M0 0L${f1(Math.cos(a) * 30)} ${f1(Math.sin(a) * 30)}`; }).join('');
export const X0402SandSnowman: React.FC = () => {
  const t = useT(), br = wave(t, 1) * 3;
  const sand = (x: number, y: number, r: number, seed: number) => <g><clipPath id={'c' + seed}><circle cx={x} cy={y} r={r} /></clipPath><circle cx={x} cy={y} r={r} fill="url(#bs)" /><g clipPath={`url(#c${seed})`}>{rng(seed, 190, (q, i) => { const a = q() * TAU, d = Math.sqrt(q()) * r; return <circle key={i} cx={f1(x + Math.cos(a) * d)} cy={f1(y + Math.sin(a) * d)} r={f1(1.3 + q() * 2.4)} fill={q() > 0.45 ? '#b98442' : '#fff0c4'} opacity={0.6} />; })}<path d={`M${x - r} ${y + r * 0.72}Q${x} ${y + r * 0.45} ${x + r} ${y + r * 0.72}L${x + r} ${y + r}L${x - r} ${y + r}Z`} fill="#8e5f2c" opacity={0.28} /></g></g>;
  return (
    <Svg>
      <defs><Lg id="sk" s={[[0, '#2ea7e6'], [0.7, '#a5e3f6'], [1, '#e9fbff']]} /><Lg id="se" s={[[0, '#0f86b8'], [0.35, '#17b3c8'], [0.8, '#7fe3d8'], [1, '#c9f5e6']]} /><Lg id="sa" s={[[0, '#f7dd9d'], [1, '#e3b566']]} /><Rg id="bs" a={[0.36, 0.3, 0.75]} s={[[0, '#ffe9b4'], [0.5, '#eec47c'], [1, '#b67f3f']]} /></defs>
      <rect width={W} height={560} fill="url(#sk)" /><Glow x={1560} y={130} r={420} c="#fff3b0" /><circle cx={1560} cy={130} r={70} fill="#fffbe0" />
      {[[980, 210, 1], [1330, 330, 0.7], [1800, 380, 1.1]].map(([x, y, s], i) => <T key={i} x={x + wave(t, 1, i * 0.33) * 26} y={y} s={s}><path d="M-150 20C-165 -14 -120 -32 -98 -20C-84 -66 -14 -74 8 -36C36 -60 92 -44 90 -10C130 -18 156 6 140 20Z" fill="#fff" /><path d="M-150 20C-120 4 90 2 140 20Z" fill="#cdeaf5" /></T>)}
      <rect y={540} width={W} height={330} fill="url(#se)" />
      {rng(6, 60, (r, i) => { const k = r(), y = 552 + k * 240; return <path key={i} d={`M${f1(r() * W + wave(t, 1, r()) * 24)} ${f1(y)}q${f1(18 + k * 30)} ${f1(-5 - k * 6)} ${f1(36 + k * 60)} 0`} stroke="#fff" strokeWidth={f1(1.5 + k * 3)} fill="none" opacity={f1(0.3 + 0.4 * (0.5 + 0.5 * wave(t, 2, r())))} strokeLinecap="round" />; })}
      <T x={1700 + wave(t, 1) * 18} y={556 + wave(t, 2) * 3}><path d="M-70 0L70 0L48 26L-50 26Z" fill="#e2483d" /><path d="M-4 -6L-4 -150L66 -14Z" fill="#fff" /><path d="M-10 -6L-10 -128L-56 -14Z" fill="#ffd54d" /></T>
      <path d="M0 800C400 760 900 850 1920 780L1920 1080L0 1080Z" fill="url(#sa)" />
      {[0, 1].map((j) => { const k = mod(t * 2 + j / 2), m = Math.sin(Math.PI * k), y = 790 + 88 * m; const p = ar(13, (i) => [i * 165 - 30, y + Math.sin(i * 1.1 + j * 2.4) * 16]); return <g key={j} opacity={f1(m)}><path d={sm(p) + 'L1960 770L-40 770Z'} fill="#9becdf" opacity={0.75} /><path d={sm(p)} stroke="#fff" strokeWidth={15} fill="none" strokeLinecap="round" /><path d={sm(p.map((q) => [q[0] + 30, q[1] - 24]))} stroke="#fff" strokeWidth={5} fill="none" strokeDasharray="70 30 20 40" opacity={0.8} /></g>; })}
      {rng(9, 170, (r, i) => <circle key={i} cx={f1(r() * W)} cy={f1(915 + r() * 160)} r={f1(1.5 + r() * 3)} fill={r() > 0.5 ? '#c08f47' : '#fff3cf'} opacity={0.7} />)}
      <Shade x={680} y={1010} w={360} h={42} /><ellipse cx={560} cy={1006} rx={260} ry={26} fill="#dcae62" />
      {sand(540, 850, 178, 21)}
      <path d="M392 620L250 520M288 547L262 478M300 556L226 560" stroke="#7a5433" strokeWidth={13} strokeLinecap="round" fill="none" /><g transform={`rotate(${f1(wave(t, 2) * 9)} 676 620)`}><path d="M676 620L836 500M796 530L812 462M782 541L858 548" stroke="#7a5433" strokeWidth={13} strokeLinecap="round" fill="none" /></g>
      {sand(540, 620, 136, 22)}
      <g transform={`rotate(${f1(wave(t, 1) * 2.4)} 540 520)`}>{sand(540, 418, 104, 23)}
        <path d="M444 404Q540 384 636 404" stroke="#1b1e2b" strokeWidth={8} fill="none" /><path d="M462 392L532 392C532 440 516 452 496 452C476 452 462 432 462 392ZM548 392L618 392C618 432 604 452 584 452C564 452 548 440 548 392Z" fill="#1b1e2b" />
        <path d={`M474 400L500 400L482 430Z M560 400L586 400L568 430Z`} fill="#6fc6ff" opacity={f1(0.6 + 0.35 * wave(t, 2))} />
        <path d="M538 446L612 470L538 468Z" fill="#ff8a3c" /><path d="M492 482Q540 512 588 482" stroke="#7a4a22" strokeWidth={7} fill="none" strokeLinecap="round" /><Hat x={540} y={334} s={1.75} r={-4} w={br} />
      </g>
      <path d="M430 512C480 548 600 548 650 512L658 548C600 590 480 590 424 548Z" fill="#17a589" /><g transform={`rotate(${f1(wave(t, 2, 0.2) * 5)} 620 560)`}><path d="M600 556L652 552L668 700L612 704Z" fill="#17a589" /><path d="M606 610L658 606M610 650L662 646" stroke="#fff" strokeWidth={12} /></g>
      {[600, 660, 790, 860].map((y, i) => <T key={y} x={540} y={y + 14}><path d="M0 4C-40 0 -36 -36 0 -36C36 -36 40 0 0 4Z" fill={['#ff9fa6', '#fff', '#ffc98a', '#f7a8c9'][i]} stroke="#a7634e" strokeWidth={3} /><path d={SCALLOP} stroke="#a7634e" strokeWidth={2.4} /></T>)}
      <T x={940} y={985} r={14}><path d={star(0, 0, 60, 5, 0.46)} fill="#ff7d5a" stroke="#d4543a" strokeWidth={6} strokeLinejoin="round" />{ar(5, (i) => <circle key={i} cx={f1(Math.sin(i * TAU / 5) * 24)} cy={f1(-Math.cos(i * TAU / 5) * 24)} r={4} fill="#ffd3b8" />)}</T>
      <T x={250} y={1000}><path d="M-52 20L-38 -60L38 -60L52 20Z" fill="#2f7fe0" /><path d="M-38 -60L38 -60L42 -38L-42 -38Z" fill="#ffd54d" /><path d="M-38 -60C-30 -130 30 -130 38 -60" stroke="#fff" strokeWidth={6} fill="none" /><ellipse cy={-60} rx={38} ry={9} fill="#e9c07c" /></T>
    </Svg>
  );
};
