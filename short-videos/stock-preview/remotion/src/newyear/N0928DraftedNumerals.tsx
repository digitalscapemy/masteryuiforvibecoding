import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** 2028 pelan binaan jangka dan pembaris: jangka melukis lengkung. */
type Pt = [number, number];
/** Rangka digit dalam kotak w x h (asal kiri atas). n = kepetakan, top = bahagian atas angka 8. */
const dig = (d: string, w: number, h: number, n = 2, top = 0.46): Pt[][] => {
  const se = (cx: number, cy: number, a: number, b: number, k: number, a0: number, a1: number): Pt[] => Array.from({length: k + 1}, (_, i) => {
    const q = a0 + ((a1 - a0) * i) / k, c = Math.cos(q), s = Math.sin(q);
    return [cx + a * Math.sign(c) * Math.abs(c) ** (2 / n), cy + b * Math.sign(s) * Math.abs(s) ** (2 / n)] as Pt;
  });
  const P = Math.PI;
  const sb = (l: Pt[]): Pt[] => [...l, l[1], l[2]];
  if (d === '0') return [sb(se(w / 2, h / 2, w / 2, h / 2, 64, -P / 2, 1.5 * P))];
  if (d === '8') { const a = (h * top) / 2, b = (h - 2 * a) / 2; return [sb(se(w / 2, a, w * 0.43, a, 44, P / 2, 2.5 * P)), sb(se(w / 2, 2 * a + b, w / 2, b, 52, -P / 2, 1.5 * P))]; }
  const b = Math.min(w / 2, h * 0.3), arc = se(w / 2, b, w / 2, b, 34, -P * 0.97, P * (n > 3 ? 0.1 : 0.17)), e = arc[arc.length - 1];
  const di: Pt[] = Array.from({length: 14}, (_, i) => { const q = (i + 1) / 14, m = 1 - q; return [m * m * e[0] + 2 * m * q * (e[0] - w * 0.1) + q * q * 0, m * m * e[1] + 2 * m * q * (e[1] + h * 0.16) + q * q * h] as Pt; });
  return [[...arc, ...di, ...Array.from({length: 8}, (_, i) => [((i + 1) / 8) * w, h] as Pt)]];
};
/** 2028 berpusat di x, atas di y: satu senarai garis setiap digit. */
const yr = (x: number, y: number, w: number, h: number, gap: number, n = 2, top = 0.46): Pt[][][] =>
  ['2', '0', '2', '8'].map((d, i) => dig(d, w, h, n, top).map((l) => l.map((p) => [p[0] + x - (4 * w + 3 * gap) / 2 + i * (w + gap), p[1] + y] as Pt)));
const dp = (ls: Pt[][]) => ls.map((l) => 'M' + l.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L')).join('');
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
const Y = yr(960, 320, 230, 400, 130, 2, 0.46);

export const N0928DraftedNumerals: React.FC = () => {
  const t = useT();
const k = (a: number, d = 0.1) => env(t + 0.5, a, d, 0.88, 0.09), A = k(0.28, 0.24), rot = TAU * ss(0.02, 0.24, md(t + 0.5)), g0 = k(0.01, 0.06);
const cross = (x: number, y: number) => <path key={`${x}${y}`} d={`M${x - 16} ${y}H${x + 16}M${x} ${y - 16}V${y + 16}`} />;
  return (
    <AbsoluteFill style={{background: '#124a86'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><pattern id="g" width={40} height={40} patternUnits="userSpaceOnUse"><path d="M0 0H40M0 0V40" stroke="#fff" strokeOpacity={0.1} strokeWidth={1.4} /></pattern><pattern id="G" width={200} height={200} patternUnits="userSpaceOnUse"><path d="M0 0H200M0 0V200" stroke="#fff" strokeOpacity={0.16} strokeWidth={2.4} /></pattern><RG id="b" s="#1b5ea3 #0e3d72" r={0.8} /></defs>
<rect {...R(W, H)} fill="url(#b)" /><rect {...R(W, H)} fill="url(#g)" /><rect {...R(W, H)} fill="url(#G)" />
<g fill="none" stroke="#ffffff"><rect x={40} y={40} width={1840} height={1000} strokeWidth={4} /><path d="M1480 940H1880M1480 940V1040M1660 940V1040M1480 990H1880" strokeWidth={3} />
<g strokeWidth={2} opacity={0.75 * g0} strokeDasharray="22 8 4 8"><path d="M90 320H1830M90 720H1830M90 520H1830" />{Y.map((g, i) => { const c = 435 + i * 360 - 15; return <path key={i} d={`M${c} 230V810`} />; })}</g>
<g strokeWidth={2.2} opacity={0.6}>{[440, 800, 1160, 1520].map((c, i) => <g key={i} transform={`translate(${c - 20} 0)`}>{i % 2 === 0 ? <circle cy={435} r={115 * k(0.05 + i * 0.03)} /> : i === 1 ? <ellipse cy={520} rx={115 * k(0.08)} ry={200 * k(0.08)} /> : <><circle cy={412} r={98 * k(0.12)} /><circle cy={612} r={112 * k(0.14)} /></>}</g>)}</g>
<g strokeWidth={46} strokeLinecap="butt" strokeLinejoin="round" stroke="#bfe0ff" opacity={0.16 * k(0.5)}>{Y.map((g, i) => <path key={i} d={dp(g)} />)}</g>
<g strokeWidth={9} strokeLinejoin="round" strokeLinecap="round">{Y.flatMap((g, i) => g.map((l, j) => <path key={`${i}${j}`} d={dp([l])} pathLength={1} strokeDasharray={`${A} 2`} opacity={A > 0.002 ? 1 : 0} />))}</g>
<g strokeWidth={2.6} opacity={k(0.56)}><path d="M300 850V890M530 850V890M300 870H530M300 870l18 -8v16zM530 870l-18 -8v16zM160 320H220M160 720H220M190 320V720M190 320l-8 18h16zM190 720l-8 -18h16z" />{[[415, 435], [775, 520], [1135, 435], [1495, 412], [1495, 612]].map(([x, y]) => cross(x + 5, y))}</g></g>
<g transform={`translate(1500 612) rotate(${(rot * 180) / Math.PI - 30})`} stroke="#ffffff" fill="none" opacity={g0} strokeLinecap="round"><path d="M0 0L56 -250L112 0" strokeWidth={9} /><path d="M0 0L56 -250L112 0" strokeWidth={3} stroke="#124a86" /><circle cx={56} cy={-250} r={16} fill="#124a86" strokeWidth={5} /><path d="M56 -266V-304" strokeWidth={9} /><path d="M26 -110H86" strokeWidth={4} /></g>
      </svg>
    </AbsoluteFill>
  );
};
