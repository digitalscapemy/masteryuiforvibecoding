import React from 'react';
import {useT, wave} from '../lib';
import {arr, C, G, mod, P2, rnd, S, sh, Wheel} from './kit1720';

/** Fizik suspensi: basikal gunung merentas taman batu, fork dan lengan belakang memampat. */
const P = 2640, K = 1.5, RK = rnd(11, 17, (r, i) => ({x: i * 155 + 20 + r() * 50, w: 80 + r() * 50, h: 34 + r() * 78, c: r()}));
const hg = (x: number) => { let h = 0; for (const k of RK) for (const o of [-P, 0, P]) { const d = (mod(x, P) - k.x - o) / k.w; if (Math.abs(d) < 1) h = Math.max(h, k.h * (1 - d * d) ** 0.7); } return h; };
const roll = (x: number) => { let m = 0; for (let i = -7; i <= 7; i++) { const d = i * 20; m = Math.max(m, hg(x + d) - (156 - Math.sqrt(Math.max(0, 156 * 156 - d * d)))); } return m; };
const soft = (x: number, w: number) => { let s = 0; for (let i = -6; i <= 6; i++) s += roll(x + i * w); return s / 13; };
export const P0871RockGarden: React.FC = () => {
  const t = useT(), sc = t * P, GY = 850, BX = 900, rx = BX - 240, fx = BX + 243, ry = GY - 156 - roll(sc + rx), fy = GY - 156 - roll(sc + fx), br = GY - 156 - soft(sc + rx, 26) * 0.72 - 14, bf = GY - 156 - soft(sc + fx, 26) * 0.72 - 14, a = t * 360 * 3, ang = Math.atan2(bf - br, fx - rx), ca = Math.cos(ang), sa = Math.sin(ang);
  const mxx = (rx + fx) / 2, myy = (br + bf) / 2, T = (x: number, y: number): P2 => { const u = (x - 35) * K, v = y * K; return [mxx + u * ca - v * sa, myy + u * sa + v * ca]; };
  const bb = T(0, 14), sc_ = T(-36, -92), sd = T(-60, -168), ht = T(112, -152), hb = T(126, -116), pv = T(-14, -12), lk = T(-44, -64), ln = (p: P2, q: P2, w: number, c: string) => <path d={`M${p}L${q}`} stroke={c} strokeWidth={w} strokeLinecap="round" />, mid = (p: P2, q: P2, k: number): P2 => [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k], dx = fx - hb[0], dy = fy - hb[1], L0 = Math.hypot(dx, dy), lo: P2 = [fx - (dx / L0) * 104, fy - (dy / L0) * 104], F = '#f2b21b', cr = t * Math.PI * 2;
  const sp = (p: P2, q: P2) => arr(13, (i) => { const k = i / 12, m = mid(p, q, k), nx = -(q[1] - p[1]), ny = q[0] - p[0], l = Math.hypot(nx, ny) || 1, s = i === 0 || i === 12 ? 0 : i % 2 ? 13 : -13; return `${m[0] + (nx / l) * s} ${m[1] + (ny / l) * s}`; }).join('L');
  return <S bg="#cfe3d6">
    <defs><G id="s" s={[[0, '#8fc3c9'], [1, '#e8efd2']]} /><G id="g" s={[[0, '#4f7a4b'], [0.14, '#54483a'], [1, '#2a231c']]} /></defs>
    <rect width={1920} height={1080} fill="url(#s)" />
    {[[1, 470, '#9cc2b2'], [2, 590, '#74a58b']].map(([v, y, c], j) => <g key={j} transform={`translate(${-mod(t * (v as number)) * 1920} 0)`}>{[0, 1].map((q) => <path key={q} transform={`translate(${q * 1920} 0)`} d={`M0 ${y}L240 ${(y as number) - 190}L430 ${(y as number) - 50}L700 ${(y as number) - 250}L960 ${(y as number) - 40}L1230 ${(y as number) - 210}L1500 ${(y as number) - 30}L1720 ${(y as number) - 150}L1920 ${y}V900H0Z`} fill={c as string} />)}</g>)}
    <g transform={`translate(${-mod(t * 3) * 1920} 0)`}>{[0, 1].map((q) => rnd(5, 15, (r, i) => { const x = q * 1920 + i * 128 + r() * 40, h = 240 + r() * 200; return <g key={q + '-' + i}>{arr(4, (k) => <path key={k} d={`M${x} ${830 - h + k * h * 0.2}l${34 + k * 20} ${h * 0.34}h${-68 - k * 40}z`} fill={i % 2 ? '#3d7558' : '#4c8a67'} />)}</g>; }))}</g>
    <rect y={GY - 10} width={1920} height={250} fill="url(#g)" />
    {[-1, 0, 1].map((o) => RK.map((k, i) => { const x = k.x + o * P - sc; return x > -200 && x < 2120 ? <g key={o + '-' + i} transform={`translate(${x} ${GY})`}><path d={C([[-k.w, 26], [-k.w * 0.94, -k.h * 0.3], [-k.w * 0.55, -k.h * 0.84], [0, -k.h], [k.w * 0.55, -k.h * 0.84], [k.w * 0.94, -k.h * 0.3], [k.w, 26], [0, 44]], true)} fill={sh('#76808a', -0.1 + k.c * 0.25)} /><path d={C([[-k.w * 0.7, -k.h * 0.5], [-k.w * 0.3, -k.h * 0.85], [k.w * 0.25, -k.h * 0.88], [k.w * 0.1, -k.h * 0.5], [-k.w * 0.4, -k.h * 0.3]], true)} fill="#c3ccd2" opacity={0.55} /><path d={`M${k.w * 0.3} ${-k.h * 0.6}l${k.w * 0.14} ${k.h * 0.5}l${-k.w * 0.1} ${k.h * 0.3}`} stroke="#4a525a" strokeWidth={4} fill="none" strokeLinejoin="round" /></g> : null; }))}
    {/* basikal */}
    <g fill="none"><ellipse cx={BX} cy={GY + 8} rx={330} ry={12} fill="#1b1712" opacity={0.35} />
      <g transform={`translate(${rx} ${ry}) scale(1.5)`}><Wheel r={104} a={a} tw={19} n={16} c={{tire: '#1d2226', rim: '#4b555d', sp: '#dfe6ea'}} /></g><g transform={`translate(${fx} ${fy}) scale(1.5)`}><Wheel r={104} a={a} tw={19} n={16} c={{tire: '#1d2226', rim: '#4b555d', sp: '#dfe6ea'}} /></g>
      <path d={`M${rx} ${ry - 17}L${bb[0]} ${bb[1] - 31}M${rx} ${ry + 17}L${bb[0]} ${bb[1] + 31}`} stroke="#59636c" strokeWidth={5} strokeDasharray="8 5" strokeDashoffset={-t * 13 * 30} />
      {ln(bb, [bb[0] - 75 * Math.cos(cr), bb[1] - 75 * Math.sin(cr)], 11, '#59636c')}
      {ln([rx, ry], pv, 15, '#c98a0c')}{ln([rx, ry], lk, 12, '#c98a0c')}<path d={`M${lk}L${mid(hb, bb, 0.42)}`} stroke="#22282d" strokeWidth={17} strokeLinecap="round" /><path d={`M${sp(mid(lk, mid(hb, bb, 0.42), 0.12), mid(lk, mid(hb, bb, 0.42), 0.72))}`} stroke="#e2483d" strokeWidth={6} strokeLinejoin="round" />
      {ln(sc_, T(114, -142), 19, F)}{ln(hb, bb, 25, F)}{ln(bb, sc_, 20, F)}{ln(sc_, sd, 11, '#22282d')}{ln(mid(sc_, T(114, -142), 0.06), mid(sc_, T(114, -142), 0.94), 4, '#ffe29a')}
      {ln(hb, lo, 14, '#dfe6ea')}{ln(lo, [fx, fy], 23, '#22282d')}{ln(ht, hb, 28, F)}<path d={`M${ht}L${T(108, -164)}L${T(130, -172)}L${T(104, -184)}`} stroke="#22282d" strokeWidth={13} strokeLinejoin="round" strokeLinecap="round" /><path d={`M${T(-92, -174)}Q${T(-50, -184)} ${T(-18, -172)}`} stroke="#22282d" strokeWidth={17} strokeLinecap="round" />
      <circle cx={bb[0]} cy={bb[1]} r={31} stroke="#aab4bc" strokeWidth={8} />{ln(bb, [bb[0] + 75 * Math.cos(cr), bb[1] + 75 * Math.sin(cr)], 11, '#aab4bc')}<rect x={bb[0] + 75 * Math.cos(cr) - 22} y={bb[1] + 75 * Math.sin(cr) - 6} width={44} height={12} rx={4} fill="#22282d" />
    </g>
    {rnd(9, 20, (r, i) => { const q = mod(t * (9 + (i % 4)) + r()); return <circle key={i} cx={rx - 90 - q * 260} cy={GY - 10 - Math.sin(Math.PI * q) * (40 + r() * 120)} r={(4 + r() * 9) * (1 - q)} fill={i % 2 ? '#54483a' : '#8a7860'} />; })}
    <path d={C(arr(20, (i) => [i * 104 - 20, 990 + 12 * Math.sin(i * 1.7)] as P2)) + 'V1100H-20Z'} fill="#2f5a3c" /><g transform={`translate(${-mod(t * 2) * P} 0)`}>{[0, 1].map((q) => rnd(3, 40, (r, i) => { const x = q * P + i * 66 + r() * 30, w = 6 * wave(t, 3, r()); return <path key={q + '-' + i} d={`M${x} 1086q${-16 + w} -60 ${-34 + w} -84M${x} 1086q${w} -74 ${4 + w} -110M${x} 1086q${18 + w} -60 ${40 + w} -78`} stroke={i % 2 ? '#3f7a50' : '#5b9a63'} strokeWidth={8} strokeLinecap="round" fill="none" />; }))}</g>
  </S>;
};
