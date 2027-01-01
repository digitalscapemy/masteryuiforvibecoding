import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';
import {cam, G, mix, pl, seq, Sv} from './P0601StartCorral';

const C = cam({x: -3.2, y: 9.4, z: -15, pitch: 0.17, f: 1280, cy: 470}), TN = 3.25, Ro = 3.9, Ri = 2.1, HY = 2.35;
/** Tanjakan heliks berlorong; bola cahaya naik, heliks berputar satu pusingan. */
export const P0648HelixRampRace: React.FC = () => {
  const t = useT(), n = 190, P = (u: number, R: number, dy = 0) => { const a = u * TAU * TN + 0.6; return C(Math.cos(a) * R, 0.35 + u * TN * HY + dy, Math.sin(a) * R); };
  type It = {z: number; e: React.ReactNode}; const it: It[] = [];
  for (let i = 0; i < n; i++) {
    const a = i / n, b = (i + 1.04) / n, an = (a * TN * TAU + 0.6), li = 0.5 + 0.5 * Math.cos(an + 2.3), m = P((a + b) / 2, (Ro + Ri) / 2), dp = m[3], st = Math.floor(i / 2) % 2;
    it.push({z: dp, e: <g key={i}>
      <path d={pl([P(a, Ro, -0.34), P(b, Ro, -0.34), P(b, Ro), P(a, Ro)])} fill={mix('#9c8f86', '#f7f0e6', li)} /><path d={pl([P(a, Ri, -0.34), P(b, Ri, -0.34), P(b, Ri), P(a, Ri)])} fill={mix('#b9aba0', '#efe6da', 1 - li)} />
      <path d={pl([P(a, Ri), P(b, Ri), P(b, Ro), P(a, Ro)])} fill={mix('#a5432d', '#ef8058', li * 0.8 + 0.1)} />
      {[0, 1, 2, 3].map((k) => { const R = Ri + 0.1 + (k * (Ro - Ri - 0.2)) / 3; return <path key={k} d={pl([P(a, R - 0.03), P(b, R - 0.03), P(b, R + 0.03), P(a, R + 0.03)])} fill="#fff8ec" />; })}
      <path d={pl([P(a, Ro, 0), P(b, Ro, 0), P(b, Ro, 0.16), P(a, Ro, 0.16)])} fill={st ? '#fffaf0' : '#e0563a'} opacity={0.96} />
    </g>});
  }
  seq(9, (k) => { const u = ((t + k / 9) % 1), lane = k % 3, R = Ri + 0.4 + (lane * (Ro - Ri - 0.2)) / 3, c = ['#ffd25a', '#4cc6d6', '#ffffff'][lane], o = Math.min(1, u * 14, (1 - u) * 14); const m = P(u, R, 0.24); it.push({z: m[3] - 0.45, e: <g key={`b${k}`} opacity={o}>{seq(9, (j) => { const q = P(Math.max(0, u - j * 0.0045), R, 0.06); return <ellipse key={j} cx={q[0]} cy={q[1]} rx={q[2] * 0.2 * (1 - j / 10)} ry={q[2] * 0.08 * (1 - j / 10)} fill={c} opacity={0.4 * (1 - j / 9)} />; })}<circle cx={m[0]} cy={m[1]} r={m[2] * 0.25} fill={c} /><circle cx={m[0] - m[2] * 0.08} cy={m[1] - m[2] * 0.09} r={m[2] * 0.09} fill="#fff" opacity={0.9} /></g>}); });
  seq(8, (k) => { const a = (k / 8) * TAU, x = Math.cos(a) * 1.72, z = Math.sin(a) * 1.72, b = C(x, 0, z), q = C(x, 9.1, z), w = b[2] * 0.11; it.push({z: b[3] + 0.3, e: <path key={`c${k}`} d={`M${b[0] - w} ${b[1]}L${q[0] - w} ${q[1]}H${q[0] + w}L${b[0] + w} ${b[1]}Z`} fill={mix('#c4b6a9', '#f7efe4', 0.5 - 0.5 * Math.cos(a - 0.6))} />}); });
  it.sort((a, b) => b.z - a.z);
  const disk = (y: number, R: number, f: string, o = 1) => <path d={pl(seq(60, (i) => C(Math.cos((i / 60) * TAU) * R, y, Math.sin((i / 60) * TAU) * R)))} fill={f} opacity={o} />;
  return (
    <Sv>
      <defs><G id="b" a={[0, 0, 1, 1]} s={[[0, '#fbf3e7'], [1, '#ecd7c2']]} /><G id="fl" r a={[0.6, 0.5, 0.6]} s={[[0, '#fff6ea'], [1, '#e6ccb4']]} /></defs>
      <rect width={W} height={H} fill="url(#b)" /><path d={pl([C(-60, 0, 30), C(60, 0, 30), C(60, 0, -12), C(-60, 0, -12)])} fill="url(#fl)" opacity={0.8} />
      {disk(0, 6.4, '#b98f72', 0.2)}{disk(0, 5.2, '#b98f72', 0.28)}{disk(0.02, 4.6, '#f3e6d6')}
      {it.map((q) => q.e)}
      {/* gerbang di puncak */}
      {(() => { const a = P(1, Ri), b = P(1, Ro), s = a[2], h = 1.5 * s; return <g><path d={`M${a[0]} ${a[1]}V${a[1] - h}L${b[0]} ${b[1] - h}V${b[1]}`} stroke="#3a4658" strokeWidth={s * 0.12} fill="none" strokeLinejoin="round" /><path d={pl([[a[0], a[1] - h], [b[0], b[1] - h], [b[0], b[1] - h * 0.68], [a[0], a[1] - h * 0.68]])} fill="#4cc6d6" /><path d={`M${b[0]} ${b[1] - h}l0 ${-s * 0.9}l${s * 0.9} ${s * (0.25 + 0.06 * wave(t, 3))}l${-s * 0.9} ${s * 0.25}Z`} fill="#ffd25a" /></g>; })()}
    </Sv>
  );
};
