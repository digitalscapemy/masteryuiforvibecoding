import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const pa = (p: number[][], z = 'Z') => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + z;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Chiaroscuro: tirai akar dari bumbung gua, titis jatuh membentuk riak, debu dalam sinar. */
const r = mulberry32(91), CY = (x: number) => 190 + 70 * Math.sin(x / 260 + 1) + 36 * Math.sin(x / 83) + 210 * Math.exp(-(((x - 120) / 260) ** 2)) + 170 * Math.exp(-(((x - 1880) / 220) ** 2));
const RT = R(54, (i) => { const x = 760 + i * 15 + (r() - 0.5) * 18, L = 180 + 400 * Math.exp(-(((x - 1180) / 250) ** 2)) * (0.6 + r() * 0.6); return {x, L, w: 3 + r() * 9, b: (r() - 0.5) * 90, p: r(), z: r()}; }).sort((a, b) => a.z - b.z), DU = R(120, () => ({x: r(), p: r(), s: 1.5 + r() * 4, k: 1 + Math.floor(r() * 2)}));
export const G0691CaveRoots: React.FC = () => {
  const t = useT();
  const sh = 0.85 + 0.15 * wave(t, 1), PY = 830;
  return (
    <Sv bg="#04080f">
      <defs><G id="b" r c={['#2f5470', '#12283c', '#050b15']} u="0.62 0.42 0.7" /><G id="bm" c={['#ffe9a8 .85', '#ffcf73 .38 .55', '#ffcf73 .06']} /><G id="wa" c={['#1f6f94', '#0c3250 1 .45', '#040f1e']} /><G id="rk" c={['#0a1018', '#1a2530 1 .7', '#33424e']} /><G id="gl" r c={['#ffe9a8 .75', '#ffcf73 0']} /><G id="rt" h c={['#3a2414', '#c98f4c 1 .35', '#f2c987 1 .5', '#4a2e18']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />
      {R(9, (i) => <path key={i} d={pa([[i * 240 - 120, 860], [i * 240 - 40, 560 + (i % 3) * 70], [i * 240 + 60, 620 + (i % 2) * 60], [i * 240 + 180, 860]])} fill={i % 2 ? '#0f2030' : '#132838'} opacity={0.8} />)}
      {/* lubang cahaya + sinar */}
      <ellipse cx={1200} cy={150} rx={170} ry={60} fill="#fff3c8" /><path d="M1060 130H1340L1560 850H860Z" fill="url(#bm)" opacity={sh} />{[[1100, 940, 90], [1200, 1180, 130], [1290, 1420, 70]].map(([a, b, w], i) => <path key={i} d={`M${a} 140h${w * 0.3}L${b + w} 850H${b - w}Z`} fill="#fff3c8" opacity={0.12 + 0.08 * wave(t, 2, i * 0.3)} />)}
      {/* air */}
      <path d={`M-10 ${PY}H1930V1090H-10Z`} fill="url(#wa)" /><ellipse cx={1210} cy={PY + 60} rx={430} ry={70} fill="url(#gl)" opacity={sh} />{R(20, (i) => { const y = PY + 12 + i * 12, w = 380 - i * 9; return <path key={i} d={wl(1210 - w, 1210 + w, 24, (x) => y + 3 * Math.sin(TAU * (x / 190 + (i % 2 ? 2 : -2) * t) + i))} stroke="#ffe3a0" strokeWidth={4} strokeDasharray={`${30 + (i % 4) * 26} ${40 + (i % 3) * 30}`} fill="none" opacity={0.5 * (1 - i / 22)} strokeLinecap="round" />; })}
      {/* akar */}
      {RT.map((q, i) => { const sw = 9 * wave(t, 1, q.p), y0 = q.x > 1050 && q.x < 1350 ? 10 : CY(q.x) - 90, x1 = q.x + q.b * 0.5 + sw, y1 = y0 + q.L + 60, d = `M${q.x - q.w} ${y0}C${q.x - q.w + q.b * 0.5} ${y0 + q.L * 0.35} ${x1 - q.b * 0.5 - q.w * 0.4} ${y0 + q.L * 0.7} ${x1} ${y1}C${x1 - q.b * 0.5 + q.w * 0.6} ${y0 + q.L * 0.7} ${q.x + q.w + q.b * 0.5} ${y0 + q.L * 0.35} ${q.x + q.w} ${y0}Z`, u = fr(t * 2 + q.p), lit = Math.exp(-(((q.x - 1200) / 210) ** 2)); return <g key={i}><path d={d} fill={q.z < 0.4 ? '#2a1a10' : 'url(#rt)'} opacity={q.z < 0.4 ? 1 : 0.55 + 0.45 * lit} />{[0.45, 0.66, 0.84].map((v, k) => <path key={k} d={`M${mix(q.x, x1, v)} ${y0 + q.L * v}q${(k % 2 ? 1 : -1) * 14} 20 ${(k % 2 ? 1 : -1) * 22} ${52}`} stroke={lit > 0.5 ? '#d9a45f' : '#6b4526'} strokeWidth={2.6} fill="none" strokeLinecap="round" />)}
        {i % 3 === 0 && <g><circle cx={x1} cy={y1 + 4} r={6.5 * ss(0, 0.45, u) * (u < 0.48 ? 1 : 0)} fill="#e6f8ff" />{u > 0.48 && u < 0.8 && <path d={`M${x1} ${mix(y1, PY + 20 + (i % 5) * 14, ((u - 0.48) / 0.32) ** 2)}q-6 12 0 16q6 -4 0 -16z`} fill="#e6f8ff" />}{u > 0.78 && [0, 0.5].map((o) => { const v = Math.max(0, (u - 0.78) / 0.22 - o * 0.4); return <ellipse key={o} cx={x1} cy={PY + 34 + (i % 5) * 14} rx={6 + 90 * v} ry={2 + 15 * v} fill="none" stroke="#cfeefa" strokeWidth={4 * (1 - v)} opacity={v > 0 ? 1 - v : 0} />; })}</g>}</g>; })}
      {/* bumbung batu */}
      <path d={wl(-10, 1040, 50, CY) + 'L1060 130Q1200 176 1340 128' + wl(1360, W + 10, 30, CY).replace('M', 'L') + 'V-10H-10Z'} fill="url(#rk)" /><path d={wl(-10, 1040, 50, CY) + 'L1060 130'} stroke="#5f7686" strokeWidth={6} fill="none" opacity={0.7} /><path d={'M1340 128' + wl(1360, W + 10, 30, CY).replace('M', 'L')} stroke="#8a8f84" strokeWidth={6} fill="none" opacity={0.7} />
      {R(26, (i) => { const x = 20 + i * 76, L = 50 + ((i * 53) % 110); return x > 720 && x < 1560 ? null : <g key={i}><path d={`M${x - 24} ${CY(x - 24) - 12}Q${x - 5} ${CY(x) + L * 0.4} ${x} ${CY(x) + L}Q${x + 5} ${CY(x) + L * 0.4} ${x + 24} ${CY(x + 24) - 12}Z`} fill="#1f2c38" /><path d={`M${x + 12} ${CY(x + 12)}Q${x + 4} ${CY(x) + L * 0.4} ${x} ${CY(x) + L}`} stroke={x > 1200 ? '#7f8a88' : '#6f8594'} strokeWidth={4} fill="none" opacity={0.7} /></g>; })}
      {DU.map((d, i) => { const u = fr(t * d.k + d.p), y = 160 + 660 * u, hw = 140 + 210 * u; return <circle key={i} cx={1200 + (d.x * 2 - 1) * hw + 20 * Math.sin(u * 9 + i)} cy={y} r={d.s} fill="#fff3c8" opacity={0.65 * hp(u)} />; })}
      <path d="M-10 1090V900L120 860L260 910L400 1000L520 1090ZM1930 1090V840L1820 820L1690 900L1560 1010L1480 1090Z" fill="#05090f" /><path d="M120 860L260 910L400 1000M1820 820L1690 900L1560 1010" stroke="#33495a" strokeWidth={5} fill="none" />
    </Sv>
  );
};
