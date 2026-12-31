import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const L = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };

/** Monitor pesakit: empat jalur gelombang disapu dari kiri ke kanan dengan celah penghapus, gaya skrin sebenar. */
const ecg = (x: number) => { const p = mod(x), g = (c: number, w: number, a: number) => a * Math.exp(-(((p - c) / w) ** 2)); return g(0.18, 0.035, 0.16) + g(0.285, 0.011, -0.18) + g(0.31, 0.013, 1) + g(0.338, 0.013, -0.32) + g(0.55, 0.06, 0.28); };
const pleth = (x: number) => { const p = mod(x + 0.62); return Math.pow(Math.sin(Math.PI * Math.pow(p, 0.55)), 1.6) * 0.8 + 0.2 * Math.exp(-(((p - 0.56) / 0.09) ** 2)); };
const art = (x: number) => { const p = mod(x + 0.66); return Math.pow(p < 0.22 ? Math.sin((p / 0.22) * 1.5708) : Math.cos(((p - 0.22) / 0.78) * 1.5708), 1.2) * 0.85 + 0.14 * Math.exp(-(((p - 0.48) / 0.05) ** 2)); };
const resp = (x: number) => 0.5 + 0.46 * Math.sin(TAU * x);
const TR = [{f: ecg, n: 8, y: 306, h: 112, c: '#4dff9d'}, {f: pleth, n: 8, y: 470, h: 96, c: '#4fd8ff'}, {f: art, n: 8, y: 632, h: 100, c: '#ff6f6a'}, {f: resp, n: 3, y: 780, h: 80, c: '#ffd34f'}];
export const D053BedsideMonitor: React.FC = () => {
  const t = useT(), x0 = 470, x1 = 1270, wd = x1 - x0, sw = mod(t * 2) * 1.06 - 0.055, hb = Math.exp(-((mod(sw * 8) - 0.31) ** 2) / 0.012);
  const seg0 = (f: (x: number) => number, n: number, y: number, h: number, a: number, b: number) => { let d = ''; const k = Math.max(2, Math.ceil((b - a) * 420)); for (let i = 0; i <= k; i++) { const u = a + ((b - a) * i) / k; d += `${i ? 'L' : 'M'}${(x0 + u * wd).toFixed(1)} ${(y - f(u * n) * h).toFixed(1)}`; } return d; };
  return (
    <Sv bg="#050a12">
      <defs><R id="bg" cx={0.45} cy={0.45} r={0.85} s="0 #14304a, .6 #0a1826, 1 #04080e" /><G id="fr" v s="0 #5b6c7c, .08 #35424f, .9 #1d2731, 1 #0f161d" /><R id="gl" s="0 #5fd0ff .4, 1 #5fd0ff 0" /><G id="rf" d="0 0 1 1" s="0 #fff .09, .4 #fff .02, .41 #fff 0, 1 #fff 0" /><R id="bk" s="0 #8fd6ff .5, .8 #5fa8d8 .25, 1 #5fa8d8 0" /></defs>
      <rect width={W} height={H} fill="url(#bg)" />{L(14, 6, (r, i) => <circle key={i} cx={r() * W} cy={r() * 900} r={30 + r() * 70} fill="url(#bk)" opacity={0.2 + 0.2 * wave(t, 1 + (i % 2), r())} />)}
      <ellipse cx={1000} cy={520} rx={900} ry={560} fill="url(#gl)" opacity={0.6 + 0.12 * hb} />
      <path d="M940 930H1060L1080 1080H920Z" fill="#26323d" /><rect x={390} y={120} width={1220} height={810} rx={44} fill="url(#fr)" /><path d="M880 120Q880 78 920 78H1080Q1120 78 1120 120" stroke="#35424f" strokeWidth={22} fill="none" /><rect x={436} y={164} width={1128} height={690} rx={16} fill="#020509" />
      <path d={N(21).map((i) => `M${x0 + i * 40} 180V840`).join('') + N(17).map((i) => `M${x0} ${190 + i * 40}H${x1}`).join('')} stroke="#1c3a4c" strokeWidth={1.3} opacity={0.7} />
      {TR.map((q, i) => { const [cx, cy] = [x0 + Math.max(0, Math.min(1, sw)) * wd, q.y - q.f(sw * q.n) * q.h]; return <g key={i} fill="none" strokeLinejoin="round" strokeLinecap="round">{[[0, Math.min(1, sw)], [Math.max(0, sw + 0.05), 1]].map(([a, b], j) => b - a > 0.004 ? <g key={j}><path d={seg0(q.f, q.n, q.y, q.h, a, b)} stroke={q.c} strokeWidth={14} opacity={0.14} /><path d={seg0(q.f, q.n, q.y, q.h, a, b)} stroke={q.c} strokeWidth={4.4} /></g> : null)}<circle cx={cx} cy={cy} r={20} fill={q.c} opacity={0.25} /><circle cx={cx} cy={cy} r={6} fill="#fff" /></g>; })}
      <path d={`M1300 180V840`} stroke="#24465a" strokeWidth={2} />
      {TR.map((q, i) => <g key={i} transform={`translate(1330 ${q.y - 96})`}>{i === 0 ? <path transform={`translate(34 40) scale(${0.62 + 0.14 * hb})`} d="M0 40C-60 -2 -58 -50 -26 -50C-10 -50 -3 -42 0 -30C3 -42 10 -50 26 -50C58 -50 60 -2 0 40Z" fill={q.c} /> : i === 1 ? <path d="M34 2C58 34 64 48 64 60A30 30 0 0 1 4 60C4 48 10 34 34 2Z" fill={q.c} opacity={0.9} /> : i === 2 ? <path d="M6 70A32 32 0 1 1 62 70M34 52L54 26" stroke={q.c} strokeWidth={9} fill="none" strokeLinecap="round" /> : <path d="M28 6V44Q4 40 2 74Q28 84 28 56M40 6V44Q64 40 66 74Q40 84 40 56" stroke={q.c} strokeWidth={7} fill="none" strokeLinejoin="round" />}
        {N(9).map((k) => { const v = i === 0 ? 5.4 + 2.2 * hb : 5.6 + 2 * wave(t, i + 1, i / 4); return <rect key={k} x={92 + k * 14} y={78 - 8 - k * 7} width={9} height={8 + k * 7} rx={3} fill={q.c} opacity={k < v ? 0.95 : 0.16} />; })}<rect x={0} y={104} width={210} height={7} rx={3} fill={q.c} opacity={0.16} /><rect x={0} y={104} width={210 * (0.62 + 0.16 * wave(t, 2, i / 4))} height={7} rx={3} fill={q.c} opacity={0.75} /></g>)}
      <rect x={436} y={164} width={1128} height={690} rx={16} fill="url(#rf)" />{N(5).map((i) => <rect key={i} x={560 + i * 116} y={876} width={78} height={26} rx={10} fill="#0c1319" stroke="#465665" strokeWidth={2} />)}<circle cx={1470} cy={889} r={11} fill="#4dff9d" /><circle cx={1000} cy={142} r={9} fill={mix('#3a1f14', '#ffb04a', pulse(mod(t * 5), 0.5, 0.2))} />
      <path d="M390 700Q300 720 280 840T150 1080M390 740Q320 780 330 900T250 1080M390 780Q340 830 370 940T350 1080" stroke="#0d1620" strokeWidth={17} fill="none" /><path d="M390 700Q300 720 280 840T150 1080" stroke="#4dff9d" strokeOpacity={0.35} strokeWidth={4} fill="none" /><path d="M390 740Q320 780 330 900T250 1080" stroke="#4fd8ff" strokeOpacity={0.35} strokeWidth={4} fill="none" /><path d="M390 780Q340 830 370 940T350 1080" stroke="#ff6f6a" strokeOpacity={0.35} strokeWidth={4} fill="none" />
    </Sv>
  );
};
