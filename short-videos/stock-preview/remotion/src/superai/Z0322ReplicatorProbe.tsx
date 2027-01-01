// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';


const S3 = Math.sqrt(3) / 2;
/** Prob angkasa menyalin dirinya; salinan terpisah dan bercantum semula, kertas pelan. */
export const Z0322ReplicatorProbe: React.FC = () => {
  const t = useT();
  const u = (1 - Math.cos(TAU * t)) / 2, e = u * u * (3 - 2 * u), I = (x, y, z) => `${((x - y) * S3).toFixed(1)} ${((x + y) * 0.5 - z).toFixed(1)}`, poly = (p) => 'M' + p.map((q) => I(q[0], q[1], q[2])).join('L') + 'Z', box = (x, y, z, w, d, h) => [poly([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]]), poly([[x, y + d, z + h], [x + w, y + d, z + h], [x + w, y + d, z], [x, y + d, z]]), poly([[x + w, y, z + h], [x + w, y + d, z + h], [x + w, y + d, z], [x + w, y, z]])];
  const Probe = ({o = 1, g = 1, k = 0}) => <g opacity={o} strokeLinejoin="round">{[[-300, -14, 30, 190, 28, 6], [110, -14, 30, 190, 28, 6]].map((b, i) => <g key={i}>{box(...b).map((d, j) => <path key={j} d={d} fill="#1a4f9c" />)}{[1, 2, 3, 4, 5].map((j) => <path key={j} d={`M${I(b[0] + j * 31.6, -14, 36)}L${I(b[0] + j * 31.6, 14, 36)}`} />)}</g>)}{box(-46, -46, -50, 92, 92, 110).map((d, j) => <path key={j} d={d} fill={['#2a67bd', '#1f58a8', '#174888'][j]} />)}{box(-26, -26, 60, 52, 52, 44).map((d, j) => <path key={j} d={d} fill={['#2a67bd', '#1f58a8', '#174888'][j]} />)}<g transform={`translate(0 -136)`}><ellipse rx={62} ry={30} fill="#2a67bd" /><ellipse rx={44} ry={20} /><path d="M0 0V-52" /><circle cy={-56} r={7} fill="#fff" /></g><path d={`M${I(-46, 46, 20)}L${I(46, 46, 20)}M${I(-20, 46, 60)}L${I(-20, 46, -50)}M${I(46, -10, 60)}L${I(46, -10, -50)}`} /><circle cx={30 * S3 + 30} cy={34} r={15} fill="#123a73" /><circle cx={56} cy={34} r={6} fill="#fff" stroke="none" opacity={0.5 + 0.5 * wave(t, 4, k)} /><path d={poly([[-20, 46, 30], [20, 46, 30], [20, 46, 0], [-20, 46, 0]])} /></g>;
  const C = [[-570, -290], [570, -290], [0, 350]];
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<rect width={W} height={H} fill="#123f80" /><g stroke="#fff" fill="none">{Array.from({length: 49}, (_, i) => <path key={i} d={`M${i * 40} 0V1080`} strokeWidth={i % 4 ? 0.8 : 1.7} opacity={0.13} />)}{Array.from({length: 28}, (_, i) => <path key={i} d={`M0 ${i * 40}H1920`} strokeWidth={i % 4 ? 0.8 : 1.7} opacity={0.13} />)}<rect x={36} y={36} width={1848} height={1008} strokeWidth={3} opacity={0.6} /><rect x={50} y={50} width={1820} height={980} strokeWidth={1.4} opacity={0.5} /></g>
<g transform="translate(790 520)" stroke="#fff" strokeWidth={3} fill="none">{[330, 400].map((q, i) => <circle key={q} r={q} strokeWidth={1.8} strokeDasharray={i ? '3 12' : '26 14'} pathLength={i ? 2400 : 2000} strokeDashoffset={(i ? 1 : -1) * t * 240} opacity={0.45} />)}
{C.map(([x, y], i) => <g key={i}><path d={`M0 0L${x * 0.86} ${y * 0.86}`} strokeDasharray="12 12" strokeDashoffset={-t * 480} strokeWidth={2} opacity={0.55} /><g transform={`translate(${x * 0.86} ${y * 0.86}) scale(.62)`} strokeDasharray="9 9" opacity={0.34}><Probe /></g></g>)}
{[0, 1].map((i) => <g key={i} transform={`translate(${C[i][0] * 0.86 * e} ${C[i][1] * 0.86 * e}) scale(${1 - 0.38 * e})`}><Probe k={i * 0.3} o={Math.min(1, e * 14)} /></g>)}<g transform={`scale(${1 - 0.06 * e})`}><Probe /></g><g transform={`translate(${C[2][0] * 0.86 * e} ${C[2][1] * 0.86 * e}) scale(${1 - 0.38 * e})`}><Probe k={0.6} o={Math.min(1, e * 14)} /></g>
<g opacity={Math.max(0, 1 - e * 5)} strokeWidth={2}><path d="M-320 210V250M320 210V250M-320 232H320" /><path d="M-320 232l16 -7v14zM320 232l-16 -7v14z" fill="#fff" /></g></g>
    </svg></AbsoluteFill>
  );
};
