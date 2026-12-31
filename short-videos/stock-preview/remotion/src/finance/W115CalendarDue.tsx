import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kolaj kertas: kalendar dinding, helaian terkoyak terbang satu demi satu, petak dibulatkan merah. */
const r = mulberry32(33), N = 4, X = 1240, Y = 250, PW = 760, PH = 640;
const HUE = ['#2f5d8a', '#e07b39', '#3f8f86', '#c4453c'];
const CORK = Array.from({length: 900}, () => ({x: r() * W, y: r() * H, a: 2 + r() * 7, b: 1 + r() * 4, q: r() * 180, d: r()}));
const torn = (x: number, y: number, w: number, seed: number) => { const q = mulberry32(seed); let d = `M${x} ${y}`; for (let i = 0; i <= 38; i++) d += `L${x + (w * i) / 38} ${y + (q() - 0.5) * 13}`; return d; };
const DAYS = Array.from({length: N}, (_, k) => { const q = mulberry32(100 + k); const m = 9 + Math.floor(q() * 12); return {m, marks: Array.from({length: 28}, () => q())}; });
const Page: React.FC<{k: number; draw: number}> = ({k, draw}) => {
  const d = DAYS[k], cw = 96, ch = 100, x0 = -PW / 2 + 44, y0 = 178, mx = x0 + (d.m % 7) * cw + cw / 2, my = y0 + Math.floor(d.m / 7) * ch + ch / 2;
  return (
    <g>
      <path d={`${torn(-PW / 2, 8, PW, 7 + k)}V${PH}H${-PW / 2}Z`} fill="#fbf4e3" />
      <path d={`M${-PW / 2 + 24} 34H${PW / 2 - 24}V140H${-PW / 2 + 24}Z`} fill={HUE[k]} /><path d={`M${-PW / 2 + 24} 34h230l-60 106h-170Z`} fill="#fff" opacity={0.16} />
      {[0, 1, 2].map((i) => <rect key={i} x={-120 + i * 86} y={76} width={66} height={22} fill="#fbf4e3" opacity={0.9} />)}
      {d.marks.map((q, i) => { const x = x0 + (i % 7) * cw, y = y0 + Math.floor(i / 7) * ch; return <g key={i}><rect x={x + 5} y={y + 5} width={cw - 10} height={ch - 10} fill={i % 7 > 4 ? '#f3d9c2' : '#ece1c8'} /><rect x={x + 16} y={y + 18} width={24} height={12} fill={HUE[k]} opacity={0.75} />{q > 0.72 && <rect x={x + 16} y={y + 62} width={60} height={10} fill="#8a7a5c" opacity={0.5} />}{q < 0.14 && <circle cx={x + 66} cy={y + 60} r={13} fill="#e7b04a" />}{i < d.m && q > 0.2 && <path d={`M${x + 26} ${y + 30}L${x + 72} ${y + 76}`} stroke="#6f6450" strokeWidth={5} opacity={0.4} />}</g>; })}
      <path d={`M${mx - 56} ${my + 6}C${mx - 60} ${my - 60} ${mx + 56} ${my - 70} ${mx + 60} ${my - 4}C${mx + 60} ${my + 62} ${mx - 50} ${my + 64} ${mx - 60} ${my - 2}C${mx - 62} ${my - 40} ${mx - 20} ${my - 66} ${mx + 20} ${my - 58}`} stroke="#d8322a" strokeWidth={13} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - draw} opacity={draw > 0.01 ? 0.92 : 0} />
      {draw > 0.75 && <g stroke="#d8322a" strokeWidth={13} strokeLinecap="round"><path d={`M${mx} ${my - 26}V${my + 10}`} /><path d={`M${mx} ${my + 30}v1`} /></g>}
    </g>
  );
};

export const W115CalendarDue: React.FC = () => {
  const t = useT(), s = t * N, i0 = Math.floor(s), u = s - i0, k = i0 % N, draw = Math.min(1, Math.max(0, (u - 0.02) / 0.34)), fl = Math.max(0, (u - 0.5) / 0.5), fold = Math.min(1, fl * 3.2);
  const e = fl * fl, fx = -e * 900 + Math.sin(fl * 7) * 60 * fl, fy = e * 520 - Math.sin(fl * Math.PI) * 130;
  return (
    <AbsoluteFill style={{background: '#c98d54'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="ck" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#dba76b" /><stop offset="1" stopColor="#b3733c" /></linearGradient><linearGradient id="bk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#3a2413" stopOpacity=".4" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#ck)" />
        {CORK.map((c, i) => <ellipse key={i} cx={c.x} cy={c.y} rx={c.a} ry={c.b} transform={`rotate(${c.q} ${c.x} ${c.y})`} fill={c.d > 0.5 ? '#8c5526' : '#efc48c'} opacity={0.45} />)}
        {/* kepingan kolaj kiri bawah */}
        <g transform="translate(250 930) rotate(-7)"><path d={torn(-210, -90, 430, 2) + 'V170H-210Z'} fill="#3a2413" opacity={0.3} transform="translate(9 12)" /><path d={torn(-210, -90, 430, 2) + 'V170H-210Z'} fill="#2f5d8a" />{Array.from({length: 12}, (_, i) => <path key={i} d={`M${-210 + i * 36} -80V170`} stroke="#7fa6c9" strokeWidth={5} opacity={0.6} />)}</g>
        <g transform="translate(520 1000) rotate(5)"><path d={torn(-170, -70, 340, 5) + 'V130H-170Z'} fill="#3a2413" opacity={0.3} transform="translate(8 10)" /><path d={torn(-170, -70, 340, 5) + 'V130H-170Z'} fill="#f3e6c9" />{[0, 1, 2].map((i) => <rect key={i} x={-130} y={-34 + i * 30} width={200 - i * 44} height={11} fill="#8a7a5c" opacity={0.6} />)}<circle cx={110} cy={0} r={28} fill="#e07b39" /></g>
        <g transform={`translate(${X} ${Y}) rotate(${wave(t, 1) * 0.35})`}>
          <rect x={-PW / 2 - 36} y={-70} width={PW + 72} height={PH + 120} fill="#3a2413" opacity={0.35} transform="translate(16 22)" /><rect x={-PW / 2 - 36} y={-70} width={PW + 72} height={PH + 120} fill="#284a6b" /><path d={`M${-PW / 2 - 36} -70h${PW + 72}v76h${-PW - 72}Z`} fill="#1d3853" />
          <g transform="translate(10 12)"><path d={`M${-PW / 2} 8H${PW / 2}V${PH}H${-PW / 2}Z`} fill="#0c1b2b" opacity={0.35} /></g><path d={`M${-PW / 2 + 8} 14H${PW / 2 + 8}V${PH + 10}H${-PW / 2 + 8}Z`} fill="#e3d6b8" />
          <Page k={(k + 1) % N} draw={0} />
          {fl <= 0 && <Page k={k} draw={draw} />}
          {fl > 0 && <g transform={`translate(${fx} ${fy}) rotate(${-fl * 46} ${PW / 2} 20) scale(${1 - e * 0.35} ${(1 - 0.16 * Math.sin(fl * Math.PI)) * (1 - e * 0.35)})`} opacity={fl > 0.86 ? (1 - fl) / 0.14 : 1}><path d={`M${-PW / 2} 8H${PW / 2}V${PH}H${-PW / 2}Z`} fill="#2a180b" opacity={0.28 * Math.min(1, fl * 6)} transform={`translate(${24 + fl * 60} ${24 + fl * 80})`} /><Page k={k} draw={1} /><path d={`M${-PW / 2} ${PH}L${-PW / 2} ${PH - 260 * fold}L${-PW / 2 + 260 * fold} ${PH}Z`} fill="#c9b78f" /><path d={`M${-PW / 2} ${PH - 260 * fold}L${-PW / 2 + 260 * fold} ${PH}L${-PW / 2 + 190 * fold} ${PH - 190 * fold}Z`} fill="#fffaf0" /></g>}
          {Array.from({length: 13}, (_, i) => <g key={i} transform={`translate(${-PW / 2 + 40 + (i * (PW - 80)) / 12} 4)`}><circle r={11} fill="#12263a" /><path d="M0 4C-14 -20 -12 -44 2 -44C14 -44 14 -20 2 2" stroke="#e9e4d8" strokeWidth={7} fill="none" strokeLinecap="round" /></g>)}
          {[-1, 1].map((d) => <g key={d} transform={`translate(${d * (PW / 2 + 2)} -42)`}><circle cx={5} cy={8} r={19} fill="#0c1b2b" opacity={0.4} /><circle r={19} fill="#d8322a" /><circle cx={-6} cy={-7} r={6} fill="#ffb3a6" /></g>)}
        </g>
        {/* pelekat pita */}
        <g transform="translate(420 180) rotate(-9)"><rect x={-150} y={-32} width={300} height={64} fill="#fff3d0" opacity={0.42} /><path d={`M-150 -32v64M150 -32v64`} stroke="#fff" strokeWidth={4} strokeDasharray="6 6" opacity={0.8} /></g>
        <path d={`M0 0H${W}V${H}H0Z`} fill="none" /><circle r={0} cx={TAU} />
      </svg>
    </AbsoluteFill>
  );
};
