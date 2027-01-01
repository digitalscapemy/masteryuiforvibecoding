import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
/** Peralihan licin 0..1 dari a ke b. */
const seg = (t: number, a: number, b: number) => { const k = cl((t - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
/** Titik bintang: n bucu, jejari luar/dalam, putaran rad. */
const star = (x: number, y: number, r: number, q: number, n = 5, a = 0) => N(n * 2).map((i) => { const w = a - Math.PI / 2 + (i * Math.PI) / n, k = i % 2 ? q : r; return [x + k * Math.cos(w), y + k * Math.sin(w)]; });
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const rot = (a: number, x = 0, y = 0) => `rotate(${a.toFixed(2)} ${x} ${y})`;

/** kotak engkol dengan orang salji pegas | melantun keluar masuk | studio kuning | depan | kartun tebal | kuning, biru | kanan */
export const X0265JackBoxSnowman: React.FC = () => {
  const t = useT();
  const cx = 640, up = t < 0.3 ? 0 : t < 0.8 ? 1 - Math.exp(-(t - 0.3) * 26) * Math.cos((t - 0.3) * 75) : 1 - seg(t, 0.8, 0.93), sw = (t > 0.3 && t < 0.8 ? Math.sin((t - 0.3) * 75) * 30 * Math.exp(-(t - 0.3) * 7) : 0), shk = t < 0.3 ? 5 * Math.sin(t * 240) * seg(t, 0.12, 0.3) : 0, lid = t < 0.3 ? 0 : t < 0.8 ? cl((t - 0.3) * 30) : 1 - seg(t, 0.86, 0.95), ly = 640, hy = ly + 20 - up * 255, hx = cx + sw, crank = t < 0.3 ? t * 4 : t < 0.9 ? 1.2 : 1.2 + (t - 0.9) * 8;
  const sp = N(64).map((i) => { const k = i / 63, a = k * TAU * 7; return [lp(cx, hx, k * k) + 74 * Math.cos(a), lp(ly + 30, hy + 30, k) + 13 * Math.sin(a)]; });
  return <Sv bg="#ffc93c"><defs><R id="b" x={0.33} y={0.5} r={0.9} s="0 #ffe38a, .6 #ffcb42, 1 #f2a51e" /><clipPath id="c"><path d={`M0 -600H1920V${ly + 24}H0Z`} /></clipPath></defs><rect width={W} height={H} fill="url(#b)" />
    {N(18).map((i) => { const a = (i / 18) * TAU + TAU * t / 18, e = a + 0.17; return <path key={i} d={`M${cx} 520L${cx + 2000 * Math.cos(a)} ${520 + 2000 * Math.sin(a)}L${cx + 2000 * Math.cos(e)} ${520 + 2000 * Math.sin(e)}Z`} fill="#fff" opacity={0.17} />; })}
    <ellipse cx={cx + 20} cy={968} rx={330} ry={30} fill="#a8620a" opacity={0.45} />
    <g transform={rot(shk * 0.4, cx, 950)}><g transform={`translate(${cx} ${ly})`}><path d={P([[-210, 0], [210, 0], [210 + 30 * lid, -Math.sin(lid * 1.9) * 250 - 2], [-210 + 30 * lid, -Math.sin(lid * 1.9) * 250 - 2]])} fill={lid > 0.8 ? '#8f2a5a' : '#e5476f'} stroke="#3b1438" strokeWidth={10} strokeLinejoin="round" opacity={lid > 0.05 ? 1 : 0} /></g><path d={`M${cx - 210} ${ly}H${cx + 210}V${ly + 40}H${cx - 210}Z`} fill="#3b1438" />
      <g clipPath="url(#c)"><path d={P(sp, false)} stroke="#3b1438" strokeWidth={20} fill="none" strokeLinejoin="round" /><path d={P(sp, false)} stroke="#4fc0d8" strokeWidth={10} fill="none" strokeLinejoin="round" />
        {up > 0.03 && <g transform={`translate(${hx} ${hy}) ${rot(sw * 0.5)}`} stroke="#3b1438" strokeWidth={9} strokeLinejoin="round"><path d="M-96 20Q0 76 96 20L84 64Q0 104 -84 64Z" fill="#2f9fbf" /><circle cy={-90} r={128} fill="#fff" /><path d="M-96 -6A128 128 0 0 0 96 -6Q0 40 -96 -6Z" fill="#cfe6f2" stroke="none" /><path d="M-116 -176Q0 -222 116 -176L106 -148Q0 -190 -106 -148Z" fill="#3b1438" /><path d="M-80 -190L-70 -318H70L80 -190Q0 -214 -80 -190Z" fill="#4a2450" /><path d="M-76 -236Q0 -258 76 -236L80 -200Q0 -222 -80 -200Z" fill="#e5476f" /><g stroke="none"><ellipse cx={-44} cy={-112} rx={15} ry={19} fill="#3b1438" /><ellipse cx={44} cy={-112} rx={15} ry={19} fill="#3b1438" /><circle cx={-49} cy={-119} r={5} fill="#fff" /><circle cx={39} cy={-119} r={5} fill="#fff" /><circle cx={-82} cy={-68} r={18} fill="#ff9db0" /><circle cx={82} cy={-68} r={18} fill="#ff9db0" /></g><path d="M-4 -92L96 -66L-2 -58Q-16 -76 -4 -92Z" fill="#ff8a2b" /><path d="M-54 -46Q0 18 56 -46Q0 -30 -54 -46Z" fill="#a8243f" /></g>}</g>
      <g stroke="#3b1438" strokeWidth={10} strokeLinejoin="round"><path d={`M${cx - 220} ${ly + 22}H${cx + 220}V950H${cx - 220}Z`} fill="#e5476f" /><path d={`M${cx - 220} ${ly + 22}H${cx + 220}V${ly + 60}H${cx - 220}ZM${cx - 220} 912H${cx + 220}V950H${cx - 220}Z`} fill="#4fc0d8" />{lid < 0.06 && <path d={`M${cx - 232} ${ly - 8}H${cx + 232}V${ly + 26}H${cx - 232}Z`} fill="#8f2a5a" />}<path d={P(star(cx, 808, 92, 42, 5))} fill="#ffe38a" /></g>{[[-170, 730], [170, 730], [-170, 880], [170, 880]].map(([x, y], i) => <circle key={i} cx={cx + x} cy={y} r={15} fill="#fff" />)}
      <g transform={`translate(${cx + 224} 800)`}><path d="M0 0H56" stroke="#3b1438" strokeWidth={20} strokeLinecap="round" /><g transform={`translate(56 0) scale(.5 1) ${rot(crank * 360)}`}><path d="M0 0V-92" stroke="#3b1438" strokeWidth={22} strokeLinecap="round" /><circle cy={-96} r={30} fill="#4fc0d8" stroke="#3b1438" strokeWidth={10} /></g></g></g>
    {N(22).map((i) => { const k = cl((t - 0.31) / 0.4), a = -Math.PI * (0.1 + (0.8 * i) / 21), d = 300 + (i % 5) * 90; return k > 0 && k < 1 ? <path key={i} d={i % 2 ? P(star(0, 0, 22, 9)) : 'M-16 -8H16V8H-16Z'} fill={['#e5476f', '#4fc0d8', '#fff', '#8f2a5a'][i % 4]} transform={`translate(${cx + d * Math.cos(a) * (1 - (1 - k) ** 3)} ${560 + d * 1.1 * Math.sin(a) * (1 - (1 - k) ** 3) + 620 * k * k}) rotate(${k * 600 + i * 30})`} opacity={cl((1 - k) * 5)} /> : null; })}
  </Sv>;
};
