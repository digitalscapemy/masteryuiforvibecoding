import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const L = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
/** Palang tumpul: pusat x,y, separuh lebar r, separuh tebal w. */
const plus = (x: number, y: number, r: number, w = r * 0.36) => `M${x - w} ${y - r}h${2 * w}v${r - w}h${r - w}v${2 * w}h${w - r}v${r - w}h${-2 * w}v${w - r}h${w - r}v${-2 * w}h${r - w}z`;

/** Hoverkraf penyelamat merentas dataran lumpur; skirt berombak, kipas berputar, kabus terhembus. */
const PD = L(26, 5, (r) => [r() * 2400, r(), 80 + r() * 240, r()]);
const MI = L(40, 8, (r) => [r(), r(), r(), 2 + Math.floor(r() * 2)]);
export const D043Hovercraft: React.FC = () => {
  const t = useT(), bob = 6 * wave(t, 5), hz = 520;
  const Fan: React.FC<{x: number; y: number; r: number; p: number}> = ({x, y, r, p}) => <g transform={`translate(${x} ${y})`}><ellipse rx={r * 0.66} ry={r} fill="#1e2a33" /><ellipse rx={r * 0.58} ry={r * 0.88} fill="#7e96a3" opacity={0.7} /><g transform={`scale(.62 .9) rotate(${(p + t * 7) * 360})`}>{N(6).map((i) => <path key={i} transform={`rotate(${i * 60})`} d={`M-5 0L${-r * 0.17} ${-r * 0.86}Q0 ${-r * 0.95} ${r * 0.12} ${-r * 0.8}L7 0Z`} fill="#26343e" />)}</g><path d={`M${-r * 0.6} 0H${r * 0.6}M0 ${-r * 0.9}V${r * 0.9}`} stroke="#f4b526" strokeWidth={6} /><ellipse rx={r * 0.62} ry={r * 0.94} fill="none" stroke="#f4b526" strokeWidth={15} /><circle r={13} fill="#f4b526" /></g>;
  return (
    <Sv bg="#cfd9d8">
      <defs><G id="sk" v s="0 #8fa9b3, .6 #cbd8d6, 1 #f3ead6" /><G id="md" v s="0 #b9ada0, .4 #8d8077, 1 #4e4641" /><G id="wp" v s="0 #e8ece6, 1 #a7bcc2" /><G id="hl" v s="0 #ffcf47, 1 #e09412" /><G id="sr" v s="0 #38454e, .5 #55656f, 1 #1a2228" /><R id="ms" s="0 #fff .8, .5 #f2f5f2 .4, 1 #f2f5f2 0" /><pattern id="gn" width={120} height={120} patternUnits="userSpaceOnUse">{L(90, 3, (r, i) => <circle key={i} cx={r() * 120} cy={r() * 120} r={0.7 + r() * 1.4} fill={r() > 0.5 ? '#fff' : '#2a2420'} opacity={0.15} />)}</pattern></defs>
      <rect width={W} height={hz} fill="url(#sk)" /><circle cx={420} cy={300} r={74} fill="#fff7e2" opacity={0.9} />
      {[[0, 170, 700], [900, 250, 900], [1700, 120, 620]].map(([x, y, w], i) => <ellipse key={i} cx={mod(x / 2800 - t) * 2800 - 440} cy={y} rx={w / 2} ry={24} fill="#fff" opacity={0.35} />)}
      <path d={`M0 ${hz}V470L200 440L460 480L700 455L980 486L1300 430L1600 476L1920 440V${hz}Z`} fill="#8b9fa5" /><g>{[1430, 1500, 1570].map((x, i) => <g key={x} transform={`translate(${x} 452)`}><path d="M-3 0L-1.500 -90H1.500L3 0Z" fill="#eef3f2" /><g transform={`translate(0 -90) rotate(${t * 360 * 2 + i * 40})`}>{[0, 120, 240].map((q) => <path key={q} transform={`rotate(${q})`} d="M-2.500 0L0 -46L2.500 0Z" fill="#eef3f2" />)}</g></g>)}</g>
      <rect y={hz} width={W} height={H - hz} fill="url(#md)" />
      {PD.map((q, i) => { const k = Math.pow(q[1], 1.4), y = hz + 14 + k * 520, sp = k > 0.55 ? 3 : k > 0.2 ? 2 : 1, x = mod(q[0] / 2600 - t * sp) * 2600 - 340, w = q[2] * (0.4 + k * 1.4); return <g key={i}><path d={`M${x - w} ${y}Q${x - w * 0.5} ${y - w * 0.11} ${x} ${y - w * 0.05}T${x + w} ${y}Q${x + w * 0.4} ${y + w * 0.13} ${x - w * 0.2} ${y + w * 0.07}T${x - w} ${y}Z`} fill="url(#wp)" opacity={0.8} /><path d={`M${x - w * 0.5} ${y}h${w * 0.6}`} stroke="#fff" strokeWidth={2 + 4 * k} opacity={0.35 + 0.3 * wave(t, 2, q[3])} strokeLinecap="round" /></g>; })}
      {N(60).map((i) => { const k = ((i * 29) % 60) / 60, y = hz + 30 + k * 500, sp = k > 0.55 ? 3 : k > 0.2 ? 2 : 1, x = mod(((i * 61) % 97) / 97 - t * sp) * 2200 - 140; return <path key={i} d={`M${x} ${y}q${20 + 60 * k} -8 ${40 + 120 * k} 0`} stroke="#5c5048" strokeWidth={3 + 4 * k} opacity={0.4} fill="none" />; })}
      <ellipse cx={1010} cy={890} rx={620} ry={56} fill="#2b2420" opacity={0.5} />
      {MI.map((q, i) => { const p = mod(q[0] + t * q[3]), s = i % 3; return <circle key={i} cx={(s === 0 ? 1540 : 560) + (s === 0 ? 90 : -330) * p + (q[1] - 0.5) * 220} cy={880 - p * 70 - q[2] * 30} r={(40 + q[1] * 90) * (0.5 + p)} fill="url(#ms)" opacity={Math.sin(Math.PI * p) * 0.75} />; })}
      <g transform={`translate(1010 ${800 + bob}) rotate(${-1 + 1.1 * wave(t, 3)})`}>
        <path d={'M-540 -40' + N(25).map((i) => { const x = -540 + i * 45, b0 = 66 + 9 * wave(t, 6, i / 7); return `Q${x - 6} ${b0} ${x + 22} ${b0 + 4}T${x + 45} ${b0 - 26}`; }).join('') + 'Q640 20 590 -50Z'} fill="url(#sr)" />{N(24).map((i) => <path key={i} d={`M${-518 + i * 45} -36Q${-526 + i * 45} 20 ${-514 + i * 45} ${56 + 9 * wave(t, 6, i / 7)}`} stroke="#141b20" strokeWidth={5} fill="none" opacity={0.6} />)}
        <path d="M-560 -56Q-560 -90 -520 -94H470Q580 -86 612 -40Q600 -24 560 -24H-540Q-560 -30 -560 -56Z" fill="url(#hl)" /><path d="M-556 -52H604Q592 -26 560 -24H-540Q-556 -30 -556 -52Z" fill="#b06a0a" opacity={0.55} />{N(12).map((i) => <circle key={i} cx={-500 + i * 90} cy={-70} r={5} fill="#7a4a08" />)}
        <path d="M-240 -94V-236Q-236 -262 -208 -264H150Q184 -262 208 -236L318 -110L322 -94Z" fill="#fdfaf0" /><path d="M-240 -130H290L318 -110L322 -94H-240Z" fill="#d9d2be" /><path d="M176 -238Q196 -228 206 -214L284 -124H176Z" fill="#24404e" /><path d="M190 -220L262 -132H232L190 -186Z" fill="#fff" opacity={0.2} />{[-210, -110, -10, 90].map((x) => <g key={x}><rect x={x} y={-236} width={76} height={62} rx={8} fill="#24404e" /><path d={`M${x + 8} -228H${x + 36}L${x + 8} -186Z`} fill="#fff" opacity={0.16} /></g>)}<path d={plus(120, -120, 0.1)} /><path d="M-240 -160H262L276 -144H-240Z" fill="#1f9d76" /><path d={plus(-182, -300, 0.1)} />
        <path d="M-190 -264V-290H70V-264Z" fill="#e8b13a" /><path d={plus(-60, -278, 0.1)} /><path d="M20 -290V-370M-10 -340H50" stroke="#33454f" strokeWidth={7} /><g transform="translate(20 -376)"><rect x={-40 * Math.abs(wave(t, 3))} y={-9} width={80 * Math.abs(wave(t, 3)) + 6} height={18} rx={7} fill="#fdfaf0" /></g><circle cx={-130} cy={-300} r={14} fill={mix('#2f7dd0', '#d5efff', 0.5 + 0.5 * wave(t, 10))} /><circle cx={-130} cy={-300} r={74} fill="#7cc4ff" opacity={0.18 + 0.16 * wave(t, 10)} />
        <path d="M-330 -94L-350 -190M-500 -94L-480 -190" stroke="#33454f" strokeWidth={14} /><Fan x={-330} y={-250} r={122} p={0} /><Fan x={-482} y={-246} r={130} p={0.3} /><path d="M-570 -330H-556V-150H-570ZM-600 -330H-590V-150H-600Z" fill="#fdfaf0" transform={`rotate(${3 * wave(t, 2)} -580 -240)`} /><g transform="translate(420 -108)"><circle r={36} fill="#fdfaf0" /><path d={plus(0, 0, 23)} fill="#1f9d76" /></g>
      </g>
      <path d="M0 1080V1040Q300 1010 620 1052T1300 1046T1920 1030V1080Z" fill="#3a332f" />{N(22).map((i) => { const x = i < 13 ? i * 34 : 1500 + (i - 13) * 50, l = 80 + ((i * 53) % 90), s = 18 * wave(t, 2, i / 9) - 16; return <path key={i} d={`M${x} 1080Q${x + 4} ${1080 - l * 0.6} ${x + s} ${1050 - l}`} stroke={i % 2 ? '#6e6a44' : '#8d8653'} strokeWidth={6} fill="none" strokeLinecap="round" />; })}
      <rect width={W} height={H} fill="url(#gn)" />
    </Sv>
  );
};
