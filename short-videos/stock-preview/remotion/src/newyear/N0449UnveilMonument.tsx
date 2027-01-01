import React from 'react';
import {TAU, useT, wave} from '../lib';
import {cl, ez, fr, LG, lerp, RG, row, Svg} from './N0401Kit';

/** Arca marmar 2028 di atas alas; kain biru royal menggelongsor ke kanan-bawah, kemudian ditarik naik semula oleh dua tali. */
export const N0449UnveilMonument: React.FC = () => {
  const t = fr(useT() + 0.5), f = ez(t, 0.07, 0.32), b = ez(t, 0.8, 0.98), o = f * (1 - b), CX = 1150, N = 16;
  // tepi atas kain: titik-titik turun bergilir dari kiri ke kanan
  const top = Array.from({length: N + 1}, (_, i) => { const u = i / N, k = b > 0 ? 1 - b : cl(f * 1.9 - u * 0.9), x = lerp(CX - 490, CX + 490, u) + k * 60, hump = [0, 1, 2, 3].reduce((a, j) => a + 20 * Math.exp(-(((u - (0.14 + j * 0.24)) / 0.07) ** 2)), 0), y = lerp(246 - hump, 792 + 40 * Math.sin(u * 19), ez(k)); return [x, y]; });
  const bot = top.map(([x, y], i) => [lerp(x, CX + (x - CX) * 1.16, 0.8), 838 + 20 * Math.sin(i * 1.7 + TAU * t) + (y - 246) * 0.06]);
  const P = (a: number[][]) => a.map((q, i) => `${i ? 'L' : 'M'}${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('');
  return (
    <Svg bg="#bcd6ea">
      <defs><LG i="sk" s={['#6fa8d6', '#c9e0ee@0.6', '#f4ead8']} /><LG i="ma" s={['#ffffff', '#e6e2da@0.5', '#b3aca0']} v={[0, 0, 1, 1]} /><LG i="sd" s={['#a8a196', '#7d766b']} /><LG i="cl" s={['#2f5fd0', '#1c3f9e@0.5', '#10276b']} /><LG i="pl" s={['#d6d0c4', '#8f887b']} /><LG i="gr" s={['#d9d2c3', '#a39b8a']} /><RG i="su" s={['#fff6d8/0.9', '#fff6d8/0']} /></defs>
      <rect width={1920} height={1080} fill="url(#sk)" /><circle cx={380} cy={230} r={420} fill="url(#su)" />{[0, 1, 2].map((i) => <g key={i} transform={`translate(${fr(t + i * 0.35) * 2500 - 300} ${120 + i * 70}) scale(${1.1 - i * 0.22})`} fill="#fff" opacity={0.85}><ellipse rx={150} ry={32} /><ellipse cx={-44} cy={-28} rx={70} ry={44} /><ellipse cx={46} cy={-36} rx={84} ry={54} /></g>)}
      <g fill="#d9cfbd" stroke="#a89d88" strokeWidth={4}><path d="M-20 820V420H420V820Z" /><path d="M-40 420L200 300L440 420Z" />{[20, 110, 200, 290, 380].map((x) => <path key={x} d={`M${x - 20} 800V450H${x + 20}V800Z`} fill="#efe8da" />)}<path d="M1740 820V380H1940V820Z" /><path d="M1720 380L1940 270V380Z" />{[1790, 1880].map((x) => <path key={x} d={`M${x - 20} 800V420H${x + 20}V800Z`} fill="#efe8da" />)}</g>
      <rect y={820} width={1920} height={260} fill="url(#gr)" />{Array.from({length: 13}, (_, i) => <path key={i} d={`M${960 + (i - 6) * 130} 820L${960 + (i - 6) * 360} 1080`} stroke="#857c6a" strokeWidth={3} opacity={0.5} />)}{[870, 950].map((y) => <path key={y} d={`M0 ${y}H1920`} stroke="#857c6a" strokeWidth={3} opacity={0.5} />)}
      <ellipse cx={CX + 50} cy={1010} rx={690} ry={36} fill="#3b352a" opacity={0.3} /><path d={`M${CX - 620} 1000V930H${CX + 620}V1000Z`} fill="url(#pl)" /><path d={`M${CX - 620} 930H${CX + 620}V942H${CX - 620}Z`} fill="#f4f0e6" /><path d={`M${CX - 560} 930V780H${CX + 560}V930Z`} fill="url(#pl)" /><path d={`M${CX - 590} 780V748H${CX + 590}V780Z`} fill="#ece7db" />{[-440, -150, 150, 440].map((x) => <path key={x} d={`M${CX + x - 90} 900V808H${CX + x + 90}V900Z`} fill="none" stroke="#f4f0e6" strokeWidth={5} opacity={0.7} />)}
      {row('F', '2028', CX, 300, 200, 446, 30).map((g) => <g key={g.i} fillRule="evenodd">{[20, 16, 12, 8, 4].map((k) => <path key={k} d={g.d} fill="url(#sd)" transform={`translate(${k} ${-k * 0.5})`} />)}<path d={g.d} fill="url(#ma)" stroke="#fff" strokeWidth={2.5} /><path d={`M${g.x + 50} ${g.y + 80}q30 40 10 90t30 120`} stroke="#9fa6b0" strokeWidth={2.5} fill="none" opacity={0.4} /></g>)}
      <path d={`${P(top)}${P([...bot].reverse()).replace('M', 'L')}Z`} fill="#10276b" opacity={0.3} transform="translate(16 14)" /><path d={`${P(top)}${P([...bot].reverse()).replace('M', 'L')}Z`} fill="url(#cl)" />
      {top.map((p, i) => i % 1 === 0 && <path key={i} d={`M${p[0]} ${p[1] + 4}Q${lerp(p[0], bot[i][0], 0.3) + 10 * Math.sin(i * 2.1)} ${lerp(p[1], bot[i][1], 0.5)} ${bot[i][0]} ${bot[i][1] - 4}`} stroke={i % 2 ? '#6f97f2' : '#0b1c52'} strokeWidth={i % 2 ? 9 : 15} fill="none" opacity={0.45} strokeLinecap="round" />)}<path d={P(bot)} stroke="#f0c24a" strokeWidth={13} fill="none" strokeLinejoin="round" /><path d={P(top)} stroke="#6f97f2" strokeWidth={6} fill="none" strokeLinejoin="round" />
      {(b > 0 || t < 0.07) && [0, N].map((i) => <path key={i} d={`M${top[i][0]} ${top[i][1]}L${top[i][0] + (i ? 40 : -40)} -20`} stroke="#f0c24a" strokeWidth={6} opacity={t < 0.07 ? 1 - ez(t, 0.03, 0.07) : ez(b, 0, 0.1)} />)}
      {Array.from({length: 9}, (_, i) => { const u = cl((t - 0.22 - i * 0.02) / 0.4), fl = 24 * wave(t, 22, i * 0.17); return u > 0 && u < 1 && <g key={i} transform={`translate(${CX - 300 + i * 80 - 700 * u * (i % 2 ? 0.6 : 1)} ${700 - 820 * u - 60 * Math.sin(u * 5 + i)}) scale(${0.8 + (i % 3) * 0.2})`} opacity={Math.min(1, 8 * u)}><path d={`M-50 ${-fl}Q-20 -14 0 0Q20 -14 50 ${-fl}Q24 2 6 12L0 30L-6 12Q-24 2 -50 ${-fl}Z`} fill="#fff" stroke="#b9c9d6" strokeWidth={2.5} /></g>; })}
    </Svg>
  );
};
