import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Poster geometri: ikan melompat naik tangga ikan bertingkat, setiap lompatan melengkung ke kolam berikut. */
const RD = '#e4482f', NV = '#17305c', CR = '#f6ead0', BL = '#3f86c9', LB = '#9fcbe8';
const N = 6, SW = 300, SHH = 122, X0 = -60, Y0 = 968; // langkah
const step = (i: number) => ({x: X0 + i * SW, y: Y0 - i * SHH}); // tepi kiri kolam i, paras air
const r = mulberry32(48);
const SPR = Array.from({length: 12}, () => ({a: r(), h: 0.4 + r() * 0.6, s: 5 + r() * 9}));
export const F342FishLadder: React.FC = () => {
  const t = useT();
  // satu ikan = satu kolam setiap 1/3 loop; jujukan berulang sama untuk semua kolam
  const J = 3, f = (t * J) % 1;
  const leap = (u: number) => { // u 0..1: renang 0..0.42 kemudian lompat
    if (u < 0.42) { const v = u / 0.42, e = v * v; return {dx: 60 + e * 140, dy: 40 - 26 * e, a: 50 * (1 - Math.min(1, v * 2.2)) ** 2 - 8 * Math.min(1, v * 2.2) - 54 * e, air: false, v}; }
    const v = (u - 0.42) / 0.58; return {dx: 200 + v * 160, dy: 14 - v * SHH - 4 * 128 * v * (1 - v) + 26 * v, a: -62 + 112 * v, air: true, v};
  };
  const Fish = (i: number) => { const s = step(i), q = leap(f), w = wave(t, 12, 0) * (q.air ? 6 : 12), under = q.v > 0.93 && q.air ? 1 - (q.v - 0.93) / 0.07 * 0 : 1; return <g key={i} transform={`translate(${s.x + q.dx} ${s.y + q.dy}) rotate(${q.a}) scale(1.12)`} opacity={under}>
    <path d={`M74 0C50 -34 -6 -38 -50 -12L-92 ${-32 + w}L-80 ${w}L-92 ${32 + w}L-50 12C-6 38 50 34 74 0Z`} fill={RD} /><path d={`M74 0C50 34 -6 38 -50 12L-50 0Z`} fill={CR} /><path d="M10 -29L-14 -50L-26 -23ZM0 28L-16 46L-26 22Z" fill="#a82c1a" /><path d="M40 -22A34 34 0 0 1 40 22" stroke="#a82c1a" strokeWidth={6} fill="none" /><circle cx={54} cy={-7} r={6} fill={NV} />{[16, -2, -20].map((x) => <circle key={x} cx={x} cy={-13} r={4} fill="#ff9a7a" />)}</g>; };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: CR}}>
      <rect width={W} height={H} fill={CR} />
      {/* bentuk geometri latar */}
      <circle cx={560} cy={330} r={210} fill="#f2c14e" /><path d="M0 760L300 430L520 660L760 380L1010 640V1080H0Z" fill="#d8c9a4" /><path d="M300 430L420 556L340 600L268 540L210 530Z" fill="#fffaf0" /><path d="M760 380L880 506L800 540L716 496L690 460Z" fill="#fffaf0" />
      {[[180, 150, 230], [860, 200, 280], [1120, 96, 190]].map(([x, y, w], i) => <g key={i} transform={`translate(${wave(t, 1, i * 0.3) * 40} 0)`}><rect x={x} y={y} width={w} height={26} rx={13} fill="#fffaf0" /><rect x={x + 50} y={y + 34} width={w * 0.6} height={18} rx={9} fill="#e6d7b2" /></g>)}
      {Array.from({length: 9}, (_, i) => { const x = 40 + i * 118, y = 800 - ((i * 53) % 70); return <g key={i} transform={`translate(${x} ${y})`}><path d={`M-40 160L${wave(t, 1, i * 0.1) * 3} -40L0 160Z`} fill="#3f7a5a" /><path d={`M40 160L${wave(t, 1, i * 0.1) * 3} -40L0 160Z`} fill="#25553f" /></g>; })}
      {/* kolam bertingkat dari kanan ke kiri supaya bertindih betul */}
      {Array.from({length: N + 2}, (_, i) => N + 1 - i).map((i) => { const s = step(i), id = `p${i}`; return (
        <g key={i}>
          <path d={`M${s.x} ${s.y - 34}H${s.x + SW + 4}V1090H${s.x}Z`} fill={NV} /><path d={`M${s.x + 30} ${s.y}H${s.x + SW + 34}V${s.y + 96}H${s.x + 30}Z`} fill={BL} />
          <clipPath id={id}><path d={`M${s.x + 30} ${s.y - 8}H${s.x + SW}V${s.y + 96}H${s.x + 30}Z`} /></clipPath>
          <g clipPath={`url(#${id})`}><path d={`M${s.x - 60} ${s.y + 110}V${s.y}` + Array.from({length: 19}, (_, k) => `L${s.x - 60 + k * 24} ${(s.y + 5 * Math.sin(TAU * (k / 6 + 3 * t))).toFixed(1)}`).join('') + 'V' + (s.y + 110) + 'Z'} fill={LB} /><path d={`M${s.x - 60} ${s.y + 110}V${s.y + 26}` + Array.from({length: 19}, (_, k) => `L${s.x - 60 + k * 24} ${(s.y + 26 + 6 * Math.sin(TAU * (k / 5 + 2 * t + 0.3))).toFixed(1)}`).join('') + 'V' + (s.y + 110) + 'Z'} fill={BL} />{[0, 1, 2].map((k) => { const u = (t * 3 + k / 3) % 1; return <path key={k} d={`M${s.x + SW - 20 - u * 230} ${s.y + 56 + k * 12}h-34`} stroke={LB} strokeWidth={7} strokeLinecap="round" opacity={Math.sin(Math.PI * u)} />; })}</g>
          {/* corak konkrit */}
          {Array.from({length: 4}, (_, k) => <circle key={k} cx={s.x + 54 + k * 66} cy={s.y + 136} r={8} fill="#2c4a80" />)}<path d={`M${s.x + 30} ${s.y + 170}H${s.x + SW - 20}M${s.x + 30} ${s.y + 204}H${s.x + SW - 80}`} stroke="#2c4a80" strokeWidth={9} strokeLinecap="round" />
        </g>); })}
      {/* air melimpah ke kolam bawah */}
      {Array.from({length: N + 1}, (_, i) => { const a = step(i + 1), b = step(i); return <g key={i}>
        <path d={`M${a.x + 44} ${a.y - 6}H${a.x + 4}C${a.x - 30} ${a.y - 4} ${a.x - 40} ${a.y + 40} ${a.x - 44} ${b.y + 8}H${a.x - 8}C${a.x - 6} ${a.y + 50} ${a.x + 2} ${a.y + 34} ${a.x + 44} ${a.y + 30}Z`} fill={LB} /><path d={`M${a.x + 30} ${a.y + 6}C${a.x - 10} ${a.y + 6} ${a.x - 22} ${a.y + 50} ${a.x - 26} ${b.y + 4}`} stroke="#fffaf0" strokeWidth={8} fill="none" strokeLinecap="round" strokeDasharray="22 16" strokeDashoffset={-((t * 12) % 1) * 38} />
        {Array.from({length: 5}, (_, k) => { const u = (t * 6 + k / 5) % 1; return <circle key={k} cx={a.x - 28 + (k - 2) * 17} cy={b.y - 26 * Math.sin(Math.PI * u)} r={6 + 11 * Math.sin(Math.PI * u)} fill="#fffaf0" />; })}</g>; })}
      {Array.from({length: N + 1}, (_, i) => Fish(i))}
      {/* percikan masuk/keluar */}
      {Array.from({length: N + 1}, (_, i) => { const s = step(i); return <g key={i}>{[[0.4, 206, 0], [0.98, 360 - SW, 0]].map(([c, dx], z) => { const v = ((f - c + 1) % 1) / 0.3; return v < 1 ? <g key={z}>{SPR.map((p, k) => <circle key={k} cx={s.x + dx + (p.a - 0.5) * 170 * v} cy={s.y - 4 * 88 * p.h * v * (1 - v)} r={p.s * (1 - v)} fill={k % 3 ? '#fffaf0' : LB} />)}<ellipse cx={s.x + dx} cy={s.y + 3} rx={20 + 80 * v} ry={4 + 9 * v} fill="none" stroke="#fffaf0" strokeWidth={6 * (1 - v)} /></g> : null; })}</g>; })}
    </svg>
  );
};
void H;
