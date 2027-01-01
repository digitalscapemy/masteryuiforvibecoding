import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Neon: akar menghantar cincin isyarat; biji menyala, tunas merah jambu menjulur melekat ke akar, kemudian pudar. */
const r = mulberry32(96), RT: [number, number][][] = [[[960, 300], [940, 480], [1000, 640], [960, 900]], [[950, 330], [800, 430], [620, 520], [380, 600]], [[970, 330], [1120, 430], [1300, 500], [1560, 590]], [[940, 420], [840, 600], [720, 740], [560, 900]], [[980, 440], [1090, 610], [1220, 740], [1400, 890]]]; const at = (p: [number, number][], u: number) => { const v = 1 - u; return [0, 1].map((i) => v * v * v * p[0][i] + 3 * v * v * u * p[1][i] + 3 * v * u * u * p[2][i] + u * u * u * p[3][i]); };
const SD = R(17, (i) => { const u = 0.28 + 0.68 * ((i * 0.381) % 1), p = at(RT[i % 5], u), s = i % 2 ? 1 : -1, q = at(RT[i % 5], u + 0.02), l = Math.hypot(q[0] - p[0], q[1] - p[1]), d = 100 + r() * 50; return {p, s: [p[0] - s * (q[1] - p[1]) / l * d, p[1] + s * (q[0] - p[0]) / l * d], k: r() * 0.55, b: (r() - 0.5) * 80}; }).filter((s) => s.s[1] > 370 && s.s[1] < 1030), DU = R(140, () => [r() * W, 330 + r() * 740, r()]);
export const G0796WitchweedRoots: React.FC = () => {
  const t = useT();
  const NG = '#4dff88', NP = '#ff4fc4', pt = (p: [number, number][]) => `M${p[0]}C${p[1]} ${p[2]} ${p[3]}`;
  const Gl = ({d, c, w}: {d: string; c: string; w: number}) => <g fill="none" strokeLinecap="round" strokeLinejoin="round" stroke={c}><path d={d} strokeWidth={w * 5} opacity={0.1} /><path d={d} strokeWidth={w * 2.6} opacity={0.22} /><path d={d} strokeWidth={w} /><path d={d} stroke="#fff" strokeWidth={w * 0.34} opacity={0.85} /></g>;
  return (
    <Sv bg="#0c0716">
      <defs><G id="b" c={['#1a0f33', '#160a26 1 .27', '#0c0716 1 .6', '#07040d']} /><G id="g" r c={['#4dff88 .35', '#4dff88 0']} /><G id="p" r c={['#ff4fc4 .8', '#ff4fc4 0']} /></defs>
      <rect width={W} height={H} fill="url(#b)" /><ellipse cx={960} cy={600} rx={760} ry={460} fill="url(#g)" opacity={0.5} />{DU.map((d, i) => <circle key={i} cx={d[0]} cy={d[1]} r={2 + d[2] * 4} fill={i % 3 ? '#5a3f8a' : '#8f6fd0'} opacity={0.5} />)}
      <Gl d={wl(-10, W + 10, 80, (x) => 306 + 6 * Math.sin(x / 90))} c="#8f5cff" w={6} />
      {/* batang sorgum bawah */}
      {[[-1, 130], [1, 130], [-1, 210], [1, 210]].map(([s, L], i) => <Gl key={i} d={`M960 ${300 - i * 34}Q${960 + s * L * 0.6} ${190 - i * 34} ${960 + s * L + 7 * wave(t, 2, i * 0.2)} ${250 - i * 40}`} c={NG} w={7} />)}<Gl d="M960 306V40" c={NG} w={15} />
      {RT.map((p, i) => <g key={i}><Gl d={pt(p)} c={NG} w={i ? 9 : 12} /><path d={pt(p)} stroke="#fff" strokeWidth={7} pathLength={100} strokeDasharray="3 17" strokeDashoffset={-t * 20 * 4 - i * 4} fill="none" strokeLinecap="round" />{R(9, (k) => { const u = 0.2 + k * 0.085, q = at(p, u), s = k % 2 ? 1 : -1; return <path key={k} d={`M${q[0]} ${q[1]}q${s * 24} ${15} ${s * 46} ${30 + 7 * wave(t, 2, k * 0.2)}`} stroke={NG} strokeWidth={4} fill="none" opacity={0.6} strokeLinecap="round" />; })}</g>)}
      {/* isyarat */}
      {R(10, (i) => { const u = fr(t * 2 + i * 0.381), q = at(RT[i % 5], 0.35 + 0.5 * ((i * 0.618) % 1)); return <circle key={i} cx={q[0]} cy={q[1]} r={15 + 150 * u} fill="none" stroke="#b6ff5a" strokeWidth={5} strokeDasharray="4 17" strokeLinecap="round" opacity={0.75 * (1 - u) * Math.min(1, u * 8)} />; })}
      {SD.map((s, i) => { const u = fr(t + s.k), on = ss(0.12, 0.25, u) * (1 - ss(0.86, 0.98, u)), g = ss(0.25, 0.6, u), at2 = ss(0.58, 0.68, u), fd = 1 - ss(0.86, 0.98, u), m = [(s.s[0] + s.p[0]) / 2 + s.b, (s.s[1] + s.p[1]) / 2 + Math.abs(s.b) * 0.4], d = `M${s.s}Q${m} ${s.p}`; return <g key={i}><circle cx={s.s[0]} cy={s.s[1]} r={56} fill="url(#p)" opacity={0.15 + 0.85 * on} />{g > 0.01 && <g fill="none" strokeLinecap="round" opacity={fd}>{[[24, 0.16], [10, 1], [4, 1]].map(([w, o], k) => <path key={k} d={d} stroke={k === 2 ? '#fff' : NP} strokeWidth={w} opacity={o} pathLength={100} strokeDasharray={`${100 * g} 200`} />)}</g>}<ellipse cx={s.s[0]} cy={s.s[1]} rx={17} ry={12} fill="#2c0f2a" stroke={NP} strokeWidth={5} opacity={0.5 + 0.5 * on} transform={`rotate(${i * 40} ${s.s[0]} ${s.s[1]})`} /><circle cx={s.p[0]} cy={s.p[1]} r={21 * at2} fill={NP} opacity={fd} /><circle cx={s.p[0]} cy={s.p[1]} r={9 * at2} fill="#fff" opacity={fd} />{at2 > 0 && <circle cx={s.p[0]} cy={s.p[1]} r={21 + 60 * ss(0.62, 0.84, u)} fill="none" stroke={NP} strokeWidth={5} opacity={at2 * (1 - ss(0.62, 0.84, u))} />}</g>; })}
    </Sv>
  );
};
