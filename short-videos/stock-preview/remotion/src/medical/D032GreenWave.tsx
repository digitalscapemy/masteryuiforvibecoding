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
const seg = (t: number, a: number, b: number) => { const k = Math.min(1, Math.max(0, (t - a) / (b - a))); return k * k * (3 - 2 * k); };
/** Naik a..b, tahan, turun c..d. */
const win = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const P = (pts: [number, number][]) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + 'Z';

/** Lampu isyarat bertukar hijau secara berturutan ke arah penonton; bokeh senja, jejak cahaya. */
export const D032GreenWave: React.FC = () => {
  const t = useT(), vx = 1180, vy = 470;
  const pr = (x: number, y: number, z: number): [number, number, number] => { const k = 1 / z; return [vx + x * k, vy + y * k, k]; };
  const ph = mod(t * 2 + 0.42);
  return (
    <Sv bg="#141a3c">
      <defs><G id="sky" v s="0 #141a4a, .5 #59427e, .8 #e07f74, 1 #ffbd7a" /><G id="rd" v s="0 #5a4f78, .3 #262b4c, 1 #0b1026" /><R id="g" s="0 #e6fff0, .16 #7dffb4 .9, .45 #2fe08a .3, 1 #2fe08a 0" /><R id="r" s="0 #ffe3dc, .16 #ff8a78 .9, .45 #ff4a40 .3, 1 #ff4a40 0" /><R id="o" s="0 #ffe2ac .75, .7 #ffbe70 .45, .92 #ffbe70 .55, 1 #ffbe70 0" /><R id="p" s="0 #ff9ab0 .7, .7 #ff7a98 .4, .92 #ff7a98 .5, 1 #ff7a98 0" /><R id="bl" s="0 #8fd0ff .8, 1 #58b4ff 0" /></defs>
      <rect width={W} height={620} fill="url(#sky)" /><rect y={492} width={W} height={600} fill="#25274d" />
      {L(18, 7, (r, i) => { const s = i % 2 ? 1 : -1, z = 0.7 + r() * 4, w = 260 + r() * 260, h = 420 + r() * 700, [x0, y0] = pr(s * 700, 180, z), [x1] = pr(s * (700 + w), 180, z), [, y1] = pr(0, 180 - h, z); return {z, el: <g key={i}><path d={`M${x0} ${y0}V${y1}H${x1}V${y0}Z`} fill={mix('#1a1d42', '#8a5f8c', Math.min(1, z / 5))} />{N(18).map((k) => (k * 7 + i * 3) % 5 < 2 ? <rect key={k} x={Math.min(x0, x1) + ((k % 3) + 0.4) * (Math.abs(x1 - x0) / 3.3)} y={y1 + (Math.floor(k / 3) + 0.5) * ((y0 - y1) / 6.6)} width={Math.abs(x1 - x0) / 8} height={(y0 - y1) / 14} fill="#ffc880" opacity={0.65} /> : null)}</g>}; }).sort((a, b) => b.z - a.z).map((q) => q.el)}
      <path d={P([pr(-560, 180, 12).slice(0, 2) as [number, number], pr(560, 180, 12).slice(0, 2) as [number, number], pr(560, 180, 0.28).slice(0, 2) as [number, number], pr(-560, 180, 0.28).slice(0, 2) as [number, number]])} fill="url(#rd)" /><path d={P([pr(-560, 180, 12).slice(0, 2) as [number, number], pr(-560, 180, 0.28).slice(0, 2) as [number, number], [-900, 1080], [0, 560]])} fill="#1b1f42" opacity={0.6} />
      {L(34, 9, (r, i) => { const s = r() > 0.5 ? 1 : -1, z = 1 + r() * 5, [x, y, k] = pr(s * (420 + r() * 700), -200 + r() * 330, z); return <circle key={i} cx={x + 8 * wave(t, 1, r())} cy={y} r={(24 + r() * 60) * Math.max(0.4, Math.min(1.2, k * 1.4))} fill={`url(#${r() > 0.4 ? 'o' : 'p'})`} opacity={0.25 + 0.3 * (0.5 + 0.5 * wave(t, 1 + Math.floor(r() * 3), r()))} />; })}
      {[-190, 190].map((x) => N(12).map((i) => { const z = 0.04 + (11 - i + 1 - mod(t * 6)) * 0.55, a = pr(x - 9, 180, z), b = pr(x + 9, 180, z), c = pr(x + 9, 180, z + 0.25), d = pr(x - 9, 180, z + 0.25); return <path key={`${x}${i}`} d={P([a, b, c, d].map((q) => [q[0], q[1]] as [number, number]))} fill="#e8e4f6" opacity={0.75 * Math.min(1, (7 - z) / 3)} />; }))}
      {L(26, 5, (r, i) => { const p = mod(r() + t * (2 + Math.floor(r() * 2))), z0 = 0.3 + 9 * Math.pow(1 - p, 2), z1 = z0 + 0.5 + z0 * 0.3, x = (r() - 0.5) * 300, y = 60 + r() * 100, A = pr(x, y, z0), B = pr(x, y, z1); return <path key={i} d={`M${A[0]} ${A[1]}L${B[0]} ${B[1]}`} stroke={i % 3 ? '#9fd8ff' : '#fff'} strokeWidth={Math.min(12, 3 * A[2])} strokeLinecap="round" opacity={0.6 * Math.sin(Math.PI * p)} />; })}
      {N(6).map((i) => 5 - i).map((i) => { const z = 0.62 + i * 0.62, tc = (5 - i) / 8, on = win(ph, tc, tc + 0.05, 0.86, 0.96), bot = pr(620, 180, z), top = pr(620, -330, z), arm = pr(120, -330, z), k = bot[2], hd = (cx: number, cy: number, s: number, key: string) => <g key={key} transform={`translate(${cx} ${cy}) scale(${s})`}><rect x={-36} y={-10} width={72} height={190} rx={20} fill="#0a0d20" /><path d="M-36 6V160" stroke="#4d538a" strokeWidth={4} />{[0, 1, 2].map((q) => <circle key={q} cy={28 + q * 58} r={23} fill={q === 0 ? mix('#ff5a4a', '#3a1420', on) : q === 2 ? mix('#103524', '#5cffa0', on) : '#3a2f16'} />)}<circle cy={28} r={170} fill="url(#r)" opacity={1 - on} /><circle cy={144} r={210} fill="url(#g)" opacity={on} /></g>;
        return <g key={i}><path d={`M${bot[0]} ${bot[1]}L${top[0]} ${top[1]}L${arm[0]} ${arm[1]}`} stroke="#0a0d20" strokeWidth={22 * k} fill="none" strokeLinejoin="round" /><ellipse cx={arm[0]} cy={pr(0, 180, z)[1] + 10} rx={200 * k} ry={46 * k} fill="url(#g)" opacity={0.55 * on} />{hd(arm[0] + 10 * k, arm[1], k, 'a')}{hd(pr(380, 0, z)[0], arm[1], k, 'b')}</g>; })}
    </Sv>
  );
};
