import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Pilin 3D: dua tali jingga memanjat batang; segmen depan/belakang, sedutan ke batang, bunga kecil; gerakan satu langkah pilin. */
export const G0797DodderCoil: React.FC = () => {
  const t = useT();
  const CX = 960, PH = 214, rs = (y: number) => 74 + 5 * Math.sin(y / 150), cx = (y: number) => CX + 20 * Math.sin(y / 260 + TAU * t);
  const mk = (o: number, R0: number) => R(190, (i) => { const y = -60 + i * 6.5, a = TAU * (y / PH + 2 * t + o), q = rs(y) + R0; return {x: cx(y) + Math.sin(a) * q, y: y + 24 * Math.cos(a), z: Math.cos(a), a, y0: y}; });
  const H1 = mk(0, 17), H2 = mk(0.5, 15);
  const draw = (S: typeof H1, front: boolean, w: number, k: string) => <g strokeLinecap="round">{[0, 1, 2].map((ps) => S.slice(0, -2).map((p, i) => { if ((p.z > 0) !== front) return null; const e = S[i + 2], l = 50 + 12 * p.z, b = Math.sin(p.a + 0.9), o = [0, 2, w * 0.16][ps]; return <path key={`${k}${ps}-${i}`} d={`M${p.x - o} ${p.y - o * 1.3}L${e.x - o} ${e.y - o * 1.3}`} stroke={[`hsl(${26 + 5 * b},94%,${l - 20}%)`, `hsl(${33 + 4 * b},98%,${l + 3}%)`, `hsl(44,100%,${l + 24}%)`][ps]} strokeWidth={w * [1, 0.74, 0.2][ps]} />; }))}</g>;
  const Lf = (y: number, s: number, k: number) => <g key={k} transform={`translate(${cx(y) + s * 60} ${y}) rotate(${s * (4 * wave(t, 1, k * 0.2))}) scale(${s} 1)`}><path d="M0 0C50 -20 90 -40 130 -40" stroke="#3f8a44" strokeWidth={15} fill="none" strokeLinecap="round" /><path d="M120 -40C170 -130 330 -150 430 -60C350 20 200 40 120 -40Z" fill="url(#lf)" /><path d="M120 -40C220 -60 320 -70 424 -60M200 -52l44 -50M260 -60l44 -44M210 -52l54 40M280 -62l50 34" stroke="#d3f5b4" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8} /></g>;
  return (
    <Sv bg="#e9f5ee">
      <defs><G id="b" r c={['#ffffff', '#e0f2e6 1 .55', '#a9d3bd']} /><G id="st" h c={['#1f6a38', '#6fc46a 1 .3', '#4fa653 1 .6', '#1a5a30']} /><G id="lf" c={['#8fd47a', '#3f9a50']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />{R(12, (i) => <circle key={i} cx={(i * 397 + 100) % W} cy={(i * 251 + 90) % H} r={50 + (i % 4) * 36 + 8 * wave(t, 1, i * 0.2)} fill={i % 3 ? '#fff' : '#ffd9a8'} opacity={0.35} />)}
      {Lf(250, 1, 0)}{Lf(560, -1, 1)}{Lf(860, 1, 2)}
      {draw(H1, false, 38, 'a')}{draw(H2, false, 30, 'b')}
      <path d={'M' + R(40, (i) => { const y = -30 + i * 30; return `${cx(y) - rs(y)} ${y}`; }).join('L') + 'L' + R(40, (i) => { const y = 1140 - i * 30; return `${cx(y) + rs(y)} ${y}`; }).join('L') + 'Z'} fill="url(#st)" />{[-0.5, -0.1, 0.35, 0.7].map((q) => <path key={q} d={'M' + R(40, (i) => { const y = -30 + i * 30; return `${cx(y) + q * rs(y)} ${y}`; }).join('L')} stroke={q < 0 ? '#c9f5b0' : '#1f6a38'} strokeWidth={6} fill="none" opacity={0.4} />)}
      {[H1, H2].map((S, k) => S.filter((p, i) => i % 5 === 0 && p.z > 0.05).map((p, i) => <ellipse key={`${k}${i}`} cx={mix(p.x, cx(p.y0), 0.1) + 6} cy={p.y + 21} rx={15} ry={9} fill="#154a26" opacity={0.35 * p.z} />))}
      {draw(H2, true, 30, 'c')}{draw(H1, true, 38, 'd')}
      {R(19, (i) => { const y = -60 + (i + (i % 2 ? 0.3 : -0.15) - 4 * t) * PH * 0.5, u = y / PH + 2 * t, a = TAU * (u + (i % 2 ? 0.5 : 0)), z = Math.cos(a); if (z < 0.1) return null; const x = cx(y) + Math.sin(a) * (rs(y) + 17), yy = y + 24 * z; return <g key={i} transform={`translate(${x} ${yy}) scale(${0.6 + 0.5 * z})`}>{R(5, (k) => <ellipse key={k} cy={-19} rx={11} ry={17} fill="#fffaf2" stroke="#f2b0a0" strokeWidth={3} transform={`rotate(${k * 72 + (i % 2) * 30})`} />)}<circle r={9} fill="#ffd23c" /></g>; })}
    </Sv>
  );
};
