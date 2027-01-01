import React from 'react';
import {AbsoluteFill} from 'remotion';
import {mulberry32, TAU, useT, wave} from '../lib';
import {al, arr, Ctx, Cv, G, lerp, mod, P2, rg, S, sm} from './kit1720';

/** Rangka keluli dikimpal pada jig; lengan pengimpal bergerak antara sambungan. */
const SC = 1.75, GX = 940, GY = 930, M = (172 - 119) / 2, jn = ([[-41, -122], [122, -120], [0, 20], [-119, 0]] as P2[]).map(([x, y]) => [GX + (x - M) * SC, GY + (y - 100) * SC] as P2);
const at = (t: number): [P2, number, number] => { const q = mod(t) * 4, i = Math.floor(q), f = q - i, a = jn[i % 4], b = jn[(i + 1) % 4], k = sm(0.68, 0.98, f); return [[lerp(a[0], b[0], k), lerp(a[1], b[1], k)], f > 0.06 && f < 0.64 ? 1 : 0, i % 4]; };
const fx = (c: Ctx, tt: number) => { const t = tt + 0.08;
  const [[x, y], on] = at(t), fl = on * (0.75 + 0.25 * Math.sin(t * TAU * 90) * Math.sin(t * TAU * 37));
  if (on) { c.fillStyle = rg(c, x, y, 560, [[0, al('#bfe3ff', 0.9 * fl)], [0.05, al('#8cc8ff', 0.75 * fl)], [0.3, al('#3d8bff', 0.22 * fl)], [1, '#1c5bff00']]); c.fillRect(x - 560, y - 560, 1120, 1120); c.fillStyle = '#ffffff'; c.beginPath(); c.arc(x, y, 15 + 5 * fl, 0, TAU); c.fill(); }
  const r = mulberry32(4); c.lineCap = 'round'; for (let i = 0; i < 260; i++) { const s = r(), an = -Math.PI / 2 + (r() - 0.5) * 3.6, v = 240 + r() * 760, life = 0.05 + r() * 0.05, born = s, q = mod(t - born); if (q > life) continue; const [[bx, by], bo] = at(born); if (!bo) continue; const k = q / life, px = (u: number) => bx + Math.cos(an) * v * u * 0.9, py = (u: number) => by + Math.sin(an) * v * u * 0.75 + 700 * u * u; c.strokeStyle = al(i % 3 ? '#ffc24a' : '#fff4cf', 1 - k); c.lineWidth = 3.4 * (1 - k) + 0.8; c.beginPath(); c.moveTo(px(k), py(k)); c.lineTo(px(Math.max(0, k - 0.06)), py(Math.max(0, k - 0.06))); c.stroke(); }
  jn.forEach(([jx, jy], i) => { const e = mod(t - (i + 0.64) / 4) * 4, h = Math.max(0, 1 - e * 1.1); c.fillStyle = rg(c, jx, jy, 64, [[0, al('#ffb347', h)], [0.4, al('#ff5a1f', 0.7 * h)], [1, '#ff3a0000']]); c.fillRect(jx - 64, jy - 64, 128, 128); });
};
export const P0859FrameWeld: React.FC = () => {
  const t = useT() + 0.08, [[x, y], on] = at(t), bx = 1540, by = 200, mx = (x + bx) / 2 + 150, my = Math.min(y, by) - 20, FR = '#8b97a5';
  return <AbsoluteFill><S bg="#0a0d13">
    <defs><G id="b" s={[[0, '#121824'], [1, '#07090e']]} /><G id="st" s={[[0, '#aab5c2'], [0.5, '#5b6572'], [1, '#2a313b']]} /><G id="or" s={[[0, '#ffb14a'], [1, '#c8641a']]} /><G id="fl" r s={[[0, '#4f9dff', 0.5], [1, '#4f9dff', 0]]} /></defs>
    <rect width={1920} height={1080} fill="url(#b)" />{arr(9, (i) => <g key={i} opacity={0.5}><rect x={60 + i * 220} y={70} width={150} height={270} fill="#0d121b" stroke="#1d2635" strokeWidth={6} /><path d={`M${60 + i * 220} 205h150M${135 + i * 220} 70v270`} stroke="#1d2635" strokeWidth={5} /></g>)}
    <circle cx={x} cy={y} r={900} fill="url(#fl)" opacity={on * 0.5} />
    <rect y={958} width={1920} height={130} fill="#10151f" /><path d="M0 958H1920" stroke="#2c3747" strokeWidth={5} />
    {/* jig */}
    <path d="M560 960L600 910H1350L1390 960Z" fill="url(#st)" />{[[jn[3][0], jn[3][1]], [jn[2][0], jn[2][1]], [jn[0][0], jn[0][1]], [jn[1][0] - 4, jn[1][1] + 20]].map(([a, b], i) => <g key={i}><rect x={a - 13} y={b} width={26} height={912 - b} fill="#2a313b" stroke="#4a5563" strokeWidth={3} /><rect x={a - 32} y={b + 20} width={64} height={30} rx={6} fill="url(#or)" /></g>)}
    {(() => { const J = (x0: number, y0: number): P2 => [GX + (x0 - M) * SC, GY + (y0 - 100) * SC], tb = (a: P2, b: P2, w: number) => <g key={a.join() + b.join()} strokeLinecap="round"><path d={`M${a}L${b}`} stroke="#3b4552" strokeWidth={w + 5} /><path d={`M${a}L${b}`} stroke={FR} strokeWidth={w} /><path d={`M${a}L${b}`} stroke="#dfe7ef" strokeWidth={w * 0.22} transform="translate(-2 -3)" opacity={0.8} /></g>; return <>{tb(J(-119, 0), J(0, 20), 13)}{tb(J(-119, 0), J(-41, -122), 11)}{tb(J(0, 20), J(-41, -134), 19)}{tb(J(-41, -122), J(122, -130), 18)}{tb(J(0, 20), J(128, -106), 22)}{tb(J(117, -146), J(131, -98), 26)}<circle cx={J(-119, 0)[0]} cy={J(-119, 0)[1]} r={17} fill={FR} stroke="#3b4552" strokeWidth={4} /></>; })()}
    <circle cx={jn[2][0]} cy={jn[2][1]} r={27} fill="#8b97a5" stroke="#2a313b" strokeWidth={5} /><circle cx={jn[2][0]} cy={jn[2][1]} r={14} fill="#10151f" />
    {/* lengan robot */}
    <path d="M1470 -20H1610V120L1580 200H1500L1470 120Z" fill="url(#or)" /><path d={`M${bx} ${by}L${mx} ${my}`} stroke="#c8641a" strokeWidth={74} strokeLinecap="round" /><path d={`M${bx} ${by}L${mx} ${my}`} stroke="#ffb14a" strokeWidth={20} strokeLinecap="round" opacity={0.7} /><path d={`M${mx} ${my}L${x + 66} ${y - 92}`} stroke="#3b4552" strokeWidth={50} strokeLinecap="round" /><path d={`M${mx} ${my}L${x + 66} ${y - 92}`} stroke="#7d8896" strokeWidth={12} strokeLinecap="round" opacity={0.7} /><path d={`M${x + 66} ${y - 92}L${x + 12} ${y - 20}`} stroke="#c9a067" strokeWidth={17} strokeLinecap="round" />{[[bx, by, 54], [mx, my, 42], [x + 66, y - 92, 27]].map(([a, b, r], i) => <g key={i}><circle cx={a} cy={b} r={r} fill="#232a35" stroke="#7d8896" strokeWidth={6} /><circle cx={a} cy={b} r={r * 0.35} fill="#ffb14a" /></g>)}
    <path d={`M1610 60C1760 ${200 + 12 * wave(t, 1)} ${mx + 190} ${my + 20} ${mx + 20} ${my - 30}`} stroke="#151b25" strokeWidth={17} fill="none" />
  </S><Cv draw={fx} /></AbsoluteFill>;
};
