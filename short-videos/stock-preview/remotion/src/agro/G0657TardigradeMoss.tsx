import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Claymation: beruang air berjalan di tempat; lumut bergulir satu kala, kaki melangkah. */
const r = mulberry32(77), MS = R(40, (i) => ({x: i * 60 + r() * 30, h: 70 + r() * 110, s: 0.8 + r() * 0.5, c: Math.floor(r() * 3)}));
export const G0657TardigradeMoss: React.FC = () => {
  const t = useT();
  const st = t, Blob = (x: number, y: number, a: number, b: number, c: string, k: number, rot = 0) => <g key={k} transform={`translate(${x} ${y}) rotate(${rot})`}><ellipse rx={a} ry={b} fill={c} /><ellipse cx={-a * 0.22} cy={-b * 0.34} rx={a * 0.56} ry={b * 0.38} fill="#ffe6d2" opacity={0.45} /></g>;
  const Moss = (y: number, k: number, sp: number, c: string[]) => <g>{[0, 1].map((n) => <g key={n} transform={`translate(${(n - fr(t * sp)) * 2400} 0)`}>{MS.map((m, i) => <g key={i} transform={`translate(${m.x} ${y}) scale(${k * m.s}) rotate(${4 * wave(t, 2, i * 0.15)})`}><path d={`M-7 20L-4 ${-m.h}L4 ${-m.h}L7 20Z`} fill={c[1]} />{R(6, (j) => <g key={j}><ellipse cx={-17} cy={-m.h + j * 18} rx={20} ry={8} fill={c[(m.c + j) % 2 ? 0 : 2]} transform={`rotate(32 -17 ${-m.h + j * 18})`} /><ellipse cx={17} cy={-m.h + 8 + j * 18} rx={20} ry={8} fill={c[(m.c + j) % 2 ? 2 : 0]} transform={`rotate(-32 17 ${-m.h + 8 + j * 18})`} /></g>)}<ellipse cy={-m.h - 10} rx={9} ry={17} fill={c[2]} /></g>)}</g>)}</g>;
  const leg = (x: number, p: number, far: boolean) => { const a = TAU * (st * 6 + p), dx = Math.cos(a) * 40, dy = Math.max(0, -Math.sin(a)) * 32, y = far ? 640 : 668, fx = x + dx, fy = 800 - dy - (far ? 24 : 0), c = far ? '#d98a66' : '#f0a67e'; return <g key={`${x}${far}`}><path d={`M${x} ${y}Q${x + dx * 0.3} ${(y + fy) / 2} ${fx} ${fy}`} stroke={c} strokeWidth={74} strokeLinecap="round" />{[-22, -7, 8, 23].map((o, i) => <path key={i} d={`M${fx + o} ${fy + 22}q${o * 0.3 + 4} 20 ${o * 0.2 + 10} 27`} stroke="#8a4a34" strokeWidth={8} strokeLinecap="round" fill="none" />)}{!far && <path d={`M${x - 20} ${y + 8}Q${x - 16 + dx * 0.3} ${(y + fy) / 2} ${fx - 18} ${fy - 8}`} stroke="#ffd0b0" strokeWidth={15} strokeLinecap="round" fill="none" opacity={0.6} />}</g>; };
  const bb = (k: number) => 8 * wave(t, 6, k);
  return (
    <Sv bg="#bfe6c8">
      <defs><G id="b" r c={['#fdfbe0', '#c9ecc4', '#7fc4a0']} u="0.4 0.25 0.95" /></defs>
      <rect width={W} height={H} fill="url(#b)" />{R(16, (i) => <circle key={i} cx={(i * 337) % W} cy={80 + ((i * 191) % 600)} r={30 + (i % 4) * 26} fill="#ffffff" opacity={0.16 + 0.08 * wave(t, 1, i * 0.2)} />)}
      {Moss(820, 1.5, 1, ['#8fcf9a', '#6fb384', '#a9dfb0'])}<rect y={820} width={W} height={280} fill="#5fa870" />{Moss(880, 1.1, 1, ['#5fb56a', '#3f8a50', '#7fce7c'])}
      <ellipse cx={980} cy={850} rx={460} ry={34} fill="#2f6b42" opacity={0.45} />
      {[690, 850, 1010, 1170].map((x, i) => leg(x + 30, i * 0.25 + 0.5, true))}
      {/* badan bersegmen */}
      {[[640, 560, 110, 104], [770, 530, 142, 138], [910, 516, 152, 150], [1050, 524, 146, 142], [1180, 540, 120, 118]].map(([x, y, a, b], i) => Blob(x, y + bb(i * 0.1), a, b, i % 2 ? '#f2ad86' : '#f6b892', i))}
      {[705, 840, 980, 1115].map((x, i) => <path key={i} d={`M${x} ${420 + (i === 0 || i === 3 ? 26 : 0) + bb(i * 0.1)}Q${x + 22} ${540} ${x} ${656 + bb(i * 0.1)}`} stroke="#d98a66" strokeWidth={11} fill="none" strokeLinecap="round" opacity={0.75} />)}
      {[690, 850, 1010, 1170].map((x, i) => leg(x, i * 0.25, false))}
      {/* kepala */}
      <g transform={`translate(1290 ${560 + bb(0.5)}) rotate(${4 * wave(t, 3)})`}>{Blob(0, 0, 112, 104, '#f8bf9b', 1)}<ellipse cx={92} cy={18} rx={44} ry={38} fill="#f2ad86" /><ellipse cx={124} cy={18} rx={15 + 4 * wave(t, 6)} ry={19 + 4 * wave(t, 6)} fill="#8a4a34" /><circle cx={34} cy={-28} r={15} fill="#3a221c" /><circle cx={39} cy={-34} r={5} fill="#fff" /><circle cx={-22} cy={-40} r={13} fill="#3a221c" /><circle cx={-18} cy={-45} r={4} fill="#fff" /><ellipse cx={4} cy={22} rx={20} ry={13} fill="#f58f7c" opacity={0.6} /></g>
      {R(26, (i) => <ellipse key={i} cx={600 + ((i * 71) % 620)} cy={470 + ((i * 43) % 160)} rx={9} ry={6} fill={i % 2 ? '#ffdcc2' : '#dd9470'} opacity={0.5} transform={`rotate(${i * 40} ${600 + ((i * 71) % 620)} ${470 + ((i * 43) % 160)})`} />)}
      <rect y={940} width={W} height={160} fill="#3f8a50" />{Moss(1020, 1.25, 2, ['#3f9a52', '#2a6b3c', '#62bd66'])}
      {R(7, (i) => { const u = fr(i / 7 - t), x = -100 + u * 2120; return <g key={i}><circle cx={x} cy={960 + (i % 3) * 30} r={22 + (i % 3) * 8} fill="#bfeef2" opacity={0.75} /><circle cx={x - 8} cy={952 + (i % 3) * 30} r={7} fill="#fff" /></g>; })}
    </Sv>
  );
};
