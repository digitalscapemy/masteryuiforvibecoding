import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Tangki kaca penyejuk rendaman: papan pelayan tenggelam dalam cecair hijau muda, buih menggelegak naik. */
const r0 = mulberry32(173);
const BUB = Array.from({length: 130}, (_, i) => ({b: i % 5, x: r0(), p: r0(), k: 1 + Math.floor(r0() * 3), s: 3 + r0() ** 2 * 15, w: r0(), y0: r0()}));
const X0 = 250, X1 = 1250, TOP = 190, LV = 300, BOT = 890;

export const Y173ImmersionTank: React.FC = () => {
  const t = useT();
  const lv = (x: number) => LV + Math.sin(TAU * (x / 330 - t * 2)) * 6 + Math.sin(TAU * (x / 170 + t * 3)) * 3.4;
  const surf = Array.from({length: 41}, (_, i) => { const x = X0 + ((X1 - X0) * i) / 40; return `${x} ${lv(x).toFixed(1)}`; }).join('L');
  return (
    <AbsoluteFill style={{background: '#dff3ea'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx=".4" cy=".45" r=".9"><stop offset="0" stopColor="#f4fffa" /><stop offset=".6" stopColor="#cfeae4" /><stop offset="1" stopColor="#8fbdc4" /></radialGradient>
          <linearGradient id="lq" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c6ffdf" stopOpacity=".72" /><stop offset=".5" stopColor="#6fe6c0" stopOpacity=".62" /><stop offset="1" stopColor="#2aa7a8" stopOpacity=".82" /></linearGradient>
          <linearGradient id="gs" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity=".85" /><stop offset=".05" stopColor="#fff" stopOpacity=".1" /><stop offset=".94" stopColor="#dffcff" stopOpacity=".08" /><stop offset="1" stopColor="#5fa9b8" stopOpacity=".6" /></linearGradient>
          <linearGradient id="bd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#1f6a7c" /><stop offset="1" stopColor="#0b3444" /></linearGradient><linearGradient id="mt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f3f8f9" /><stop offset=".5" stopColor="#a9bcc3" /><stop offset="1" stopColor="#637b86" /></linearGradient>
          <radialGradient id="bb" cx=".34" cy=".3"><stop offset="0" stopColor="#fff" stopOpacity=".95" /><stop offset=".35" stopColor="#e2fff4" stopOpacity=".25" /><stop offset=".85" stopColor="#d9fff2" stopOpacity=".5" /><stop offset="1" stopColor="#fff" stopOpacity=".9" /></radialGradient><radialGradient id="ht"><stop offset="0" stopColor="#ffb36b" stopOpacity=".7" /><stop offset="1" stopColor="#ffb36b" stopOpacity="0" /></radialGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#1f5560" stopOpacity=".5" /><stop offset="1" stopColor="#1f5560" stopOpacity="0" /></radialGradient><clipPath id="tk"><path d={`M${X0} ${TOP}H${X1}V${BOT}H${X0}Z`} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><path d="M0 930H1920V1080H0Z" fill="#b4d4d6" /><ellipse cx={760} cy={960} rx={700} ry={56} fill="url(#sh)" />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${1420 + i * 120} 0V930`} stroke="#9cc6cb" strokeWidth={34} opacity={0.25} />)}
        {/* sinki paip kanan */}
        <path d={`M${X1} 820H1450Q1500 820 1500 770V470Q1500 420 1450 420H${X1}`} fill="none" stroke="#5f7a86" strokeWidth={58} /><path d={`M${X1} 820H1450Q1500 820 1500 770V470Q1500 420 1450 420H${X1}`} fill="none" stroke="#dfeef0" strokeWidth={46} /><path d={`M${X1} 820H1450Q1500 820 1500 770V470Q1500 420 1450 420H${X1}`} fill="none" stroke="#5fd9b8" strokeWidth={28} /><path d={`M${X1} 820H1450Q1500 820 1500 770V470Q1500 420 1450 420H${X1}`} fill="none" stroke="#eafff6" strokeWidth={9} strokeDasharray="34 46" strokeDashoffset={t * 960} strokeLinecap="round" opacity={0.8} />
        <g transform="translate(1500 620)"><circle r={86} fill="url(#mt)" /><circle r={66} fill="#123c48" /><g transform={`rotate(${t * 360 * 4})`}>{[0, 72, 144, 216, 288].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 0C24 -14 30 -44 8 -58C-14 -48 -14 -20 0 0Z" fill="#7ff0cc" />)}</g><circle r={13} fill="#eafff6" /></g>
        {/* tangki: belakang */}
        <rect x={X0} y={TOP} width={X1 - X0} height={BOT - TOP} fill="#eefcf7" opacity={0.7} />
        {/* papan pelayan */}
        {[0, 1, 2, 3, 4].map((b) => { const x = X0 + 62 + b * 180; return <g key={b} transform={`translate(${x} 0)`}><rect x={0} y={350} width={150} height={490} rx={8} fill="url(#bd)" /><rect x={-6} y={226} width={162} height={34} rx={6} fill="url(#mt)" /><path d="M20 260V350M130 260V350" stroke="#7d939c" strokeWidth={10} />{[0, 1].map((k) => <g key={k} transform={`translate(75 ${440 + k * 150})`}><circle r={86} fill="url(#ht)" opacity={0.55 + 0.35 * wave(t, 3, b * 0.2 + k * 0.4)} /><rect x={-42} y={-42} width={84} height={84} rx={6} fill="#c9d8dc" />{Array.from({length: 7}, (_, i) => <path key={i} d={`M${-32 + i * 10.6} -36V36`} stroke="#6f878f" strokeWidth={4} />)}</g>)}{Array.from({length: 6}, (_, i) => <rect key={i} x={16 + i * 20} y={686} width={11} height={74} rx={2} fill={i % 2 ? '#0f1f2a' : '#2f9c8a'} />)}{Array.from({length: 8}, (_, i) => <circle key={i} cx={20 + i * 16} cy={800} r={5.4} fill={i % 4 === b % 4 ? '#ffb347' : '#9dffcf'} opacity={0.3 + 0.7 * Math.max(0, wave(t, 2 + (i % 4), b * 0.3 + i * 0.21))} />)}<path d="M14 366H60M14 380H42" stroke="#7fe6d0" strokeWidth={4} opacity={0.7} /></g>; })}
        <g clipPath="url(#tk)">
          <path d={`M${surf}L${X1} ${BOT}H${X0}Z`} fill="url(#lq)" />
          {Array.from({length: 6}, (_, i) => <path key={i} d={'M' + Array.from({length: 21}, (_, k) => `${X0 + 60 + i * 170 + Math.sin(TAU * (k / 9 - t * 2 + i * 0.3)) * 20} ${860 - k * 27}`).join('L')} fill="none" stroke="#f2fff9" strokeWidth={15} opacity={0.13} strokeLinecap="round" />)}
          {BUB.map((b, i) => { const u = (t * b.k + b.p) % 1, st = 420 + b.y0 * 330, x = X0 + 62 + b.b * 180 + b.x * 150 + Math.sin(TAU * (u * 3 + b.w)) * 11, y = st - u * (st - LV - 4), s = b.s * (0.4 + u * 0.75) * Math.min(1, u * 9); return <circle key={i} cx={x} cy={y} r={s} fill="url(#bb)" opacity={Math.min(1, (1 - u) * 14)} />; })}
          <path d={`M${surf}`} fill="none" stroke="#fff" strokeWidth={6} opacity={0.9} />{Array.from({length: 40}, (_, i) => { const x = X0 + 14 + i * 25, u = (t * 3 + i * 0.37) % 1; return <ellipse key={i} cx={x} cy={lv(x) - 3} rx={(4 + (i % 4) * 3) * Math.sin(Math.PI * u)} ry={(3 + (i % 4) * 2) * Math.sin(Math.PI * u)} fill="#fff" opacity={0.75} />; })}
          {Array.from({length: 8}, (_, i) => { const u = (t * 2 + i / 8) % 1; return <path key={i} d={`M${X0 + 90 + i * 118} ${LV - 10 - u * 70}q${wave(t, 2, i * 0.2) * 14} -20 0 -40`} stroke="#fff" strokeWidth={13} fill="none" opacity={0.4 * Math.sin(Math.PI * u)} strokeLinecap="round" />; })}
        </g>
        {/* kaca + bingkai */}
        <rect x={X0} y={TOP} width={X1 - X0} height={BOT - TOP} fill="url(#gs)" /><path d={`M${X0 + 90} ${TOP}H${X0 + 220}L${X0 + 40} ${BOT}H${X0}V${TOP + 330}Z`} fill="#fff" opacity={0.17} /><path d={`M${X1 - 260} ${TOP}H${X1 - 200}L${X1 - 420} ${BOT}H${X1 - 480}Z`} fill="#fff" opacity={0.12} />
        <rect x={X0 - 26} y={TOP - 26} width={X1 - X0 + 52} height={40} rx={12} fill="url(#mt)" /><rect x={X0 - 34} y={BOT - 6} width={X1 - X0 + 68} height={56} rx={14} fill="url(#mt)" />{[X0 - 14, X1 - 8].map((x) => <rect key={x} x={x} y={TOP} width={22} height={BOT - TOP} fill="url(#mt)" opacity={0.92} />)}
      </svg>
    </AbsoluteFill>
  );
};
