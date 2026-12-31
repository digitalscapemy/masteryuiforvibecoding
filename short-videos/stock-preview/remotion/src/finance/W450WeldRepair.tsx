import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Lengan robot mengimpal retak pada plat keluli; jahitan menyala kemudian menyejuk, percikan memancut. */
const CK: [number, number][] = [[260, 640], [370, 690], [470, 650], [600, 730], [720, 690], [850, 770], [980, 720], [1110, 780], [1240, 730], [1380, 770], [1500, 720]];
const at = (u: number): [number, number] => { const v = Math.min(0.9999, Math.max(0, u)) * (CK.length - 1), i = Math.floor(v), f = v - i; return [CK[i][0] + (CK[i + 1][0] - CK[i][0]) * f, CK[i][1] + (CK[i + 1][1] - CK[i][1]) * f]; };
const SP = (() => { const r = mulberry32(6); return Array.from({length: 74}, () => ({p: r(), a: -Math.PI * (0.05 + r() * 0.9), v: 160 + r() * 420, s: 2 + r() * 4, k: r() > 0.5 ? 14 : 11})); })();
const BR = (() => { const r = mulberry32(4); return Array.from({length: 90}, () => [r() * W, 540 + r() * 440, 120 + r() * 420, r()]); })();
const NB = 60;
export const W450WeldRepair: React.FC = () => {
  const t = (useT() + 0.42) % 1, go = Math.min(1, Math.max(0, (t - 0.05) / 0.7)), ret = Math.min(1, Math.max(0, (t - 0.79) / 0.19)), re = ret * ret * (3 - 2 * ret), on = t > 0.05 && t < 0.75, tk = on ? 1 : 0, u = go * (1 - re), lift = t < 0.05 ? 1 - t / 0.05 : t > 0.75 ? Math.min(1, (t - 0.75) / 0.04) : 0;
  const [x, y0] = at(u), y = y0 - 70 * lift, fk = 0.75 + 0.25 * wave(t, 97) * wave(t, 41), hz = tk * fk;
  // lengan IK dua sendi dari tapak kanan atas
  const BX = 1720, BY = 190, L1 = 560, L2 = 620, wx = x + 60, wy = y - 250, dx = wx - BX, dy = wy - BY, D = Math.min(L1 + L2 - 2, Math.hypot(dx, dy)), a0 = Math.atan2(dy, dx), al = Math.acos((L1 * L1 + D * D - L2 * L2) / (2 * L1 * D)), jx = BX + Math.cos(a0 + al) * L1, jy = BY + Math.sin(a0 + al) * L1;
  const limb = (x0: number, y1: number, x2: number, y2: number, w0: number, w1: number) => { const a = Math.atan2(y2 - y1, x2 - x0), n = [-Math.sin(a), Math.cos(a)]; return `M${x0 + n[0] * w0} ${y1 + n[1] * w0}L${x2 + n[0] * w1} ${y2 + n[1] * w1}L${x2 - n[0] * w1} ${y2 - n[1] * w1}L${x0 - n[0] * w0} ${y1 - n[1] * w0}Z`; };
  const hi = (x0: number, y1: number, x2: number, y2: number, o: number) => { const a = Math.atan2(y2 - y1, x2 - x0), n = [-Math.sin(a) * o, Math.cos(a) * o]; return `M${x0 + n[0]} ${y1 + n[1]}L${x2 + n[0]} ${y2 + n[1]}`; };
  const wipe = Math.min(1, Math.max(0, (t - 0.86) / 0.13));
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#141b26" /><stop offset="1" stopColor="#2d3a4b" /></linearGradient><linearGradient id="pl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8a97a7" /><stop offset="0.45" stopColor="#5a6778" /><stop offset="1" stopColor="#2f3947" /></linearGradient><linearGradient id="ye" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd84a" /><stop offset="1" stopColor="#d18a0c" /></linearGradient><radialGradient id="gl"><stop offset="0" stopColor="#ffffff" /><stop offset="0.12" stopColor="#cfeeff" stopOpacity="0.9" /><stop offset="0.4" stopColor="#6fc4ff" stopOpacity="0.35" /><stop offset="1" stopColor="#3f8fe0" stopOpacity="0" /></radialGradient><radialGradient id="jn" cx="0.38" cy="0.32" r="0.8"><stop offset="0" stopColor="#dfe6ee" /><stop offset="0.5" stopColor="#7d8998" /><stop offset="1" stopColor="#2f3845" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#bg)" />{Array.from({length: 9}, (_, i) => <g key={i}><rect x={i * 230 - 20} y={0} width={26} height={520} fill="#0d131c" opacity={0.7} /><rect x={i * 230 + 70} y={90 + (i % 2) * 40} width={90} height={150} rx={6} fill="#3b4c62" opacity={0.55 + 0.1 * wave(t, 1, i * 0.12)} /></g>)}<rect y={330} width={W} height={22} fill="#0d131c" />
      {/* plat */}
      <path d="M-20 520H1940V1010H-20Z" fill="url(#pl)" /><path d="M-20 520H1940V532H-20Z" fill="#dfe8f2" opacity={0.75} /><path d="M-20 1010H1940V1080H-20Z" fill="#161d28" />{BR.map(([bx, by, l, p], i) => <path key={i} d={`M${bx - 200} ${by}h${l}`} stroke={p > 0.5 ? '#c3cedb' : '#1f2834'} strokeWidth={1.6} opacity={0.22} />)}
      {[80, 1660, 1840].map((bx) => [580, 950].map((by) => <g key={`${bx}${by}`}><circle cx={bx + 3} cy={by + 6} r={25} fill="#1a222d" opacity={0.6} /><circle cx={bx} cy={by} r={24} fill="url(#jn)" /><path d={`M${bx - 11} ${by - 6}L${bx} ${by - 12}L${bx + 11} ${by - 6}V${by + 6}L${bx} ${by + 12}L${bx - 11} ${by + 6}Z`} fill="#3d4856" /></g>))}
      <rect x={-20} y={520} width={2000} height={490} fill="#7fc8ff" opacity={0.1 * hz} /><circle cx={x} cy={y0} r={620} fill="url(#gl)" opacity={0.35 * hz} />
      {/* retak */}
      <path d={'M' + CK.map((p) => p.join(' ')).join('L') + 'M470 650L520 590L508 556M850 770L890 850L870 900M1240 730L1290 670M1110 780L1090 840'} stroke="#c3cedb" strokeWidth={24} fill="none" strokeLinejoin="bevel" opacity={0.35} transform="translate(0 4)" /><path d={'M' + CK.map((p) => p.join(' ')).join('L') + 'M470 650L520 590L508 556M850 770L890 850L870 900M1240 730L1290 670M1110 780L1090 840'} stroke="#0b1018" strokeWidth={17} fill="none" strokeLinejoin="bevel" />
      {/* manik kimpalan */}
      {Array.from({length: NB}, (_, i) => { const q = (i + 0.5) / NB; if (go < q || (t > 0.86 && q < wipe * 1.02 + 0)) return null; const [bx, by] = at(q), age = t - 0.05 - q * 0.7, h = Math.exp(-age * 9), r = Math.round(150 + 105 * Math.min(1, h * 1.8)), g = Math.round(162 - 40 * h * (1 - h) * 4 + 70 * h * h), b = Math.round(176 - 150 * Math.min(1, h * 2.2) + 120 * h ** 5), nx = at(Math.min(0.999, q + 0.01)), an = Math.atan2(nx[1] - by, nx[0] - bx) * 57.3; return <g key={i} transform={`translate(${bx} ${by}) rotate(${an})`}><ellipse rx={17} ry={24} fill="#20262f" opacity={0.6} cx={3} cy={4} /><ellipse rx={17} ry={23} fill={`rgb(${r},${Math.max(60, g)},${Math.max(20, b)})`} /><path d="M6 -19Q17 0 6 19" stroke="#fff" strokeWidth={3.4} fill="none" opacity={0.4} /></g>; })}
      {/* percikan */}
      {on && SP.map((s, i) => { const v = (t * s.k + s.p) % 1, px = x + Math.cos(s.a) * s.v * v, py = y0 + Math.sin(s.a) * s.v * v + 520 * v * v; return <path key={i} d={`M${px} ${py}l${-Math.cos(s.a) * 26 * (1 - v)} ${-(Math.sin(s.a) * 26 + 26 * v) * (1 - v)}`} stroke={v < 0.4 ? '#fff6cf' : '#ffb03a'} strokeWidth={s.s * (1 - v) + 1} strokeLinecap="round" opacity={1 - v * v} />; })}
      {/* lengan */}
      <g strokeLinejoin="round"><path d={`M${BX - 110} -20H${BX + 110}V130L${BX + 60} 190H${BX - 60}L${BX - 110} 130Z`} fill="#3a4554" stroke="#0d131c" strokeWidth={7} />
        <path d={limb(BX, BY, jx, jy, 64, 48)} fill="url(#ye)" stroke="#0d131c" strokeWidth={8} /><path d={hi(BX, BY, jx, jy, 34)} stroke="#fff3b0" strokeWidth={9} opacity={0.0} /><path d={hi(BX, BY, jx, jy, -22)} stroke="#8a5604" strokeWidth={7} opacity={0.6} strokeDasharray="120 18" /><path d={limb(jx, jy, wx, wy, 44, 30)} fill="url(#ye)" stroke="#0d131c" strokeWidth={8} /><path d={hi(jx, jy, wx, wy, 0)} stroke="#8a5604" strokeWidth={12} opacity={0.55} strokeDasharray="70 22" strokeLinecap="round" />
        <path d={`M${BX - 50} ${BY - 40}C${BX - 280} ${BY - 60} ${jx + 120} ${jy - 190} ${jx} ${jy - 30}S${wx + 90} ${wy - 130} ${wx + 10} ${wy}`} stroke="#0d131c" strokeWidth={17} fill="none" /><path d={`M${BX - 50} ${BY - 40}C${BX - 280} ${BY - 60} ${jx + 120} ${jy - 190} ${jx} ${jy - 30}S${wx + 90} ${wy - 130} ${wx + 10} ${wy}`} stroke="#c0392b" strokeWidth={8} fill="none" />
        {[[BX, BY, 86], [jx, jy, 66], [wx, wy, 44]].map(([cx, cy, r], i) => <g key={i}><circle cx={cx} cy={cy} r={r} fill="url(#jn)" stroke="#0d131c" strokeWidth={8} /><circle cx={cx} cy={cy} r={r * 0.45} fill="#26303c" /><circle cx={cx} cy={cy} r={r * 0.2} fill="#ffd84a" /></g>)}
        <path d={`M${wx - 26} ${wy + 26}L${x - 13} ${y - 96}L${x + 17} ${y - 88}L${wx + 26} ${wy + 34}Z`} fill="#5b6675" stroke="#0d131c" strokeWidth={7} /><path d={`M${x - 15} ${y - 98}L${x - 8} ${y - 24}H${x + 8}L${x + 19} ${y - 88}Z`} fill="#c98a3c" stroke="#0d131c" strokeWidth={5} /></g>
      {on && <><circle cx={x} cy={y0} r={150 * (0.8 + 0.3 * fk)} fill="url(#gl)" opacity={0.95} /><circle cx={x} cy={y0} r={16 + 8 * fk} fill="#fff" />{[0, 1, 2, 3].map((i) => <path key={i} transform={`translate(${x} ${y0}) rotate(${i * 45 + 12})`} d={`M${-190 * fk} 0L0 -5L${190 * fk} 0L0 5Z`} fill="#e8f7ff" opacity={0.75} />)}</>}
      <path d="" strokeWidth={TAU} />
    </svg></AbsoluteFill>
  );
};
