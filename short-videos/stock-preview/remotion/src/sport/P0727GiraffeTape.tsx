import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {ease, fr, lerp, seq, sm, Sv} from './P0601StartCorral';

const K = '#1f2f4d', Y = '#f6bf3a', B = '#3f7fb5', R = '#e4573d', C = '#fdf5e4', r = mulberry32(781), PAT = seq(60, () => ({u: r(), v: r() * 1.7 - 0.85, s: 0.7 + r() * 0.5, a: r() * 360}));
/** Zirafah condong memecah pita penamat; ilustrasi potongan Skandinavia. */
export const P0727GiraffeTape: React.FC = () => {
  const t = useT(), k = 0.5 - 0.5 * Math.cos(TAU * t), lean = ease(k), P: [number, number][] = [[520, 1180], [600, 940], [690 + 40 * lean, 700], [770 + 110 * lean, 480], [850 + 190 * lean, 280 + 24 * lean]], at = (u: number) => { const q = u * 4, i = Math.min(3, Math.floor(q)), f = q - i, g = (j: number) => P[Math.max(0, Math.min(4, j))], a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2); return [0, 1].map((m) => 0.5 * (2 * b[m] + (c[m] - a[m]) * f + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * f * f + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * f ** 3)); }, nr = (u: number) => { const a = at(Math.max(0, u - 0.01)), b = at(Math.min(1, u + 0.01)), l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; }, wd = (u: number) => lerp(190, 66, u ** 0.7);
  const side = (d: number) => seq(18, (i) => { const u = i / 17, p = at(u), n = nr(u); return [p[0] + n[0] * wd(u) * d, p[1] + n[1] * wd(u) * d]; }), hd = at(1), ha = -10 + 22 * lean + 2 * wave(t, 3);
  // pita: titik sentuh pada leher u~.62
  const tc = at(0.6), nn = nr(0.6), tx = tc[0] - nn[0] * wd(0.6), ty = tc[1] - nn[1] * wd(0.6), px = 1560, sag = lerp(60, 8, lean);
  const flower = (x: number, y: number, s: number, c: string, p: number) => <g transform={`translate(${x} ${y}) rotate(${5 * wave(t, 2, p)})`}><path d={`M0 0C-6 ${-70 * s} 6 ${-120 * s} 0 ${-180 * s}`} stroke={K} strokeWidth={7} fill="none" />{[-1, 1].map((d) => <path key={d} d={`M0 ${-60 * s}q${d * 46} -34 ${d * 74} 6q${-d * 40} 22 ${-d * 74} -6`} fill="#4f9a8a" />)}<g transform={`translate(0 ${-196 * s})`}>{seq(8, (i) => <path key={i} d="M0 0Q-16 -30 0 -50Q16 -30 0 0Z" fill={c} transform={`rotate(${i * 45}) scale(${s})`} />)}<circle r={13 * s} fill={K} /></g></g>;
  return (
    <Sv bg="#cfe6ea">
      <circle cx={1440} cy={330} r={220} fill={C} /><circle cx={1440} cy={330} r={150} fill={R} />{seq(24, (i) => { const a = (i / 24) * TAU + (t * TAU) / 12; return <path key={i} d={`M${1440 + Math.cos(a) * 172} ${330 + Math.sin(a) * 172}L${1440 + Math.cos(a) * 204} ${330 + Math.sin(a) * 204}`} stroke={i % 2 ? B : Y} strokeWidth={12} strokeLinecap="round" />; })}
      {[[760, '#8fc4b8', 60], [850, '#5fa79c', 46]].map(([y, c, a], j) => <path key={j} d={sm(seq(12, (i) => [i * 190 - 80, +y - +a * Math.sin(i * 0.9 + j * 2)])) + 'V1120H-80Z'} fill={c as string} />)}
      {[[1180, 0.9], [1330, 0.7], [180, 1]].map(([x, s], i) => <g key={i} transform={`translate(${x} ${820}) scale(${s})`}><path d="M-8 0C0 -60 -16 -110 0 -170L16 -168C2 -110 16 -60 12 0Z" fill={K} /><path d="M-130 -160Q-90 -250 10 -250T150 -160Q10 -130 -130 -160Z" fill={B} />{seq(5, (q) => <path key={q} d={`M${-80 + q * 42} -176q18 -36 36 0Z`} fill="#cfe6ea" opacity={0.7} />)}</g>)}
      <path d="M-20 930C500 890 1400 890 1940 930V1100H-20Z" fill={Y} /><path d="M-20 1000H1940" stroke={C} strokeWidth={9} strokeDasharray="50 32" strokeDashoffset={-82 * 2 * t} />
      {/* tiang */}
      <path d={`M${px - 20} 960V330H${px + 20}V960Z`} fill={R} />{seq(8, (i) => <path key={i} d={`M${px - 20} ${360 + i * 78}l40 -26v26l-40 26Z`} fill={C} />)}<circle cx={px} cy={318} r={36} fill={K} /><circle cx={px} cy={318} r={17} fill={Y} />
      {/* pita di belakang leher ke kiri bingkai */}
      <path d={`M-20 ${ty + 90}Q300 ${ty + 120 + sag} ${tc[0]} ${ty}L${tc[0]} ${ty + 46}Q300 ${ty + 166 + sag} -20 ${ty + 136}Z`} fill="#b93b26" />
      {/* leher */}
      <path d={sm(seq(14, (i) => { const u = 0.1 + (i / 13) * 0.88, p = at(u), n = nr(u); return [p[0] + n[0] * (wd(u) + 30 + 9 * wave(t, 3, i * 0.15)), p[1] + n[1] * (wd(u) + 30)]; }))} stroke={K} strokeWidth={50} fill="none" strokeDasharray="17 9" />
      <path d={sm([...side(1), ...side(-1).reverse()], true)} fill={Y} />
      {PAT.map((q, i) => { const u = (i + 0.5) / 60 * 0.95, p = at(u), n = nr(u), v = ((i * 0.618) % 1) * 1.5 - 0.75, w = wd(u), s = w * 0.3 * q.s; return <path key={i} d={seq(5, (j) => { const a = (j / 5) * TAU + q.a, d = s * (0.85 + 0.3 * Math.sin(j * 2.3 + i)); return `${j ? 'L' : 'M'}${(p[0] + n[0] * v * w + Math.cos(a) * d).toFixed(1)} ${(p[1] + n[1] * v * w + Math.sin(a) * d).toFixed(1)}`; }).join('') + 'Z'} fill="#c9702a" stroke="#c9702a" strokeWidth={9} strokeLinejoin="round" />; })}
      {/* kepala */}
      <g transform={`translate(${hd[0]} ${hd[1]}) rotate(${ha})`}>
        {[-1, 1].map((d) => <g key={d}><path d={`M${d * 26 - 6} -60L${d * 32 - 4} -134h16L${d * 26 + 16} -60Z`} fill={Y} /><circle cx={d * 33 + 4} cy={-140} r={19} fill={K} /></g>)}<path d={`M-50 -40Q-130 ${-76 + 12 * wave(t, 4)} -160 -24Q-104 2 -50 -4Z`} fill={Y} /><path d={`M-66 -34Q-116 ${-56 + 10 * wave(t, 4)} -138 -26Q-100 -10 -66 -14Z`} fill="#f0a58a" />
        <path d="M-74 10C-80 -60 -30 -96 30 -84C90 -72 170 -24 236 10C262 26 262 66 226 76C150 92 60 86 0 78C-44 72 -72 56 -74 10Z" fill={Y} /><path d="M150 -30C190 -10 220 2 236 10C262 26 262 66 226 76C190 84 150 86 120 84C150 50 156 10 150 -30Z" fill={C} /><circle cx={206} cy={22} r={9} fill={K} /><path d="M140 62Q190 74 234 54" stroke={K} strokeWidth={8} fill="none" strokeLinecap="round" />
        <path d="M20 -24q30 -30 58 0" stroke={K} strokeWidth={11} fill="none" strokeLinecap="round" /><path d="M26 -34l-9 -14M46 -44l-2 -17M66 -38l9 -14" stroke={K} strokeWidth={7} strokeLinecap="round" /><circle cx={60} cy={26} r={20} fill="#f09a6a" /><path d="M-14 -50l-22 20l10 26l28 -6Z" fill="#c9702a" />
      </g>
      {/* pita depan dari leher ke tiang */}
      <path d={`M${tx - 30} ${ty - 2}Q${(tx + px) / 2} ${ty + sag + 60} ${px} ${520}L${px} ${568}Q${(tx + px) / 2} ${ty + sag + 110} ${tx - 30} ${ty + 46}Z`} fill={R} />{seq(7, (i) => { const u = (i + 0.6) / 7.2, x = lerp(tx, px, u), yy = (1 - u) ** 2 * (ty + 22) + 2 * u * (1 - u) * (ty + sag + 85) + u * u * 544; return <path key={i} d={`M${x} ${yy - 15}L${x + 15} ${yy}L${x} ${yy + 15}L${x - 15} ${yy}Z`} fill={C} />; })}
      {flower(70, 1060, 1, R, 0)}{flower(1740, 1050, 1.15, B, 0.3)}{flower(1850, 1070, 0.85, R, 0.6)}{flower(1120, 1060, 0.7, C, 0.5)}
      {seq(16, (i) => { const u = fr(t * 2 + i / 16), x = 980 + ((i * 197) % 860), s = 15; return <path key={i} d={`M${-s} 0L0 ${-s}L${s} 0L0 ${s}Z`} fill={[R, Y, B, C][i % 4]} transform={`translate(${x + 30 * Math.sin(TAU * (u + i * 0.3))} ${-30 + u * 1000}) rotate(${u * 360})`} opacity={Math.min(1, (1 - u) * 5)} />; })}
      <path d={`M0 ${H}`} opacity={0} />
    </Sv>
  );
};
