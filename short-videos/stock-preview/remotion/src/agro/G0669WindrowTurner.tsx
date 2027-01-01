import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Industri rata: jentera pegun di tengah, batas bergulir kiri; dram mengais, bahan terlontar, wap. */
const MX = 980, GYY = 880, r = mulberry32(19), CK = R(260, () => ({x: r() * 1920, h: r(), s: 6 + r() * 15, c: Math.floor(r() * 4)}));
export const G0669WindrowTurner: React.FC = () => {
  const t = useT();
  const sc = fr(t) * 1920;
  const top = (x: number) => x < MX - 210 ? 590 + 15 * Math.sin(TAU * (x + sc) / 640) : x > MX + 210 ? 640 + 11 * Math.sin(TAU * (x + sc) / 480) : 720;
  const Pile = (x0: number, x1: number, c: string[], id: string) => <g><clipPath id={id}><path d={wl(x0, x1, 40, top) + `V${GYY}H${x0}Z`} /></clipPath><path d={wl(x0, x1, 40, top) + `V${GYY}H${x0}Z`} fill={c[0]} /><g clipPath={`url(#${id})`}>{CK.map((k, i) => { const x = fr((k.x - sc) / 1920) * 1920; if (x < x0 - 20 || x > x1 + 20) return null; return <ellipse key={i} cx={x} cy={600 + k.h * 280} rx={k.s * 1.4} ry={k.s * 0.8} fill={c[1 + (k.c % 3)]} transform={`rotate(${k.c * 40} ${x} ${600 + k.h * 280})`} />; })}</g></g>;
  return (
    <Sv bg="#dfe7ea">
      <defs><G id="sk" c={['#c9dbe2', '#eef1ec']} /><G id="st" r c={['#ffffff .8', '#ffffff 0']} /><G id="or" c={['#ffa03c', '#ee7420']} /></defs>
      <rect width={W} height={H} fill="url(#sk)" />
      {/* hangar jauh bergulir perlahan */}
      {[0, 1].map((n) => <g key={n} transform={`translate(${(n - fr(t)) * 960 + 0} 0)`}>{[0, 960].map((o) => <g key={o} transform={`translate(${o} 0)`} fill="#b4c6ce"><path d="M60 600V430L210 380L360 430V600Z" /><path d="M420 600V330H476V600ZM500 600V330H556V600Z" /><path d="M420 330Q448 296 476 330ZM500 330Q528 296 556 330Z" /><path d="M640 600V480H900V600Z" /><path d="M90 600V480H330V600Z" fill="#9fb4bd" /></g>)}</g>)}
      <rect y={600} width={W} height={290} fill="#c3cdc4" /><rect y={GYY} width={W} height={210} fill="#7f8a8c" /><rect y={GYY} width={W} height={12} fill="#5f6a6c" />{R(14, (i) => <rect key={i} x={fr((i * 160 - sc) / 2240 + 0.1) * 2240 - 200} y={990} width={90} height={14} rx={7} fill="#a3adae" opacity={i < 12 || true ? 1 : 0} />).slice(0, 0)}{R(25, (i) => <rect key={i} x={i * 96 - fr(t * 20) * 96 - 60} y={990} width={52} height={13} rx={6} fill="#a3adae" />)}
      {Pile(-20, MX - 190, ['#3a281c', '#4f3826', '#2a1c12', '#6b4c32'], 'a')}{Pile(MX + 190, W + 20, ['#6f6a34', '#a8923f', '#8f5a2c', '#5f7f3a'], 'b')}
      {/* dalam jentera: dram */}
      <path d={`M${MX - 240} 400H${MX + 240}V${GYY}H${MX - 240}Z`} fill="#263238" />
      <path d={`M${MX + 200} ${GYY}V660Q${MX + 120} 690 ${MX + 90} 760L${MX + 130} ${GYY}Z`} fill="#6f6a34" /><path d={`M${MX - 200} ${GYY}V610Q${MX - 120} 690 ${MX - 90} 790L${MX - 110} ${GYY}Z`} fill="#3a281c" />
      {R(46, (i) => { const u = fr(t * (7 + (i % 3)) + i * 0.381), a = 0.3 - 2.5 * u, d = 150 + 50 * hp(u) + (i % 5) * 16; return <ellipse key={i} cx={MX + Math.cos(a) * d} cy={770 + Math.sin(a) * d * 1.06 + 90 * u * u} rx={7 + (i % 4) * 3} ry={5 + (i % 3) * 2} fill={['#a8923f', '#6b4c32', '#8f5a2c', '#4f3826'][i % 4]} />; })}
      <g transform={`translate(${MX} 770) rotate(${-t * 360 * 9})`}><circle r={74} fill="#90a4ae" stroke="#455a64" strokeWidth={9} />{R(8, (i) => <g key={i} transform={`rotate(${i * 45})`}><path d="M-12 -70L-16 -116L10 -128L14 -70Z" fill="#cfd8dc" stroke="#455a64" strokeWidth={5} /></g>)}<circle r={24} fill="#455a64" /><circle r={10} fill="#cfd8dc" /></g>
      {/* badan jentera */}
      <path d={`M${MX - 270} 400H${MX + 270}L${MX + 250} 560H${MX - 250}Z`} fill="url(#or)" stroke="#8a3a0c" strokeWidth={8} strokeLinejoin="round" /><path d={`M${MX - 256} 420H${MX + 256}`} stroke="#ffd09a" strokeWidth={10} />
      {[-1, 1].map((s) => <g key={s}><path d={`M${MX + s * 250} 540L${MX + s * 300} 790H${MX + s * 214}L${MX + s * 196} 540Z`} fill="url(#or)" stroke="#8a3a0c" strokeWidth={8} strokeLinejoin="round" /><rect x={MX + s * 262 - 100} y={778} width={200} height={104} rx={52} fill="#263238" /><rect x={MX + s * 262 - 90} y={786} width={180} height={88} rx={44} fill="none" stroke="#607d8b" strokeWidth={12} strokeDasharray="14 10" strokeDashoffset={t * 24 * 80} />{[-50, 0, 50].map((x) => <g key={x} transform={`translate(${MX + s * 262 + x} 830) rotate(${-t * 360 * 14})`}><circle r={21} fill="#90a4ae" /><circle r={8} fill="#263238" /><path d="M0 -21V21" stroke="#607d8b" strokeWidth={5} /></g>)}</g>)}
      {R(7, (i) => <path key={i} d={`M${MX - 200 + i * 62} 560l-16 62h30z`} fill="#37474f" transform={`rotate(${4 * wave(t, 6, i * 0.17)} ${MX - 200 + i * 62} 560)`} />)}
      <path d={`M${MX - 40} 396V250Q${MX - 40} 226 ${MX - 16} 226H${MX + 120}Q${MX + 146} 226 ${MX + 156} 252L${MX + 196} 396Z`} fill="#eef4f6" stroke="#8a3a0c" strokeWidth={8} /><path d={`M${MX - 20} 380V262Q${MX - 20} 246 ${MX - 4} 246H${MX + 70}V380Z`} fill="#7fc3d8" /><path d={`M${MX + 86} 246H${MX + 112}Q${MX + 130} 248 ${MX + 138} 268L${MX + 170} 380H${MX + 86}Z`} fill="#7fc3d8" /><path d={`M${MX} 370L${MX + 50} 256`} stroke="#e6f8fc" strokeWidth={11} opacity={0.8} />
      <rect x={MX - 236} y={300} width={180} height={104} rx={12} fill="#ee7420" stroke="#8a3a0c" strokeWidth={8} />{R(6, (i) => <path key={i} d={`M${MX - 214 + i * 24} 324V380`} stroke="#8a3a0c" strokeWidth={8} strokeLinecap="round" />)}<path d={`M${MX - 170} 298V210`} stroke="#455a64" strokeWidth={21} /><rect x={MX + 20} y={204} width={42} height={24} rx={8} fill={Math.floor(t * 20) % 2 ? '#ffd23c' : '#ff8f1f'} />
      {R(5, (i) => { const u = fr(t * 4 + i / 5); return <circle key={i} cx={MX - 170 - 90 * u} cy={204 - 110 * u} r={12 + 32 * u} fill="#9aa7ab" opacity={0.45 * (1 - u)} />; })}
      {/* wap batas siap */}
      {R(16, (i) => { const u = fr(t * 2 + i * 0.381), x = 60 + ((i * 97) % (MX - 330)) - 60 * u; return <circle key={i} cx={x} cy={590 - 260 * u} r={34 + 80 * u} fill="url(#st)" opacity={hp(u)} />; })}
    </Sv>
  );
};
