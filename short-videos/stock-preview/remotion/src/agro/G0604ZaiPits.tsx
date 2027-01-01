import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Gouache dari atas: gelombang hujan melalui grid lubang zai; air naik, tunas membesar, kemudian surut. */
const r = mulberry32(21);
const PT = R(38, (i) => { const c = i % 8, w = Math.floor(i / 8); return {x: 150 + c * 250 + (w % 2) * 125 + (r() - 0.5) * 26, y: 120 + w * 215 + (r() - 0.5) * 22, a: r() * 360, s: 0.9 + r() * 0.2}; }).filter((p) => !(p.x > 1300 && p.y < 420) && p.x < 1990);
const CR = R(54, () => { let x = r() * W, y = r() * H, a = r() * TAU, d = `M${x.toFixed(0)} ${y.toFixed(0)}`; for (let i = 0; i < 5; i++) { a += (r() - 0.5) * 1.5; x += Math.cos(a) * 42; y += Math.sin(a) * 42; d += `L${x.toFixed(0)} ${y.toFixed(0)}`; } return d; });
const DB = R(170, () => ({x: r() * W, y: r() * H, a: 20 + r() * 70, b: 6 + r() * 14, k: r() * 40 - 20, c: ['#e0a765', '#c9824a', '#edbd80', '#b86f3d'][Math.floor(r() * 4)]}));
const RN = R(90, () => ({x: r() * W, y: r() * H, p: r(), k: 3 + Math.floor(r() * 3)}));
export const G0604ZaiPits: React.FC = () => {
  const t = useT();
  return (
    <Sv bg="#d39556">
      <defs><G id="b" r c={['#e6b071', '#cf8d4f', '#ac6837']} u="0.7 0.2 1" /><G id="wt" r c={['#7fd3e3', '#2f8fb0', '#1c5f82']} u="0.4 0.35 0.7" /></defs>
      <rect width={W} height={H} fill="url(#b)" />
      {DB.map((d, i) => <ellipse key={i} cx={d.x} cy={d.y} rx={d.a} ry={d.b} fill={d.c} opacity={0.34} transform={`rotate(${d.k} ${d.x} ${d.y})`} />)}
      {CR.map((d, i) => <path key={i} d={d} fill="none" stroke="#8a4f28" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" opacity={0.5} />)}
      {PT.map((p, i) => {
        const u = fr(t - p.x / 3400 - p.y / 5200), w = ss(0.05, 0.3, u) * (1 - ss(0.66, 0.95, u)), g = ss(0.22, 0.55, u) * (1 - ss(0.86, 1, u));
        return <g key={i} transform={`translate(${p.x} ${p.y}) scale(${p.s})`}>
          <ellipse cx={8} cy={12} rx={94} ry={90} fill="#7c4522" opacity={0.35} />
          {R(13, (k) => <ellipse key={k} cx={Math.cos((k / 13) * TAU) * 78} cy={Math.sin((k / 13) * TAU) * 74} rx={25} ry={19} fill={k % 3 ? '#b56d3b' : '#d99a5c'} transform={`rotate(${p.a + k * 27.7} 0 0)`} />)}
          <circle r={66} fill="#7a4526" /><circle r={58} fill="#56301c" /><path d="M-46 -34A58 58 0 0 1 46 -34A66 60 0 0 0 -46 -34Z" fill="#2f190e" />
          {R(7, (k) => <circle key={k} cx={Math.cos(k * 2.4) * (12 + k * 6)} cy={Math.sin(k * 2.4) * (12 + k * 6)} r={4 + (k % 3) * 2} fill="#8a5a34" />)}
          <circle r={54 * Math.sqrt(w)} fill="url(#wt)" opacity={0.94} /><circle r={54 * Math.sqrt(w)} fill="none" stroke="#d8f6fb" strokeWidth={4} opacity={0.6 * w} /><path d={`M${-30 * w} ${-22 * w}Q${-6 * w} ${-42 * w} ${22 * w} ${-32 * w}`} stroke="#fff" strokeWidth={6 * w} strokeLinecap="round" fill="none" opacity={0.8} />
          <g transform={`rotate(${p.a})`}>{R(9, (k) => <g key={k} transform={`rotate(${k * 40 + 5 * wave(t, 2, p.a / 360 + k * 0.1)}) scale(${g} ${g * (0.84 + (k % 3) * 0.12)})`}><path d="M0 0C-13 -24 -12 -62 3 -98C15 -62 13 -24 0 0Z" fill={['#4f9a3b', '#86c24a', '#2f7a35'][k % 3]} /><path d="M1 -10Q-1 -50 3 -88" stroke="#d3ef8a" strokeWidth={2.6} fill="none" opacity={0.7} /></g>)}<circle r={9 * g} fill="#b5dd63" /></g>
        </g>; })}
      {/* titis hujan: riak bulat ikut gelombang hujan */}
      {RN.map((d, i) => { const e = fr(t - d.x / 3400 - d.y / 5200), on = ss(0, 0.08, e) * (1 - ss(0.25, 0.42, e)), u = fr(t * d.k * 3 + d.p); return <g key={i} opacity={on}><path d={`M${d.x + 20 * (1 - u)} ${d.y - 90 * (1 - u)}l7 -30`} stroke="#d6f3fa" strokeWidth={5} strokeLinecap="round" opacity={u < 0.7 ? 0.9 : 0} /><circle cx={d.x} cy={d.y} r={Math.max(0, u - 0.6) * 62} fill="none" stroke="#e8fbff" strokeWidth={4} opacity={u > 0.6 ? (1 - u) * 2.2 : 0} /></g>; })}
    </Sv>
  );
};
