// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const pts = (p: number[][], z = true) => 'M' + p.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L') + (z ? 'Z' : '');
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

/** kampus modul heksagon berkembang | modul naik satu demi satu dari tengah | dataran | isometrik | geometri cahaya | sian, navy | kiri */
export const U0599HexModules: React.FC = () => {
  const t = useT();
  const OX = 1270, OY = 610, R = 62, h3 = Math.sqrt(3), cells = []; for (let q = -7; q <= 7; q++) for (let r = -7; r <= 7; r++) { if (Math.abs(q + r) > 7) continue; const wx = R * h3 * (q + r / 2), wy = R * 1.5 * r, d = Math.hypot(wx, wy) / (R * h3); cells.push({ q, r, wx, wy, d }); } cells.sort((a, b) => a.wy - b.wy);
  return (
    <AbsoluteFill style={{background: '#071428'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="bg" cx="0.66" cy="0.55" r="0.75" c="#12406a,#0b2242,#061022" /></defs><rect width={W} height={H} fill="url(#bg)" />{cells.map(({ q, r, wx, wy, d }) => { const w = 0.5 + 0.5 * Math.cos(TAU * (t * 2 - d / 5)), e = w * w * (3 - 2 * w), ht = 14 + 130 * e * Math.max(0, 1 - d / 8.6), cx = OX + wx, cy = OY + wy * 0.58, v = A(6, (i) => [cx + (R - 5) * Math.cos(Math.PI / 6 + i * Math.PI / 3), cy + (R - 5) * 0.58 * Math.sin(Math.PI / 6 + i * Math.PI / 3)]), up = (p) => [p[0], p[1] - ht], k = `${q},${r}`, ic = ((q * 5 + r * 3) % 7 + 7) % 7; return <g key={k}><path d={pts([v[2], v[1], up(v[1]), up(v[2])])} fill="#0e3358" /><path d={pts([v[1], v[0], up(v[0]), up(v[1])])} fill="#0a2544" /><path d={pts([v[3], v[2], up(v[2]), up(v[3])])} fill="#15466f" /><path d={pts([v[0], v[5], up(v[5]), up(v[0])])} fill="#081d38" /><path d={pts(v.map(up))} fill={`rgb(${Math.round(16 + 30 * e)},${Math.round(58 + 90 * e)},${Math.round(98 + 92 * e)})`} /><path d={pts([v[3], v[2], v[1], v[0]].map((p) => [p[0], p[1] - ht * 0.45]), false)} fill="none" stroke="#38d6ff" strokeWidth={4} opacity={0.12 + 0.7 * e} /><path d={pts(v.map(up))} fill="none" stroke="#38d6ff" strokeWidth={10} opacity={0.22 * e} strokeLinejoin="round" /><path d={pts(v.map(up))} fill="none" stroke={e > 0.6 ? '#c9f6ff' : '#4fc4ec'} strokeWidth={3} opacity={0.3 + 0.7 * e} strokeLinejoin="round" />{ic < 3 && <path d={pts(v.map((p) => [cx + (p[0] - cx) * 0.5, cy - ht + (p[1] - cy) * 0.5]))} fill={ic ? 'none' : '#8feaff'} stroke="#8feaff" strokeWidth={3} opacity={0.25 + 0.7 * e} />}{ic === 4 && [-14, 0, 14].map((x, i) => <ellipse key={i} cx={cx + x} cy={cy - ht} rx={4.5} ry={3} fill="#ffd27a" opacity={0.5 + 0.5 * wave(t, 3, i * 0.3 + q * 0.1)} />)}</g>; })}
      </svg>
    </AbsoluteFill>
  );
};
