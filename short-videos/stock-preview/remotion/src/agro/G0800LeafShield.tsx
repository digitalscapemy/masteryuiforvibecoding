import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const pa = (p: number[][], z = 'Z') => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + z;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Hologram: kubah heksagon berbidai di hadapan daun; patogen datang, terkena (heksagon menyala), melantun keluar. */
const r = mulberry32(100), HX: [number, number, number][] = []; for (let j = -7; j <= 7; j++) for (let i = -8; i <= 8; i++) { const x = (i + (j % 2 ? 0.5 : 0)) * 82, y = j * 71, q = Math.hypot(x, y); if (q < 440) HX.push([x, y, q]); } const PG = R(16, (i) => ({a: i / 16 * TAU + (r() - 0.5) * 0.3, p: (i * 0.618) % 1, b: (r() - 0.5) * 1.3, k: i % 3, s: 0.75 + r() * 0.5}));
export const G0800LeafShield: React.FC = () => {
  const t = useT();
  const CX = 960, CY = 540, RS = 440, bu = (x: number, y: number) => { const q = Math.hypot(x, y) / RS, k = q > 0 ? Math.sin(Math.min(1, q) * Math.PI / 2) / Math.max(0.001, q) * 0.64 + 0.36 * 1 : 1; return [x * k * 0.98, y * k * 0.98]; };
  const hit = PG.map((p) => { const u = fr(t * 2 + p.p), d = u - 0.45; return {x: Math.cos(p.a) * RS * 0.97, y: Math.sin(p.a) * RS * 0.97, e: d > 0 ? Math.exp(-d * 9) : 0, d: Math.max(0, d)}; });
  const Pa = ({k}: {k: number}) => k === 0 ? <g><circle r={26} fill="#ff4f6a" />{R(9, (i) => <g key={i} transform={`rotate(${i * 40})`}><path d="M0 -24V-40" stroke="#ff4f6a" strokeWidth={6} /><circle cy={-43} r={6} fill="#ffb0bc" /></g>)}<circle cx={-8} cy={-8} r={8} fill="#ffb0bc" opacity={0.8} /></g> : k === 1 ? <g><rect x={-36} y={-17} width={72} height={34} rx={17} fill="#b06bff" /><path d="M-22 -7H14" stroke="#ecd6ff" strokeWidth={7} strokeLinecap="round" />{[-20, 0, 20].map((x) => <path key={x} d={`M${x} 17q4 ${9} -2 17M${x} -17q-4 -9 2 -17`} stroke="#b06bff" strokeWidth={4} fill="none" />)}</g> : <g><path d="M0 -36C20 -14 28 2 28 14A28 26 0 0 1 -28 14C-28 2 -20 -14 0 -36Z" fill="#ffa53c" /><circle cx={-8} cy={10} r={7} fill="#ffe3b0" /><circle cx={11} cy={17} r={5} fill="#ffe3b0" /></g>;
  return (
    <Sv bg="#031a22">
      <defs><G id="b" r c={['#0f5a62', '#062c38 1 .5', '#020e16']} u="0.5 0.5 0.7" /><G id="lf" c={['#a9f57a', '#3fbf5f 1 .5', '#128a52']} /><G id="do" r c={['#5af0ff 0', '#5af0ff .05 .7', '#5af0ff .4 .97', '#5af0ff 0']} /><G id="g" r c={['#7affb0 .55', '#7affb0 0']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />{R(70, (i) => <circle key={i} cx={(i * 337) % W} cy={(i * 191) % H} r={1.5 + (i % 3)} fill="#8ff0ff" opacity={0.2 + 0.35 * wave(t, 2, i * 0.17)} />)}
      {[520, 566].map((q, i) => <circle key={q} cx={CX} cy={CY} r={q} fill="none" stroke="#5af0ff" strokeWidth={4} pathLength={360} strokeDasharray={i ? '3 9' : '40 20 10 20'} strokeDashoffset={(i ? 1 : -1) * t * (i ? 72 : 90)} opacity={0.45} />)}
      <g transform={`translate(${CX} ${CY})`}>
        <circle r={330} fill="url(#g)" opacity={0.7 + 0.3 * wave(t, 2)} />
        <g transform={`rotate(${24 + 3 * wave(t, 1)}) scale(${1 + 0.015 * wave(t, 2)})`}><path d="M0 250Q-6 300 20 350" stroke="#3fbf5f" strokeWidth={19} fill="none" strokeLinecap="round" /><path d="M0 -290C150 -210 210 -60 180 80C160 180 80 236 0 262C-80 236 -160 180 -180 80C-210 -60 -150 -210 0 -290Z" fill="url(#lf)" /><path d="M0 -290C150 -210 210 -60 180 80C160 180 80 236 0 262Z" fill="#fff" opacity={0.1} /><path d="M0 -270V260" stroke="#e6ffd0" strokeWidth={10} strokeLinecap="round" />{R(6, (i) => <path key={i} d={`M0 ${-150 + i * 68}Q${80} ${-180 + i * 68} ${150 - Math.abs(i - 2.6) * 15} ${-230 + i * 68}M0 ${-150 + i * 68}Q${-80} ${-180 + i * 68} ${-150 + Math.abs(i - 2.6) * 15} ${-230 + i * 68}`} stroke="#e6ffd0" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8} />)}<path d="M0 -270V260" stroke="#fff" strokeWidth={7} strokeDasharray="15 91" strokeDashoffset={t * 106 * 5} strokeLinecap="round" /></g>
        <circle r={RS + 12} fill="url(#do)" />
        {HX.map(([x, y, q], i) => { let g = 0.1 + 0.16 * Math.max(0, Math.sin(TAU * (2 * t - q / 440))) ** 4 + 0.16 * (q / 440) ** 3; for (const h of hit) { if (h.e > 0.02) { const d = Math.hypot(x - h.x, y - h.y), wv2 = Math.exp(-(((d - h.d * 760) / 60) ** 2)); g += h.e * (0.9 * Math.exp(-((d / 90) ** 2)) + 0.8 * wv2); } } const P = R(6, (k) => { const a = k * 1.0472 + 0.5236; return bu(x + Math.cos(a) * 44, y + Math.sin(a) * 44); }); return <path key={i} d={pa(P)} fill="#5af0ff" fillOpacity={Math.min(0.75, g * 0.6)} stroke={g > 0.6 ? '#ffffff' : '#7af5ff'} strokeWidth={3} strokeOpacity={Math.min(1, 0.22 + g)} />; })}
        <path d="M-330 -240A410 410 0 0 1 -90 -400" stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" opacity={0.6} />
        {/* patogen */}
        {PG.map((p, i) => { const u = fr(t * 2 + p.p), hx = Math.cos(p.a) * (RS + 50), hy = Math.sin(p.a) * (RS + 50); let x = 0, y = 0; if (u < 0.45) { const v = 1 - u / 0.45; x = hx + Math.cos(p.a + p.b * 0.5) * 660 * v; y = hy + Math.sin(p.a + p.b * 0.5) * 660 * v; } else { const v = (u - 0.45) / 0.55; x = hx + Math.cos(p.a - p.b * 0.5) * 760 * v ** 0.85; y = hy + Math.sin(p.a - p.b * 0.5) * 760 * v ** 0.85; } const sq = u > 0.43 && u < 0.5 ? hp((u - 0.43) / 0.07) : 0; return <g key={i} transform={`translate(${x} ${y}) rotate(${p.a * 57.3}) scale(${p.s * (1 - 0.35 * sq)} ${p.s * (1 + 0.25 * sq)}) rotate(${u * 360 * (i % 2 ? 1 : -1)})`} opacity={Math.min(1, u * 10, (1 - u) * 6)}><Pa k={p.k} /></g>; })}
        {hit.map((h, i) => h.e > 0.05 && R(6, (k) => { const a = PG[i].a + (k - 2.5) * 0.4, d = 20 + 190 * h.d; return <circle key={`${i}${k}`} cx={h.x + Math.cos(a) * d} cy={h.y + Math.sin(a) * d} r={7 * h.e} fill="#dffcff" />; }))}
      </g>
    </Sv>
  );
};
