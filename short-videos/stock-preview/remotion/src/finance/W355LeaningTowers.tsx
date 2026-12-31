import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Isometrik: menara pejabat condong dan mendap ke tanah lembik seperti pasir jerlus, gelang riak merebak di tapaknya. */
type V = [number, number, number];
const P = ([x, y, z]: V): [number, number] => [960 + (x - y) * 0.866, 470 + (x + y) * 0.5 - z];
const f = (v: V[]) => 'M' + v.map((q) => P(q).map((n) => n.toFixed(1)).join(' ')).join('L') + 'Z';
const PAL = [['#ffd9c4', '#f29a86', '#c9606a'], ['#f6ede2', '#cdbfb8', '#94858c'], ['#ff8f7a', '#dd4f4f', '#9c2c41'], ['#e7e3e6', '#a9a5b3', '#6d6a80']];
type B = {x: number; y: number; a: number; b: number; h: number; c: number; lx: number; ly: number; sk: number; p: number};
const BS: B[] = [[-330, -330, 150, 150, 330, 1, 0.1, -0.16, 40, 0], [-60, -360, 130, 130, 440, 2, -0.2, 0.05, 90, 0.2], [190, -330, 170, 130, 270, 3, 0.16, 0.1, 30, 0.45], [-360, -60, 130, 160, 400, 0, 0.05, 0.24, 80, 0.6], [-70, -70, 170, 170, 520, 1, 0.17, -0.12, 120, 0.35], [210, -60, 130, 170, 360, 2, 0.02, -0.2, 60, 0.8], [-330, 220, 160, 130, 260, 3, -0.16, -0.05, 50, 0.1], [-50, 220, 130, 130, 330, 0, 0.2, 0.12, 90, 0.7], [210, 220, 150, 150, 220, 1, -0.1, 0.2, 40, 0.5]].map(([x, y, a, b, h, c, lx, ly, sk, p]) => ({x, y, a, b, h, c, lx, ly, sk, p}));
const Tower: React.FC<{q: B; t: number}> = ({q, t}) => {
  const k = 0.5 - 0.5 * Math.cos(TAU * (t + q.p * 0.18)), sink = q.sk * k, L = 0.18 + 0.82 * k, h = q.h - sink, C = PAL[q.c], S = (u: number, v: number, z: number): V => [q.x + u + q.lx * L * z, q.y + v + q.ly * L * z, z - Math.abs(q.lx * L) * u * 0];
  const nf = Math.floor(h / 44), cx = q.x + q.a / 2, cy = q.y + q.b / 2, [ex, ey] = P([cx, cy, 0]);
  return <g strokeLinejoin="round">
    {[0, 1, 2].map((i) => { const u = (t * 2 + i / 3 + q.p) % 1; return <ellipse key={i} cx={ex} cy={ey} rx={q.a * (0.95 + u * 0.62)} ry={q.a * (0.55 + u * 0.36)} fill="none" stroke="#c98a72" strokeWidth={7 * (1 - u)} opacity={(1 - u) * 0.8} />; })}<ellipse cx={ex} cy={ey + 5} rx={q.a * 1.02} ry={q.a * 0.6} fill="#a65f52" />
    <path d={f([S(0, q.b, 0), S(q.a, q.b, 0), S(q.a, q.b, h), S(0, q.b, h)])} fill={C[1]} /><path d={f([S(q.a, 0, 0), S(q.a, q.b, 0), S(q.a, q.b, h), S(q.a, 0, h)])} fill={C[2]} /><path d={f([S(0, 0, h), S(q.a, 0, h), S(q.a, q.b, h), S(0, q.b, h)])} fill={C[0]} />
    {Array.from({length: nf}, (_, i) => { const z1 = h - 18 - i * 44, z0 = z1 - 24; if (z0 < 4) return null; return <g key={i}>{[0, 1, 2].map((n) => { const w = q.a / 3; return <path key={n} d={f([S(n * w + 9, q.b, z0), S(n * w + w - 9, q.b, z0), S(n * w + w - 9, q.b, z1), S(n * w + 9, q.b, z1)])} fill={(i * 2 + n + q.c) % 5 === 0 ? '#ffe7a6' : '#4a2f4a'} opacity={(i * 2 + n + q.c) % 5 === 0 ? 0.6 + 0.4 * wave(t, 3, i * 0.3) : 0.62} />; })}<path d={f([S(q.a, 10, z0), S(q.a, q.b - 10, z0), S(q.a, q.b - 10, z1), S(q.a, 10, z1)])} fill="#3a2340" opacity={0.5} /></g>; })}
    <path d={f([S(q.a * 0.25, q.b * 0.25, h), S(q.a * 0.7, q.b * 0.25, h), S(q.a * 0.7, q.b * 0.7, h), S(q.a * 0.25, q.b * 0.7, h)])} fill={C[2]} opacity={0.45} /></g>;
};
export const W355LeaningTowers: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#f7c6a8'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="b355" cx=".5" cy=".5" r=".75"><stop offset="0" stopColor="#ffe6cf" /><stop offset=".6" stopColor="#f9c3a6" /><stop offset="1" stopColor="#df8a78" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#b355)" /><g transform="translate(0 190)">
        <path d={f([[-520, -520, -60], [520, -520, -60], [520, 520, -60], [-520, 520, -60]])} fill="#8a4a48" opacity={0.3} transform="translate(0 60)" /><path d={f([[-500, 500, 0], [500, 500, 0], [500, 500, -90], [-500, 500, -90]])} fill="#b06a58" /><path d={f([[500, -500, 0], [500, 500, 0], [500, 500, -90], [500, -500, -90]])} fill="#8c4a48" /><path d={f([[-500, -500, 0], [500, -500, 0], [500, 500, 0], [-500, 500, 0]])} fill="#e7a98a" />
        {/* lapisan tanah */}{[26, 56].map((z, i) => <path key={z} d={`M${Array.from({length: 21}, (_, k) => P([-500 + k * 50, 500, -z + 7 * wave(t, 2, k * 0.1 + i * 0.3)]).join(' ')).join('L')}L${Array.from({length: 21}, (_, k) => P([500, 500 - k * 50, -z + 7 * wave(t, 2, (20 + k) * 0.1 + i * 0.3)]).join(' ')).join('L')}`} fill="none" stroke={i ? '#6d3540' : '#d08a70'} strokeWidth={10} opacity={0.8} />)}
        {/* jalan beralun */}{[-140, 145].map((y) => <g key={y}><path d={`M${Array.from({length: 26}, (_, k) => P([-500 + k * 40, y + 9 * wave(t, 1, k * 0.08), 0]).join(' ')).join('L')}`} fill="none" stroke="#7d5560" strokeWidth={42} /><path d={`M${Array.from({length: 26}, (_, k) => P([-500 + k * 40, y + 9 * wave(t, 1, k * 0.08), 0]).join(' ')).join('L')}`} fill="none" stroke="#ffe6cf" strokeWidth={4} strokeDasharray="22 18" /></g>)}{[-120, 155].map((x) => <path key={x} d={`M${Array.from({length: 26}, (_, k) => P([x + 9 * wave(t, 1, k * 0.08 + 0.3), -500 + k * 40, 0]).join(' ')).join('L')}`} fill="none" stroke="#7d5560" strokeWidth={42} />)}
        {BS.map((q, i) => <Tower key={i} q={q} t={t} />)}
        {/* gelembung lumpur */}{[[-420, 100], [400, 120], [60, 420], [-200, 430], [420, -120], [430, 420]].map(([x, y], i) => { const u = (t * 3 + i * 0.27) % 1, [a, b] = P([x, y, 0]); return <g key={i}><path d={`M${a - 26 * u} ${b}a${26 * u} ${24 * u} 0 0 1 ${52 * u} 0Z`} fill="#f4c4a6" stroke="#b06a58" strokeWidth={4} opacity={u < 0.85 ? 1 : 0} /></g>; })}
      </g>
    </svg></AbsoluteFill>
  );
};
