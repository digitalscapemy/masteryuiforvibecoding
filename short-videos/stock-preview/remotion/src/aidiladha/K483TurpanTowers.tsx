import React from 'react';
import {f1, H, Lg, lit, mod, mulberry32, Rg, Svg, times, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Keratan rentas menara chunche: dinding bata berlubang, tangkai anggur digantung pada rak; jalur angin panas menembusi dan mengeringkan. */
const X0 = 170, X1 = 1130, Y0 = 210, Y1 = 850;
const Bunch: React.FC<{x: number; y: number; s: number; a: number; k: number; n: number}> = ({x, y, s, a, k, n}) => { const g = ['#a9c94a', '#c2d86a', '#8fae3a', '#d9b84a', '#b98f3a']; return <g transform={`translate(${x} ${y}) rotate(${f1(a)}) scale(${s})`}><path d="M0 -12V4" stroke="#6b4a2a" strokeWidth={5} />{times(5, (r) => times(5 - r, (i) => <g key={`${r}${i}`}><circle cx={(i - (4 - r) / 2) * 13} cy={10 + r * 12} r={8.4} fill={g[(r * 3 + i + k + n) % (k > 2 ? 5 : 3)]} /><circle cx={(i - (4 - r) / 2) * 13 - 2.6} cy={7 + r * 12} r={2.4} fill="#ffffff" opacity={0.6} /></g>))}</g>; };
export const K483TurpanTowers: React.FC = () => {
  const t = useT(), r = mulberry32(3), BR = 34, bk = ['#c98f5a', '#d9a26c', '#b97f4a', '#cf9662'];
  const tower = (x: number, w: number, y: number, h: number, c: string, sd: number) => { const n = Math.floor(w / 26), m = Math.floor(h / 24); return <g key={x}><rect x={x} y={y} width={w} height={h} fill={c} /><path d={times(n * m, (q) => { const i = q % n, j = Math.floor(q / n); return j > 1 && j < m - 2 && (i + j + sd) % 2 === 0 ? `M${x + i * 26 + 8} ${y + j * 24 + 6}h11v13h-11z` : ''; }).join('')} fill={lit(c, -0.42)} /><rect x={x - 6} y={y - 12} width={w + 12} height={14} fill={lit(c, -0.15)} /></g>; };
  return (
    <Svg bg="#f7dfae">
      <defs><Lg id="sk" s={[[0, '#7fbfd9'], [0.5, '#e9e3c0'], [0.75, '#fbd894']]} /><Lg id="in" s={[[0, '#6b4426'], [1, '#8a5a34']]} /><Rg id="sn" s={[[0, '#fff6d0'], [0.2, '#ffeaa0', 0.8], [1, '#ffeaa0', 0]]} /><Lg id="wd" x2={1} y2={0} s={[[0, '#fff3cf', 0], [0.5, '#fff3cf', 0.9], [1, '#fff3cf', 0]]} /></defs>
      <rect width={W} height={H} fill="url(#sk)" /><circle cx={1620} cy={230} r={330} fill="url(#sn)" /><circle cx={1620} cy={230} r={66} fill="#fff2b8" />
      {/* gunung menyala */}
      <path d="M0 700L90 560L190 640L320 500L450 620L560 520L690 650L840 540L960 630L1090 500L1240 640L1390 520L1520 630L1680 540L1790 640L1920 560V800H0Z" fill="#d9704a" /><path d={times(26, (i) => `M${40 + i * 74} ${620 + (i % 3) * 20}l${-20 + (i % 2) * 40} 120`).join('')} stroke="#b8532f" strokeWidth={12} opacity={0.45} strokeLinecap="round" />
      {tower(1230, 190, 560, 240, '#c98f5a', 0)}{tower(1470, 230, 520, 280, '#d9a26c', 1)}{tower(1740, 200, 580, 220, '#c08450', 0)}
      <rect y={790} width={W} height={290} fill="#c9964f" /><path d="M1160 802Q1500 780 1920 800V1080H1010Q1060 900 1160 802Z" fill="#8fa84a" />
      {/* menara utama terpotong */}
      <ellipse cx={660} cy={Y1 + 26} rx={600} ry={34} fill="#5a3418" opacity={0.4} />
      <rect x={X0} y={Y0} width={X1 - X0} height={Y1 - Y0} fill="url(#in)" />
      {/* lubang dinding belakang bercahaya */}
      {times(13 * 24, (q) => { const i = q % 24, j = Math.floor(q / 24); if ((i + j) % 2) return null; return <rect key={q} x={X0 + 50 + i * 37} y={Y0 + 40 + j * 45} width={18} height={24} fill="#ffdf94" opacity={f1((0.42 + 0.22 * wave(t, 1, -i / 24 + j * 0.02)) * 100) / 100} />; })}
      {/* rak + anggur */}
      {times(5, (j) => { const y = Y0 + 66 + j * 118; return <g key={j}><path d={`M${X0 + BR} ${y}H${X1 - BR}`} stroke="#4a2c16" strokeWidth={15} /><path d={`M${X0 + BR} ${y - 4}H${X1 - BR}`} stroke="#a8723f" strokeWidth={5} />{times(16, (i) => <Bunch key={i} x={X0 + 74 + i * 54.5} y={y + 14} s={0.98} k={(4 - j)} n={i} a={5 * wave(t, 2, -i / 16 + j * 0.06) + 2.4 * wave(t, 3, i * 0.13)} />)}</g>; })}
      {times(5, (i) => <rect key={i} x={X0 + 60 + i * 206} y={Y0 + 20} width={16} height={Y1 - Y0 - 20} fill="#5a3820" />)}
      {/* aliran angin */}
      {times(9, (i) => { const y = Y0 + 96 + i * 66, d = 'M' + times(41, (k) => `${-60 + k * 50} ${f1(y + 15 * Math.sin(k * 0.55 + i) + 7 * wave(t, 1, k * 0.05 + i * 0.1))}`).join('L'); return <g key={i} fill="none" strokeLinecap="round"><path d={d} stroke="#fff3cf" strokeOpacity={0.62} strokeWidth={7} strokeDasharray={`${150 + (i % 3) * 40} ${250 - (i % 3) * 40}`} strokeDashoffset={f1(-t * 400 * (3 + (i % 2)) + i * 90)} /><path d={d} stroke="#ff9f5a" strokeOpacity={0.4} strokeWidth={4} transform="translate(0 16)" strokeDasharray="90 310" strokeDashoffset={f1(-t * 400 * (3 + (i % 2)) + i * 90 - 40)} /></g>; })}
      {/* dinding bata terpotong kiri/kanan dan lantai */}
      {[X0 - 8, X1 - BR + 8].map((x, s) => <g key={s}>{times(Math.floor((Y1 - Y0) / 23), (j) => { const hole = j % 2 === 0 && j > 1 && j < 26; return <g key={j}><rect x={x} y={Y0 + j * 23} width={hole ? 13 : 34} height={21} fill={bk[(j * 3 + s) % 4]} /><rect x={x + (hole ? 21 : 17)} y={Y0 + j * 23} width={hole ? 13 : 17} height={21} fill={lit(bk[(j + s) % 4], -0.08)} /></g>; })}</g>)}
      <g>{times(29, (i) => <rect key={i} x={X0 - 20 + i * 34.6} y={Y1 - 8} width={32} height={26} fill={bk[i % 4]} />)}{times(29, (i) => <rect key={i} x={X0 - 36 + i * 36} y={Y1 + 18} width={34} height={22} fill={lit(bk[(i + 2) % 4], -0.12)} />)}</g>
      <path d={`M${X0 - 40} ${Y0 + 6}V${Y0 - 26}H${X1 + 40}V${Y0 + 6}Z`} fill="#a8723f" />{times(34, (i) => <circle key={i} cx={X0 - 26 + i * 30} cy={Y0 - 10} r={11} fill="#7a4f2a" />)}<path d={`M${X0 - 48} ${Y0 - 26}H${X1 + 48}V${Y0 - 48}H${X0 - 48}Z`} fill="#d9b06f" /><path d={times(64, () => `M${f1(X0 - 48 + r() * 1056)} ${f1(Y0 - 46 + r() * 16)}l${f1(16 + r() * 24)} 0`).join('')} stroke="#b98a4a" strokeWidth={4} />
      {/* para anggur hadapan kanan */}
      <g>{[1230, 1520, 1810].map((x) => <rect key={x} x={x} y={800} width={16} height={220} fill="#7a4f2a" />)}<path d="M1170 806H1930M1170 838H1930" stroke="#8a5c34" strokeWidth={13} strokeLinecap="round" />{times(9, (i) => <Bunch key={i} x={1240 + i * 82} y={866} s={1.1} k={1} n={i} a={6 * wave(t, 1, i * 0.12)} />)}{times(30, (i) => { const x = 1180 + i * 25.4, y = 806 + ((i * 29) % 44); return <path key={i} transform={`translate(${f1(x)} ${y}) rotate(${f1((i * 67) % 360 + 7 * wave(t, 2, i * 0.11))}) scale(${0.9 + (i % 3) * 0.18})`} d="M0 26C-10 12 -30 14 -30 -2C-24 -6 -30 -20 -18 -24C-10 -20 -6 -34 0 -36C6 -34 10 -20 18 -24C30 -20 24 -6 30 -2C30 14 10 12 0 26Z" fill={['#5f9a3f', '#7fb84f', '#4a8034'][i % 3]} />; })}</g>
      {/* kismis dijemur di tikar */}
      <path d="M1290 1010L1760 1010L1830 1068L1230 1068Z" fill="#e2c58a" />{times(130, (i) => { const u = r(), v = r(); return <ellipse key={i} cx={f1(1300 - v * 50 + u * (450 + v * 100))} cy={f1(1014 + v * 48)} rx={6} ry={4} fill={['#7a5a2a', '#a87a34', '#5f4420'][i % 3]} transform="rotate(0)" />; })}
      {times(7, (i) => { const u = mod(i / 7 + t), y = 960 + (i % 3) * 32; return <ellipse key={i} cx={f1(u * 1300 - 60)} cy={f1(y + 5 * wave(t, 2, i * 0.2))} rx={90} ry={6} fill="url(#wd)" opacity={f1(0.6 * Math.sin(Math.PI * u) * 100) / 100} />; })}
      <Vig c="#4a2408" o={0.3} />
    </Svg>
  );
};
