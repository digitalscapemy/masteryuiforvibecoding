import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const L = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
/** Helikopter perubatan dari sisi, menghadap kanan, pusat badan. ~560 lebar. r = fasa rotor 0..1. */
const Heli: React.FC<{r: number; c?: string; c2?: string; glass?: string; cross?: string; b?: number}> = ({r, c = '#e8582f', c2 = '#b93c1f', glass = '#1f3448', cross = '#fff', b = 0}) => { const s = Math.cos(TAU * r), q = Math.sin(TAU * r); return (
  <g>
    <path d="M-60 -34L-290 -52L-318 -112H-290L-262 -62L-40 -60Z" fill={c2} /><path d="M-300 -58L-330 -22H-306L-272 -52Z" fill={c2} />
    <path d="M-92 -40C-84 -84 -30 -96 40 -94C110 -92 168 -58 184 -8C190 26 164 48 120 50H-20C-70 48 -100 10 -92 -40Z" fill={c} /><path d="M-90 0C-30 14 100 16 184 -2C188 28 162 48 120 50H-20C-62 48 -88 24 -90 0Z" fill={c2} />
    <path d="M88 -78C132 -66 162 -36 172 -6L96 -4Q84 -4 84 -16V-66Q84 -78 88 -78Z" fill={glass} /><path d="M98 -66L128 -10H112L94 -44Z" fill="#fff" opacity={0.2} />
    <rect x={-10} y={-70} width={78} height={62} rx={10} fill={glass} opacity={0.92} /><path d="M-62 -50h16v16h16v16h-16v16h-16v-16h-16v-16h16z" fill={cross} transform="translate(12 4)" />
    <path d="M-34 -94L-20 -118H56L74 -92Z" fill={c2} /><rect x={12} y={-140} width={10} height={26} fill="#39444e" />
    <path d="M-30 50L-42 84M100 50L112 84M-86 84H140Q160 84 166 72" stroke="#39444e" strokeWidth={8} fill="none" strokeLinecap="round" />
    <ellipse cx={17} cy={-142} rx={300} ry={9} fill="#9fb0bc" opacity={0.22} /><path d={`M${17 - 300 * s} ${-142 - 6 * q}L17 -146L${17 + 300 * s} ${-142 + 6 * q}L17 -137Z`} fill="#2d3740" /><path d={`M${17 - 300 * q} ${-142 + 6 * s}L17 -146L${17 + 300 * q} ${-142 - 6 * s}L17 -137Z`} fill="#2d3740" opacity={0.75} />
    <g transform={`translate(-304 -88) rotate(${r * 720})`}><path d="M-4 -42H4V42H-4ZM-42 -4H42V4H-42Z" fill="#2d3740" /></g><circle cx={-304} cy={-88} r={44} fill="#9fb0bc" opacity={0.2} />
    <circle cx={-300} cy={-116} r={6} fill="#ff5b4a" opacity={0.3 + 0.7 * b} /><circle cx={40} cy={54} r={6} fill="#fff" opacity={1 - 0.7 * b} />
  </g>); };

/** Helikopter siluet menyapu lampu suluh atas hutan pain malam; khemah merah muncul bila kena cahaya. */
const PN = [L(34, 4, (r, i) => [i * 60 + r() * 30, 120 + r() * 90]), L(24, 8, (r, i) => [i * 86 + r() * 40, 190 + r() * 120]), L(15, 13, (r, i) => [i * 140 + r() * 60 - 30, 300 + r() * 170])];
const STR = L(120, 2, (r) => [r() * W, r() * 520, 0.7 + r() * 1.6, r()]);
export const D031SearchBeam: React.FC = () => {
  const t = useT(), hx = 760 + 60 * wave(t, 1), hy = 230 + 16 * wave(t, 2), gx = 1000 + 560 * wave(t, 1, 0.12), gy = 800, lit = (x: number) => Math.exp(-(((x - gx) / 240) ** 2)), tent = lit(1330);
  const pine = (x: number, y: number, h: number) => { let d = `M${x} ${y - h}`; for (let i = 1; i <= 5; i++) { const w = (h * 0.24 * i) / 5; d += `L${x + w} ${y - h + (h * i) / 5.6}L${x + w * 0.5} ${y - h + (h * i) / 5.6 - 4}`; } for (let i = 5; i >= 1; i--) { const w = (h * 0.24 * i) / 5; d += `L${x - w * 0.5} ${y - h + (h * i) / 5.6 - 4}L${x - w} ${y - h + (h * i) / 5.6}`; } return d + 'Z' + `M${x - 5} ${y - h * 0.12}h10V${y + 6}h-10z`; };
  const Rw: React.FC<{i: number; y: number; c: string; l: string}> = ({i, y, c, l}) => <g>{PN[i].map(([x, h], j) => { const k = lit(x) * (i === 2 ? 0.25 : 1); return <path key={j} d={pine(x, y + ((j * 37) % 26), h)} fill={mix(c, l, k)} />; })}</g>;
  return (
    <Sv bg="#071224">
      <defs><G id="sky" v s="0 #050b1a, .6 #0f2747, 1 #1f4a68" /><G id="bm" v s="0 #fffbe0 .95, .25 #fff3b8 .5, 1 #fff0a8 .12" /><R id="sp" s="0 #fff6c4 .85, .6 #fff0a8 .4, 1 #fff0a8 0" /><R id="mn" s="0 #f4f8ff, .2 #dfeaff, .23 #9ec4ff .35, 1 #9ec4ff 0" /><G id="gd" v s="0 #11304a, 1 #050d18" /></defs>
      <rect width={W} height={H} fill="url(#sky)" />{STR.map((s, i) => <circle key={i} cx={s[0]} cy={s[1]} r={s[2]} fill="#fff" opacity={0.5 + 0.35 * wave(t, 2, s[3])} />)}<circle cx={1640} cy={190} r={260} fill="url(#mn)" />
      <path d="M0 620L240 470L420 560L700 390L960 560L1220 440L1500 580L1740 450L1920 540V800H0Z" fill="#163556" /><path d="M700 390L960 560L820 530L740 450L650 500L600 450ZM1220 440L1500 580L1330 550L1250 480L1190 520L1130 482Z" fill="#33608a" opacity={0.7} />
      <Rw i={0} y={740} c="#0f2b44" l="#c9b768" /><path d="M0 730Q500 700 960 740T1920 720V1080H0Z" fill="#0d2438" /><Rw i={1} y={840} c="#0a1f33" l="#a8a95c" />
      <path d="M0 830Q600 790 1200 840T1920 820V1080H0Z" fill="url(#gd)" />
      <ellipse cx={gx} cy={gy + 74} rx={300} ry={62} fill="url(#sp)" />
      <g transform="translate(1330 878)"><ellipse rx={150} ry={18} fill="#030811" opacity={0.6} /><path d="M-120 4L-20 -110L130 4Z" fill={mix('#3b1a24', '#ff6a3c', tent)} /><path d="M-120 4L-20 -110L10 4Z" fill={mix('#2a1420', '#d9442a', tent)} /><path d="M-62 4L-20 -84L-6 4Z" fill={mix('#120c14', '#5a1f1a', tent)} /><path d="M-20 -110L-150 14M-20 -110L160 14" stroke={mix('#26384a', '#fff2c4', tent)} strokeWidth={2.5} />
        <g transform={`translate(190 -30) rotate(${10 * wave(t, 4)})`}><path d="M0 34V-60" stroke={mix('#26384a', '#fff2c4', tent)} strokeWidth={6} /><path d={`M0 -60Q36 ${-70 + 10 * wave(t, 5)} 70 -52V-14Q36 ${-32 + 10 * wave(t, 5)} 0 -20Z`} fill={mix('#3a3320', '#ffd23c', tent)} /></g></g>
      <path d={`M${hx + 128} ${hy + 56}L${gx - 290} ${gy + 74}Q${gx} ${gy + 150} ${gx + 290} ${gy + 74}L${hx + 152} ${hy + 52}Z`} fill="url(#bm)" />
      {L(40, 6, (r, i) => { const p = mod(r() + t * (1 + Math.floor(r() * 2))), u = 0.2 + r() * 0.75, w = (r() - 0.5) * 1.6, x = hx + 140 + (gx + w * 290 * 1 - hx - 140) * u + 16 * wave(t, 2, r()), y = hy + 54 + (gy - hy) * u; return <circle key={i} cx={x} cy={y - p * 30} r={1.5 + r() * 2.5} fill="#fff" opacity={0.6 * Math.sin(Math.PI * p)} />; })}
      <g transform={`translate(${hx} ${hy}) rotate(${4 + 2 * wave(t, 1, 0.25)}) scale(1.05)`}><Heli r={mod(t * 24)} c="#0d1c30" c2="#071120" glass="#2f5678" cross="#8fb8d8" b={0.5 + 0.5 * wave(t, 10)} /><circle cx={132} cy={54} r={17} fill="#fffbe0" /><path d="M118 44h26v14h-26z" fill="#071120" /></g>
      <Rw i={2} y={1090} c="#040b16" l="#33401f" />
    </Sv>
  );
};
