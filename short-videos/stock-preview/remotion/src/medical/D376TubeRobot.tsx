import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Lengan robot makmal memindah tiub dari rak kiri ke rak kanan dan balik; kinematik songsang dua ruas. */
const SM = (u: number) => { const c = Math.max(0, Math.min(1, u)); return c * c * (3 - 2 * c); };
const RK = [[470, 5], [1210, 5]], TY = 806, GAP = 74;
const slot = (r: number, i: number) => RK[r][0] + i * GAP;
const COL = ['#ff8a3c', '#3fa8f0', '#ff5f7e', '#35c08a', '#9a6cf0'];
// 4 pemindahan: L1->R1, L3->R3, kemudian pulang R1->L1, R3->L3
const MV = [{a: [0, 1], b: [1, 1], c: 1}, {a: [0, 3], b: [1, 3], c: 3}, {a: [1, 1], b: [0, 1], c: 1}, {a: [1, 3], b: [0, 3], c: 3}];

export const D376TubeRobot: React.FC = () => {
  const t = useT(), g = t * 4, k = Math.floor(g), f = g - k, m = MV[k], n = MV[(k + 1) % 4], xa = slot(m.a[0], m.a[1]), xb = slot(m.b[0], m.b[1]), xn = slot(n.a[0], n.a[1]);
  const UP = 440, DN = 660, held = f > 0.12 && f < 0.6;
  const gx = f < 0.24 ? xa : f < 0.48 ? xa + (xb - xa) * SM((f - 0.24) / 0.24) : f < 0.74 ? xb : xb + (xn - xb) * SM((f - 0.74) / 0.26), gy = f < 0.1 ? DN - 0 * f : f < 0.24 ? DN + (UP - DN) * SM((f - 0.12) / 0.12) : f < 0.48 ? UP - 40 * Math.sin((Math.PI * (f - 0.24)) / 0.24) : f < 0.6 ? UP + (DN - UP) * SM((f - 0.48) / 0.1) : f < 0.74 ? DN + (UP - DN) * SM((f - 0.62) / 0.12) : f < 0.9 ? UP - 30 * Math.sin((Math.PI * (f - 0.74)) / 0.16) * 1 : UP + (DN - UP) * SM((f - 0.9) / 0.1);
  const op = f < 0.12 ? 1 - SM((f - 0.04) / 0.07) : f < 0.58 ? 0 : SM((f - 0.58) / 0.05);
  const BX = 985, BY = 420, L1 = 330, L2 = 330, wx = gx, wy = gy - 150, dx = wx - BX, dy = wy - BY, D = Math.min(655, Math.hypot(dx, dy)), a = Math.atan2(dy, dx), b = Math.acos(D / (2 * L1)), s = 1, ang = a - b * (gx > BX ? 1 : -1) * s, sm = Math.tanh((gx - BX) / 60), A1 = a - b * sm, ex = BX + Math.cos(A1) * L1 * (0.4 + 0.6 * Math.abs(sm)) , ey = BY + Math.sin(A1) * L1 - (1 - Math.abs(sm)) * 150; void ang; void L2;
  // kedudukan tiub: ikut fasa
  const at = (c: number) => { const seq = MV.map((q, i) => ({q, i})).filter((q) => q.q.c === c); if (!seq.length) return [0, c]; let p = seq[seq.length - 1].q.b; seq.forEach(({q, i}) => { if (i < k || (i === k && f >= 0.6)) p = q.b; }); if (k < seq[0].i || (k === seq[0].i && f < 0.6)) p = seq[0].q.a; return p; };
  const Tube: React.FC<{c: number}> = ({c}) => <g><path d="M-22 -86V44A22 22 0 0 0 22 44V-86Z" fill="#fff" opacity={0.75} /><path d={`M-20 ${-20 + 3 * wave(t, 4)}Q0 ${-20 - 5 * wave(t, 4)} 20 ${-20 + 3 * wave(t, 4)}V44A20 20 0 0 1 -20 44Z`} fill={COL[c]} /><path d="M-22 -86V44A22 22 0 0 0 22 44V-86Z" fill="none" stroke="#9fb4c4" strokeWidth={3} /><rect x={-27} y={-114} width={54} height={34} rx={8} fill={COL[c]} /><rect x={-27} y={-114} width={54} height={10} rx={5} fill="#fff" opacity={0.45} /><path d="M-12 -66V30" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.9} /></g>;
  const seg = (x1: number, y1: number, x2: number, y2: number, w: number) => <g strokeLinecap="round"><path d={`M${x1 + 12} ${y1 + 14}L${x2 + 12} ${y2 + 14}`} stroke="#5f7a90" strokeWidth={w} opacity={0.18} /><path d={`M${x1} ${y1}L${x2} ${y2}`} stroke="#c3d3df" strokeWidth={w} /><path d={`M${x1 - 4} ${y1 - 5}L${x2 - 4} ${y2 - 5}`} stroke="#ffffff" strokeWidth={w * 0.72} /><path d={`M${x1 + (x2 - x1) * 0.28} ${y1 + (y2 - y1) * 0.28}L${x1 + (x2 - x1) * 0.72} ${y1 + (y2 - y1) * 0.72}`} stroke="#ff8a3c" strokeWidth={w * 0.2} /></g>, jt = (x: number, y: number, R: number) => <g transform={`translate(${x} ${y})`}><circle r={R} fill="#ff8a3c" /><circle cx={-3} cy={-4} r={R * 0.82} fill="#ffb27a" /><circle r={R * 0.44} fill="#33485a" /></g>;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f3f8fc" /><stop offset="1" stopColor="#c9dcea" /></linearGradient><linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#b9cedd" /></linearGradient><radialGradient id="sh"><stop offset="0" stopColor="#4a6a84" stopOpacity="0.45" /><stop offset="1" stopColor="#4a6a84" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#a)" /><circle cx={985} cy={430} r={470} fill="#fff" opacity={0.55} />
      {[[60, 330], [1590, 250]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`} opacity={0.75}><rect width={270} height={420} rx={20} fill="#dbe8f2" /><rect x={20} y={24} width={230} height={150} rx={12} fill="#b4cbdc" />{Array.from({length: 9}, (_, j) => <rect key={j} x={36 + j * 23} y={156 - (30 + 60 * (0.5 + 0.5 * wave(t, 2, j * 0.12 + i * 0.3)))} width={13} height={30 + 60 * (0.5 + 0.5 * wave(t, 2, j * 0.12 + i * 0.3))} rx={5} fill={j % 3 ? '#fff' : '#ff8a3c'} />)}{[0, 1, 2].map((j) => <circle key={j} cx={56 + j * 48} cy={220} r={14} fill={['#ff8a3c', '#fff', '#fff'][(j + Math.floor(t * 12)) % 3]} />)}<path d="M30 280H240M30 320H200" stroke="#fff" strokeWidth={12} strokeLinecap="round" /></g>)}
      <rect y={880} width={W} height={200} fill="url(#tb)" /><rect y={880} width={W} height={12} fill="#fff" />
      {/* tapak robot */}
      <ellipse cx={BX} cy={900} rx={230} ry={26} fill="url(#sh)" /><path d={`M${BX - 130} 890Q${BX - 126} 846 ${BX - 84} 840H${BX + 84}Q${BX + 126} 846 ${BX + 130} 890Z`} fill="#c3d3df" /><path d={`M${BX - 66} 846L${BX - 46} ${BY}H${BX + 46}L${BX + 66} 846Z`} fill="#fff" /><path d={`M${BX + 10} 846V${BY}H${BX + 46}L${BX + 66} 846Z`} fill="#d3e0ea" /><rect x={BX - 52} y={640} width={104} height={22} fill="#ff8a3c" />
      {/* rak belakang + tiub */}
      {RK.map(([x], r) => <g key={r}><ellipse cx={x + 148} cy={904} rx={240} ry={18} fill="url(#sh)" /><rect x={x - 46} y={TY + 40} width={388} height={46} rx={10} fill="#8fb0c8" /></g>)}
      {[0, 1, 2, 3, 4].flatMap((c) => { if (c === 1 || c === 3) return (m.c === c && held) ? [] : [[c, ...at(c)]]; return [[c, 0, c], [c, 1, c]]; }).map(([c, r, i], j) => <g key={j} transform={`translate(${slot(r, i)} ${TY})`}><Tube c={c} /></g>)}
      {RK.map(([x], r) => <g key={r}><path d={`M${x - 50} ${TY - 30}H${x + 346}V${TY + 6}H${x - 50}Z`} fill="#fff" /><path d={`M${x - 50} ${TY - 30}H${x + 346}V${TY - 20}H${x - 50}Z`} fill="#dbe8f2" /><path d={`M${x - 50} ${TY - 30}V${TY + 88}H${x - 26}V${TY - 30}ZM${x + 322} ${TY - 30}V${TY + 88}H${x + 346}V${TY - 30}Z`} fill={r ? '#ff8a3c' : '#5f9ec4'} /><path d={`M${x - 50} ${TY + 62}H${x + 346}V${TY + 88}H${x - 50}Z`} fill="#e6f0f7" /></g>)}
      {held && <g transform={`translate(${gx} ${gy + 146})`}><Tube c={m.c} /></g>}
      {/* lengan */}
      {seg(BX, BY, ex, ey, 84)}{seg(ex, ey, wx, wy, 62)}{jt(BX, BY, 58)}{jt(ex, ey, 46)}
      <g transform={`translate(${wx} ${wy})`}><rect x={-40} y={-26} width={80} height={96} rx={20} fill="#fff" stroke="#c3d3df" strokeWidth={4} /><rect x={-40} y={24} width={80} height={14} fill="#ff8a3c" /><circle cy={0} r={11} fill={held ? '#35c08a' : '#9fb4c4'} />{[-1, 1].map((d) => <path key={d} d={`M${d * 22} 68L${d * (30 + 15 * op)} 120L${d * (29 + 15 * op)} 196`} stroke="#33485a" strokeWidth={15} fill="none" strokeLinecap="round" strokeLinejoin="round" />)}</g>
    </svg>
  );
};
void TAU;
