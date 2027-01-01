import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Origami: kuda miniatur Falabella melompat palang bunga berulang, lipatan kertas menangkap cahaya. */
export const G0088FalabellaPony: React.FC = () => {
  const t = useT(), k = 3, D = 1500 * k;
  const Y0 = '#f7c33c', pony = (u: number) => { const a = u > 0.28 && u < 0.72 ? (u - 0.28) / 0.44 : -1, hop = a >= 0 ? Math.sin(a * Math.PI) : 0, pit = a >= 0 ? -Math.cos(a * Math.PI) * 24 : Math.sin(u * TAU * 3) * 4, g = a >= 0 ? 1 : 0, f1 = a >= 0 ? -0.9 * hop - 0.2 : Math.sin(u * TAU * 3) * 0.7, f2 = a >= 0 ? 1.0 - a * 0.6 : Math.sin(u * TAU * 3 + 2.6) * 0.7;
    const T = (p: number[][], c: string, q: number) => <path d={'M' + p.map((v) => v.join(' ')).join('L') + 'Z'} fill={q > 0 ? mix(c, '#ffffff', q) : mix(c, '#7a3a08', -q)} stroke={mix(c, '#7a3a08', 0.25)} strokeWidth={1.5} strokeLinejoin="round" />;
    const leg = (x: number, a0: number, kn: number, c: string) => { const kx = x + Math.sin(a0) * 74, ky = -60 + Math.cos(a0) * 74, b = a0 + kn, fx = kx + Math.sin(b) * 80, fy = ky + Math.cos(b) * 80; return <g>{T([[x - 30, -74], [x + 28, -74], [kx + 9, ky], [kx - 9, ky]], c, 0.1)}{T([[x + 28, -74], [kx + 9, ky], [kx, ky + 6]], c, -0.25)}{T([[kx - 10, ky - 4], [kx + 10, ky - 4], [fx + 8, fy], [fx - 8, fy]], c, -0.05)}{T([[fx - 14, fy + 14], [fx - 8, fy - 6], [fx + 10, fy - 6], [fx + 20, fy + 14]], '#1f3f7a', 0)}</g>; };
    return <g transform={`translate(0 ${-hop * 250}) rotate(${pit})`}>{leg(-118, f2 * 0.8 + 0.2, g ? 0.5 : 0.3, '#e0a52a')}{leg(112, f1 - 0.25, g ? 1.7 * hop : 0.3, '#e0a52a')}
      {T([[-170, -170], [-300, -230], [-330, -120 - hop * 40], [-250, -140]], '#1f3f7a', 0.15)}{T([[-170, -170], [-300, -230], [-240, -180]], '#1f3f7a', 0.4)}
      {T([[-180, -160], [-60, -190], [-40, -60], [-150, -50]], Y0, 0.12)}{T([[-60, -190], [90, -180], [60, -50], [-40, -60]], Y0, 0.3)}{T([[90, -180], [180, -220], [170, -90], [60, -50]], Y0, 0)}{T([[-180, -160], [-60, -190], [-110, -110]], Y0, 0.45)}{T([[-40, -60], [60, -50], [10, -110]], Y0, -0.2)}
      {T([[100, -190], [180, -360], [260, -370], [190, -130]], Y0, 0.25)}{T([[180, -360], [260, -370], [210, -240]], Y0, 0.45)}{T([[100, -190], [150, -380], [210, -400], [190, -350], [130, -200]], '#1f3f7a', 0.1)}{T([[150, -380], [210, -400], [196, -350]], '#1f3f7a', 0.4)}
      {T([[190, -380], [270, -400], [360, -290], [340, -260], [290, -280], [220, -310]], Y0, 0.1)}{T([[270, -400], [360, -290], [280, -320]], Y0, 0.4)}{T([[360, -290], [340, -260], [300, -286]], '#fff3d0', 0)}{T([[200, -384], [206, -440], [240, -392]], Y0, -0.1)}<path d="M268 -350l20 6l-16 10z" fill="#14224a" />
      {leg(-90, f2, g ? 0.4 : 0.3, Y0)}{leg(140, f1, g ? 1.9 * hop : 0.3, Y0)}</g>; };
  const u = (t * k) % 1, jx = 980 + (0.5 - u) * 1500;
  const jump = (x: number) => <g transform={`translate(${x} 900)`}>{[-130, 130].map((a) => <g key={a}><path d={`M${a - 22} 0L${a - 14} -230H${a + 14}L${a + 22} 0Z`} fill="#fff" /><path d={`M${a} -230H${a + 14}L${a + 22} 0H${a}Z`} fill="#c9dcf2" /><path d={`M${a} -270L${a + 20} -230L${a} -210L${a - 20} -230Z`} fill="#f2577a" /></g>)}{[-180, -120, -60].map((y, i) => <g key={y}><path d={`M-130 ${y}H130V${y + 20}H-130Z`} fill={i % 2 ? '#fff' : '#f2577a'} />{[-90, -10, 70].map((q) => <path key={q} d={`M${q} ${y}h40v20h-40z`} fill={i % 2 ? '#f2577a' : '#fff'} />)}</g>)}{[-96, -50, 0, 50, 96].map((q, i) => <g key={q} transform={`translate(${q} -14) rotate(${i * 20})`}>{[0, 72, 144, 216, 288].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 0L-13 -16L0 -34L13 -16Z" fill={['#fff', '#ffd35c', '#f98fa8'][i % 3]} stroke="#00000018" />)}<circle r={6} fill="#e58a1a" /></g>)}</g>;
  return (
    <AbsoluteFill style={{background: '#3f7fc4'}}><Svg>
      <defs>{lg('s', [[0, '#2f6fb8'], [1, '#a9d6f2']])}</defs><rect width={W} height={H} fill="url(#s)" />
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${W + 260 - ((t + i / 3) % 1) * (W + 560)} ${170 + i * 90})`}><path d="M-150 30L-90 -40L-20 -10L50 -70L130 -10L170 30Z" fill="#fff" /><path d="M-90 -40L-20 -10L-60 30ZM50 -70L130 -10L60 30Z" fill="#d3e6f7" /></g>)}
      {[0.1, 0.25].map((s, m) => { const d = D * s, Q = d / Math.max(1, Math.round(d / (m ? 560 : 450))), y = m ? 800 : 720; return <g key={m} transform={`translate(${-((t * d) % Q)} 0)`}>{Array.from({length: Math.ceil(W / Q) + 2}, (_, j) => <g key={j} transform={`translate(${j * Q - Q * 0.5} 0)`}><path d={`M0 ${y}L${Q * 0.3} ${y - 190}L${Q * 0.6} ${y - 60}L${Q} ${y}V${y + 120}H0Z`} fill={m ? '#4fae7a' : '#6fb9b5'} /><path d={`M${Q * 0.3} ${y - 190}L${Q * 0.6} ${y - 60}L${Q * 0.36} ${y}Z`} fill={m ? '#3b8f63' : '#569fa0'} /></g>)}</g>; })}
      <path d="M0 820H1920V1080H0Z" fill="#7fcf7a" />{(() => { const Q = 300; return <g transform={`translate(${-((t * D) % Q)} 0)`}>{Array.from({length: 9}, (_, j) => <path key={j} d={`M${j * Q} 820L${j * Q + 150} 950L${j * Q + 20} 1080H${j * Q + 170}L${j * Q + 300} 950L${j * Q + 150} 820Z`} fill="#6bbd68" />)}</g>; })()}
      <ellipse cx={980} cy={912} rx={210 - 70 * (u > 0.28 && u < 0.72 ? Math.sin(((u - 0.28) / 0.44) * Math.PI) : 0)} ry={20} fill="#2f6a3a" opacity={0.4} />
      {jump(jx)}{jump(jx + 1500)}{jump(jx - 1500)}<g transform="translate(980 888) scale(1.12)">{pony(u)}</g>
    </Svg></AbsoluteFill>
  );
};
