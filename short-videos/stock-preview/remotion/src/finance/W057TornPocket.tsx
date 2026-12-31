import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Makro denim: poket jean koyak di bucu bawah, syiling terlepas satu demi satu dan benang longgar berayun. */
const r = mulberry32(157), PX = 760, PY = 130, PW = 820, PH = 620;
const P = `M${PX} ${PY}H${PX + PW}V${PY + PH - 170}L${PX + PW / 2} ${PY + PH}L${PX + 150} ${PY + PH - 108}L${PX + 118} ${PY + PH - 150}L${PX + 60} ${PY + PH - 134}L${PX} ${PY + PH - 170}Z`;
const TW = Array.from({length: 230}, (_, i) => ({x: i * 14 - 1100, o: 0.05 + r() * 0.13, w: 2 + r() * 3.5}));
const TL = (dx: number) => [0, 1, 2, 3, 4, 5].map((k) => ({k, d: TW.filter((_, i) => i % 6 === k).map((q) => `M${q.x + dx} 1090L${q.x + 780 + dx} -10`).join('')}));
const T1 = TL(0), T2 = TL(300);
const FR = Array.from({length: 22}, () => ({x: PX + 6 + r() * 170, y: PY + PH - 170 + r() * 56, l: 36 + r() * 80, p: r(), c: r() > 0.4 ? '#e8eef6' : '#9db8d8', w: 3 + r() * 3}));
const C = Array.from({length: 9}, (_, i) => ({p: i / 9, x: PX + 60 + r() * 60, s: 0.9 + r() * 0.25, v: -30 + r() * 90, rr: r() * 360}));
const ST: React.FC<{d: string}> = ({d}) => <><path d={d} fill="none" stroke="#14233f" strokeWidth={13} strokeDasharray="25 11" opacity={0.45} transform="translate(2 5)" /><path d={d} fill="none" stroke="#b9691c" strokeWidth={10} strokeLinecap="round" strokeDasharray="17 19" /><path d={d} fill="none" stroke="#f2a94b" strokeWidth={6} strokeLinecap="round" strokeDasharray="15 21" transform="translate(-1 -1.5)" /></>;
export const W057TornPocket: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#2f4f80'}}>
      <svg width={W} height={H}>
        <defs>
          <linearGradient id="w57d" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4a71a8" /><stop offset=".5" stopColor="#365a90" /><stop offset="1" stopColor="#22406d" /></linearGradient>
          <linearGradient id="w57p" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5b84bb" /><stop offset=".55" stopColor="#40669d" /><stop offset="1" stopColor="#2b4d7e" /></linearGradient>
          <radialGradient id="w57c" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#fff4bd" /><stop offset=".45" stopColor="#f3bf46" /><stop offset="1" stopColor="#9d6214" /></radialGradient>
          <radialGradient id="w57w"><stop offset="0" stopColor="#a9c3e4" stopOpacity=".45" /><stop offset="1" stopColor="#a9c3e4" stopOpacity="0" /></radialGradient>
          <clipPath id="w57k"><path d={P} /></clipPath><clipPath id="w57m"><rect x={0} y={PY + PH - 190} width={W} height={H} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#w57d)" />{T1.map((q) => <path key={q.k} d={q.d} stroke={q.k % 2 ? '#c6d9f0' : '#152a4d'} strokeWidth={2.4 + (q.k % 3) * 1.2} opacity={0.07 + (q.k % 3) * 0.045} />)}
        <ellipse cx={360} cy={420} rx={520} ry={420} fill="url(#w57w)" />
        <ST d="M560 -20Q520 540 600 1100" /><ST d="M604 -20Q564 540 644 1100" />
        <path d={P} fill="#0d1a33" opacity={0.45} transform="translate(16 24)" />
        <path d={`M${PX + 8} ${PY + PH - 250}L${PX + 60} ${PY + PH - 60}L${PX + 230} ${PY + PH - 40}L${PX + 300} ${PY + PH - 200}Z`} fill="#0b152b" />
        <g clipPath="url(#w57m)">{C.map((c, i) => { const u = (t + c.p) % 1, a = Math.max(0, u - 0.22) / 0.78, y = u < 0.22 ? PY + PH - 262 + 110 * (u / 0.22) ** 2 : PY + PH - 152 + 40 * a + 900 * a * a, x = c.x + c.v * a * 1.6; return <g key={i} transform={`translate(${x} ${y}) rotate(${c.rr + a * 420}) scale(${c.s})`}><circle r={66} fill="#7c4a0d" cx={3} cy={5} /><circle r={64} fill="url(#w57c)" /><circle r={48} fill="none" stroke="#9d6214" strokeWidth={6} /><path d="M-20 -14L0 -32L20 -14M-20 6L0 -12L20 6M-20 26L0 8L20 26" fill="none" stroke="#9d6214" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />{Array.from({length: 20}, (_, k) => <path key={k} transform={`rotate(${k * 18})`} d="M0 -63V-56" stroke="#7c4a0d" strokeWidth={5} />)}<path d="M-44 -26A52 52 0 0 1 -14 -50" stroke="#fffbe4" strokeWidth={9} strokeLinecap="round" fill="none" /></g>; })}</g>
        <path d={P} fill="url(#w57p)" /><g clipPath="url(#w57k)">{T2.map((q) => <path key={q.k} d={q.d} stroke={q.k % 2 ? '#d5e4f6' : '#1a325a'} strokeWidth={2.4 + (q.k % 3) * 1.2} opacity={0.08 + (q.k % 3) * 0.045} />)}<ellipse cx={PX + 420} cy={PY + 330} rx={330} ry={250} fill="url(#w57w)" /><path d={`M${PX} ${PY + 60}H${PX + PW}`} stroke="#14233f" strokeWidth={9} opacity={0.35} /></g>
        <path d={P} fill="none" stroke="#1b3158" strokeWidth={6} strokeLinejoin="round" />
        <ST d={`M${PX + 20} ${PY + 24}H${PX + PW - 20}`} /><ST d={`M${PX + 20} ${PY + 82}H${PX + PW - 20}`} /><ST d={`M${PX + 24} ${PY + 100}V${PY + PH - 204}`} /><ST d={`M${PX + PW - 24} ${PY + 100}V${PY + PH - 184}L${PX + PW / 2} ${PY + PH - 28}L${PX + 200} ${PY + PH - 122}`} />
        <ST d={`M${PX + 90} ${PY + 210}Q${PX + PW / 2 - 40} ${PY + 210} ${PX + PW / 2} ${PY + 330}Q${PX + PW / 2 + 40} ${PY + 210} ${PX + PW - 90} ${PY + 210}`} /><ST d={`M${PX + 90} ${PY + 250}Q${PX + PW / 2 - 50} ${PY + 252} ${PX + PW / 2} ${PY + 376}Q${PX + PW / 2 + 50} ${PY + 252} ${PX + PW - 90} ${PY + 250}`} />
        {[[PX + 10, PY + 14], [PX + PW - 10, PY + 14]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><circle r={29} cx={4} cy={7} fill="#0d1a33" opacity={0.5} /><circle r={28} fill="#b9743a" /><circle r={19} fill="#e2a468" /><circle r={8} fill="#8a4f20" /><path d="M-17 -10A20 20 0 0 1 -4 -20" stroke="#ffe6c6" strokeWidth={6} strokeLinecap="round" fill="none" /></g>)}
        {FR.map((f, i) => { const s = 16 * wave(t, 2, f.p) + 6 * wave(t, 5, f.p); return <path key={i} d={`M${f.x} ${f.y}q${s * 0.3 + 4} ${f.l * 0.5} ${s} ${f.l}`} stroke={f.c} strokeWidth={f.w} strokeLinecap="round" fill="none" />; })}
        <path d={`M${PX + 178} ${PY + PH - 116}c40 40 ${20 + 26 * wave(t, 1)} 90 ${-14 + 34 * wave(t, 1, 0.1)} 140s${30 + 40 * wave(t, 1, 0.2)} 90 ${10 + 46 * wave(t, 1, 0.25)} 150`} stroke="#b9691c" strokeWidth={10} strokeLinecap="round" fill="none" /><path d={`M${PX + 178} ${PY + PH - 116}c40 40 ${20 + 26 * wave(t, 1)} 90 ${-14 + 34 * wave(t, 1, 0.1)} 140s${30 + 40 * wave(t, 1, 0.2)} 90 ${10 + 46 * wave(t, 1, 0.25)} 150`} stroke="#f2a94b" strokeWidth={6} strokeLinecap="round" fill="none" />
      </svg>
    </AbsoluteFill>
  );
};
