import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {cam, fr, G, lerp, mix, pl, seq, sm, Sv} from './P0601StartCorral';

const C = cam({y: 3.4, f: 1000, cy: 520, pitch: 0.05}), r = mulberry32(61);
const ROWS = seq(17, (i) => ({z: 62 * 0.845 ** i, c: r()}));
const COCO = [[-560, 1, 0.1], [-700, 0.8, 0.5], [620, 0.9, 0.3], [760, 1.15, 0.7]];
/** Batas sawah dengan gerbang buluh; poster perjalanan vintaj. */
export const P0619PaddyCauseway: React.FC = () => {
  const t = useT(), pw = 1.5;
  return (
    <Sv>
      <defs><G id="s" s={[[0, '#f7c65b'], [0.6, '#fbe3a0'], [1, '#fdf1cb']]} /></defs>
      <rect width={W} height={H} fill="url(#s)" />
      {seq(18, (i) => <path key={i} d={pl([[960, 470], [960 + Math.cos((i / 18) * TAU + t * TAU / 18 - 0.06) * 1400, 470 + Math.sin((i / 18) * TAU + t * TAU / 18 - 0.06) * 1400], [960 + Math.cos((i / 18) * TAU + t * TAU / 18 + 0.1) * 1400, 470 + Math.sin((i / 18) * TAU + t * TAU / 18 + 0.1) * 1400]])} fill="#fff3c9" opacity={0.55} />)}
      <circle cx={960} cy={420} r={120} fill="#f2853f" />
      <path d={sm([[-60, 500], [180, 390], [380, 460], [620, 360], [860, 470], [1100, 400], [1330, 470], [1580, 350], [1800, 450], [1980, 400]]) + 'V620H-60Z'} fill="#7fae84" /><path d={sm([[-60, 530], [240, 470], [520, 520], [800, 470], [1120, 520], [1440, 460], [1700, 520], [1980, 480]]) + 'V620H-60Z'} fill="#4f8a68" />
      {COCO.map(([x, s, p], i) => <g key={i} transform={`translate(${960 + x} 552) scale(${s})`}><path d="M-6 0Q4 -80 18 -190L28 -188Q18 -80 10 0Z" fill="#3d4b3a" /><g transform="translate(23 -190)">{[-170, -140, -105, -70, -35, -5].map((a, k) => <path key={k} d="M0 0Q50 -34 112 12Q50 -6 0 8Z" fill={k % 2 ? '#2d6a4d' : '#3f7f55'} transform={`rotate(${a + 4 * wave(t, 2, p + k * 0.1)})`} />)}</g></g>)}
      {/* petak sawah */}
      <path d={pl([C(-200, 0, 70), C(200, 0, 70), C(200, 0, 2), C(-200, 0, 2)])} fill="#5f9f4f" />
      {ROWS.map((w, k) => { const s = C(0, 0, w.z)[2], n = Math.ceil(1100 / (s * 0.33)) + 1, far = w.z / 62, c = mix(['#3f8a3d', '#4f9b43', '#62a94a'][k % 3], '#b9cf6a', far * 0.8); return [-1, 1].map((d) => { let p = ''; for (let i = 0; i < n; i++) { const X = d * (pw + 0.35 + i * 0.33 + (k % 2) * 0.16), b = C(X, 0, w.z), q = s * 0.17 * Math.sin(TAU * (X * 0.06 - 2 * t + k * 0.05)), h = s * (0.75 + 0.12 * Math.sin(i * 2.3 + k)); p += `M${b[0] - s * 0.13} ${b[1] + s * 0.1}Q${b[0] - s * 0.1 + q * 0.4} ${b[1] - h * 0.6} ${b[0] - s * 0.16 + q} ${b[1] - h}Q${b[0] + q * 0.4} ${b[1] - h * 0.6} ${b[0]} ${b[1]}Q${b[0] + s * 0.05 + q * 0.4} ${b[1] - h * 0.7} ${b[0] + s * 0.18 + q} ${b[1] - h * 0.92}Q${b[0] + s * 0.14 + q * 0.3} ${b[1] - h * 0.5} ${b[0] + s * 0.13} ${b[1] + s * 0.1}Z`; } const e = C(d * (pw + 0.2), 0, w.z); return <g key={`${k}${d}`}><path d={`M${e[0]} ${e[1]}H${d > 0 ? 1960 : -40}V${e[1] + s * 1}H${e[0]}Z`} fill={mix(c, '#1f5a35', 0.35)} /><path d={p} fill={c} /></g>; }); })}
      {/* batas */}
      <path d={pl([C(-pw, 0.25, 62), C(pw, 0.25, 62), C(pw, 0.25, 2), C(-pw, 0.25, 2)])} fill="#d99a55" /><path d={pl([C(-pw * 0.55, 0.25, 62), C(pw * 0.55, 0.25, 62), C(pw * 0.55, 0.25, 2), C(-pw * 0.55, 0.25, 2)])} fill="#edbd7a" />
      {[9, 13, 19, 28].reverse().map((z, k) => [-1, 1].map((d) => { const b = C(d * pw * 1.05, 0.25, z), s = b[2], w = s * 0.1 * wave(t, 3, z * 0.1 + d * 0.2); return <g key={`${k}${d}`}><path d={`M${b[0]} ${b[1]}v${-s * 1.9}`} stroke="#6d5a2c" strokeWidth={s * 0.06} /><path d={`M${b[0]} ${b[1] - s * 1.9}Q${b[0] + d * s * 0.5} ${b[1] - s * 1.95 + w} ${b[0] + d * s * 0.95} ${b[1] - s * 1.5 + w}L${b[0]} ${b[1] - s * 1.15}Z`} fill={k % 2 ? '#d9482f' : '#fdf1cb'} /></g>; }))}
      {/* gerbang buluh */}
      {(() => { const z = 6.2, a = C(-1.75, 0, z), b = C(1.75, 0, z), s = a[2], top = a[1] - s * 3.5, Bm = ({x, y0, y1}: {x: number; y0: number; y1: number}) => <g><path d={`M${x - s * 0.08} ${y0}V${y1}H${x + s * 0.08}V${y0}Z`} fill="#b9b04a" /><path d={`M${x + s * 0.02} ${y0}V${y1}H${x + s * 0.08}V${y0}Z`} fill="#8c8434" />{seq(6, (i) => <path key={i} d={`M${x - s * 0.1} ${lerp(y0, y1, (i + 0.5) / 6)}h${s * 0.2}`} stroke="#6f6828" strokeWidth={s * 0.035} />)}</g>; return <g>{[a[0] - s * 0.3, a[0], b[0], b[0] + s * 0.3].map((x, i) => <Bm key={i} x={x} y0={a[1] + 20} y1={top + (i % 3 ? 0 : s * 0.25)} />)}
        {[0, 0.55].map((o) => <path key={o} d={`M${a[0] - s * 0.55} ${top + s * o + s * 0.12}H${b[0] + s * 0.55}`} stroke={o ? '#a39a3f' : '#c6bd57'} strokeWidth={s * 0.15} strokeLinecap="round" />)}<path d={`M${a[0] + s * 0.25} ${top + s * 0.1}H${b[0] - s * 0.25}V${top + s * 0.66}H${a[0] + s * 0.25}Z`} fill="#d9482f" />{seq(5, (i) => <path key={i} d={`M${a[0] + s * (0.72 + i * 0.5)} ${top + s * 0.18}l${s * 0.19} ${s * 0.2}l${-s * 0.19} ${s * 0.2}l${-s * 0.19} ${-s * 0.2}Z`} fill={fr(t * 2 - i / 5) < 0.3 ? '#fff' : '#f7c65b'} />)}
        {seq(13, (i) => { const x = lerp(a[0], b[0], (i + 0.5) / 13), y = top + s * 0.72; return <path key={i} d={`M${x - s * 0.1} ${y}h${s * 0.2}l${-s * 0.1 + s * 0.06 * wave(t, 3, i * 0.12)} ${s * 0.3}Z`} fill={i % 2 ? '#2d6a4d' : '#fdf1cb'} />; })}</g>; })()}
      {[0, 0.14, 0.24].map((o, i) => { const u = fr(t + o), x = 2050 - u * 2200, y = 200 + i * 52 + 18 * Math.sin(u * 12.57), w = wave(t, 8, o); return <g key={i}><path d={`M${x} ${y}q-34 -10 -62 4q20 8 60 8q44 6 84 -2q-30 -12 -82 -10`} fill="#fffdf3" /><path d={`M${x - 4} ${y + 2}Q${x + 10} ${y - 44 * w - 10} ${x + 54} ${y - 62 * w}Q${x + 40} ${y - 14 * w} ${x + 24} ${y + 6}Z`} fill="#fffdf3" stroke="#4f8a68" strokeWidth={2} /><path d={`M${x - 62} ${y + 4}l-20 3l20 2Z`} fill="#f2853f" /></g>; })}
      <rect x={22} y={22} width={W - 44} height={H - 44} fill="none" stroke="#fdf1cb" strokeWidth={14} />
    </Sv>
  );
};
