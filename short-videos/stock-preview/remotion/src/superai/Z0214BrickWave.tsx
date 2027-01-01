// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const iso = (x, y, z = 0) => [(x - y) * 0.866, (x + y) * 0.5 - z];
/** Kotak isometrik: tiga muka nampak. */
const Ib = ({x, y, z = 0, w, d, h, c}) => { const p = (...a) => iso(...a).map((v) => v.toFixed(1)).join(' '); return <g strokeLinejoin="round" strokeWidth={0.8}><path d={`M${p(x, y, z + h)}L${p(x + w, y, z + h)}L${p(x + w, y + d, z + h)}L${p(x, y + d, z + h)}Z`} fill={c[0]} stroke={c[0]} /><path d={`M${p(x, y + d, z + h)}L${p(x + w, y + d, z + h)}L${p(x + w, y + d, z)}L${p(x, y + d, z)}Z`} fill={c[1]} stroke={c[1]} /><path d={`M${p(x + w, y, z + h)}L${p(x + w, y + d, z + h)}L${p(x + w, y + d, z)}L${p(x + w, y, z)}Z`} fill={c[2]} stroke={c[2]} /></g>; };
const ez = (u) => { u = Math.min(1, Math.max(0, u)); return u * u * (3 - 2 * u); };
/** Kekunci berkala: kf(t, [masa, nilai], ...) dengan smoothstep, balik ke kekunci pertama di hujung. */
const kf = (t, ...k) => { t = ((t % 1) + 1) % 1; let i = k.length - 1; for (let j = 0; j < k.length; j++) if (k[j][0] <= t) i = j; if (t < k[0][0]) i = k.length - 1; const a = k[i], b = k[(i + 1) % k.length]; const d = (b[0] - a[0] + 1) % 1 || 1; let u = ((t - a[0] + 1) % 1) / d; u = u * u * (3 - 2 * u); return a[1] + (b[1] - a[1]) * u; };
const L = 80, NP = 12, ROW = 7, wv = (x) => 62 * Math.sin((x / (L * NP)) * TAU), BC = [['#e0664a', '#9c3a28', '#bd4b35'], ['#ea7a58', '#a84630', '#c9583f'], ['#d25a43', '#8f3323', '#af432f']];
/** Robot rel menyusun bata satu demi satu pada dinding beralun, isometrik. */
export const Z0214BrickWave: React.FC = () => {
  const t = useT();
  const T = t * NP, k = Math.floor(T), u = T - k, sc = T * L, bricks = [];
  for (let i = -10; i < 16; i++) for (let r0 = 0; r0 < ROW; r0++) { const wx = (i + k) * L + (r0 % 2 ? L / 2 : 0), x = wx - sc; const lim = 180 + (ROW - 1 - r0) * 64; if (x > lim - L * (r0 === ROW - 1 ? 0 : 0) || x < -800 || x > 700) continue; bricks.push([x, wv(wx), r0, (((i + k) * 5 + r0 * 3) % 3 + 3) % 3]); }
  bricks.sort((a, b) => a[2] - b[2] || a[0] - b[0]);
  const dz = kf(u, [0, 1], [0.3, 1], [0.62, 0], [0.74, 0], [0.96, 1]), hx = 190, hy = wv(hx + sc), hz = 34 * ROW + 10 + dz * 120, [gx, gy] = iso(hx + 36, hy + 18, hz + 34);
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f8ecd0" /><stop offset="1" stopColor="#e7c893" /></linearGradient></defs><rect width={W} height={H} fill="url(#bg)" />
<g transform="translate(1080 690) scale(1.12)"><path d={`M${iso(-1400, -260).join(' ')}L${iso(1200, -260).join(' ')}L${iso(1200, 330).join(' ')}L${iso(-1400, 330).join(' ')}Z`} fill="#dcb67a" /><path d={`M${iso(-1400, 330).join(' ')}L${iso(1200, 330).join(' ')}L${iso(1200, 330, -60).join(' ')}L${iso(-1400, 330, -60).join(' ')}Z`} fill="#b98d52" />
{Array.from({length: 15}, (_, i) => { const x = -1400 + ((i * 160 - sc) % 2400 + 2400) % 2400; return <path key={i} d={`M${iso(x, -250).join(' ')}L${iso(x + 60, 320).join(' ')}`} stroke="#cfa567" strokeWidth={5} />; })}
{[-190, -130].map((y) => <Ib key={y} x={-1400} y={y} z={0} w={2600} d={12} h={12} c={['#7f8f86', '#4c5a53', '#64736b']} />)}{Array.from({length: 33}, (_, i) => { const x = -1400 + ((i * 80 - sc) % 2560 + 2560) % 2560; return <path key={i} d={`M${iso(x, -210, 2).join(' ')}L${iso(x, -100, 2).join(' ')}`} stroke="#8a6234" strokeWidth={11} />; })}
<Ib x={110} y={-206} z={14} w={210} d={104} h={60} c={['#2f6b56', '#173d30', '#225343']} /><Ib x={130} y={-196} z={74} w={80} d={84} h={360} c={['#f5b83d', '#b87b14', '#db9a25']} />{[0, 1, 2, 3].map((i) => <Ib key={i} x={232} y={-200} z={74 + i * 32} w={74} d={34} h={28} c={BC[i % 3]} />)}
{bricks.map(([x, y, r0, c], i) => <Ib key={i} x={x} y={y} z={r0 * 34} w={L - 5} d={38} h={30} c={BC[c]} />)}
{u < 0.72 && <Ib x={hx} y={hy} z={hz - 2} w={L - 5} d={38} h={30} c={BC[(((k + 3) * 5 + 18) % 3 + 3) % 3]} />}
<path d={`M${gx - 34} ${gy + 26}V${gy - 8}H${gx + 34}V${gy + 26}`} stroke="#3a4a43" strokeWidth={11} fill="none" strokeLinejoin="round" /><path d={`M${gx} ${gy - 8}V${gy - 70}`} stroke="#3a4a43" strokeWidth={26} />
{(() => { const a = iso(170, -154, 410), b = [gx, gy - 64], m = [(a[0] + b[0]) / 2 + 30, Math.min(a[1], b[1]) - 90]; return <g strokeLinecap="round"><path d={`M${a[0]} ${a[1]}L${m[0]} ${m[1]}`} stroke="#b87b14" strokeWidth={46} /><path d={`M${a[0]} ${a[1] - 7}L${m[0]} ${m[1] - 7}`} stroke="#f5b83d" strokeWidth={32} /><path d={`M${m[0]} ${m[1]}L${b[0]} ${b[1]}`} stroke="#b87b14" strokeWidth={34} /><path d={`M${m[0] + 5} ${m[1]}L${b[0] + 5} ${b[1]}`} stroke="#ffd06a" strokeWidth={20} />{[a, m, b].map((p, i) => <g key={i}><circle cx={p[0]} cy={p[1]} r={[32, 27, 20][i]} fill="#2f6b56" /><circle cx={p[0]} cy={p[1]} r={9} fill="#f8ecd0" /></g>)}</g>; })()}
{Array.from({length: 7}, (_, i) => { const q = (u - 0.62) / 0.3; return q > 0 && q < 1 && <circle key={i} cx={gx - 50 + i * 17} cy={gy + 62 - q * 16} r={4 + q * 11} fill="#fff8e6" opacity={(1 - q) * 0.8} />; })}</g>
    </svg></AbsoluteFill>
  );
};
