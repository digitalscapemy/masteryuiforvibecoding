import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lp(p(a, i), p(b, i), cl(k))).toString(16).padStart(2, '0')).join(''); };
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const rot = (a: number, x = 0, y = 0) => `rotate(${a.toFixed(2)} ${x} ${y})`;

/** kotak hadiah dengan bayang mainan di dinding | bayang bertukar bentuk mengikut lampu suluh bergerak | bilik gelap | depan | teater bayang | amber, biru tua | atas */
export const X0290ShadowGifts: React.FC = () => {
  const t = useT();
  const lx = 960 + 420 * wave(t, 1), SH = ['M0 -250Q56 -190 50 -90L86 -30V20L40 -6H-40L-86 20V-30L-50 -90Q-56 -190 0 -250ZM-24 4H24L0 60Z', 'M-130 -40Q-120 30 -40 40H60Q130 30 130 -50Q90 -20 50 -50Q70 -80 60 -110Q50 -160 0 -160Q-50 -160 -54 -110L-94 -96L-56 -80Q-50 -60 -70 -50Q-110 -60 -130 -40Z', 'M-60 -230H60V-130H30V-116H74V-90H104V20H80V-60H74V40H50V80H10V44H-10V80H-50V40H-74V-60H-80V20H-104V-90H-74V-116H-30V-130H-60ZM-8 -230V-260H8V-230Z', 'M-140 30Q0 90 140 30L128 50Q0 112 -128 50ZM-90 30V-40Q-96 -100 -130 -90L-150 -120L-110 -160Q-80 -170 -60 -120Q40 -140 90 -110Q130 -100 150 -50L130 -40Q110 -70 100 -60L96 40H70L60 -20H-40L-60 44Z'];
  const X = [360, 760, 1160, 1560], C = [['#c9353f', '#f0c35a'], ['#2f7f8f', '#f6e9d2'], ['#e0a03a', '#a82f3a'], ['#5a4a9a', '#f0c35a']], sz = [[200, 170], [240, 150], [180, 210], [250, 160]];
  return <Sv bg="#1b2448"><defs><R id="wl" u x={lx} y={560} r={900} s="0 #ffdc96, .35 #e8a65a, .7 #7a4f5a, 1 #252a55" /><R id="lt" s="0 #fff6d8, .3 #ffe09a .7, 1 #ffe09a 0" /></defs><rect width={W} height={820} fill="url(#wl)" />{N(13).map((i) => <path key={i} d={`M${i * 160} 0V820`} stroke="#1b2448" strokeWidth={3} opacity={0.16} />)}
    {X.map((x, i) => { const dx = (x - lx) * 0.42, k = 1.5 + 0.16 * Math.abs(x - lx) / 600; return <g key={i} transform={`translate(${x + dx} ${640 - 20 * k}) matrix(${k} 0 ${(x - lx) / 4200} ${k} 0 0) ${rot(3 * wave(t, 2, i / 4))}`}><path d={SH[i]} fill="#2a1838" opacity={0.22} stroke="#2a1838" strokeWidth={16} strokeLinejoin="round" /><path d={SH[i]} fill="#2a1838" opacity={0.72} fillRule="evenodd" /></g>; })}
    <rect y={820} width={W} height={260} fill="#4a2c38" /><rect y={812} width={W} height={14} fill="#8a5a4a" /><ellipse cx={lx} cy={1010} rx={760} ry={120} fill="#ffc46a" opacity={0.28} />{N(5).map((i) => <path key={i} d={`M0 ${850 + i * i * 9 + i * 20}H1920`} stroke="#2f1a28" strokeWidth={4} opacity={0.5} />)}
    {X.map((x, i) => { const [w, h] = sz[i], y = 930, [c, r] = C[i], li = cl(1 - Math.abs(x - lx) / 900), sl = (x - lx) * 0.25; return <g key={i}><path d={P([[x - w / 2, y], [x + w / 2, y], [x + w / 2 + sl, y - 80], [x - w / 2 + sl, y - 80]])} fill="#1b0f1c" opacity={0.45} /><rect x={x - w / 2} y={y - h} width={w} height={h} fill={mix('#2a1c3a', c, 0.45 + 0.55 * li)} /><rect x={x - 17} y={y - h} width={34} height={h} fill={mix('#2a1c3a', r, 0.45 + 0.55 * li)} /><rect x={x - w / 2 - 10} y={y - h - 34} width={w + 20} height={44} fill={mix('#2a1c3a', c, 0.6 + 0.4 * li)} /><rect x={x - 17} y={y - h - 34} width={34} height={44} fill={mix('#2a1c3a', r, 0.6 + 0.4 * li)} /><path d={`M${x} ${y - h - 34}q-70 -70 -74 -20q10 26 74 20q70 -70 74 -20q-10 26 -74 20`} fill={mix('#2a1c3a', r, 0.5 + 0.5 * li)} /><rect x={lx > x ? x + w / 2 - 14 : x - w / 2} y={y - h} width={14} height={h} fill="#fff0c0" opacity={0.5 * li} /></g>; })}
    <circle cx={lx} cy={1010} r={170} fill="url(#lt)" /><g transform={`translate(${lx} 1020) ${rot(-16 * wave(t, 1))}`}><path d="M-52 -40H52L34 10V70H-34V10Z" fill="#3a4568" /><ellipse cy={-40} rx={54} ry={17} fill="#fff6d8" /><rect x={-34} y={20} width={68} height={10} fill="#8fa0c8" /></g>
    {rnd(6, 34, 4).map((q, i) => { const k = fr(q[1] + t); return <circle key={i} cx={q[0] * 1920} cy={900 - k * 820} r={2 + q[2] * 3} fill="#ffe9b8" opacity={0.6 * Math.sin(k * Math.PI)} />; })}
  </Sv>;
};
