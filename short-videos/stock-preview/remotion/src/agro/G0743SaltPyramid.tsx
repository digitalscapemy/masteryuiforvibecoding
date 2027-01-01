import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const pa = (p: number[][], z = 'Z') => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + z;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Kristal piramid bertangga: susunan bingkai segi empat diprojeksi, berputar 90° (simetri 4), cahaya menaiki tangga. */
const N1 = 13, r = mulberry32(43), SP = R(60, () => [r(), r(), r(), r()]);
export const G0743SaltPyramid: React.FC = () => {
  const t = useT();
  const CX = 1240, CY = 800, U = 1.06, rot = t * Math.PI / 2 * 2, P = (a: number, q: number, z: number) => [CX + Math.cos(a) * q * U * 1.22, CY + Math.sin(a) * q * U * 0.5 - z * U];
  const cor = (q: number, z: number) => R(4, (k) => P(rot + k * Math.PI / 2, q, z)), th = 27;
  const faces: {y: number; n: number; el: React.ReactNode}[] = [];
  R(N1, (n) => { const q = 400 - n * 28.5, z = n * 47, gl = Math.max(0, Math.cos(TAU * (3 * t - n / N1))) ** 4, out = cor(q, z), ot = cor(q, z + 47), inn = cor(q - th, z + 47); R(4, (k) => { const k2 = (k + 1) % 4, mid = rot + (k + 0.5) * Math.PI / 2, fy = Math.sin(mid), li = 0.5 + 0.5 * Math.cos(mid - 2.5); const front = fy > 0; const c = (l: number, s = 62) => `hsl(${342 + 10 * gl},${s}%,${Math.min(98, l + 9 * gl)}%)`; faces.push({y: n * 10 + (front ? 2 : 0), n, el: <g key={`${n}${k}`}>{front && <path d={pa([out[k], out[k2], ot[k2], ot[k]])} fill={c(66 + 24 * li)} fillOpacity={0.88} stroke="#fff" strokeWidth={2.4} />}{!front && <path d={pa([out[k], out[k2], ot[k2], ot[k]])} fill={c(84 + 8 * li, 70)} fillOpacity={0.5} stroke="#fff" strokeWidth={1.6} />}<path d={pa([ot[k], ot[k2], inn[k2], inn[k]])} fill={c(90 + 6 * li, 80)} fillOpacity={0.9} stroke="#fff" strokeWidth={2} />{front && <path d={`M${mix(ot[k][0], ot[k2][0], 0.08)} ${mix(ot[k][1], ot[k2][1], 0.08) + 9}L${mix(ot[k][0], ot[k2][0], 0.5)} ${mix(ot[k][1], ot[k2][1], 0.5) + 9}`} stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.35 + 0.65 * gl} />}</g>}); }); });
  faces.sort((a, b) => a.y - b.y); const tp = cor(400 - N1 * 28.5, N1 * 47);
  return (
    <Sv bg="#fbe9ec">
      <defs><G id="b" c={['#fff7f6', '#fbdfe4 1 .6', '#f2b8c6']} /><G id="g" r c={['#ffffff .95', '#ffd3dd .5 .5', '#ffd3dd 0']} /><G id="w" r c={['#fff .8', '#f2a9bb .5 .7', '#f2a9bb 0']} /></defs>
      <rect width={W} height={H} fill="url(#b)" /><ellipse cx={CX} cy={500} rx={640} ry={520} fill="url(#g)" />
      <ellipse cx={CX} cy={CY + 30} rx={760} ry={230} fill="url(#w)" />{R(5, (i) => { const u = fr(t * 2 + i / 5); return <ellipse key={i} cx={CX} cy={CY + 20} rx={440 + 360 * u} ry={180 + 130 * u} fill="none" stroke="#fff" strokeWidth={6 * (1 - u) + 1} opacity={hp(u) * 0.9} />; })}
      <g opacity={0.22} transform={`translate(0 ${2 * CY + 60}) scale(1 -1)`}>{faces.slice(0, 48).map((f) => f.el)}</g>
      <path d={pa(cor(410, -4))} fill="#e58aa2" opacity={0.35} />{faces.map((f) => f.el)}<path d={pa(tp)} fill="#fff" stroke="#fff" strokeWidth={4} />
      {SP.map((s, i) => { const u = fr(t * (1 + (i % 2)) + s[0]), a = s[1] * TAU + u * 1.2, q = mix(620, 380, u), x = CX + Math.cos(a) * q * 1.15, y = CY - 20 - 560 * s[2] * (0.5 + 0.5 * u) + Math.sin(a) * 120, k = 7 + 13 * s[3]; return <path key={i} d={`M${x} ${y - k}L${x + k * 1.1} ${y}L${x} ${y + k}L${x - k * 1.1} ${y}Z`} fill="#fff" stroke="#f2a9bb" strokeWidth={2.5} opacity={hp(u)} />; })}
      {R(7, (i) => { const k = Math.max(0, wave(t, 3, i * 0.31)) ** 3 * 46, x = CX - 330 + ((i * 173) % 660), y = 300 + ((i * 131) % 460); return <path key={i} d={`M${x} ${y - k}Q${x} ${y} ${x + k} ${y}Q${x} ${y} ${x} ${y + k}Q${x} ${y} ${x - k} ${y}Q${x} ${y} ${x} ${y - k}Z`} fill="#fff" />; })}
    </Sv>
  );
};
