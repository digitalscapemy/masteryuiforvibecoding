import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Motion grafik minimal: bola jatuh ikut garis carta, menghentam trampolin dan melantun lebih tinggi. */
const NV = '#1d2350', CO = '#ff6b57', CR = '#fff3e3', YL = '#ffc94d', MT = '#3fc1a5';
const TX = 760, TY = 800, HIT = 0.3, OFF = 0.4;
const pos = (t: number): [number, number, number] => {
  if (t < HIT) { const u = t / HIT; return [250 + 510 * u, 400 - 210 * Math.sin(u * 1.35) + 560 * u ** 2.1 * 0.96 + 0, 0]; }
  if (t < OFF) { const u = (t - HIT) / (OFF - HIT); return [TX, TY - 84 + 130 * Math.sin(Math.PI * u), Math.sin(Math.PI * u)]; }
  const u = (t - OFF) / (1 - OFF); return [TX + 960 * u, TY - 84 - 1180 * u + 480 * u * u, 0];
};
const Y0 = pos(0)[1];
export const W436TrampolineRebound: React.FC = () => {
  const t = (useT() + 0.5) % 1, [x, y, d] = pos(t), after = t > OFF ? Math.exp(-(t - OFF) * 16) * Math.sin((t - OFF) * 95) * 46 : 0, dip = d * 130 - after;
  const v = (() => { const a = pos(Math.max(0, t - 0.004)), b = pos(Math.min(0.999, t + 0.004)); return [b[0] - a[0], b[1] - a[1]]; })(), sp = Math.min(0.28, Math.hypot(v[0], v[1]) / 90), an = Math.atan2(v[1], v[0]) * 57.3;
  const out = Math.min(1, (1 - t) / 0.06), inn = Math.min(1, t / 0.05), rr = 84 * Math.min(inn, out);
  const trail = Array.from({length: 24}, (_, i) => { const q = t - (i + 1) * 0.0105; return q > 0 ? pos(q) : null; });
  const path = (a: number, b: number) => 'M' + Array.from({length: 41}, (_, i) => { const p = pos(a + ((b - a) * i) / 40); return `${p[0].toFixed(1)} ${p[1].toFixed(1)}`; }).join('L');
  const bed = `M${TX - 280} ${TY}C${TX - 120} ${TY + dip * 0.7} ${TX - 90} ${TY + dip * 1.32} ${TX} ${TY + dip * 1.32}S${TX + 120} ${TY + dip * 0.7} ${TX + 280} ${TY}`;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <rect width={W} height={H} fill={CO} /><path d={`M0 0H${W}V300C1500 420 1300 800 900 860S200 760 0 900Z`} fill="#ff7d66" opacity={0.7} /><circle cx={1690} cy={230} r={300} fill="#ff9079" opacity={0.6} />
      {[0, 1, 2, 3, 4, 5].map((i) => { const h = [250, 180, 120, 90, 170, 330][i] * (1 + 0.03 * wave(t, 1, i * 0.17)); return <rect key={i} x={1130 + i * 130} y={1000 - h} width={84} height={h} rx={10} fill={i === 5 ? MT : '#e8513f'} opacity={i === 5 ? 1 : 0.65} />; })}
      <rect y={1000} width={W} height={80} fill={NV} />
      <path d={path(0, HIT)} stroke={CR} strokeWidth={6} strokeDasharray="4 22" strokeLinecap="round" fill="none" opacity={0.75} /><path d={path(OFF, 0.985)} stroke={CR} strokeWidth={6} strokeDasharray="4 22" strokeLinecap="round" fill="none" opacity={0.75} /><path d={`M250 ${Y0}m-22 0h44m-22 -22v44`} stroke={CR} strokeWidth={8} strokeLinecap="round" />
      <ellipse cx={TX} cy={1006} rx={330} ry={12} fill="#10143a" />
      {/* trampolin */}
      {[-1, 1].map((s) => <g key={s} stroke={NV} strokeLinecap="round" fill="none"><path d={`M${TX + s * 300} ${TY + 6}L${TX + s * 236} 996M${TX + s * 170} ${TY + 20}L${TX + s * 240} 996`} strokeWidth={18} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${TX + s * (318 - i * 4)} ${TY + 2}L${TX + s * (280 - i * 16)} ${TY + dip * (0.02 + i * 0.05)}`} strokeWidth={5} />)}</g>)}
      <path d={bed} stroke={NV} strokeWidth={20} fill="none" strokeLinecap="round" /><path d={bed} stroke={YL} strokeWidth={8} fill="none" strokeLinecap="round" transform="translate(0 -4)" /><rect x={TX - 344} y={TY - 14} width={60} height={28} rx={14} fill={YL} stroke={NV} strokeWidth={7} /><rect x={TX + 284} y={TY - 14} width={60} height={28} rx={14} fill={YL} stroke={NV} strokeWidth={7} />
      {trail.map((p, i) => p && !p[2] && <circle key={i} cx={p[0]} cy={p[1]} r={Math.max(0, 74 - i * 3.1) * Math.min(inn, out)} fill={t < OFF ? CR : MT} opacity={0.16 * (1 - i / 24)} />)}
      <g transform={`translate(${x} ${y}) rotate(${d ? 0 : an}) scale(${d ? 1 + 0.24 * d : 1 + sp} ${d ? 1 - 0.24 * d : 1 - sp * 0.8}) rotate(${d ? 0 : -an})`}><circle r={rr} fill={NV} /><circle r={rr * 0.86} fill={t < (HIT + OFF) / 2 ? CR : '#e9fff6'} /><g transform={`scale(${rr / 84}) rotate(${t < (HIT + OFF) / 2 ? 90 : 0})`}><path d="M0 34V-28M-26 -4L0 -34L26 -4" stroke={t < (HIT + OFF) / 2 ? CO : MT} strokeWidth={15} fill="none" strokeLinecap="round" strokeLinejoin="round" transform={`rotate(${t < (HIT + OFF) / 2 ? 45 : 32})`} /></g></g>
      {d > 0.1 && [-1, 1].map((s) => [0, 1, 2].map((i) => <path key={`${s}${i}`} transform={`translate(${TX} ${TY + 10}) rotate(${s * (52 + i * 13)})`} d={`M0 ${-230 - d * 30}V${-262 - d * 50}`} stroke={CR} strokeWidth={10} strokeLinecap="round" opacity={d} />))}
    </svg></AbsoluteFill>
  );
};
