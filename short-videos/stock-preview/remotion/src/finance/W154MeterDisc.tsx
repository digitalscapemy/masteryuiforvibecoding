import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Makro logam: meter elektrik antik dalam kubah kaca; cakera aluminium berpusing, gear tembaga dan lima dail tanpa angka. */
const r = mulberry32(83), X = 1210, Y = 520;
const PL = Array.from({length: 150}, () => ({x: r() * W, y: r() * H, a: 20 + r() * 90, b: 6 + r() * 26, q: r() * 180, d: r()}));
const gear = (R: number, n: number, d = 9) => Array.from({length: n * 4}, (_, i) => { const a = (i / (n * 4)) * TAU, k = i % 4 < 2 ? R + d : R; return `${i ? 'L' : 'M'}${(Math.cos(a) * k).toFixed(1)} ${(Math.sin(a) * k).toFixed(1)}`; }).join('') + 'Z';
const Gear: React.FC<{x: number; y: number; R: number; n: number; a: number; f?: string}> = ({x, y, R, n, a, f = 'url(#br)'}) => <g transform={`translate(${x} ${y}) rotate(${a})`}><path d={gear(R, n)} fill="#2a1407" transform="translate(3 5)" opacity={0.5} /><path d={gear(R, n)} fill={f} stroke="#5a2f12" strokeWidth={2} />{[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={Math.cos((i / 5) * TAU) * R * 0.56} cy={Math.sin((i / 5) * TAU) * R * 0.56} rx={R * 0.17} ry={R * 0.17} fill="#1a1a1f" />)}<circle r={R * 0.2} fill="#d9a066" stroke="#5a2f12" strokeWidth={2} /></g>;

export const W154MeterDisc: React.FC = () => {
  const t = useT(), a = TAU * t * 3, DY = 640, RX = 250, RY = 44;
  return (
    <AbsoluteFill style={{background: '#8b8f94'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx=".3" cy=".25" r="1"><stop offset="0" stopColor="#c9cdd0" /><stop offset=".5" stopColor="#8f9499" /><stop offset="1" stopColor="#3c4046" /></radialGradient><radialGradient id="br" cx=".35" cy=".3" r=".9"><stop offset="0" stopColor="#ffd3a0" /><stop offset=".45" stopColor="#c9783a" /><stop offset="1" stopColor="#6b3414" /></radialGradient>
          <linearGradient id="rm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f4f6f8" /><stop offset=".3" stopColor="#8a929b" /><stop offset=".55" stopColor="#dfe4e9" /><stop offset=".8" stopColor="#5b636c" /><stop offset="1" stopColor="#aab2ba" /></linearGradient>
          <linearGradient id="ds" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7d858d" /><stop offset=".25" stopColor="#f7fafc" /><stop offset=".5" stopColor="#a5adb5" /><stop offset=".72" stopColor="#ffffff" /><stop offset="1" stopColor="#6b737b" /></linearGradient>
          <radialGradient id="in" cx=".5" cy=".35" r=".75"><stop offset="0" stopColor="#4a4e57" /><stop offset="1" stopColor="#15171c" /></radialGradient><linearGradient id="fc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fbf3e0" /><stop offset="1" stopColor="#d9cba9" /></linearGradient><radialGradient id="gs" cx=".33" cy=".22" r=".85"><stop offset="0" stopColor="#fff" stopOpacity=".5" /><stop offset=".35" stopColor="#fff" stopOpacity=".07" /><stop offset=".85" stopColor="#bcd8ff" stopOpacity=".06" /><stop offset="1" stopColor="#fff" stopOpacity=".34" /></radialGradient><radialGradient id="sh"><stop offset=".7" stopColor="#0c0e12" stopOpacity=".7" /><stop offset="1" stopColor="#0c0e12" stopOpacity="0" /></radialGradient><clipPath id="c"><circle cx={X} cy={Y} r={404} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />{PL.map((p, i) => <ellipse key={i} cx={p.x} cy={p.y} rx={p.a} ry={p.b} transform={`rotate(${p.q} ${p.x} ${p.y})`} fill={p.d > 0.5 ? '#fff' : '#22262b'} opacity={0.045} />)}
        {/* paip bekalan */}
        <rect x={X - 62} y={-20} width={124} height={140} fill="url(#rm)" /><rect x={X - 86} y={60} width={172} height={50} rx={10} fill="url(#rm)" stroke="#3c4046" strokeWidth={4} /><rect x={X - 62} y={930} width={124} height={170} fill="url(#rm)" /><rect x={X - 86} y={944} width={172} height={50} rx={10} fill="url(#rm)" stroke="#3c4046" strokeWidth={4} />
        <circle cx={X + 22} cy={Y + 34} r={520} fill="url(#sh)" /><circle cx={X} cy={Y} r={452} fill="url(#rm)" stroke="#2b2f35" strokeWidth={5} />{Array.from({length: 8}, (_, i) => { const q = (i / 8) * TAU + 0.39; return <g key={i} transform={`translate(${X + Math.cos(q) * 428} ${Y + Math.sin(q) * 428}) rotate(${i * 50})`}><circle r={15} fill="#59616a" /><circle r={12} fill="url(#rm)" /><path d="M-9 0H9" stroke="#2b2f35" strokeWidth={4} /></g>; })}
        <circle cx={X} cy={Y} r={404} fill="url(#in)" stroke="#1a1c20" strokeWidth={8} />
        <g clipPath="url(#c)">
          {/* gear atas belakang plat */}
          <Gear x={X - 250} y={440} R={92} n={28} a={-t * 360 / 28 * 28 * 0.0 + t * 360} /><Gear x={X + 262} y={452} R={86} n={26} a={-t * 360} /><Gear x={X - 146} y={496} R={36} n={11} a={-t * 720} /><Gear x={X + 166} y={500} R={34} n={11} a={t * 720} />
          {/* plat dail */}
          <path d={`M${X - 270} 210H${X + 270}Q${X + 286} 210 ${X + 286} 226V386Q${X + 286} 402 ${X + 270} 402H${X - 270}Q${X - 286} 402 ${X - 286} 386V226Q${X - 286} 210 ${X - 270} 210Z`} fill="#0c0e12" opacity={0.5} transform="translate(5 9)" /><path d={`M${X - 270} 210H${X + 270}Q${X + 286} 210 ${X + 286} 226V386Q${X + 286} 402 ${X + 270} 402H${X - 270}Q${X - 286} 402 ${X - 286} 386V226Q${X - 286} 210 ${X - 270} 210Z`} fill="url(#fc)" stroke="#8a744a" strokeWidth={4} />
          {[0, 1, 2, 3, 4].map((i) => { const x = X - 216 + i * 108; return <g key={i} transform={`translate(${x} 298)`}><circle r={46} fill="#fffaf0" stroke="#3a3126" strokeWidth={4} />{Array.from({length: 10}, (_, k) => <path key={k} d="M0 -41V-31" stroke="#3a3126" strokeWidth={k % 5 ? 3 : 6} transform={`rotate(${k * 36})`} />)}<path d="M-5 10L0 -33L5 10Z" fill={i === 4 ? '#b8371f' : '#22201c'} transform={`rotate(${(i % 2 ? -1 : 1) * (i < 2 ? 60 + i * 90 : t * 360 * [0, 0, 0, 1, 3][i] + (i === 2 ? 200 : 0))})`} /><circle r={5} fill="#22201c" /></g>; })}{[0, 1, 2].map((i) => <rect key={i} x={X - 60} y={362 + i * 11} width={120 - i * 30} height={5} fill="#8a744a" opacity={0.7} />)}
          {/* magnet + gegelung */}
          <path d={`M${X - 330} 760V600Q${X - 330} 570 ${X - 300} 570H${X - 200}V616H${X - 270}V668H${X - 200}V714H${X - 270}V760Z`} fill="#8f2f22" stroke="#3a0f0a" strokeWidth={4} /><path d={`M${X - 318} 740V604Q${X - 318} 584 ${X - 298} 584H${X - 216}`} stroke="#d9705c" strokeWidth={8} fill="none" />
          {[0, 1].map((k) => <g key={k} transform={`translate(${X + 210} ${548 + k * 172})`}><rect x={-10} y={-48} width={150} height={96} rx={8} fill="#5a2f12" />{Array.from({length: 13}, (_, i) => <path key={i} d={`M${-4 + i * 11} -48C${4 + i * 11} -20 ${4 + i * 11} 20 ${-4 + i * 11} 48`} stroke={i % 2 ? '#e39a5c' : '#b8672c'} strokeWidth={9} fill="none" />)}</g>)}
          <rect x={X - 8} y={410} width={16} height={430} fill="url(#rm)" /><Gear x={X} y={560} R={26} n={9} a={t * 1080} />
          {/* cakera */}
          <ellipse cx={X} cy={DY + 34} rx={RX + 10} ry={RY} fill="#000" opacity={0.4} /><path d={`M${X - RX} ${DY}V${DY + 13}A${RX} ${RY} 0 0 0 ${X + RX} ${DY + 13}V${DY}Z`} fill="url(#ds)" /><ellipse cx={X} cy={DY} rx={RX} ry={RY} fill="url(#ds)" stroke="#fff" strokeWidth={2} />
          {Array.from({length: 40}, (_, i) => { const q = a + (i / 40) * TAU, s = Math.sin(q), c = Math.cos(q); return s > 0 ? <path key={i} d={`M${X + c * RX} ${DY + s * RY + 1}v11`} stroke={i === 0 || i === 1 || i === 39 ? '#c8261a' : '#4a525a'} strokeWidth={i === 0 ? 24 * s + 4 : 3} opacity={0.4 + 0.6 * s} /> : null; })}{(() => { const c = Math.cos(a), s = Math.sin(a); return <path d={`M${X + c * RX} ${DY + s * RY}L${X + Math.cos(a - 0.09) * RX * 0.72} ${DY + Math.sin(a - 0.09) * RY * 0.72}L${X + Math.cos(a + 0.09) * RX * 0.72} ${DY + Math.sin(a + 0.09) * RY * 0.72}Z`} fill="#c8261a" />; })()}{[0, 1, 2, 3, 4, 5].map((i) => { const q = a + (i / 6) * TAU; return <ellipse key={i} cx={X + Math.cos(q) * RX * 0.5} cy={DY + Math.sin(q) * RY * 0.5} rx={24} ry={5} fill="#3f474f" />; })}<ellipse cx={X} cy={DY} rx={RX * 0.84} ry={RY * 0.84} fill="none" stroke="#fff" strokeWidth={2} opacity={0.6} /><ellipse cx={X} cy={DY - 4} rx={26} ry={9} fill="#d9a066" stroke="#5a2f12" strokeWidth={2} />
          <rect x={X - 7} y={DY - 60} width={14} height={56} fill="url(#rm)" />
          <rect x={X - 200} y={800} width={400} height={56} rx={10} fill="url(#rm)" stroke="#2b2f35" strokeWidth={3} />{[-160, 160].map((d) => <circle key={d} cx={X + d} cy={828} r={13} fill="#c9783a" stroke="#3a1c0a" strokeWidth={3} />)}<g transform={`translate(${X} 828)`}><path d="M9 -24L-13 4H-1L-7 24L15 -5H3Z" fill="#e8b13a" stroke="#5a3a08" strokeWidth={2} opacity={0.75 + 0.25 * wave(t, 6)} /></g>
        </g>
        <circle cx={X} cy={Y} r={404} fill="url(#gs)" /><path d={`M${X - 330} ${Y - 90}A344 344 0 0 1 ${X - 100} ${Y - 330}`} stroke="#fff" strokeWidth={26} fill="none" strokeLinecap="round" opacity={0.4} /><path d={`M${X + 320} ${Y + 150}A350 350 0 0 1 ${X + 210} ${Y + 282}`} stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" opacity={0.35} />
      </svg>
    </AbsoluteFill>
  );
};
