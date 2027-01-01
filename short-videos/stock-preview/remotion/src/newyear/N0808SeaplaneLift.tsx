import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** kapal terbang air berlepas dari tasik: pelampung membelah air, percikan. */
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const RG: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number; u?: boolean}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5, u}) => {
  const l = stp(s);
  return <radialGradient id={id} cx={cx} cy={cy} r={r} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</radialGradient>;
};
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const md = (a: number, b = 1) => ((a % b) + b) % b;
const Sh: React.FC<{x: number; y: number; rx: number; ry: number; o?: number; c?: string}> = ({x, y, rx, ry, o = 0.35, c = '#000'}) => {
  const id = 'sh' + Math.round(x * 7 + y * 13 + rx);
  return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.55" stopColor={c} stopOpacity={o * 0.5} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} /></>;
};
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };
const MT = [[[0, 520], [160, 430], [330, 480], [520, 360], [700, 450], [900, 400], [1100, 470], [1340, 370], [1560, 450], [1760, 400], [1920, 450]], [[0, 600], [240, 530], [460, 590], [760, 510], [1020, 580], [1300, 520], [1600, 590], [1920, 540]]];
const SP = rnd(44, 90, 5);

export const N0808SeaplaneLift: React.FC = () => {
  const t = useT();
const u = md(t + 0.2), up = ss(0.32, 0.72, u), x = -420 + 2760 * (0.12 * u + 0.88 * u * u * (1.6 - 0.6 * u)), y = 742 - 470 * up * up, a = -13 * ss(0.3, 0.45, u) * (1 - 0.3 * ss(0.6, 0.9, u)), wet = (1 - ss(0.36, 0.44, u)) * ss(0.02, 0.1, u);
  return (
    <AbsoluteFill style={{background: '#dfe9e6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="s" s="#f3ead2 #e0ebe8 #b9d3d6" /><LG id="w" s="#a9c9cf #5f93a3 #2f6678" /><LG id="m" s="#ffffff@0 #ffffff@0.85 #ffffff@0" /><RG id="b" s="#7fa9b8@0.5 #7fa9b8@0.3:0.7 #7fa9b8@0" /></defs><rect {...R(W, H)} fill="url(#s)" />
{rep(12, (i) => <ellipse key={i} cx={(i * 391) % 1900} cy={90 + (i * 71) % 300} rx={200 + (i % 4) * 70} ry={70 + (i % 3) * 20} fill="url(#b)" opacity={0.3} />)}<circle cx={1500} cy={210} r={90} fill="#f2c14e" opacity={0.65} /><circle cx={1500} cy={210} r={130} fill="#f2c14e" opacity={0.2} />
{MT.map((m, k) => <g key={k}><path d={'M0 720L' + m.map((p) => p.join(' ')).join('L') + 'L1920 720Z'} fill={k ? '#6f97a0' : '#a3bfc6'} opacity={0.75} /><path d={'M0 720L' + m.map((p) => `${p[0]} ${p[1] + 26}`).join('L') + 'L1920 720Z'} fill={k ? '#5f8a94' : '#93b3bb'} opacity={0.5} /></g>)}
{rep(70, (i) => { const X = (i * 27.7) % 1920, h = 46 + (i * 37) % 60; return <path key={i} d={`M${X} ${690 - h}L${X + 17} 700H${X - 17}Z`} fill={i % 2 ? '#3f6b64' : '#4f7d74'} opacity={0.85} />; })}<rect y={700} width={W} height={380} fill="url(#w)" />
<g transform="translate(0 1400) scale(1 -1)" opacity={0.22}>{MT.map((m, k) => <path key={k} d={'M0 720L' + m.map((p) => p.join(' ')).join('L') + 'L1920 720Z'} fill={k ? '#2f5a64' : '#6f97a0'} />)}</g>
<rect y={610 + 8 * wave(t, 1)} width={W} height={150} fill="url(#m)" opacity={0.75} />{rep(5, (i) => <ellipse key={i} cx={md(i * 0.23 + t) * 2600 - 340} cy={690 + (i % 3) * 20} rx={300} ry={24} fill="#fff" opacity={0.4} />)}
{rep(34, (i) => <path key={i} d={`M${(i * 173) % 1900 + 30 * wave(t, 1, i * 0.1)} ${780 + (i * 61) % 280}h${50 + (i % 5) * 34}`} stroke="#dff0f0" strokeWidth={4 + (i % 3)} strokeLinecap="round" opacity={0.35 + 0.2 * wave(t, 2, i * 0.17)} />)}
{wet > 0.01 && <g opacity={wet}>{[0, 1].map((k) => <path key={k} d={`M${x + 90} ${800 + k * 14}C${x - 150} ${796 + k * 12} ${x - 420} ${790 - k * 6} ${x - 760} ${780 + k * 60}C${x - 420} ${830 + k * 20} ${x - 150} ${820 + k * 14} ${x + 90} ${800 + k * 14}Z`} fill="#fff" opacity={0.75} />)}{SP.map((s, i) => { const k = md(s[0] + t * 9), q = -Math.PI + s[1] * 1.1; return <circle key={i} cx={x - 30 - s[4] * 150 + Math.cos(q) * k * (160 + s[2] * 220)} cy={802 + Math.sin(q) * k * (150 + s[3] * 130) + 190 * k * k} r={(4 + s[2] * 9) * (1 - k * 0.6)} fill={i % 3 ? '#fff' : '#bfe0e6'} opacity={1 - k} />; })}</g>}
<Sh x={x} y={826} rx={260 * (1 - up * 0.4)} ry={20} o={0.35 * (1 - up)} c="#12333d" />
<g transform={`translate(${x} ${y + 4 * wave(t, 4) * (1 - up)}) rotate(${a})`}><path d="M-60 -60L-110 30M90 -60L60 30M-20 -60L40 30" stroke="#5b4a3a" strokeWidth={11} strokeLinecap="round" /><path d="M-190 24C-120 14 120 12 210 30C226 44 190 62 150 62H-150C-184 60 -206 36 -190 24Z" fill="#e0a530" /><path d="M-180 42C-100 50 120 50 208 38C214 52 184 62 150 62H-150C-170 60 -186 52 -180 42Z" fill="#a8741a" />
<path d="M-300 -118C-180 -150 60 -176 170 -140C220 -124 240 -104 236 -92C200 -60 40 -44 -60 -54C-160 -62 -260 -86 -300 -118Z" fill="#f2c14e" /><path d="M-300 -112C-180 -90 60 -76 234 -96C200 -60 40 -44 -60 -54C-160 -62 -260 -82 -300 -112Z" fill="#c9901f" /><path d="M-296 -120L-330 -232L-280 -236L-220 -136Z" fill="#2f6f86" /><path d="M-330 -130L-214 -126L-220 -108L-326 -112Z" fill="#2f6f86" /><path d="M20 -160C40 -206 110 -206 140 -150L116 -136H30Z" fill="#cfe9f0" stroke="#2f6f86" strokeWidth={7} /><path d="M78 -196V-142" stroke="#2f6f86" strokeWidth={6} /><path d="M-110 -226H170A12 12 0 0 1 170 -200H-110A13 13 0 0 1 -110 -226Z" fill="#f2c14e" stroke="#a8741a" strokeWidth={4} /><path d="M-60 -200L-20 -130M110 -200L70 -130" stroke="#5b4a3a" strokeWidth={8} />{[-190, -150, -110].map((q) => <circle key={q} cx={q} cy={-112} r={10} fill="#2f6f86" />)}<circle cx={246} cy={-112} r={17} fill="#5b4a3a" /><g transform={`translate(254 -112) scale(1 ${Math.abs(Math.cos(t * TAU * 60)) * 0.5 + 0.5})`}><ellipse rx={9} ry={88} fill="#3a3028" opacity={0.35} /></g></g>
      </svg>
    </AbsoluteFill>
  );
};
