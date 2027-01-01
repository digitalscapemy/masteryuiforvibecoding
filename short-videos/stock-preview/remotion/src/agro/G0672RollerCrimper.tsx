import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Grafik perspektif: silinder chevron berputar ke arah penonton, rai tegak di belakang, rebah di depan. */
const r = mulberry32(22), ST = R(150, (i) => ({x: -40 + (i * 13.4), h: 0.85 + r() * 0.4, p: r(), c: Math.floor(r() * 3)}));
export const G0672RollerCrimper: React.FC = () => {
  const t = useT();
  const X0 = 330, X1 = 1590, CY = 590, RD = 150, NB = 12, rot = t * 4; // putaran bilah
  return (
    <Sv bg="#f4efc4">
      <defs><G id="sk" c={['#fdf6d0', '#f2e59a']} /><G id="dr" c={['#1f5a43', '#3f9a6c 1 .3', '#2a7352 1 .6', '#113828']} /><G id="fd" c={['#1d4a2c', '#1d4a2c 0']} /></defs>
      <rect width={W} height={H} fill="url(#sk)" /><circle cx={960} cy={400} r={270} fill="#f5c93c" />
      {/* rai tegak berlapis */}
      {[[470, 0.6, ['#a9c24f', '#8fb040', '#bfd066']], [540, 0.85, ['#6f9c3a', '#5b8a32', '#86ad45']]].map(([y, s, c], j) => <g key={j}><rect y={+y - 20} width={W} height={300} fill={(c as string[])[1]} />{ST.map((k, i) => { const sw = 12 * wave(t, 2, -k.x / 1100 + j * 0.2), hh = 230 * +s * k.h; return <g key={i}><path d={`M${k.x} ${+y}Q${k.x + sw * 0.3} ${+y - hh * 0.6} ${k.x + sw} ${+y - hh}`} stroke={(c as string[])[k.c]} strokeWidth={6 * +s} fill="none" /><path d={`M${k.x + sw} ${+y - hh}q${-9 * +s} ${-30 * +s} ${3} ${-66 * +s}q${14 * +s} ${30 * +s} ${-3} ${66 * +s}z`} fill={(c as string[])[(k.c + 1) % 3]} />{j === 1 && i % 2 === 0 && <path d={`M${k.x + sw} ${+y - hh - 50}l-7 -34m10 30l6 -36`} stroke="#d9dc84" strokeWidth={2.5} />}</g>; })}</g>)}
      {/* hamparan rebah: jalur chevron bergulir ke depan */}
      <path d={`M-20 ${CY + 20}H1940V1090H-20Z`} fill="#3f7a34" />
      {R(13, (j) => { const jj = j - Math.floor(t * 3) + 300, u = (j + fr(t * 3)) / 13, y = CY + 90 + 420 * u ** 1.7, k = 0.66 + 0.9 * u, y2 = CY + 90 + 420 * ((j + 1 + fr(t * 3)) / 13) ** 1.7, hh = (y2 - y) * 0.98; return <g key={j} opacity={Math.min(1, u * 9)}>{R(28, (i) => { const x = 960 + (i - 14) * 128 * k, w = 64 * k; return <path key={i} d={`M${x} ${y}L${x + w} ${y + hh * 0.5}L${x + 2 * w} ${y}V${y + hh * 0.72}L${x + w} ${y + hh * 1.22}L${x} ${y + hh * 0.72}Z`} fill={(i + jj) % 3 === 0 ? '#a9c24f' : (i + jj) % 3 === 1 ? '#7fa83c' : '#5b8f36'} />; })}{R(28, (i) => { const x = 960 + (i - 14) * 128 * k, w = 64 * k; return <path key={i} d={`M${x + w * 0.2} ${y + hh * 0.3}L${x + w} ${y + hh * 0.72}L${x + w * 1.8} ${y + hh * 0.3}`} stroke="#d9dc84" strokeWidth={3 * k} fill="none" />; })}</g>; })}
      {/* rai di depan dram membongkok */}
      {R(64, (i) => { const x = X0 + 14 + i * 20, u = fr(t * 4 + i * 0.381), a = 24 + 60 * u, L = 190; return <path key={i} d={`M${x} ${CY - 50}q${6} ${-L * 0.5 * Math.cos((a * Math.PI) / 180)} ${(i % 3) * 6 - 6} ${-L * Math.cos((a * Math.PI) / 180)}`} stroke={i % 2 ? '#86ad45' : '#a9c24f'} strokeWidth={8} strokeLinecap="round" opacity={1 - u * 0.6} fill="none" />; })}
      {/* dram */}
      <ellipse cx={960} cy={CY + RD + 8} rx={690} ry={30} fill="#173a20" opacity={0.6} /><rect x={X0} y={CY - RD} width={X1 - X0} height={RD * 2} rx={20} fill="url(#dr)" />
      <clipPath id="d"><rect x={X0} y={CY - RD - 26} width={X1 - X0} height={RD * 2 + 52} /></clipPath><g clipPath="url(#d)">{R(NB * 2, (i) => { const a0 = TAU * ((i + rot) / NB), pts = R(25, (k) => { const q = k / 24, v = Math.abs(q * 2 - 1), a = a0 + v * 1.15; return [mix(X0 - 4, X1 + 4, q), -Math.cos(a) * (RD + 15), Math.sin(a)]; }); if (i >= NB) return null; const seg: string[] = []; let d = ''; pts.forEach((p) => { if (p[2] > -0.05) d += `${d ? 'L' : 'M'}${p[0].toFixed(1)} ${(CY - p[1] * -1).toFixed(1)}`; else if (d) { seg.push(d); d = ''; } }); if (d) seg.push(d); return <g key={i} strokeLinejoin="round" fill="none">{seg.map((s, n) => <g key={n}><path d={s} stroke="#0b2a1c" strokeWidth={21} transform="translate(0 7)" opacity={0.6} /><path d={s} stroke="#f5c93c" strokeWidth={15} /><path d={s} stroke="#fff3b0" strokeWidth={4} transform="translate(0 -4)" /></g>)}</g>; })}</g>
      {[X0, X1].map((x, i) => <g key={i}><ellipse cx={x} cy={CY} rx={30} ry={RD + 6} fill="#113828" /><ellipse cx={x} cy={CY} rx={18} ry={RD - 26} fill="#2a7352" /><circle cx={x} cy={CY} r={24} fill="#d9dfd8" /></g>)}
      {/* rangka */}
      <path d={`M${X0 - 4} ${CY}H${X0 - 70}V${CY - 240}H${X1 + 70}V${CY}H${X1 + 4}`} stroke="#0f2f20" strokeWidth={46} fill="none" strokeLinejoin="round" /><path d={`M${X0 - 4} ${CY}H${X0 - 70}V${CY - 240}H${X1 + 70}V${CY}H${X1 + 4}`} stroke="#d8432f" strokeWidth={32} fill="none" strokeLinejoin="round" /><path d={`M${X0 - 80} ${CY - 248}H${X1 + 80}`} stroke="#ff8a6c" strokeWidth={7} />
      <path d={`M840 ${CY - 240}L960 ${CY - 400}L1080 ${CY - 240}`} stroke="#0f2f20" strokeWidth={40} fill="none" strokeLinejoin="round" /><path d={`M840 ${CY - 240}L960 ${CY - 400}L1080 ${CY - 240}`} stroke="#d8432f" strokeWidth={26} fill="none" strokeLinejoin="round" /><circle cx={960} cy={CY - 398} r={20} fill="#d9dfd8" stroke="#0f2f20" strokeWidth={7} />
      {[[X0 - 70], [X1 + 70]].map(([x], i) => <g key={i}>{[CY - 240, CY].map((y) => <circle key={y} cx={x} cy={y} r={11} fill="#ffd9cc" stroke="#0f2f20" strokeWidth={5} />)}</g>)}
    </Sv>
  );
};
