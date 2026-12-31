import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const seg = (t: number, a: number, b: number) => { const k = Math.min(1, Math.max(0, (t - a) / (b - a))); return k * k * (3 - 2 * k); };
/** Naik a..b, tahan, turun c..d. */
const win = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const P = (pts: [number, number][]) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + 'Z';

/** Koridor wad waktu malam: lampu panggilan di atas pintu menyala bergilir, pantulan pada lantai licin. */
export const D082CallLights: React.FC = () => {
  const t = useT(), vx = 960, vy = 420, F = 560, C = -470, S = 900, C3 = ['#ffb43c', '#ff6a5c', '#5dffb0'];
  const pr = (x: number, y: number, z: number): [number, number] => [vx + x / z, vy + y / z], qd = (s: number, y0: number, y1: number, z0: number, z1: number, i = 0) => P([pr(s * (S - i), y0, z0), pr(s * (S - i), y1, z0), pr(s * (S - i), y1, z1), pr(s * (S - i), y0, z1)]);
  const D = N(7).map((i) => 0.82 + i * 0.62).reverse(), gl = 0.5 + 0.5 * wave(t, 1);
  return (
    <Sv bg="#070d1c">
      <defs><G id="fl" v s="0 #1c3358, 1 #081022" /><G id="wL" s="0 #0a1428, 1 #20395f" /><G id="wR" s="0 #20395f, 1 #0a1428" /><G id="ce" v s="0 #060b18, 1 #15284a" />{C3.map((c, i) => <R key={i} id={`g${i}`} s={`0 #fff .95, .12 ${c} .85, .4 ${c} .3, 1 ${c} 0`} />)}<R id="mn" s="0 #bcd8ff .9, .4 #6f9fe8 .3, 1 #6f9fe8 0" /><R id="v" r={0.75} s=".4 #03060e 0, 1 #03060e .8" /></defs>
      <path d={P([pr(-S, F, 0.4), pr(S, F, 0.4), pr(S, F, 7), pr(-S, F, 7)])} fill="url(#fl)" /><path d={P([pr(-S, C, 0.4), pr(S, C, 0.4), pr(S, C, 7), pr(-S, C, 7)])} fill="url(#ce)" /><path d={P([pr(-S, C, 0.4), pr(-S, F, 0.4), pr(-S, F, 7), pr(-S, C, 7)])} fill="url(#wL)" /><path d={P([pr(S, C, 0.4), pr(S, F, 0.4), pr(S, F, 7), pr(S, C, 7)])} fill="url(#wR)" />
      <path d={P([pr(-S, C, 7), pr(S, C, 7), pr(S, F, 7), pr(-S, F, 7)])} fill="#2a4a7a" /><rect x={vx - 70} y={vy - 46} width={140} height={106} fill="#9fc4f7" opacity={0.75} /><path d={`M${vx} ${vy - 46}V${vy + 60}M${vx - 70} ${vy + 2}H${vx + 70}`} stroke="#2a4a7a" strokeWidth={6} /><circle cx={vx} cy={vy} r={300} fill="url(#mn)" opacity={0.65 + 0.12 * gl} />
      <path d={P([pr(-240, F, 7), pr(240, F, 7), pr(240, F, 0.4), pr(-240, F, 0.4)])} fill="#8fb8f0" opacity={0.09} />
      {[-1, 1].map((s) => <g key={s}><path d={qd(s, 70, 118, 0.4, 7, 4)} fill="#3a6a94" /><path d={qd(s, 70, 82, 0.4, 7, 5)} fill="#9fd0f0" opacity={0.6} /></g>)}
      {D.map((z, i) => <path key={i} d={P([pr(-150, C, z), pr(150, C, z), pr(150, C, z + 0.2), pr(-150, C, z + 0.2)])} fill="#2f4d7c" />)}
      {D.map((z, r) => [-1, 1].map((s) => { const id = (D.length - 1 - r) * 2 + (s > 0 ? 1 : 0), c = (id * 5) % 3, on = win(mod(t * 2 + 1 - id / 14), 0.02, 0.07, 0.3, 0.42), [lx, ly] = pr(s * (S - 26), -330, z + 0.16), k = 1 / z, [, fy] = pr(0, F, z + 0.16); return (
        <g key={`${r}${s}`}><path d={qd(s, -270, F, z, z + 0.36, 2)} fill="#0a1428" /><path d={qd(s, -248, F, z + 0.025, z + 0.335, 3)} fill={mix('#29486f', C3[c], 0.24 * on)} /><path d={qd(s, -170, 20, z + 0.1, z + 0.2, 4)} fill={mix('#12233f', '#ffe9b8', on * 0.8)} /><path d={qd(s, 150, 190, z + 0.06, z + 0.1, 5)} fill="#a9c4e6" />
          <ellipse cx={lx} cy={ly} rx={15 * k} ry={21 * k} fill={mix('#33496c', C3[c], on)} stroke="#0a1428" strokeWidth={3 * k} /><circle cx={lx} cy={ly} r={250 * k} fill={`url(#g${c})`} opacity={on} /><ellipse cx={pr(s * (S - 190), 0, z)[0]} cy={fy} rx={210 * k} ry={40 * k} fill={`url(#g${c})`} opacity={0.5 * on} /></g>); }))}
      <g transform="translate(1290 640)"><path d="M0 210V-60M-50 214L0 196L50 214" stroke="#4a6a99" strokeWidth={9} strokeLinecap="round" fill="none" /><path d="M-26 -60H26" stroke="#4a6a99" strokeWidth={8} strokeLinecap="round" /><g transform={`translate(-20 -56) rotate(${3 * wave(t, 2)})`}><path d="M-15 4h30v44q-15 18 -30 0z" fill="#5f8fc9" /></g><circle cy={40} r={10} fill="#5dffb0" opacity={0.4 + 0.6 * pulse(mod(t * 5), 0.5, 0.2)} /><rect x={-20} y={16} width={40} height={48} rx={7} fill="none" stroke="#4a6a99" strokeWidth={5} /></g>
      <rect width={W} height={H} fill="url(#v)" />
    </Sv>
  );
};
