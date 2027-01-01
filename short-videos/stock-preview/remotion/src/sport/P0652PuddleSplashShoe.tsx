import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {clamp, ease, fr, G, lerp, pl, seq, sm, Sv} from './P0601StartCorral';

const r = mulberry32(311), DP = seq(110, () => { const a = Math.PI + r() * Math.PI; return {vx: Math.cos(a) * (200 + r() * 620), vy: 320 + r() * 760, s: 3 + r() * 10, d: r() * 0.08, z: r()}; }), RN = seq(60, () => ({x: r() * W, p: r(), k: 3 + Math.floor(r() * 3), l: 30 + r() * 60})), BK = seq(22, () => ({x: r() * W, y: 60 + r() * 380, s: 20 + r() * 50, p: r()}));
const SH = (
  <g>
    <path d="M-250 40C-286 48 -292 92 -262 108C-150 138 120 140 262 116C316 106 318 66 280 50Z" fill="url(#mid)" /><path d="M-268 92C-150 128 130 128 292 92C288 106 278 114 262 117C120 141 -150 139 -262 108Z" fill="#9be22d" />
    {seq(16, (i) => <path key={i} d={`M${-240 + i * 33} ${122 + 4 * Math.sin((i / 15) * Math.PI)}v10h17v-10Z`} fill="#24313c" />)}
    <path d="M-250 48C-272 -30 -264 -120 -236 -186C-218 -206 -192 -196 -178 -174C-146 -140 -92 -146 -62 -186C-48 -204 -22 -200 -8 -180C44 -98 122 -50 216 -26C274 -12 296 22 282 58C130 78 -120 74 -250 48Z" fill="url(#up)" />
    <path d="M150 -44C124 -16 118 26 128 70C192 68 246 64 282 58C296 22 274 -12 216 -26C192 -32 170 -38 150 -44Z" fill="#33444f" /><path d="M-250 48C-262 2 -264 -50 -256 -104C-204 -104 -164 -48 -158 62C-190 59 -222 54 -250 48Z" fill="#33444f" />
    <path d="M-128 30L-92 -40L-56 30L-20 -28L16 32L50 -14L84 34" stroke="#9be22d" strokeWidth={13} fill="none" strokeLinejoin="round" strokeLinecap="round" />
    {seq(60, (i) => <circle key={i} cx={-130 + (i % 15) * 17 + (Math.floor(i / 15) % 2) * 8} cy={-112 + Math.floor(i / 15) * 15 + (i % 15) * 4.6} r={2.6} fill="#11202a" opacity={i % 15 > 2 && i % 15 < 13 ? 0.35 : 0} />)}
    {seq(5, (i) => <path key={i} d={`M${-14 + i * 31} ${-152 + i * 27}l-38 40`} stroke="#eaf3f6" strokeWidth={13} strokeLinecap="round" />)}<path d="M-236 -186C-218 -206 -192 -196 -178 -174C-146 -140 -92 -146 -62 -186" stroke="#11202a" strokeWidth={17} fill="none" strokeLinecap="round" /><path d="M-246 -150C-258 -90 -258 -30 -250 20" stroke="#fff" strokeWidth={7} opacity={0.35} fill="none" />
  </g>
);
/** Makro kasut mencecah lopak: mahkota air naik dan jatuh, dua kali. */
export const P0652PuddleSplashShoe: React.FC = () => {
  const t = useT(), u = fr(2 * t + 0.28), dn = u < 0.2 ? 1 - ease(u / 0.2) : u < 0.55 ? 0 : ease((u - 0.55) / 0.3), y = -430 * dn, x = (u < 0.2 ? -1 : 1) * 260 * dn, rot = u < 0.2 ? -18 * dn : 34 * dn, s = (u - 0.17) / 0.5, gy = 820;
  const on = s > 0 && s < 1, hgt = on ? Math.sin(Math.PI * clamp(s * 1.05)) : 0;
  const crown = (q: number, f: string, o: number) => on ? <path d={sm([...seq(19, (i) => { const a = Math.PI * (1 - i / 18), R = (330 + 300 * s) * q, sp = i % 2 ? 1 : 0.55 + 0.2 * Math.sin(i * 2.3); return [760 + Math.cos(a) * R * (1 + (i % 2) * 0.12), gy + Math.sin(a) * -18 - hgt * 260 * q * sp * (0.6 + 0.4 * Math.abs(Math.cos(a)))]; }), [760 + 330 * q * 0.96 + 300 * s * q, gy + 14], [760, gy + 40], [760 - 330 * q * 0.96 - 300 * s * q, gy + 14]], true)} fill={f} opacity={o * (1 - s ** 3)} /> : null;
  return (
    <Sv>
      <defs><G id="b" s={[[0, '#22384b'], [0.6, '#6d8ea2'], [1, '#8fb0bf']]} /><G id="w" s={[[0, '#9dbccb'], [0.25, '#4f7488'], [1, '#162634']]} /><G id="up" a={[0, 0, 1, 1]} s={[[0, '#6f8796'], [0.5, '#4d6473'], [1, '#2c3c48']]} /><G id="mid" s={[[0, '#ffffff'], [1, '#bccbd3']]} /><G id="cr" s={[[0, '#f4fcff', 0.95], [1, '#9cc6d8', 0.45]]} /></defs>
      <rect width={W} height={640} fill="url(#b)" />{BK.map((b, i) => <circle key={i} cx={b.x} cy={b.y} r={b.s} fill={i % 3 ? '#dff0f7' : '#ffd59a'} opacity={0.1 + 0.06 * wave(t, 2, b.p)} />)}
      <path d={pl([[0, 560], [W, 590], [W, 650], [0, 650]])} fill="#3f5a69" opacity={0.6} /><rect y={620} width={W} height={460} fill="url(#w)" />
      {/* pantulan kasut */}
      <g transform={`translate(${760 + x} ${2 * gy - (gy - 112 + y) + 30}) scale(1 -0.86) rotate(${rot})`} opacity={0.22}>{SH}</g>
      {seq(13, (i) => <path key={i} d={`M${-100 + (i * 173) % 400} ${660 + i * 32}${seq(5, () => 'q110 -7 220 0t220 0').join('')}`} stroke="#d6ebf3" strokeWidth={2 + i * 0.35} fill="none" opacity={0.18} strokeDasharray="170 90" strokeDashoffset={(i % 2 ? 1 : -1) * 260 * t} />)}
      {[0, 0.13, 0.26].map((o, i) => { const q = fr(2 * t + 0.28 - 0.18 - o); return <ellipse key={i} cx={760} cy={gy + 20} rx={260 + q * 900} ry={(260 + q * 900) * 0.16} fill="none" stroke="#eefaff" strokeWidth={12 * (1 - q)} opacity={(1 - q) ** 1.5 * 0.8} />; })}
      {crown(1.05, 'url(#cr)', 0.55)}
      <ellipse cx={760 + x * 0.6} cy={gy + 20} rx={300 * (1 - dn * 0.4)} ry={30 * (1 - dn * 0.4)} fill="#0d1a24" opacity={0.45 * (1 - dn * 0.6)} />
      <g transform={`translate(${760 + x} ${gy - 112 + y}) rotate(${rot} 200 90)`}>{SH}</g>
      {crown(0.86, 'url(#cr)', 0.62)}
      {DP.map((d, i) => { const q = (u - 0.17 - d.d) * 1.45; if (q < 0 || q > 1) return null; const X = 760 + d.vx * q + (d.vx > 0 ? 160 : -160), Y = gy - d.vy * q + 1050 * q * q; return Y > gy + 30 ? null : <g key={i}><ellipse cx={X} cy={Y} rx={d.s * 0.85} ry={d.s * (1 + 0.5 * Math.abs(q - 0.35))} fill="#d9f0fa" opacity={0.85} /><circle cx={X - d.s * 0.25} cy={Y - d.s * 0.3} r={d.s * 0.3} fill="#fff" /></g>; })}
      {RN.map((q, i) => { const Y = fr(q.p + t * q.k) * 1200 - 90; return <path key={i} d={`M${q.x} ${Y}l${-q.l * 0.12} ${q.l}`} stroke="#e6f4fa" strokeWidth={2} opacity={0.25} />; })}
      <rect width={W} height={H} fill="#0d1a24" opacity={lerp(0, 0.04, hgt) + 0 * TAU} />
    </Sv>
  );
};
