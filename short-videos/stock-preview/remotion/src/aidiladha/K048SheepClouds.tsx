import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pastel surreal: awan gebu berbentuk biri-biri merumput di langit, hanyut melintasi puncak kubah dan menara. */
type Pt = [number, number];
const f1 = (n: number) => n.toFixed(1);
/** Lengkung licin (Catmull-Rom) melalui titik. */
const curve = (p: Pt[], closed = true) => {
  const n = p.length, g = (i: number) => (closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)];
    d += `C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`;
  }
  return closed ? d + 'Z' : d;
};
/** Tiub berlainan tebal sepanjang titik (kaki, leher, tanduk, ekor). */
const tube = (p: Pt[], w: number[]) => {
  const l: Pt[] = [], r: Pt[] = [];
  p.forEach(([x, y], i) => {
    const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], q = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const nx = (-(b[1] - a[1]) / q) * w[i] / 2, ny = ((b[0] - a[0]) / q) * w[i] / 2;
    l.push([x + nx, y + ny]); r.unshift([x - nx, y - ny]);
  });
  return curve([...l, ...r]);
};
type Pf = {x: number; y: number; r: number; k: number};
const puffs = (seed: number): Pf[] => { const r = mulberry32(seed), o: Pf[] = []; for (let i = 0; i < 64; i++) { const a = i * 2.4, q = Math.sqrt((i + 0.5) / 64); o.push({x: Math.cos(a) * 178 * q, y: Math.sin(a) * 82 * q - (1 - q) * 14, r: 46 + r() * 26 - q * 10, k: r()}); } return o.sort((a, b) => b.y - a.y); };
const Sheep: React.FC<{seed: number; t: number; ph: number; bow: number}> = ({seed, t, ph, bow}) => {
  const P = React.useMemo(() => puffs(seed), [seed]), hy = bow * 26 + wave(t, 2, ph) * 8;
  const leg = (x: number, p: number) => Array.from({length: 5}, (_, i) => <circle key={x + '-' + i} cx={x + wave(t, 2, p) * i * 4.5} cy={74 + i * 21} r={23 - i * 2.6} fill={i > 2 ? 'url(#pk)' : 'url(#ps)'} />);
  return <g>{leg(-104, ph)}{leg(-60, ph + 0.5)}{leg(76, ph + 0.5)}{leg(116, ph)}
    {[0, 1, 2].map((i) => <circle key={'t' + i} cx={-186 - i * 16} cy={-14 - i * 14 + wave(t, 3, ph) * i * 4} r={27 - i * 5} fill="url(#ps)" />)}
    {P.map((p, i) => <circle key={i} cx={f1(p.x + wave(t, 1, p.k) * 4)} cy={f1(p.y + wave(t, 2, p.k) * 3)} r={f1(p.r * (1 + 0.05 * wave(t, 1, p.k + 0.3)))} fill={p.y > 34 ? 'url(#ps)' : 'url(#pw)'} />)}
    <g transform={`translate(204 ${-54 + hy}) rotate(${bow * 14 + wave(t, 2, ph) * 4})`}>
      {[[-46, 8, 44], [-20, -14, 42]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="url(#pw)" />)}
      <g transform={`rotate(${20 + wave(t, 3, ph) * 9} -16 -8)`}><ellipse cx={-42} cy={2} rx={34} ry={15} fill="url(#pk)" /></g><path d="M-26 -30C6 -44 40 -26 62 4C76 24 66 42 44 42C14 42 -22 34 -32 6Z" fill="url(#pk)" />{[[-22, -36, 25], [2, -46, 24], [-4, -26, 21], [22, -34, 18]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="url(#pw)" />)}
      <path d="M14 -2q8 8 18 1" stroke="#8a5a7a" strokeWidth={4.5} fill="none" strokeLinecap="round" /><path d="M56 18q6 -2 6 5M44 32q10 4 18 -1" stroke="#8a5a7a" strokeWidth={4} fill="none" strokeLinecap="round" />
    </g></g>;
};
const Dome: React.FC<{x: number; y: number; r: number; c: string; l: string}> = ({x, y, r, c, l}) => <g transform={`translate(${x} ${y}) scale(${r})`}><path d="M-.92 0C-1.12 -.5 -.7 -.86 -.3 -1.06C-.12 -1.16 -.04 -1.26 0 -1.42C.04 -1.26 .12 -1.16 .3 -1.06C.7 -.86 1.12 -.5 .92 0Z" fill={c} /><path d="M-.74 -.1C-.86 -.5 -.5 -.8 -.2 -.98C-.44 -.66 -.52 -.4 -.48 -.1Z" fill={l} opacity={0.7} /><rect x={-0.98} y={-0.02} width={1.96} height={0.14} rx={0.05} fill={l} /><path d="M0 -1.4V-1.78" stroke={l} strokeWidth={0.05} /><path d="M.02 -2.04A.15 .15 0 1 0 .13 -1.8A.12 .12 0 1 1 .02 -2.04Z" fill={l} /></g>;
const Min: React.FC<{x: number; y: number; s: number; c: string; l: string; d: string}> = ({x, y, s, c, l, d}) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-22 0L-18 -300H18L22 0Z" fill={c} /><path d="M4 0L4 -300H18L22 0Z" fill={d} opacity={0.5} /><path d="M-34 -300H34L26 -278H-26Z" fill={l} /><rect x={-15} y={-372} width={30} height={72} fill={c} />{[-9, 3].map((q) => <path key={q} d={`M${q} -308V-350q3 -9 6 0V-308Z`} fill={d} />)}<path d="M-22 -372H22L14 -392Q18 -424 0 -450Q-18 -424 -14 -392Z" fill={l} /><path d="M0 -450V-478" stroke={l} strokeWidth={4} /></g>;
export const K048SheepClouds: React.FC = () => {
  const t = useT(), F = [{y: 300, s: 1.18, o: 0.02, z: 1, b: 0.7}, {y: 210, s: 0.72, o: 0.36, z: 1, b: 0}, {y: 330, s: 0.94, o: 0.68, z: 1, b: 1.3}];
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fd3e6" /><stop offset=".55" stopColor="#d8eef0" /><stop offset=".8" stopColor="#ffe0cf" /><stop offset="1" stopColor="#ffc4ae" /></linearGradient>
          <radialGradient id="pw" cx=".38" cy=".3" r=".8"><stop offset="0" stopColor="#ffffff" /><stop offset=".6" stopColor="#fffaf6" /><stop offset="1" stopColor="#f6dcd8" /></radialGradient><radialGradient id="ps" cx=".4" cy=".25" r=".85"><stop offset="0" stopColor="#fff6f0" /><stop offset=".6" stopColor="#f7ddda" /><stop offset="1" stopColor="#dcb9cc" /></radialGradient><radialGradient id="pk" cx=".4" cy=".3" r=".9"><stop offset="0" stopColor="#f7c6cf" /><stop offset="1" stopColor="#c98fb0" /></radialGradient><radialGradient id="sn"><stop offset="0" stopColor="#fffbe6" /><stop offset=".22" stopColor="#fff1bf" /><stop offset=".25" stopColor="#ffe9b0" stopOpacity=".6" /><stop offset="1" stopColor="#ffe0b0" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#sk)" /><circle cx={1540} cy={640} r={520 + 14 * wave(t, 1)} fill="url(#sn)" />
        {Array.from({length: 7}, (_, i) => { const x = ((i * 0.151 + t) % 1) * 2700 - 400; return <path key={i} d={`M${x} ${90 + i * 74}q100 -16 210 0t230 4q-220 18 -440 -4Z`} fill="#fff" opacity={0.5} />; })}
        {F.map((f, i) => { const x = ((f.o + t * f.z) % 1) * (W + 760) - 380; return <g key={i} transform={`translate(${f1(x)} ${f1(f.y + wave(t, 2, i * 0.3) * 12)}) scale(${f.s})`}><Sheep seed={i + 3} t={t} ph={i * 0.31} bow={f.b} /></g>; })}
        {/* kota kubah */}
        <g opacity={0.75}><path d="M0 860H1920V1080H0Z" fill="#c9b6da" />{[[120, 0.62], [560, 0.8], [1330, 0.7], [1800, 0.76]].map(([x, s], i) => <Min key={i} x={x} y={880} s={s} c="#d8c6e4" l="#f0dcec" d="#b9a2cc" />)}{[[330, 870, 88], [760, 870, 70], [1180, 870, 78], [1600, 870, 96]].map(([x, y, r], i) => <g key={i}><rect x={x - r * 1.2} y={y} width={r * 2.4} height={120} fill="#d8c6e4" /><Dome x={x} y={y} r={r} c="#b9a2cc" l="#e9d6ea" /></g>)}</g>
        <Min x={250} y={1080} s={1.15} c="#fff0e6" l="#4fa8a4" d="#e3b9ae" /><Min x={1650} y={1080} s={1.24} c="#fff0e6" l="#4fa8a4" d="#e3b9ae" />
        <rect x={560} y={890} width={800} height={190} fill="#fff0e6" /><rect x={960} y={890} width={400} height={190} fill="#f3cfc0" opacity={0.6} /><Dome x={960} y={890} r={190} c="#4fa8a4" l="#a9e0d4" />{[620, 1300].map((x) => <Dome key={x} x={x} y={896} r={70} c="#5fb8b0" l="#a9e0d4" />)}
        {Array.from({length: 9}, (_, i) => { const x = 596 + i * 82, m = i === 4; return <path key={i} d={`M${x} 1080V${m ? 960 : 990}Q${x} ${m ? 926 : 962} ${x + 36} ${m ? 910 : 946}Q${x + 72} ${m ? 926 : 962} ${x + 72} ${m ? 960 : 990}V1080Z`} fill={m ? '#d98f8a' : '#e3b0a4'} />; })}<path d="M560 890H1360" stroke="#fff" strokeWidth={10} />
        {Array.from({length: 12}, (_, i) => { const u = (t * 2 + i * 0.083) % 1, a = u * TAU + i * 0.3, R = 330 + (i % 3) * 40, x = 960 + Math.cos(a) * R, y = 620 + Math.sin(a) * 70 + (i % 4) * 14, f = wave(t, 14, i * 0.17) * 13, s = 0.7 + 0.35 * Math.sin(a); return <path key={i} d={`M${f1(x - 26 * s)} ${f1(y - f * s)}Q${f1(x - 8 * s)} ${f1(y - 10 * s)} ${f1(x)} ${f1(y)}Q${f1(x + 8 * s)} ${f1(y - 10 * s)} ${f1(x + 26 * s)} ${f1(y - f * s)}Q${f1(x + 8 * s)} ${f1(y)} ${f1(x)} ${f1(y + 7 * s)}Q${f1(x - 8 * s)} ${f1(y)} ${f1(x - 26 * s)} ${f1(y - f * s)}Z`} fill="#ffffff" stroke="#c98fb0" strokeWidth={1} />; })}
      </svg>
    </AbsoluteFill>
  );
};
