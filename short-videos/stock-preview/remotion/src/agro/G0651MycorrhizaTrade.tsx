import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const pa = (p: number[][], z = 'Z') => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + z;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Permata bercahaya: benang hifa membalut akar; manik ambar keluar, manik zamrud masuk. */
const r = mulberry32(11), RX = (u: number) => 1280 + 90 * Math.sin(u * 2.4 + 0.3) - 60 * u, RY = (u: number) => -60 + u * 900;
const HY = R(34, (i) => { const u = 0.12 + (i / 34) * 0.84, s = i % 2 ? 1 : -1, x = RX(u) + s * 74, y = RY(u), L = 260 + r() * 520, b = (r() - 0.3) * 300; return {u, s, d: `M${x} ${y}C${x + s * L * 0.3} ${y - 30 + r() * 60} ${x + s * L * 0.6} ${y + b} ${x + s * L} ${y + b * 1.2 + 40}`, e: [x + s * L, y + b * 1.2 + 40], k: 2 + Math.floor(r() * 2), p: r(), br: r()}; });
const GR = R(46, () => ({x: r() * W, y: r() * H, s: 26 + r() * 70, n: 5 + Math.floor(r() * 3), a: r() * 6, c: r()}));
export const G0651MycorrhizaTrade: React.FC = () => {
  const t = useT();
  return (
    <Sv bg="#0c0f1e">
      <defs><G id="b" r c={['#173a3a', '#10202c', '#080a14']} u="0.66 0.45 0.8" /><G id="rt" h c={['#8a5f2c', '#f3d08a 1 .3', '#ffe9b8 1 .45', '#c98f46 1 .75', '#6b431c']} /><G id="am" r c={['#fff6d6', '#ffb52e', '#b35f08']} u="0.35 0.3 0.8" /><G id="em" r c={['#e6fff0', '#2fd98a', '#067a50']} u="0.35 0.3 0.8" /><G id="ga" r c={['#ffb52e .5', '#ffb52e 0']} /><G id="ge" r c={['#2fd98a .5', '#2fd98a 0']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />
      {GR.map((g, i) => <path key={i} d={pa(R(g.n, (k) => [g.x + Math.cos(g.a + (k / g.n) * TAU) * g.s, g.y + Math.sin(g.a + (k / g.n) * TAU) * g.s * 0.8]))} fill={g.c > 0.6 ? '#2c2540' : g.c > 0.3 ? '#1f2c3a' : '#3a2a24'} stroke="#4f5f78" strokeWidth={2} strokeOpacity={0.35} strokeLinejoin="round" />)}
      {HY.map((h, i) => <g key={i} fill="none" strokeLinecap="round"><path d={h.d} stroke="#1f9a78" strokeWidth={17} opacity={0.16 + 0.06 * wave(t, 2, h.p)} /><path d={h.d} stroke="#8fe8cf" strokeWidth={5.5} /><path d={h.d} stroke="#ffffff" strokeWidth={1.8} opacity={0.7} /><path d={`M${h.e}q${h.s * 40} ${-50 * h.br - 20} ${h.s * 90} ${-40}M${h.e}q${h.s * 30} ${40} ${h.s * 70} ${60 + 40 * h.br}`} stroke="#5fc9b0" strokeWidth={3.5} /></g>)}
      {/* akar */}
      {(() => { const L = [...R(29, (i) => i / 30), 0.962, 0.975, 0.987, 0.995, 1], w = (u: number) => 78 * (u > 0.86 ? Math.sqrt(Math.max(0, 1 - ((u - 0.86) / 0.14) ** 2)) : 1), d = pa([...L.map((u) => [RX(u) - w(u), RY(u)]), ...[...L].reverse().map((u) => [RX(u) + w(u), RY(u)])]); return <g><path d={d} fill="#000" opacity={0.4} transform="translate(14 16)" /><path d={d} fill="url(#rt)" /><clipPath id="rc"><path d={d} /></clipPath><g clipPath="url(#rc)">{R(26, (j) => R(5, (i) => <rect key={`${j}${i}`} x={RX(j / 26) - 80 + i * 33 + (j % 2) * 14} y={RY(j / 26)} width={29} height={31} rx={10} fill="#fff3cf" opacity={0.1 + 0.16 * Math.max(0, wave(t, 2, j / 13 + i * 0.1))} stroke="#8a5f2c" strokeWidth={2} />))}<path d={pa(L.map((u) => [RX(u), RY(u)]), '')} stroke="#ffb52e" strokeWidth={26} fill="none" opacity={0.28} /><path d={pa(L.map((u) => [RX(u), RY(u)]), '')} stroke="#fff1c0" strokeWidth={9} fill="none" strokeDasharray="20 40" strokeDashoffset={-t * 60 * 6} strokeLinecap="round" /></g></g>; })()}
      {/* sarung hifa */}
      {R(22, (i) => { const u = 0.1 + i * 0.036, y = RY(u); return <path key={i} d={`M${RX(u) - 84} ${y + (i % 2 ? 16 : -12)}Q${RX(u)} ${y + (i % 2 ? -26 : 34)} ${RX(u) + 84} ${y + (i % 2 ? 10 : -14)}`} stroke="#9ff0d6" strokeWidth={5} fill="none" opacity={0.75} strokeLinecap="round" />; })}
      {/* manik: kira titik pada bezier */}
      {HY.map((h, i) => { const n = h.d.match(/-?[\d.]+/g)!.map(Number), at = (q: number) => { const m = 1 - q; return [0, 1].map((o) => m * m * m * n[o] + 3 * m * m * q * n[2 + o] + 3 * m * q * q * n[4 + o] + q * q * q * n[6 + o]); }; return R(3, (k) => { const u = fr(t * h.k + h.p + k / 3), a = at(u), b = at(1 - u), o = Math.min(1, hp(u) * 4); return <g key={`${i}${k}`} opacity={o}><circle cx={a[0]} cy={a[1]} r={22} fill="url(#ga)" /><circle cx={a[0]} cy={a[1]} r={9} fill="url(#am)" />{k < 2 && <g><circle cx={b[0]} cy={b[1] + 3} r={22} fill="url(#ge)" /><path d={`M${b[0]} ${b[1] - 9}L${b[0] + 9} ${b[1] + 1}L${b[0]} ${b[1] + 13}L${b[0] - 9} ${b[1] + 1}Z`} fill="url(#em)" /></g>}</g>; }); })}
    </Sv>
  );
};
