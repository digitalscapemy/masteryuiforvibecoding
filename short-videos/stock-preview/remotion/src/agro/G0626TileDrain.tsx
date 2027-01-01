import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const pa = (p: number[][], z = 'Z') => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + z;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Exploded isometrik: lapisan tanah terpisah, titis turun menembusi, paip kuning mengalirkannya keluar. */
const P = (x: number, y: number, z: number) => [1130 + (x - y) * 0.68, 128 + (x + y) * 0.335 - z * 0.72];
const q = (a: number[][]) => pa(a.map((v) => P(v[0], v[1], v[2]))), S = 640;
const Slab: React.FC<{z: number; h: number; c: string[]; children?: React.ReactNode}> = ({z, h, c, children}) => <g><path d={q([[0, S, z], [S, S, z], [S, S, z - h], [0, S, z - h]])} fill={c[1]} /><path d={q([[S, 0, z], [S, S, z], [S, S, z - h], [S, 0, z - h]])} fill={c[2]} /><path d={q([[0, 0, z], [S, 0, z], [S, S, z], [0, S, z]])} fill={c[0]} />{children}</g>;
export const G0626TileDrain: React.FC = () => {
  const t = useT();
  const g = 26 * (0.5 - 0.5 * Math.cos(TAU * t)), Z = [80 + g, -70 + g * 0.3, -250 - g * 0.3, -400 - g];
  const Dr = (z0: number, z1: number, k0: number, n: number, c: string) => R(n, (i) => { const x = 40 + ((i * 157) % 560), y = 60 + ((i * 233) % 540), u = fr(t * 4 + i * 0.382 + k0), a = P(x, y, z0), b = P(x, y, z1); return <path key={`${k0}${i}`} d={`M${a[0]} ${mix(a[1], b[1], u) - 12}q-11 17 0 23q11 -6 0 -23z`} fill={c} stroke="#fff" strokeWidth={2} opacity={Math.min(1, hp(u) * 3)} />; });
  return (
    <Sv bg="#eef3ea">
      <defs><G id="b" r c={['#ffffff', '#eaf1e6', '#c6d6c6']} u="0.55 0.4 0.85" /></defs>
      <rect width={W} height={H} fill="url(#b)" /><ellipse cx={1130} cy={1000} rx={640} ry={80} fill="#6c8271" opacity={0.3} />
      {/* lapisan dasar */}
      <Slab z={Z[3]} h={70} c={['#8c97a3', '#6c7784', '#57616d']}>{R(26, (i) => { const p = P(30 + ((i * 131) % 580), 30 + ((i * 211) % 580), Z[3]); return <ellipse key={i} cx={p[0]} cy={p[1]} rx={13 + (i % 3) * 7} ry={7 + (i % 3) * 3} fill={i % 2 ? '#a7b2bd' : '#747f8b'} />; })}</Slab>
      {/* lapisan paip */}
      <Slab z={Z[2]} h={84} c={['#c79a63', '#a3743f', '#875c30']}>
        {[90, 245, 400, 555].map((x, i) => { const a = P(x, 20, Z[2] + 16), b = P(x, S, Z[2] + 16); return <g key={i}><path d={q([[x - 40, 0, Z[2] + 1], [x + 40, 0, Z[2] + 1], [x + 40, S, Z[2] + 1], [x - 40, S, Z[2] + 1]])} fill="#dcd6c8" />{R(24, (j) => { const p = P(x + ((j * 17) % 60) - 30, 14 + j * 26, Z[2] + 2); return <ellipse key={j} cx={p[0]} cy={p[1]} rx={9} ry={5} fill={j % 2 ? '#b0a894' : '#f4efe2'} />; })}
          <path d={`M${a}L${b}`} stroke="#8f6a00" strokeWidth={40} strokeLinecap="round" /><path d={`M${a}L${b}`} stroke="#ffc928" strokeWidth={33} strokeLinecap="round" /><path d={`M${a}L${b}`} stroke="#e0a400" strokeWidth={33} strokeDasharray="5 11" /><path d={`M${a[0] - 4} ${a[1] - 8}L${b[0] - 4} ${b[1] - 8}`} stroke="#fff3b5" strokeWidth={7} strokeDasharray="9 7" /><path d={`M${a}L${b}`} stroke="#2f9fe0" strokeWidth={9} strokeDasharray="26 22" strokeDashoffset={-t * 48 * 9} strokeLinecap="round" />
          <ellipse cx={b[0]} cy={b[1]} rx={19} ry={20} fill="#8f6a00" /><ellipse cx={b[0]} cy={b[1]} rx={13} ry={14} fill="#173f5c" />{[0, 1, 2].map((k) => <path key={k} d={`M${b[0] - 4 + k * 4} ${b[1] + 4}q${-16 - k * 3} 16 ${-19 - k * 3} 92`} stroke={k % 2 ? '#dff4ff' : '#3fa9e6'} strokeWidth={7} fill="none" strokeDasharray="20 10" strokeDashoffset={-t * 30 * (14 + k)} strokeLinecap="round" />)}</g>; })}
      </Slab>
      {Dr(Z[1] - 120, Z[2] + 30, 0.4, 26, '#3fa9e6')}
      <Slab z={Z[1]} h={110} c={['#a56a3c', '#83502a', '#6b3f20']}>{R(34, (i) => { const p = P(30 + ((i * 97) % 590), 30 + ((i * 173) % 590), Z[1]); return <ellipse key={i} cx={p[0]} cy={p[1]} rx={16} ry={8} fill={i % 2 ? '#8c5530' : '#bb8050'} />; })}{R(7, (i) => <path key={i} d={q([[30 + i * 88, S, Z[1] - 24 - (i % 3) * 22], [72 + i * 88, S, Z[1] - 24 - (i % 3) * 22], [72 + i * 88, S, Z[1] - 36 - (i % 3) * 22], [30 + i * 88, S, Z[1] - 36 - (i % 3) * 22]])} fill="#a56a3c" />)}</Slab>
      {Dr(Z[0] - 90, Z[1] + 10, 0, 24, '#5bb9ee')}
      <Slab z={Z[0]} h={74} c={['#5d3a24', '#472a19', '#382013']}>
        {R(7, (i) => <path key={i} d={q([[10 + i * 92, 0, Z[0] + 1], [56 + i * 92, 0, Z[0] + 1], [56 + i * 92, S, Z[0] + 1], [10 + i * 92, S, Z[0] + 1]])} fill="#7a5032" />)}
        {[[140, 420, 62], [330, 180, 50], [480, 480, 70]].map(([x, y, s], i) => { const p = P(x, y, Z[0]), k = 0.75 + 0.25 * Math.cos(TAU * (t - i * 0.1)); return <g key={i}><ellipse cx={p[0]} cy={p[1]} rx={s * 1.5 * k} ry={s * 0.7 * k} fill="#6fc0ec" /><ellipse cx={p[0] - 14} cy={p[1] - 6} rx={s * 0.8 * k} ry={s * 0.3 * k} fill="#d8f1ff" opacity={0.8} /></g>; })}
        {R(7, (i) => R(7, (j) => { const p = P(33 + i * 92, 50 + j * 90, Z[0] + 2), s = 3 * wave(t, 2, i * 0.14 + j * 0.1); return <g key={`${i}${j}`} transform={`translate(${p[0]} ${p[1]}) rotate(${s})`}><path d="M0 0V-34" stroke="#3b8a38" strokeWidth={6} /><path d="M0 -10Q-26 -18 -32 -44Q-6 -40 0 -14ZM0 -18Q24 -26 30 -54Q4 -48 0 -22ZM0 -30Q-8 -52 2 -66Q10 -50 0 -30Z" fill={(i + j) % 2 ? '#6fc24a' : '#4fa63e'} /></g>; }))}
      </Slab>
      {[[0, S], [S, S], [S, 0]].map(([x, y], i) => <path key={i} d={`M${P(x, y, Z[0] - 74)}L${P(x, y, Z[1])}M${P(x, y, Z[1] - 110)}L${P(x, y, Z[2])}M${P(x, y, Z[2] - 84)}L${P(x, y, Z[3])}`} stroke="#5b7264" strokeWidth={3} strokeDasharray="9 9" />)}
    </Sv>
  );
};
