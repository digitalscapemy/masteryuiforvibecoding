import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Papan ular dan tangga pasaran dari atas: ular merah menjalar turun, buah permainan memanjat tangga lalu menggelongsor pada ular. */
const OX = 110, OY = 70, S = 117.5, r = mulberry32(144);
const c = (x: number, y: number) => [OX + (x + 0.5) * S, OY + (y + 0.5) * S];
const TX = Array.from({length: 64}, (_, i) => ({x: i % 8, y: Math.floor(i / 8), k: Math.floor(r() * 9)}));
const SN = [{a: c(6.2, 0.2), b: c(4.3, 5.6), c: '#e2463c', d: '#8f1c1c', n: 2.5, p: 0}, {a: c(1.1, 1.3), b: c(0.6, 6.4), c: '#ef8a3a', d: '#a34d14', n: 2, p: 0.3}, {a: c(7.1, 3.2), b: c(6.4, 7.2), c: '#c9365f', d: '#7a1636', n: 1.5, p: 0.6}];
const LD = [[c(2.4, 7), c(3, 3.2)], [c(4.6, 2.8), c(3.4, 0.1)]];
const sp = (s: any, u: number, t: number) => { const dx = s.b[0] - s.a[0], dy = s.b[1] - s.a[1], L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L, w = 44 * Math.sin(TAU * (s.n * u - t * 2 + s.p)) * Math.min(1, u * 4) * (1 - 0.4 * u); return [s.a[0] + dx * u + nx * w, s.a[1] + dy * u + ny * w]; };
const Pawn: React.FC<{p: number[]; k: number; a: string; b: string}> = ({p, k, a, b}) => <g transform={`translate(${p[0]} ${p[1]}) scale(${k})`}><ellipse cx={12} cy={16} rx={36} ry={32} fill="#1c120a" opacity={0.35} /><circle r={33} fill={b} /><circle r={26} fill={a} /><circle cx={-3} cy={-4} r={15} fill="#fff" opacity={0.28} /><circle cx={-6} cy={-7} r={7} fill="#fff" opacity={0.8} /></g>;
const PIP: Record<number, number[][]> = {1: [[0, 0]], 3: [[-1, -1], [0, 0], [1, 1]], 5: [[-1, -1], [1, 1], [0, 0], [-1, 1], [1, -1]], 2: [[-1, 1], [1, -1]]};
export const W044SnakesBoard: React.FC = () => {
  const t = useT(), lerp = (a: number[], b: number[], u: number) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u], ez = (u: number) => { const v = Math.max(0, Math.min(1, u)); return v * v * (3 - 2 * v); };
  // laluan buah: mula bawah -> tangga 1 -> lompat -> tangga 2 -> kepala ular -> menggelongsor -> kembali
  const st = sp(SN[0], 0.04, t), home = LD[0][0];
  const pos = t < 0.18 ? lerp(LD[0][0], LD[0][1], ez(t / 0.18)) : t < 0.26 ? lerp(LD[0][1], LD[1][0], ez((t - 0.18) / 0.08)) : t < 0.42 ? lerp(LD[1][0], LD[1][1], ez((t - 0.26) / 0.16)) : t < 0.54 ? lerp(LD[1][1], st, ez((t - 0.42) / 0.12)) : t < 0.84 ? sp(SN[0], 0.04 + 0.96 * ez((t - 0.54) / 0.3), t) : lerp(sp(SN[0], 1, t), home, ez((t - 0.84) / 0.13));
  const hop = t > 0.42 && t < 0.54 ? Math.abs(Math.sin(((t - 0.42) / 0.12) * Math.PI * 3)) : t > 0.84 && t < 0.97 ? Math.abs(Math.sin(((t - 0.84) / 0.13) * Math.PI * 2)) : 0;
  const di = Math.max(0, Math.min(1, t / 0.2)), roll = (1 - di) ** 2, face = [3, 5, 2, 1, 5, 3, 2, 1][Math.min(7, Math.floor(roll * 8))], dx = 1500 + 640 * roll + 640 * ez((t - 0.86) / 0.12), dy = 760 - 90 * Math.abs(Math.sin(roll * 9)) - 200 * roll;
  return (
    <AbsoluteFill style={{background: 'linear-gradient(120deg, #a87246, #8a5a35 60%, #6d4426)'}}>
      <svg width={W} height={H}>
        {Array.from({length: 26}, (_, i) => <path key={i} d={`M-10 ${i * 44 + 10}q480 ${(i % 5) * 7 - 14} 960 0t960 0`} stroke="#4f2f18" strokeWidth={2 + (i % 3) * 2} opacity={0.18} fill="none" />)}
        <rect x={OX - 26} y={OY - 14} width={S * 8 + 76} height={S * 8 + 76} rx={22} fill="#2b170b" opacity={0.4} /><rect x={OX - 38} y={OY - 38} width={S * 8 + 76} height={S * 8 + 76} rx={20} fill="#1f5a43" /><rect x={OX - 26} y={OY - 26} width={S * 8 + 52} height={S * 8 + 52} rx={12} fill="none" stroke="#f2c14e" strokeWidth={5} />
        {TX.map((q, i) => { const [x, y] = c(q.x, q.y), odd = (q.x + q.y) % 2; return <g key={i}><rect x={x - S / 2} y={y - S / 2} width={S} height={S} fill={odd ? '#f6ead0' : ['#8fc7a0', '#f4b27a', '#8fbcd6'][(q.x + q.y * 2) % 3]} /><g opacity={0.5} transform={`translate(${x} ${y})`}>{q.k === 0 ? <path d="M-22 16L-6 -4L6 6L24 -18" stroke="#1f5a43" strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : q.k === 1 ? <g fill="#1f5a43"><rect x={-22} y={2} width={11} height={20} /><rect x={-5} y={-8} width={11} height={30} /><rect x={12} y={-20} width={11} height={42} /></g> : q.k === 2 ? <path d="M-24 -16L-8 4L4 -4L24 18" stroke="#b5352c" strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : q.k === 3 ? <circle r={14} fill="none" stroke="#a3701c" strokeWidth={6} /> : null}</g></g>; })}
        {LD.map(([a, b], i) => { const an = Math.atan2(b[1] - a[1], b[0] - a[0]), nx = -Math.sin(an) * 26, ny = Math.cos(an) * 26, n = 9; const P = (o: number) => `M${a[0] + nx + o} ${a[1] + ny + o}L${b[0] + nx + o} ${b[1] + ny + o}M${a[0] - nx + o} ${a[1] - ny + o}L${b[0] - nx + o} ${b[1] - ny + o}` + Array.from({length: n}, (_, k) => { const u = (k + 0.5) / n, x = a[0] + (b[0] - a[0]) * u + o, y = a[1] + (b[1] - a[1]) * u + o; return `M${x + nx} ${y + ny}L${x - nx} ${y - ny}`; }).join(''); return <g key={i} strokeLinecap="round"><path d={P(11)} stroke="#1c120a" strokeWidth={14} opacity={0.25} /><path d={P(0)} stroke="#8a5a1c" strokeWidth={15} /><path d={P(-2)} stroke="#f2c14e" strokeWidth={8} /></g>; })}
        {SN.map((s, i) => { const pt = Array.from({length: 61}, (_, k) => sp(s, k / 60, t)), d = 'M' + pt.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L'), hd = pt[0], a = Math.atan2(pt[0][1] - pt[3][1], pt[0][0] - pt[3][0]) * 57.3, tg = Math.max(0, wave(t, 5, s.p)); return <g key={i} strokeLinecap="round" strokeLinejoin="round" fill="none"><path d={d} transform="translate(12 16)" stroke="#1c120a" strokeWidth={38} opacity={0.28} />
          {pt.slice(0, -1).map((p, k) => <path key={k} d={`M${p[0]} ${p[1]}L${pt[k + 1][0]} ${pt[k + 1][1]}`} stroke={s.d} strokeWidth={42 * (1 - (k / 60) ** 2 * 0.86)} />)}{pt.slice(0, -1).map((p, k) => <path key={k} d={`M${p[0]} ${p[1]}L${pt[k + 1][0]} ${pt[k + 1][1]}`} stroke={k % 6 < 3 ? s.c : '#ffd98a'} strokeWidth={31 * (1 - (k / 60) ** 2 * 0.86)} strokeLinecap="butt" />)}
          <g transform={`translate(${hd[0]} ${hd[1]}) rotate(${a})`}><path d={`M44 0h${26 * tg}l${12 * tg} -8m${-12 * tg} 8l${12 * tg} 8`} stroke="#b5123a" strokeWidth={5} /><ellipse cx={12} rx={40} ry={31} fill={s.c} stroke={s.d} strokeWidth={6} /><circle cx={20} cy={-15} r={9} fill="#fff8e0" /><circle cx={20} cy={15} r={9} fill="#fff8e0" /><circle cx={23} cy={-15} r={4.5} fill="#1c120a" /><circle cx={23} cy={15} r={4.5} fill="#1c120a" /></g></g>; })}
        <Pawn p={c(5, 6)} k={0.95} a="#4d8fd6" b="#1f4f8a" /><Pawn p={c(0, 0)} k={0.95} a="#f2c14e" b="#8a5a1c" /><Pawn p={pos} k={1.05 + 0.3 * hop} a="#3fb58a" b="#14614a" />
        <g transform={`translate(${dx} ${dy}) rotate(${-18 + roll * 520 + 400 * ez((t - 0.86) / 0.12)})`}><rect x={-52} y={-36} width={130} height={130} rx={24} fill="#1c120a" opacity={0.35} /><rect x={-66} y={-66} width={132} height={132} rx={26} fill="#fffaf0" /><rect x={-66} y={-66} width={132} height={132} rx={26} fill="none" stroke="#d8cdb6" strokeWidth={7} />{PIP[face].map(([x, y], i) => <circle key={i} cx={x * 34} cy={y * 34} r={14} fill="#b5352c" />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
