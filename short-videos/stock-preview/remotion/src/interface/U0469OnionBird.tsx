// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT} from '../lib';

const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

const BD = (p, jx) => { const a = Math.sin(TAU * p), b = Math.sin(TAU * (p - 0.13)), r = mulberry32(jx * 7 + 1), j = () => (r() - 0.5) * 5, w1 = [-60 - 40 * (1 - Math.abs(a)), -170 * a], w2 = [-150, -330 * b + 20]; return [`M210 -14Q262 -26 284 -6Q252 4 212 14Q150 62 20 54Q-90 40 -190 20L-330 48L-300 12L-340 -22L-190 -14Q-60 -52 60 -56Q150 -62 210 -14Z`, `M110 ${-34 + j()}Q96 ${w1[1] - 10} ${10 + j()} ${w1[1] - 24}Q-70 ${(w1[1] + w2[1]) / 2 - 34} ${-190 + j()} ${w2[1] * 0.92}Q-150 ${(w1[1] + w2[1]) / 2 + 30} ${-120 + j()} ${w1[1] * 0.8 + 14}Q-134 ${w1[1] * 0.4 + 6} -120 -4Z`, A(5, (i) => `M${20 - i * 8} ${w1[1] * (1 - i * 0.16) - 14}Q${-50} ${w1[1] * (1 - i * 0.16) + 4} ${-112 - i * 3} ${w1[1] * (0.84 - i * 0.16) + 8}`).join('')]; };

/** burung dengan kulit bawang animasi | kepak berkitar, bayang lukisan berganda | kertas animasi | depan | lakaran pensel | kertas, biru | sudut */
export const U0469OnionBird: React.FC = () => {
  const t = (useT() + 0.0625) % 1;
  const F = 12, fn = Math.floor(t * 72 + 1e-6), by = (p) => -46 * Math.sin(TAU * (p - 0.3)), X = 1230, Y = 540;
  const draw = (k, c, o, w) => { const [b, wg, fl] = BD(((fn + k) % F + F) % F / F, (fn + k + F) % 6); return <g key={k} transform={`translate(${X + k * 60} ${Y + by(((fn + k) % F + F) % F / F) + k * 10})`} fill="none" stroke={c} strokeWidth={w} opacity={o} strokeLinejoin="round" strokeLinecap="round"><path d={b} fill={k ? 'none' : '#fdfaf1'} /><path d={wg} fill={k ? 'none' : '#fdfaf1'} /><path d={fl} strokeWidth={w * 0.6} />{!k && <><circle cx={196} cy={-22} r={7} fill={c} /><path d="M-40 46Q60 70 150 40M-170 16L-300 30M60 -50L130 -48" strokeWidth={3} /></>}</g>; };
  return (
    <AbsoluteFill style={{background: '#f6f1e4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="bg" cx="0.62" cy="0.5" r="0.8" c="#fffdf6,#f8f3e6,#dfd5bd" /><pattern id="pp" width="120" height="120" patternUnits="userSpaceOnUse">{A(26, (i) => <path key={i} d={`M${(i * 47) % 120} ${(i * 71) % 120}l${6 - i % 4} ${i % 5}`} stroke="#9a8a66" strokeWidth="1" opacity=".2" />)}</pattern></defs>
        <rect width={W} height={H} fill="#b9c3c9" /><rect x={-20} y={40} width={1900} height={1060} fill="#7d8a92" opacity={0.5} transform="translate(14 14)" /><rect x={-20} y={40} width={1900} height={1060} fill="url(#bg)" /><rect x={-20} y={40} width={1900} height={1060} fill="url(#pp)" />
        {[700, 960, 1220].map((x, i) => i === 1 ? <circle key={x} cx={x} cy={92} r={20} fill="#8d99a1" /> : <rect key={x} x={x - 46} y={78} width={92} height={28} rx={14} fill="#8d99a1" />)}
        <g fill="none" stroke="#7fb0dc" strokeWidth={2.5}><rect x={560} y={190} width={1240} height={760} /><path d="M560 570H1800M1180 190V950" strokeDasharray="12 12" opacity={0.6} /><path d={`M640 ${Y + 90}Q900 ${Y - 120} ${X} ${Y}T1780 ${Y - 60}`} opacity={0.7} /></g>
        {draw(-3, '#e06a5a', 0.22, 4)}{draw(-2, '#e06a5a', 0.38, 4)}{draw(2, '#4f86d6', 0.22, 4)}{draw(1, '#4f86d6', 0.36, 4)}{draw(0, '#2b2a2e', 1, 6)}
        <g transform={`translate(330 800) rotate(-38)`}><rect x={-190} y={-17} width={330} height={34} fill="#f2b62e" /><rect x={-190} y={-6} width={330} height={12} fill="#ffd468" /><path d="M140 -17L205 0L140 17Z" fill="#e9cfa2" /><path d="M184 -6L205 0L184 6Z" fill="#2b2a2e" /><rect x={-226} y={-17} width={38} height={34} fill="#b9c3c9" /><rect x={-262} y={-17} width={38} height={34} rx={8} fill="#e87f86" /></g>
      </svg>
    </AbsoluteFill>
  );
};
