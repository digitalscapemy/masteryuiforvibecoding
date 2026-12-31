import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const L = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
/** Palang tumpul: pusat x,y, separuh lebar r, separuh tebal w. */
const plus = (x: number, y: number, r: number, w = r * 0.36) => `M${x - w} ${y - r}h${2 * w}v${r - w}h${r - w}v${2 * w}h${w - r}v${r - w}h${-2 * w}v${w - r}h${w - r}v${-2 * w}h${r - w}z`;

/** Kereta salji menarik kereta luncur penyelamat di bawah aurora yang beralun. */
const STAR = L(90, 4, (r) => [r() * W, r() * 560, 0.8 + r() * 1.8, r(), 1 + Math.floor(r() * 3)]);
const PINE = L(16, 9, (r, i) => ({x: i * 120 + r() * 60, s: 0.6 + r() * 0.9}));
const PUFF = L(34, 3, (r) => [r(), r(), r(), 3 + Math.floor(r() * 3)]);
export const D016SnowRescue: React.FC = () => {
  const t = useT();
  const Au: React.FC<{y: number; a: number; k: number; ph: number; h: number; f: string; n: number}> = ({y, a, k, ph, h, f, n}) => <g>{N(n).map((i) => { const x = (i * (W + 60)) / n - 30, w = (W + 60) / n + 0.8, yy = y + a * wave(t, k, x / 900 + ph) + a * 0.45 * wave(t, k + 1, -x / 500 + ph), hh = h * (0.75 + 0.35 * wave(t, 1, x / 640 + ph) + 0.12 * Math.sin(i * 1.7 + ph)); return <rect key={i} x={x} y={yy - hh} width={w} height={hh + 50} fill={`url(#${f})`} opacity={0.55 + 0.28 * wave(t, 2, x / 420 + ph) + 0.14 * Math.sin(i * 2.3)} />; })}</g>;
  const s = t * 3840, bump = (x: number) => 9 * Math.sin((TAU * x) / 480) + 5 * Math.sin((TAU * x) / 240);
  const g = (x: number) => 850 + bump(x + s), y1 = g(1250), y2 = g(760), a1 = (Math.atan2(g(1370) - g(1130), 240) * 180) / Math.PI, a2 = (Math.atan2(g(880) - g(640), 240) * 180) / Math.PI;
  const snow = (o: number) => { let d = `M0 ${H}`; for (let x = 0; x <= W; x += 16) d += `L${x} ${(850 + o + bump(x + s)).toFixed(1)}`; return d + `L${W} ${H}Z`; };
  return (
    <Sv bg="#0b1236">
      <defs><G id="sky" v s="0 #070b26, .6 #1a2a63, 1 #3b5a94" /><G id="au" v s="0 #6a7bff 0, .35 #3fd8c0 .25, .75 #48f0a8 .6, .88 #b6ffd8 .8, 1 #48f0a8 0" /><G id="av" v s="0 #c06bff 0, .6 #8a6bff .35, .85 #8fd4ff .45, 1 #8fd4ff 0" /><G id="sn" v s="0 #dcecff, .2 #a5c1ea, 1 #4d6cab" /><G id="lt" s="0 #fff2c4 .75, 1 #fff2c4 0" /></defs>
      <rect width={W} height={860} fill="url(#sky)" />{STAR.map((q, i) => <circle key={i} cx={q[0]} cy={q[1]} r={q[2]} fill="#fff" opacity={0.45 + 0.4 * wave(t, q[4], q[3])} />)}
      <Au y={300} a={50} k={1} ph={0.4} h={300} f="av" n={90} /><Au y={430} a={62} k={1} ph={0} h={400} f="au" n={110} />
      <path d="M0 720L160 600L260 660L470 480L620 610L760 560L960 700L1160 590L1330 660L1560 500L1700 620L1920 540V860H0Z" fill="#2c4784" /><path d="M470 480L620 610L540 600L500 560L450 600L400 560ZM1560 500L1700 620L1620 610L1580 570L1530 610L1490 560ZM160 600L260 660L190 650L150 640Z" fill="#9cc4ea" opacity={0.75} />
      <path d="M0 800Q400 720 900 780T1920 750V900H0Z" fill="#5f82bf" />
      <g transform={`translate(${-mod(t * 1) * W} 0)`}>{[0, W].map((o) => PINE.map((p, i) => <g key={`${o}${i}`} transform={`translate(${p.x + o} 812) scale(${p.s})`}><path d="M0 -190L-34 -110H-20L-52 -50H-32L-66 14H66L32 -50H52L20 -110H34Z" fill="#1b2f63" /><path d="M0 -190L-34 -110Q-12 -120 0 -104Q12 -120 34 -110ZM-52 -50Q-24 -66 -8 -46Q8 -64 30 -50L20 -72H-34Z" fill="#cfe2fb" opacity={0.85} /></g>))}</g>
      <path d="M1420 740L1920 660V900L1420 780Z" fill="url(#lt)" />
      <path d={`M1130 ${y1 - 46}L900 ${y2 - 50}`} stroke="#16204a" strokeWidth={9} />
      <g transform={`translate(760 ${y2}) rotate(${a2})`}><path d="M-210 -4H150Q190 -6 196 -44" stroke="#e7eefb" strokeWidth={13} fill="none" strokeLinecap="round" /><path d="M-160 -4V-44M-20 -4V-44M110 -4V-44" stroke="#9db4d8" strokeWidth={9} /><path d="M-210 -46H160L140 -112Q-20 -132 -190 -112Z" fill="#f06a3a" /><path d="M-210 -46H160L152 -72H-204Z" fill="#c24a25" /><path d="M-190 -112Q-20 -132 140 -112L130 -146Q-10 -176 -170 -146Z" fill="#fff3e4" /><path d="M-120 -160V-50M40 -160V-50" stroke="#26356b" strokeWidth={15} /><path d={plus(-40, -86, 24)} fill="#fff" /></g>
      <g transform={`translate(1250 ${y1}) rotate(${a1})`}>
        <path d="M-160 -8H30Q56 -10 50 -34Q44 -52 18 -54H-150Q-186 -50 -184 -28Q-182 -10 -160 -8Z" fill="#111a3d" />{[-140, -80, -20].map((x) => <g key={x} transform={`translate(${x} -30)`}><circle r={17} fill="#6b7fae" /><path d="M-12 0H12M0 -12V12" stroke="#111a3d" strokeWidth={5} transform={`rotate(${t * 360 * 16})`} /></g>)}
        <path d="M-160 -8H30" stroke="#5b6da0" strokeWidth={6} strokeDasharray="15 9" strokeDashoffset={t * 3840} />
        <path d="M96 -6H200Q226 -8 230 -36" stroke="#e7eefb" strokeWidth={13} fill="none" strokeLinecap="round" /><path d="M130 -6L112 -80M168 -6L140 -80" stroke="#9db4d8" strokeWidth={11} />
        <path d="M-170 -58H60L190 -64Q206 -96 160 -122L60 -160L20 -132H-60Q-140 -140 -178 -108Z" fill="#f7fbff" /><path d="M-170 -58H60L190 -64Q198 -80 192 -92L-172 -86Z" fill="#f06a3a" /><path d="M-160 -132Q-80 -172 0 -138L-10 -124H-150Z" fill="#26356b" /><path d="M60 -160L86 -224Q106 -222 112 -140Z" fill="#aee6ff" opacity={0.8} /><path d="M40 -158L14 -192" stroke="#26356b" strokeWidth={11} strokeLinecap="round" /><path d="M150 -118L186 -94L176 -84L136 -98Z" fill="#fff4c0" /><path d={plus(20, -104, 18)} fill="#1f9d76" />
        <path d="M-150 -134V-250" stroke="#26356b" strokeWidth={6} /><circle cx={-150} cy={-256} r={11} fill="#59b8ff" /><circle cx={-150} cy={-256} r={52} fill="#59b8ff" opacity={0.2 + 0.2 * wave(t, 10)} />
      </g>
      <path d={snow(0)} fill="url(#sn)" />
      {PUFF.map((q, i) => { const p = mod(q[0] + t * q[3] * 2); return <circle key={i} cx={1090 - p * (300 + q[1] * 420)} cy={850 - Math.sin(p * Math.PI) * (40 + q[2] * 130)} r={(8 + q[1] * 26) * Math.sin(Math.PI * Math.sqrt(p))} fill="#eef6ff" opacity={0.75 * (1 - p)} />; })}
      <path d={snow(70)} fill="#7f9fd4" opacity={0.35} />{L(70, 6, (r, i) => { const p = mod(r() + t * (2 + Math.floor(r() * 2))); return <circle key={i} cx={mod(r() - t * 3) * W} cy={p * 1120 - 20} r={1.5 + r() * 3.4} fill="#fff" opacity={0.75} />; })}
    </Sv>
  );
};
