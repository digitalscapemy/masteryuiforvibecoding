import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const mix = (a: string, b: string, k: number) => { const p = (c: string, i: number) => c.length < 5 ? parseInt(c[1 + i] + c[1 + i], 16) : parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lerp(p(a, i), p(b, i), clamp(k))).toString(16).padStart(2, '0')).join(''); };
const f1 = (n: number) => Math.round(n * 100) / 100;
/** Lengkung licin (Catmull-Rom) melalui titik. */
const sm = (p: number[][], close = false) => {
  const n = p.length, g = (i: number) => close ? p[(i + n) % n] : p[clamp(i, 0, n - 1)];
  let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 0; i < (close ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`; }
  return d + (close ? 'Z' : '');
};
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
const Glow: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'g' + c.slice(1)}><stop offset="0" stopColor={c} stopOpacity="0.95" /><stop offset="0.18" stopColor={c} stopOpacity="0.55" /><stop offset="0.5" stopColor={c} stopOpacity="0.16" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#g${c.slice(1)})`} /></g>;
const Snow: React.FC<{t: number; n: number; seed: number; r?: number[]; c?: string; o?: number; k?: number; top?: number; bot?: number}> = ({t, n, seed, r = [1.5, 5], c = '#fff', o = 0.9, k = 1, top = -20, bot = H + 20}) => <g fill={c}>{rng(seed, n, (q, i) => { const z = q(), x = q() * W, y = q(), p = q(), sp = k * (1 + Math.round(z)); return <circle key={i} cx={f1(x + wave(t, 1 + Math.round(p), p) * (18 + 30 * z))} cy={f1(top + mod(y + sp * t) * (bot - top))} r={f1(lerp(r[0], r[1], z * z))} opacity={f1(o * (0.45 + 0.55 * z))} />; })}</g>;
const Stars: React.FC<{t: number; n: number; seed: number; h?: number; c?: string; r?: number}> = ({t, n, seed, h = H, c = '#fff', r = 2.4}) => <g fill={c}>{rng(seed, n, (q, i) => { const x = q() * W, y = q() * h, s = q(), p = q(); return <circle key={i} cx={f1(x)} cy={f1(y)} r={f1(r * (0.35 + 0.65 * s * s))} opacity={Math.round((0.35 + 0.6 * (0.5 + 0.5 * wave(t, 1 + Math.floor(p * 4), p))) * 100) / 100} />; })}</g>;
/** n+1 titik tali melendut antara a dan b. */
const sag = (a: number[], b: number[], d: number, n: number) => ar(n + 1, (i) => { const k = i / n; return [lerp(a[0], b[0], k), lerp(a[1], b[1], k) + 4 * d * k * (1 - k)]; });

export const X0433CloudCastle: React.FC = () => {
  const t = useT(), b = wave(t, 1) * 10;
  const cl = (x: number, y: number, s: number, c: string, e: string, o = 1, k = 0) => <g key={k} transform={`translate(${f1(x)} ${f1(y)}) scale(${s})`} opacity={o}>{[[-210, 10, 70], [-120, -30, 96], [0, -58, 120], [120, -26, 100], [215, 12, 68], [-60, 30, 90], [70, 34, 92]].map(([a, q, r], i) => <circle key={i} cx={a} cy={q} r={r} fill={e} />)}{[[-210, 2, 62], [-122, -40, 86], [-4, -70, 108], [116, -36, 90], [212, 2, 60]].map(([a, q, r], i) => <circle key={i} cx={a} cy={q} r={r} fill={c} />)}</g>;
  const tw = (x: number, y: number, w: number, h: number, r: number, c: string, rc: string, k: number) => <g key={k}><rect x={x - w / 2} y={y - h} width={w} height={h} fill={c} /><rect x={x + w * 0.1} y={y - h} width={w * 0.4} height={h} fill="#8a6fc0" opacity={0.28} /><path d={`M${x - w / 2 - 12} ${y - h + 4}H${x + w / 2 + 12}V${y - h + 24}H${x - w / 2 - 12}Z`} fill="#fff" /><path d={`M${x} ${y - h - r}L${x + w / 2 + 20} ${y - h + 6}H${x - w / 2 - 20}Z`} fill={rc} /><path d={`M${x} ${y - h - r}L${x + w / 2 + 20} ${y - h + 6}H${x + 6}Z`} fill="#6b4fa8" opacity={0.3} /><path d={`M${x} ${y - h - r}L${x + w * 0.3} ${y - h - r * 0.45}Q${x + w * 0.16} ${y - h - r * 0.3} ${x + w * 0.06} ${y - h - r * 0.44}Q${x - w * 0.1} ${y - h - r * 0.26} ${x - w * 0.3} ${y - h - r * 0.45}Z`} fill="#fff" />
    <path d={`M${x} ${y - h - r}V${y - h - r - 46}`} stroke="#fff" strokeWidth={5} /><path d={sm(ar(5, (i) => [x + i * 15, y - h - r - 44 + wave(t, 3, -i * 0.16 + k * 0.1) * i * 2])) + `L${x + 60} ${f1(y - h - r - 22 + wave(t, 3, -0.64 + k * 0.1) * 8)}L${x} ${y - h - r - 18}Z`} fill="#ff7fa8" />
    {ar(Math.max(1, Math.floor(h / 105)), (i) => { const yy = y - h + 62 + i * 92, on = wave(t, 1 + (i % 2), k * 0.17 + i * 0.3) > -0.55 ? 1 : 0.35; return <g key={i}><Glow x={x} y={yy} r={54} c="#ffe08a" o={on * 0.9} /><path d={`M${x - 11} ${yy + 20}V${yy - 6}A11 11 0 0 1 ${x + 11} ${yy - 6}V${yy + 20}Z`} fill={on > 0.5 ? '#fff0b0' : '#b690d0'} /></g>; })}</g>;
  return (
    <Svg>
      <defs><Lg id="sk" s={[[0, '#8f7fe0'], [0.45, '#e9a6e0'], [0.8, '#ffd0cf'], [1, '#fff0da']]} /></defs><Full f="url(#sk)" /><Stars t={t} n={80} seed={8} h={620} r={3.6} />
      <circle cx={430} cy={250} r={120} fill="#fff6dd" opacity={0.9} /><circle cx={480} cy={220} r={108} fill="#a98ae2" opacity={0.9} />
      {[0, 1].map((c) => <g key={c} transform={`translate(${f1(mod(t) * W - c * W)} 0)`}>{[[200, 560, 0.5], [820, 660, 0.42], [1400, 470, 0.38], [1820, 620, 0.5]].map(([x, y, s], i) => cl(x, y, s, '#ffe3ef', '#e7b3e0', 0.85, i))}</g>)}
      <g transform={`translate(1280 ${f1(84 + b)}) scale(0.92)`}>
        {cl(-230, 840, 1.1, '#f6d3ef', '#cf9fdc')}{cl(260, 830, 1.15, '#f6d3ef', '#cf9fdc')}
        {tw(-170, 800, 74, 400, 150, '#f3d7f5', '#8f8cf0', 1)}{tw(180, 800, 78, 440, 160, '#f3d7f5', '#8f8cf0', 2)}{tw(0, 800, 120, 560, 200, '#fbe6fa', '#ff9bbd', 3)}{tw(-90, 800, 70, 300, 120, '#fff0fb', '#7fcfe8', 4)}{tw(96, 800, 72, 330, 126, '#fff0fb', '#7fcfe8', 5)}
        <rect x={-250} y={610} width={500} height={200} fill="#fff0fb" /><rect x={60} y={610} width={190} height={200} fill="#8a6fc0" opacity={0.18} />{ar(11, (i) => <rect key={i} x={-256 + i * 47} y={584} width={30} height={34} fill="#fff" />)}{tw(-256, 812, 92, 270, 130, '#f7dcf6', '#ff9bbd', 6)}{tw(256, 812, 92, 270, 130, '#eccdf0', '#ff9bbd', 7)}
        <path d="M-52 812V708A52 56 0 0 1 52 708V812Z" fill="#a06fc0" /><path d="M-38 812V712A38 42 0 0 1 38 712V812Z" fill="#7a4aa0" /><path d="M0 668V812" stroke="#a06fc0" strokeWidth={6} /><circle cy={690} r={31} stroke="#3fa57c" strokeWidth={17} fill="none" />{ar(6, (i) => <circle key={i} cx={f1(Math.cos(i * 1.047) * 31)} cy={f1(690 + Math.sin(i * 1.047) * 31)} r={6} fill="#ff5f7a" />)}
        {[[-250, 0], [0, 250]].map(([p, q], j) => sag([p, 624], [q, 624], 42, 12).map((e, i) => { const c = ['#ff6f91', '#ffe08a', '#6fe0d0'][(i + j) % 3], on = 0.4 + 0.6 * Math.max(0, wave(t, 3, i / 6)); return <g key={j + '' + i}><Glow x={e[0]} y={e[1]} r={34} c={c} o={f1(on)} /><circle cx={f1(e[0])} cy={f1(e[1])} r={7} fill={mix(c, '#ffffff', on * 0.5)} /></g>; }))}
        {cl(-300, 900, 1.25, '#fffafd', '#efc8ea')}{cl(310, 905, 1.3, '#fffafd', '#efc8ea')}{cl(0, 930, 1.35, '#ffffff', '#f3d3ee')}
      </g>
      {[0, 1].map((c) => <g key={c} transform={`translate(${f1(mod(t) * W - c * W)} 0)`}>{[[120, 1030, 1.1], [760, 1060, 1], [1330, 1070, 1.2], [1800, 1040, 0.9]].map(([x, y, s], i) => cl(x, y, s, '#ffffff', '#f6dcf0', 0.95, i))}</g>)}
      <Snow t={t} n={60} seed={5} r={[2, 6]} />
    </Svg>
  );
};
