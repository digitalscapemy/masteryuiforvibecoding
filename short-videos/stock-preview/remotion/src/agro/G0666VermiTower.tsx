import React from 'react';
import {H, TAU, useT, W} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const pa = (p: number[][], z = 'Z') => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + z;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Exploded isometrik: penutup, 3 dulang dan tangki cecair terpisah dan bercantum; cacing beralun. */
const CX = 1280, S = 235, P = (x: number, y: number, z: number) => [CX + (x - y) * 0.84, z + (x + y) * 0.46], q = (a: number[][]) => pa(a.map((v) => P(v[0], v[1], v[2])));
export const G0666VermiTower: React.FC = () => {
  const t = useT();
  const e = ss(0.05, 0.35, t) * (1 - ss(0.65, 0.95, t));
  const Z = [0, 1, 2, 3, 4].map((i) => 374 + i * mix(84, 112, e) - e * 62);
  const Box = ({z, h, c, children}: {z: number; h: number; c: string[]; children?: React.ReactNode}) => <g>
    <path d={q([[-S, S, z], [S, S, z], [S - 14, S - 14, z + h], [-S + 14, S - 14, z + h]])} fill={c[1]} /><path d={q([[S, -S, z], [S, S, z], [S - 14, S - 14, z + h], [S - 14, -S + 14, z + h]])} fill={c[2]} />
    <path d={q([[-S, -S, z], [S, -S, z], [S, S, z], [-S, S, z]])} fill={c[0]} /><path d={q([[-S + 26, -S + 26, z], [S - 26, -S + 26, z], [S - 26, S - 26, z], [-S + 26, S - 26, z]])} fill="#1a2a20" />{children}
    <path d={q([[-S, S, z], [S, S, z], [S, S, z + 16], [-S, S, z + 16]])} fill={c[3]} /><path d={q([[S, -S, z], [S, S, z], [S, S, z + 16], [S, -S, z + 16]])} fill={c[1]} />
    {R(5, (i) => <path key={i} d={q([[-150 + i * 68, S - 6, z + 34], [-114 + i * 68, S - 6, z + 34], [-114 + i * 68, S - 8, z + 46], [-150 + i * 68, S - 8, z + 46]])} fill="#173522" opacity={0.7} />)}</g>;
  const Worm = (x: number, y: number, z: number, a: number, k: number) => { const p = P(x, y, z), d = R(13, (i) => { const u = i / 12 - 0.5; return `${i ? 'L' : 'M'}${(u * 84).toFixed(1)} ${(11 * Math.sin(u * 9 - TAU * (3 * t) + k)).toFixed(1)}`; }).join(''); return <g key={k} transform={`translate(${p[0]} ${p[1]}) rotate(${a})`}><path d={d} stroke="#7a2c34" strokeWidth={15} fill="none" strokeLinecap="round" /><path d={d} stroke="#e07a80" strokeWidth={10} fill="none" strokeLinecap="round" /><path d={d} stroke="#ffc2c0" strokeWidth={3} fill="none" strokeLinecap="round" transform="translate(0 -2.5)" /></g>; };
  const G4 = ['#57b06a', '#2f8048', '#256a3b', '#7fd08c'], bed = (z: number, c: string, d: string) => <g><path d={q([[-S + 30, -S + 30, z + 8], [S - 30, -S + 30, z + 8], [S - 30, S - 30, z + 8], [-S + 30, S - 30, z + 8]])} fill={c} />{R(54, (i) => { const p = P(-192 + ((i * 137) % 384), -192 + ((i * 241) % 384), z + 6); return <ellipse key={i} cx={p[0]} cy={p[1]} rx={13 + (i % 3) * 4} ry={7 + (i % 3) * 2} fill={i % 2 ? d : '#00000033'} />; })}</g>;
  return (
    <Sv bg="#e6f3dd">
      <defs><G id="b" r c={['#fbfff4', '#e3f2d6', '#b7d8a8']} u="0.6 0.45 0.85" /></defs>
      <rect width={W} height={H} fill="url(#b)" /><ellipse cx={CX} cy={960} rx={500} ry={92} fill="#5f8f5c" opacity={0.3} />
      {/* kaki + tangki */}
      {[[-S + 30, S - 30], [S - 30, S - 30], [S - 30, -S + 30]].map(([x, y], i) => { const p = P(x, y, Z[4] + 60); return <path key={i} d={`M${p[0]} ${p[1]}V${p[1] + 84}`} stroke="#256a3b" strokeWidth={30} strokeLinecap="round" />; })}
      <Box z={Z[4]} h={96} c={G4}><path d={q([[-S + 30, -S + 30, Z[4] + 20], [S - 30, -S + 30, Z[4] + 20], [S - 30, S - 30, Z[4] + 20], [-S + 30, S - 30, Z[4] + 20]])} fill="#8a5a1c" />{[0, 1, 2, 3].map((i) => { const u = fr(t * 3 + i / 4), p = P(-120 + i * 80, 60 - i * 50, Z[4] + 20); return <ellipse key={i} cx={p[0]} cy={p[1]} rx={6 + 44 * u} ry={3 + 21 * u} fill="none" stroke="#e8b45a" strokeWidth={4} opacity={1 - u} />; })}</Box>
      {(() => { const p = P(0, S, Z[4] + 62); return <g><path d={`M${p[0]} ${p[1]}l-26 18v16`} stroke="#f2a33a" strokeWidth={17} fill="none" strokeLinejoin="round" /><circle cx={p[0] - 8} cy={p[1] - 4} r={13} fill="#c97a18" />{[0, 1].map((i) => { const u = fr(t * 4 + i / 2); return <path key={i} d={`M${p[0] - 26} ${p[1] + 44 + 76 * u * u}q-8 14 0 20q8 -6 0 -20z`} fill="#a8681c" opacity={1 - ss(0.85, 1, u)} />; })}</g>; })()}
      {/* dulang 3: baja siap */}
      <Box z={Z[3]} h={84} c={G4}>{bed(Z[3], '#2e1d12', '#4a3020')}{Worm(-90, 60, Z[3] + 4, 20, 1)}</Box>
      <Box z={Z[2]} h={84} c={G4}>{bed(Z[2], '#5a3a20', '#7a5230')}{[[-130, -60, 25], [40, 110, -30], [90, -80, 60], [-30, 10, -10], [150, 60, 10], [-90, 150, 40]].map(([x, y, a], i) => Worm(x, y, Z[2] + 4, a, i + 2))}{[[-160, 90], [60, -170]].map(([x, y], i) => { const p = P(x, y, Z[2]); return <path key={i} d={`M${p[0]} ${p[1]}q24 -26 50 -4q-22 26 -50 4z`} fill="#8f9a4c" />; })}</Box>
      <Box z={Z[1]} h={84} c={G4}>{bed(Z[1], '#6b4526', '#8a5c34')}
        {(() => { const a = P(-120, -70, Z[1]), b = P(70, 60, Z[1]), c = P(130, -130, Z[1]), d = P(-90, 130, Z[1]), f = P(10, -40, Z[1]); return <g><g transform={`translate(${a[0]} ${a[1]})`}><path d="M-36 0C-46 -34 -10 -46 0 -30C10 -46 46 -34 36 0C30 24 14 28 0 20C-14 28 -30 24 -36 0Z" fill="#d9483b" /><path d="M0 -30q2 -16 14 -20" stroke="#5a3a20" strokeWidth={6} fill="none" /><path d="M12 -20Q34 -14 30 8Q14 2 12 -20Z" fill="#fff3d0" /></g><g transform={`translate(${b[0]} ${b[1]})`}><path d="M-60 6Q-20 -40 50 -26Q20 -6 10 26Q-20 30 -60 6Z" fill="#ffd34a" stroke="#b98a14" strokeWidth={4} /><path d="M-46 4Q-10 -18 36 -20" stroke="#b98a14" strokeWidth={4} fill="none" /></g><g transform={`translate(${c[0]} ${c[1]})`}><path d="M-44 8L30 -26L44 -6L-36 24Z" fill="#f08a3c" />{R(4, (i) => <path key={i} d={`M${30 + i * 3} ${-20 + i * 4}l${30 - i * 3} ${-22 + i * 12}`} stroke="#4fa63e" strokeWidth={7} strokeLinecap="round" />)}</g><g transform={`translate(${d[0]} ${d[1]})`}><path d="M-40 0Q-34 -40 0 -40Q34 -40 40 0L24 -8L14 6L0 -8L-14 6L-26 -8Z" fill="#fff6e4" stroke="#c9b08a" strokeWidth={4} /></g><g transform={`translate(${f[0]} ${f[1]})`}><path d="M-50 10C-56 -30 -10 -44 6 -24C30 -40 60 -10 44 14C20 30 -20 30 -50 10Z" fill="#8fd05a" /><path d="M-40 8Q0 -10 40 8M0 -2V-22" stroke="#4f8f2e" strokeWidth={4} fill="none" /></g></g>; })()}</Box>
      {/* penutup */}
      {(() => { const z = Z[0] - 24 - e * 46; return <g><path d={q([[-S - 10, S + 10, z], [S + 10, S + 10, z], [S + 10, S + 10, z + 30], [-S - 10, S + 10, z + 30]])} fill="#1f5c34" /><path d={q([[S + 10, -S - 10, z], [S + 10, S + 10, z], [S + 10, S + 10, z + 30], [S + 10, -S - 10, z + 30]])} fill="#184a2a" /><path d={q([[-S - 10, -S - 10, z], [S + 10, -S - 10, z], [S + 10, S + 10, z], [-S - 10, S + 10, z]])} fill="#3f9a58" /><path d={q([[-S + 30, -S + 30, z], [S - 30, -S + 30, z], [S - 30, S - 30, z], [-S + 30, S - 30, z]])} fill="#4fae69" />{R(9, (i) => { const p = P(-120 + (i % 3) * 120, -120 + Math.floor(i / 3) * 120, z); return <ellipse key={i} cx={p[0]} cy={p[1]} rx={17} ry={9} fill="#1f5c34" />; })}{(() => { const p = P(0, 0, z); return <path d={`M${p[0] - 50} ${p[1]}q50 -54 100 0`} stroke="#1f5c34" strokeWidth={17} fill="none" strokeLinecap="round" />; })()}</g>; })()}
      {[[-S, S], [S, S], [S, -S]].map(([x, y], i) => <path key={i} d={`M${P(x, y, Z[0] - e * 50)}L${P(x, y, Z[4])}`} stroke="#256a3b" strokeWidth={3.5} strokeDasharray="10 10" opacity={e * 0.7} />)}
    </Sv>
  );
};
