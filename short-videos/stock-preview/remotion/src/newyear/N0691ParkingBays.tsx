import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

const md = (v: number, m = 1) => ((v % m) + m) % m;
const iso = (x: number, y: number, z = 0) => [(x - y) * 0.866, (x + y) * 0.5 - z];
/** Digit bitmap 5×7. */
const BM: Record<number, string[]> = {2: ['01110', '10001', '00001', '00110', '01000', '10000', '11111'], 0: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'], 8: ['01110', '10001', '10001', '01110', '10001', '10001', '01110']};
/** Sel "2028": [lajur 0..22, baris 0..6, digit]. */
const CELLS = [2, 0, 2, 8].flatMap((d, n) => BM[d].flatMap((row, j) => row.split('').flatMap((v, i) => (v === '1' ? [[n * 6 + i, j, n]] : []))));
const C = ['#ff5a5f', '#ffc42e', '#2fc4b2', '#6a8cff'];
const S = 52, CEL = CELLS.map(([i, j, n]) => [i as number, j as number, n as number]).sort((a, b) => a[0] + a[1] - b[0] - b[1]);
const P = (x: number, y: number, z = 0) => { const p = iso(x, y, z); return `${p[0].toFixed(1)} ${p[1].toFixed(1)}`; };
const box = (x: number, y: number, w: number, d: number, z: number, h: number, a: string, b: string, c: string) => <><path d={`M${P(x, y + d, z + h)}L${P(x + w, y + d, z + h)}L${P(x + w, y + d, z)}L${P(x, y + d, z)}Z`} fill={b} /><path d={`M${P(x + w, y, z + h)}L${P(x + w, y + d, z + h)}L${P(x + w, y + d, z)}L${P(x + w, y, z)}Z`} fill={c} /><path d={`M${P(x, y, z + h)}L${P(x + w, y, z + h)}L${P(x + w, y + d, z + h)}L${P(x, y + d, z + h)}Z`} fill={a} /></>;
const dk = (h: string, k: number) => `#${[1, 3, 5].map((i) => Math.round(parseInt(h.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('')}`;
const Car = ({x, y, c, al}: any) => { const w = al ? 42 : 36, d = al ? 24 : 44; return <g><path d={`M${P(x - 3, y - 3)}L${P(x + w + 10, y - 3)}L${P(x + w + 10, y + d + 4)}L${P(x - 3, y + d + 4)}Z`} fill="#2a2d36" opacity={0.5} />{box(x, y, w, d, 3, 11, c, dk(c, 0.78), dk(c, 0.6))}{al ? box(x + 9, y + 2, 20, 20, 14, 9, '#fff', '#38485e', '#2a3648') : box(x + 5, y + 10, 26, 20, 14, 9, '#fff', '#38485e', '#2a3648')}</g>; };
/** Kereta berwarna di petak parkir isometrik membentuk 2028 sementara satu kereta berpusing. */
export const N0691ParkingBays: React.FC = () => {
  const t = useT();
  const per = md(t * 1) * 4, e = Math.floor(per), v = per - e, L = 1330, D = 540, x0 = -78, y0 = -78, cp = e === 0 ? [x0 + v * L, y0, 1] : e === 1 ? [x0 + L, y0 + v * D, 0] : e === 2 ? [x0 + L - v * L, y0 + D, 1] : [x0, y0 + D - v * D, 0];
  return (
    <AbsoluteFill style={{background: '#4a4f5c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<rect width={W} height={H} fill="#7fbf7a" />{Array.from({length: 40}, (_, i) => <circle key={i} cx={(i * 397) % 1920} cy={(i * 229) % 1080} r={10 + (i % 4) * 6} fill="#72b06e" />)}
<g transform="translate(620 130)"><g transform="scale(0.94)"><path d={`M${P(-130, -130)}L${P(1330, -130)}L${P(1330, 540)}L${P(-130, 540)}Z`} fill="#3c404b" transform="translate(0 20)" /><path d={`M${P(-130, -130)}L${P(1330, -130)}L${P(1330, 540)}L${P(-130, 540)}Z`} fill="#565c6a" /><path d={`M${P(-40, -40)}L${P(1230, -40)}L${P(1230, 410)}L${P(-40, 410)}Z`} fill="none" stroke="#ffd34a" strokeWidth={5} strokeDasharray="26 18" />
  {Array.from({length: 8}, (_, j) => <path key={j} d={`M${P(-8, j * S - 6)}L${P(23 * S + 4, j * S - 6)}`} stroke="#8b92a3" strokeWidth={j % 2 ? 1.5 : 3} />)}{Array.from({length: 24}, (_, i) => <path key={i} d={`M${P(i * S - 6, -6)}L${P(i * S - 6, 7 * S - 6)}`} stroke="#aab0be" strokeWidth={2.5} />)}
  {(e === 0 || e === 3) && <Car x={cp[0]} y={cp[1]} c="#fff4e0" al={cp[2]} />}{CEL.map(([i, j, n], k) => { const bl = pulse(t * 2, md((i + j) / 30), 0.03); return <g key={k} transform={`translate(0 ${-bl * 16})`}><Car x={i * S + 8} y={j * S - 1} c={C[n]} al={0} />{bl > 0.3 && <circle cx={iso(i * S + 20, j * S + 43, 10)[0]} cy={iso(i * S + 20, j * S + 43, 10)[1]} r={9} fill="#fff6b8" opacity={bl} />}</g>; })}{(e === 1 || e === 2) && <Car x={cp[0]} y={cp[1]} c="#fff4e0" al={cp[2]} />}
  {[[-110, 200], [-110, 440], [300, 490], [760, 490], [1180, 490]].map(([x, y], i) => { const p = iso(x, y); return <g key={i} transform={`translate(${p[0]} ${p[1]})`}><rect x={-5} y={-40} width={10} height={44} fill="#7a4f35" /><circle cy={-64 + wave(t, 2, i * 0.2) * 2} r={34} fill="#4f9a55" /><circle cx={-9} cy={-74 + wave(t, 2, i * 0.2) * 2} r={18} fill="#6fb869" /></g>; })}</g></g>
      </svg>
    </AbsoluteFill>
  );
};
