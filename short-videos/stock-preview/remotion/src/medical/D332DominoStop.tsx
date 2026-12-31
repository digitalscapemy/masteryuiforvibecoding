import React from 'react';
import {H, useT, W} from '../lib';

/** 3D minimal: domino merah rebah berantai, terhenti pada perisai hijau; selepas itu bangun semula. Prisma condong diunjur sendiri. */
const SM = (u: number) => { const c = Math.max(0, Math.min(1, u)); return c * c * (3 - 2 * c); };
const N = 9, GAP = 112, TH = 30, HT = 214, DP = 118, X0 = 250, GY = 800;
const pr = (x: number, y: number, z: number) => [x + z * 0.52, GY - y - z * 0.36];
const P = (p: number[][]) => 'M' + p.map((q) => { const [a, b] = pr(q[0], q[1], q[2]); return `${a.toFixed(1)} ${b.toFixed(1)}`; }).join('L') + 'Z';
const Dom: React.FC<{x: number; a: number; c: [string, string, string]; pip?: string; k: number}> = ({x, a, c, pip, k}) => {
  const ca = Math.cos(a), sa = Math.sin(a), R = (u: number, v: number, z: number) => [x + TH + (u - TH) * ca + v * sa, -(u - TH) * sa + v * ca, z]; // engsel bucu kanan bawah
  const F = [R(0, 0, 0), R(TH, 0, 0), R(TH, HT, 0), R(0, HT, 0)], B = F.map((q) => [q[0], q[1], DP]);
  const lf = [F[0], F[3], B[3], B[0]], rt = [F[1], F[2], B[2], B[1]], tp = [F[3], F[2], B[2], B[3]];
  const fc = (u: number, v: number, w: number, h: number, i: number) => <path key={i} d={P([R(TH, v, u), R(TH, v, u + w), R(TH, v + h, u + w), R(TH, v + h, u)])} fill={pip} />;
  const shL = HT * sa;
  return (<g strokeLinejoin="round"><path d={P([[x, 0, 0], [x + TH + shL + 60, 0, 0], [x + TH + shL + 60, 0, DP], [x, 0, DP]])} fill="#8a4a44" opacity={0.16} /><path d={P(lf)} fill={c[1]} stroke={c[1]} strokeWidth={5} />{a < 0.6 && <path d={P(tp)} fill={c[0]} stroke={c[0]} strokeWidth={5} />}<path d={P(rt)} fill={c[2]} stroke={c[2]} strokeWidth={5} />{a >= 0.6 && <path d={P(lf)} fill={c[0]} stroke={c[0]} strokeWidth={5} />}{a >= 0.6 && <path d={P(tp)} fill={c[1]} stroke={c[1]} strokeWidth={5} />}
    {pip && a < 1.3 && [[24, 34], [70, 34], [24, 150], [70, 150], [47, 92]].filter((_, i) => i < 3 + (k % 3)).map(([u, v], i) => fc(u, v, 24, 28, i))}
    <path d={P(F)} fill={c[1]} stroke={c[1]} strokeWidth={5} /></g>);
};

export const D332DominoStop: React.FC = () => {
  const t = useT(), MAXA = Math.asin(Math.min(0.99, (GAP - TH) / HT)) + 0.42;
  const ang = (i: number) => { const s = 0.06 + i * 0.042, f = Math.min(1, Math.max(0, (t - s) / 0.09)); const up = SM((t - 0.7 - (N - 1 - i) * 0.016) / 0.12); return (f * f) * (i === N - 1 ? 0.6 : MAXA * 1.0) * (1 - up); };
  const hit = 0.06 + (N - 1) * 0.042 + 0.075, SX = X0 + N * GAP + 52, sh = t > hit && t < hit + 0.25 ? 9 * Math.exp(-(t - hit) * 26) * Math.sin((t - hit) * 170) : 0, w = (t - hit) / 0.22;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff6f1" /><stop offset="1" stopColor="#ffdcd2" /></linearGradient><linearGradient id="f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd2c6" /><stop offset="1" stopColor="#f5b3a6" /></linearGradient><radialGradient id="g"><stop offset="0" stopColor="#66f0b4" stopOpacity="0.75" /><stop offset="1" stopColor="#66f0b4" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#b)" /><rect y={690} width={W} height={390} fill="url(#f)" /><rect y={650} width={W} height={60} fill="#ffdcd2" opacity={0.8} />
      <circle cx={340} cy={250} r={120} fill="#ffe9df" /><circle cx={1500} cy={330} r={230} fill="#ffe9df" />
      {/* bola penolak berayun pada landasan */}
      {(() => { const u = t < 0.06 ? SM(t / 0.06) : 1 - SM((t - 0.1) / 0.5), x = 96 + 100 * u, [bx, by] = pr(x, 60, DP / 2); return <g><ellipse cx={bx + 20} cy={by + 62} rx={62} ry={16} fill="#8a4a44" opacity={0.25} /><circle cx={bx} cy={by} r={58} fill="#b52638" /><circle cx={bx - 6} cy={by - 8} r={48} fill="#e04252" /><circle cx={bx - 18} cy={by - 20} r={14} fill="#ffb3ad" />{Array.from({length: 8}, (_, i) => { const a = (i / 8) * 6.283 + u * 2; return <circle key={i} cx={bx + Math.cos(a) * 66} cy={by + Math.sin(a) * 66} r={11} fill="#b52638" />; })}</g>; })()}
      {/* dilukis dari kanan ke kiri: yang kiri menindih yang kanan */}
      {[5, 4, 3, 2, 1, 0].map((i) => { const x = SX + 128 + i * 96; return x > 1800 ? null : <Dom key={`w${i}`} x={x} a={0} c={['#ffffff', '#f4e6e2', '#d9c3be']} pip="#4cc995" k={i} />; })}
      <g transform={`translate(${sh} 0)`}>
        {w > 0 && w < 1 && <ellipse cx={SX + 60} cy={GY - 150} rx={120 + 230 * w} ry={160 + 170 * w} fill="url(#g)" opacity={1 - w} />}
        <path d={P([[SX, 0, -30], [SX + 210, 0, -30], [SX + 210, 0, DP + 30], [SX, 0, DP + 30]])} fill="#8a4a44" opacity={0.18} />
        <g strokeLinejoin="round" strokeWidth={6}><path d={P([[SX, 330, -30], [SX + 56, 330, -30], [SX + 56, 330, DP + 30], [SX, 330, DP + 30]])} fill="#8ff0c4" stroke="#8ff0c4" /><path d={P([[SX + 56, 0, -30], [SX + 56, 330, -30], [SX + 56, 330, DP + 30], [SX + 56, 0, DP + 30]])} fill="#1f8f66" stroke="#1f8f66" /><path d={P([[SX, 0, -30], [SX + 56, 0, -30], [SX + 56, 330, -30], [SX, 330, -30]])} fill="#35c08a" stroke="#35c08a" />
          <path d={P([[SX + 57, 130, 44], [SX + 57, 130, 74], [SX + 57, 250, 74], [SX + 57, 250, 44]])} fill="#eafff5" /><path d={P([[SX + 57, 175, 5], [SX + 57, 175, 113], [SX + 57, 205, 113], [SX + 57, 205, 5]])} fill="#eafff5" /></g>
      </g>
      {Array.from({length: N}, (_, k) => N - 1 - k).map((i) => <Dom key={i} x={X0 + i * GAP} a={ang(i)} c={['#ff8a80', '#d6394b', '#ef5a62']} pip="#fff1ec" k={i} />)}
      {w > 0 && w < 1 && [-60, -30, 0, 30, 60].map((a, i) => <path key={i} d={`M${-40 - 90 * w} 0h${-46 * (1 - w)}`} transform={`translate(${SX - 4} ${GY - 210}) rotate(${a})`} stroke="#35c08a" strokeWidth={10} strokeLinecap="round" opacity={1 - w} />)}
    </svg>
  );
};
