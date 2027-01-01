import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** pokok kacang memanjat galah berpilin: sulur melilit naik, daun buka. */
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const RG: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number; u?: boolean}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5, u}) => {
  const l = stp(s);
  return <radialGradient id={id} cx={cx} cy={cy} r={r} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</radialGradient>;
};
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** 0 -> 1 pada a..a+u, tahan, 1 -> 0 pada b..b+v (fasa loop). */
const env = (t: number, a: number, u: number, b: number, v: number) => { const q = ((t % 1) + 1) % 1; return ss(a, a + u, q) * (1 - ss(b, b + v, q)); };
const md = (a: number, b = 1) => ((a % b) + b) % b;
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LF = rep(19, (i) => ({u: (i + 1) / 20, s: i % 2 ? 1 : -1, k: 0.7 + ((i * 37) % 40) / 90}));

export const N0830BeanSpiral: React.FC = () => {
  const t = useT();
const g = env(t + 0.5, 0.02, 0.5, 0.84, 0.15), TH = 17.5, P = (u: number) => { const a = u * TH + 0.6; return [700 + Math.sin(a) * (58 - u * 10), 1000 - u * 900, Math.cos(a)]; };
const seg = (front: boolean) => { const o: string[] = []; let on = false; for (let i = 0; i <= 420; i++) { const u = (i / 420) * g, p = P(u); if ((p[2] > 0) === front) { o.push(`${on ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`); on = true; } else on = false; } return o.join(''); };
const ln = {stroke: '#e6efd6', fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round'} as const;
const leaf = (s: number, k: number) => <g transform={`scale(${s} 1)`}><path d="M0 0C30 -6 50 -2 66 6" {...ln} strokeWidth={4} /><path d="M66 6C60 -60 120 -100 210 -70C230 10 190 70 110 66C86 62 70 40 66 6Z" fill="#2f5a3f" stroke="#e6efd6" strokeWidth={4} />{rep(9, (i) => <path key={i} d={`M${86 + i * 13} ${1 - i * 7}C${100 + i * 13} ${-20 - i * 5} ${112 + i * 11} ${-40 - i * 4} ${122 + i * 9} ${-58 - i * 2}M${86 + i * 13} ${1 - i * 7}C${104 + i * 13} ${14 - i * 2} ${122 + i * 10} ${30 - i * 2} ${134 + i * 8} ${44 - i * 4}`} {...ln} strokeWidth={2.2} opacity={0.65 * k} />)}<path d="M66 6C110 -6 160 -36 206 -66" {...ln} strokeWidth={4} /></g>;
  return (
    <AbsoluteFill style={{background: '#1b2a22'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><RG id="b" s="#2b4234 #1b2a22:0.6 #121c17" cx={700} cy={500} r={1200} u /></defs><rect {...R(W, H)} fill="url(#b)" />{rep(40, (i) => <path key={i} d={`M0 ${i * 28}H1920`} stroke="#e6efd6" strokeWidth={1.2} opacity={0.045} />)}
<path d="M0 1004C300 980 520 990 700 984S1300 1000 1920 980V1080H0Z" fill="#14201a" /><path d="M0 1004C300 980 520 990 700 984S1300 1000 1920 980" {...ln} strokeWidth={4} />{rep(70, (i) => <path key={i} d={`M${i * 28} ${1014 + (i % 4) * 13}l15 9`} {...ln} strokeWidth={3} opacity={0.5} />)}
<path d={seg(false)} {...ln} stroke="#6f9a5f" strokeWidth={17} /><path d={seg(false)} {...ln} stroke="#3f6b45" strokeWidth={11} />
<path d="M682 1000V60H718V1000Z" fill="#4a3a28" stroke="#e6efd6" strokeWidth={4} />{rep(46, (i) => <path key={i} d={`M${688 + (i % 3) * 9} ${84 + i * 20}v${13 + (i % 4) * 5}`} {...ln} strokeWidth={2.4} opacity={0.55} />)}
<path d={seg(true)} {...ln} stroke="#e6efd6" strokeWidth={19} /><path d={seg(true)} {...ln} stroke="#6fb05a" strokeWidth={13} />
{LF.map((l, i) => { const o = ss(l.u - 0.01, l.u + 0.13, g), p = P(l.u); return o > 0.01 && <g key={i} transform={`translate(${p[0]} ${p[1]}) rotate(${l.s * (-10 + 6 * wave(t, 2, i * 0.13))}) scale(${o * l.k * 1.08})`}>{leaf(l.s, o)}</g>; })}
{LF.filter((_, i) => i % 4 === 2 && i > 3).map((l, i) => { const o = ss(l.u + 0.1, l.u + 0.3, g), p = P(l.u); return o > 0.01 && <g key={i} transform={`translate(${p[0] - l.s * 30} ${p[1] + 10}) rotate(${5 * wave(t, 2, i * 0.3)}) scale(${o})`}>{i % 2 ? [0, 1].map((q) => <g key={q} transform={`translate(${q * 30 - 15} 0) rotate(${q * 12 - 6})`}><path d="M-9 0C-17 60 -13 120 2 168C15 120 17 60 9 0Z" fill="#7fc062" stroke="#e6efd6" strokeWidth={3.6} />{[40, 72, 104].map((y) => <ellipse key={y} cy={y} rx={5} ry={9} {...ln} strokeWidth={2.4} />)}</g>) : rep(5, (q) => <path key={q} d="M0 0C-18 -14 -16 -46 0 -56C16 -46 18 -14 0 0Z" transform={`translate(0 20) rotate(${q * 72})`} fill="#f4d9e0" stroke="#e6efd6" strokeWidth={3} />)}</g>; })}
{(() => { const e = P(g), a = g * TH + 0.6; return <path d={`M${e[0]} ${e[1]}c${Math.cos(a) * 30} -30 ${Math.cos(a) * 20 + 30} -60 ${34 + 9 * wave(t, 2)} -50s-10 30 -22 12`} {...ln} stroke="#8fd06f" strokeWidth={9} />; })()}
{rep(12, (i) => { const k = md(t + i / 12); return <circle key={i} cx={980 + (i * 173) % 860 + 30 * wave(t, 1, i * 0.2)} cy={960 - k * 860} r={3 + (i % 3) * 2} fill="#e6efd6" opacity={0.35 * Math.sin(Math.PI * k)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
