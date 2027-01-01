import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const pa = (p: number[][], z = 'Z') => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + z;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Isometrik: tiga saluran selari x empat aras; air deras turun aras, trout melawan arus. */
const P = (x: number, y: number, z: number) => [1090 + (x - y) * 0.7, 235 + (x + y) * 0.37 - z * 0.9], q = (a: number[][]) => pa(a.map((v) => P(v[0], v[1], v[2])));
const LV = [0, 1, 2, 3].map((i) => ({x0: -60 + i * 250, x1: 180 + i * 250, z: 90 - i * 62})), LN = [0, 1, 2].map((j) => ({y0: 30 + j * 190, y1: 180 + j * 190})), r = mulberry32(13), FS = R(60, () => ({l: Math.floor(r() * 4), n: Math.floor(r() * 3), x: 0.12 + r() * 0.76, y: 0.14 + r() * 0.72, p: r(), s: 0.75 + r() * 0.4, c: r()}));
export const G0713TroutRaceway: React.FC = () => {
  const t = useT();
  return (
    <Sv bg="#d9eec2">
      <defs><G id="b" r c={['#f7fbe6', '#d3eab6', '#93c47c']} u="0.35 0.3 1" /></defs>
      <rect width={W} height={H} fill="url(#b)" />
      <path d={q([[-180, -110, 60], [1040, -110, -140], [1040, 700, -140], [-180, 700, 60]])} fill="#8fc65f" /><path d={q([[-180, 700, 60], [1040, 700, -140], [1040, 700, -190], [-180, 700, 0]])} fill="#8a6a3c" /><path d={q([[1040, -110, -140], [1040, 700, -140], [1040, 700, -190], [1040, -110, -190]])} fill="#6f5430" />
      {LV.map((v, i) => <g key={i}>
        <path d={q([[v.x0 - 10, 610, v.z + 24], [v.x1 + 10, 610, v.z + 24], [v.x1 + 10, 610, v.z - 90], [v.x0 - 10, 610, v.z - 60]])} fill="#aab3b6" /><path d={q([[v.x0 - 10, 10, v.z + 24], [v.x1 + 10, 10, v.z + 24], [v.x1 + 10, 610, v.z + 24], [v.x0 - 10, 610, v.z + 24]])} fill="#e9edec" />
        {LN.map((n, j) => <g key={j}><path d={q([[v.x0 + 8, n.y0 + 8, v.z + 24], [v.x1 - 8, n.y0 + 8, v.z + 24], [v.x1 - 8, n.y1 - 8, v.z + 24], [v.x0 + 8, n.y1 - 8, v.z + 24]])} fill="#8f9a9c" /><path d={q([[v.x0 + 8, n.y0 + 8, v.z], [v.x1 - 8, n.y0 + 8, v.z], [v.x1 - 8, n.y1 - 8, v.z], [v.x0 + 8, n.y1 - 8, v.z]])} fill="#2f93b8" transform="translate(0 -3)" />
          {R(6, (k) => { const y = n.y0 + 24 + k * 20, a = P(v.x0 + 14, y, v.z + 2), b = P(v.x1 - 14, y, v.z + 2); return <path key={k} d={`M${a}L${b}`} stroke={k % 2 ? '#8fd8ee' : '#5fbbd8'} strokeWidth={4} strokeDasharray={`${24 + (k % 3) * 10} ${40 - (k % 3) * 10}`} strokeDashoffset={-t * 64 * (6 + (k % 3))} strokeLinecap="round" opacity={0.8} />; })}</g>)}</g>)}
      {/* trout */}
      {FS.map((f, i) => { const v = LV[f.l], n = LN[f.n], x = mix(v.x0 + 30, v.x1 - 30, f.x) + 12 * wave(t, 2, f.p), y = mix(n.y0 + 20, n.y1 - 20, f.y) + 5 * wave(t, 1, f.p + 0.3), p = P(x, y, v.z + 3), w = Math.sin(TAU * (t * 14 + f.p)); return <g key={i} transform={`translate(${p[0]} ${p[1]}) rotate(${207.7 + 3 * w}) scale(${f.s})`}><ellipse cx={-4} cy={-10} rx={27} ry={8} fill="#0f4f6b" opacity={0.3} /><path d={`M-22 0L-40 ${-9 + 7 * w}L-35 ${5 * w}L-40 ${9 + 7 * w}Z`} fill="#8a7f5c" /><path d="M-26 0Q0 -14 28 0Q0 14 -26 0Z" fill={f.c > 0.5 ? '#b5a878' : '#9a9f86'} /><path d="M-22 0H24" stroke="#f0837a" strokeWidth={5} strokeLinecap="round" /><circle cx={-4} cy={-5} r={1.8} fill="#3a3a2c" /><circle cx={6} cy={5} r={1.8} fill="#3a3a2c" /><circle cx={-12} cy={4} r={1.8} fill="#3a3a2c" /></g>; })}
      {/* air terjun antara aras */}
      {LV.map((v, i) => LN.map((n, j) => { const z1 = i < 3 ? LV[i + 1].z : v.z - 80; return <g key={`${i}${j}`}><path d={q([[v.x1 - 8, n.y0 + 34, v.z + 4], [v.x1 + 14, n.y0 + 34, v.z + 2], [v.x1 + 14, n.y1 - 34, v.z + 2], [v.x1 - 8, n.y1 - 34, v.z + 4]])} fill="#8fd8ee" />{R(8, (k) => { const y = n.y0 + 40 + k * 10, a = P(v.x1 + 12, y, v.z + 2), b = P(v.x1 + 22, y, z1 + 2); return <path key={k} d={`M${a}Q${b[0]} ${a[1] + 6} ${b[0]} ${b[1]}`} stroke={k % 2 ? '#ffffff' : '#bfeaf5'} strokeWidth={9} strokeDasharray="17 8" strokeDashoffset={-t * 25 * (11 + (k % 3))} strokeLinecap="round" fill="none" />; })}{R(7, (k) => { const u = fr(t * 4 + k * 0.381 + j * 0.2), p = P(v.x1 + 26 + 16 * u, n.y0 + 40 + k * 12, z1 + 4); return <circle key={k} cx={p[0]} cy={p[1] - 7 * hp(u)} r={9 * hp(u) + 2} fill="#fff" opacity={0.9} />; })}</g>; }))}
      {/* sungai keluar */}
      <path d={q([[944, 40, -190], [1040, 40, -140], [1040, 580, -140], [944, 580, -190]].map((v, i) => i % 3 === 0 ? [v[0], v[1], -96 - 4] : [v[0], v[1], -139]))} fill="#2f93b8" />{R(8, (k) => <path key={k} d={`M${P(950, 70 + k * 66, -104)}L${P(1036, 70 + k * 66, -138)}`} stroke="#bfeaf5" strokeWidth={5} strokeDasharray="20 22" strokeDashoffset={-t * 42 * 7} strokeLinecap="round" />)}
      {/* pokok pain + rumah kecil */}
      {[[-120, -60, 1], [20, -80, 1.1], [200, -70, 0.9], [420, -80, 1.1], [640, -70, 1], [860, -80, 1.15], [-130, 660, 1], [90, 670, 0.9], [330, 665, 1.1], [620, 670, 0.9], [880, 665, 1.1]].map(([x, y, s], i) => { const p = P(x, y, 60 - ((x + 180) / 1220) * 200); return <g key={i} transform={`translate(${p[0]} ${p[1]}) scale(${s}) rotate(${1.6 * wave(t, 1, i * 0.1)})`}><ellipse cx={14} cy={4} rx={40} ry={12} fill="#4f7f3a" opacity={0.4} /><rect x={-7} y={-20} width={14} height={24} fill="#7a5230" /><path d="M0 -128L40 -50H-40ZM0 -96L48 -14H-48Z" fill="#3f8a4c" /><path d="M0 -128L40 -50H6ZM0 -96L48 -14H8Z" fill="#2c6b3c" /></g>; })}
    </Sv>
  );
};
