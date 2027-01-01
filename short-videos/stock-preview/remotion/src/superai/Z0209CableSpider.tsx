// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const P = (p, z = true) => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const pj = (x, y, z) => { const s = 1500 / (1500 + z + 420); return [960 + (x - 0) * s, 470 + y * s, s]; };
const TP = [[-900, -560, -500], [900, -560, -500], [900, -560, 700], [-900, -560, 700]];
/** Platform digantung lapan kabel meluncur dalam bengkel, lukisan garis. */
export const Z0209CableSpider: React.FC = () => {
  const t = useT();
  const X = 430 * wave(t, 1), Z = 300 * wave(t, 2, 0.1), Y = 120 + 90 * wave(t, 1, 0.25), rot = 0.25 * wave(t, 1, 0.15);
  const B = [[-1, -1], [1, -1], [1, 1], [-1, 1]], cr = (i, y) => { const [a, b] = B[i], x = a * 130, z = b * 130; return pj(X + x * Math.cos(rot) - z * Math.sin(rot), Y + y, Z + x * Math.sin(rot) + z * Math.cos(rot)); };
  const pth = Array.from({length: 121}, (_, i) => { const u = i / 120; return pj(430 * Math.sin(TAU * u), 560, 300 * Math.sin(TAU * (2 * u + 0.1))); }), tip = pj(X, 560, Z), nz = pj(X, Y + 130, Z);
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<rect width={W} height={H} fill="#fbfaf5" /><g fill="none" stroke="#1d3a8a" strokeWidth={3} strokeLinejoin="round" strokeLinecap="round">
{Array.from({length: 13}, (_, i) => <path key={i} d={P([pj(-900 + i * 150, 560, -500), pj(-900 + i * 150, 560, 700)], false)} strokeWidth={1.3} opacity={0.35} />)}{Array.from({length: 9}, (_, i) => <path key={i} d={P([pj(-900, 560, -500 + i * 150), pj(900, 560, -500 + i * 150)], false)} strokeWidth={1.3} opacity={0.35} />)}
<path d={P([pj(-900, -560, 700), pj(900, -560, 700), pj(900, 560, 700), pj(-900, 560, 700)])} strokeWidth={2} fill="#f0f3fb" />{[-600, -200, 200].map((x) => <path key={x} d={P([pj(x, -380, 700), pj(x + 400, -380, 700), pj(x + 400, 120, 700), pj(x, 120, 700)])} strokeWidth={2} />)}{[-400, 0, 400].map((x) => <path key={x} d={P([pj(x, -380, 700), pj(x, 120, 700)], false)} strokeWidth={1.2} />)}
<path d={P(TP.map((p) => pj(...p)))} strokeWidth={4} />
{TP.map((p, i) => { const a = pj(...p), b = pj(p[0], 560, p[2]), w = 24 * a[2]; return <g key={i}><path d={`M${a[0] - w} ${a[1]}V${b[1]}H${a[0] + w}V${a[1]}Z`} fill="#fbfaf5" strokeWidth={3.5} />{Array.from({length: 7}, (_, j) => { const y0 = a[1] + ((b[1] - a[1]) * j) / 7, y1 = a[1] + ((b[1] - a[1]) * (j + 1)) / 7; return <path key={j} d={`M${a[0] - w} ${y0}L${a[0] + w} ${y1}`} strokeWidth={1.6} />; })}<path d={`M${b[0] - w * 2.4} ${b[1]}H${b[0] + w * 2.4}V${b[1] + w * 0.8}H${b[0] - w * 2.4}Z`} fill="#fbfaf5" /></g>; })}
<path d={P(pth)} stroke="#e23b2e" strokeWidth={3} strokeDasharray="3 13" /><circle cx={tip[0]} cy={tip[1]} r={12} stroke="#e23b2e" /><path d={`M${nz[0]} ${nz[1]}L${tip[0]} ${tip[1]}`} stroke="#e23b2e" strokeWidth={2.5} strokeDasharray="14 10" strokeDashoffset={-t * 240} />
{[0, 1, 2, 3].map((i) => { const a = pj(...TP[i]), b = cr(i, -70), c = cr(i, 50), low = pj(TP[i][0], 420, TP[i][2]); return <g key={i} strokeWidth={2.4}><path d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`} /><path d={`M${low[0]} ${low[1]}L${c[0]} ${c[1]}`} />{[a, low].map((q, k) => { const len = Math.hypot(q[0] - b[0], q[1] - b[1]); return <g key={k} transform={`translate(${q[0]} ${q[1]}) rotate(${len * 1.4})`}><circle r={30 * q[2] + 8} fill="#fff" strokeWidth={3.5} /><circle r={13 * q[2] + 3} /><path d={`M${-24 * q[2]} 0H${24 * q[2]}M0 ${-24 * q[2]}V${24 * q[2]}`} strokeWidth={2} /></g>; })}</g>; })}
<path d={P([cr(0, 50), cr(1, 50), cr(2, 50), cr(3, 50)])} fill="#dfe6f7" strokeWidth={4} />{[[2, 3], [1, 2], [3, 0], [0, 1]].map(([a, b], i) => <path key={i} d={P([cr(a, -70), cr(b, -70), cr(b, 50), cr(a, 50)])} fill={i === 3 ? '#fff' : '#eef2fb'} strokeWidth={4} />)}<path d={P([cr(0, -70), cr(1, -70), cr(2, -70), cr(3, -70)])} fill="#ffe2dd" strokeWidth={4} />
<path d={`M${nz[0] - 26 * nz[2]} ${cr(0, 50)[1]}L${nz[0] - 9} ${nz[1]}H${nz[0] + 9}L${nz[0] + 26 * nz[2]} ${cr(0, 50)[1]}`} fill="#fff" strokeWidth={4} />{[0, 1, 2].map((i) => { const u = (t * 4 + i / 3) % 1; return <ellipse key={i} cx={tip[0]} cy={tip[1]} rx={12 + u * 74} ry={(12 + u * 74) * 0.3} stroke="#e23b2e" opacity={1 - u} strokeWidth={2.5} />; })}</g>
    </svg></AbsoluteFill>
  );
};
