import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Swiss minimal: barisan get tiket, kepak kaca membuka dalam gelombang, kemudian semua merah terbuka serentak. */
const N = 7, GW = 262, X0 = 960 - (GW * N) / 2, Y = 470, HH = 400;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const RD = '#e6332a', BL = '#0b4fd6', K = '#14161a';
export const Y374FareGates: React.FC = () => {
  const t = useT(), hk = ss(0.52, 0.55, t) * (1 - ss(0.86, 0.9, t));
  const op = (i: number) => { const w = Math.max(...[0, 1].map((q) => { const c = 0.06 + i * 0.035 + q * 0.22; return ss(c, c + 0.035, t) * (1 - ss(c + 0.085, c + 0.12, t)); })); const j = hk > 0 ? ss(0.52 + i * 0.006, 0.55 + i * 0.006, t) * (1 - ss(0.84 + i * 0.006, 0.87 + i * 0.006, t)) : 0; return Math.max(w, j * (0.92 + 0.08 * wave(t, 20, i * 0.3))); };
  return (
    <AbsoluteFill style={{background: '#fff'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7fb2ff" stopOpacity="0.75" /><stop offset="1" stopColor="#0b4fd6" stopOpacity="0.55" /></linearGradient><linearGradient id="gr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ff9a90" stopOpacity="0.8" /><stop offset="1" stopColor="#e6332a" stopOpacity="0.65" /></linearGradient></defs>
        <rect width={W} height={H} fill="#f6f6f3" />
        {/* jalur grafik besar latar */}
        <path d={`M-20 250H1200Q1300 250 1300 150V-20`} fill="none" stroke={BL} strokeWidth={34} /><path d="M-20 310H1240Q1360 310 1360 190V-20" fill="none" stroke={RD} strokeWidth={34} /><path d="M1940 330H1560Q1450 330 1450 220V-20" fill="none" stroke={K} strokeWidth={34} />
        {[[BL, 250, 0, 1], [RD, 310, 0.35, 1], [K, 330, 0.6, -1]].map(([c, y, o, d], i) => { const k = (t * 1 + +o) % 1, x = +d > 0 ? -160 + k * 1330 : 2080 - k * 500, v = +d > 0 ? Math.min(1, (1 - k) * 12) : Math.min(1, (1 - k) * 12); return <rect key={i} x={x - 75} y={+y - 12} width={150} height={24} rx={12} fill="#fff" opacity={v * Math.min(1, k * 12)} />; })}
        {[180, 520, 860].map((x) => <g key={x}><rect x={x - 26} y={224} width={52} height={112} rx={26} fill="#fff" stroke={K} strokeWidth={10} /></g>)}
        {/* lantai */}
        <path d={`M0 ${Y + HH}H1920V1080H0Z`} fill="#e2e2dd" /><path d={`M0 ${Y + HH}H1920`} stroke={K} strokeWidth={10} />{Array.from({length: N}, (_, i) => { const x = X0 + i * GW + GW / 2, o = op(i), c = hk > 0.5 ? RD : o > 0.4 ? '#12a150' : '#c9c9c4', k = (t * 6 + i * 0.13) % 1; return <g key={i}><path d={`M${x - 60} ${Y + HH + 8}H${x + 60}L${x + 60 + (x - 960) * 0.3 + 26} 1080H${x - 60 + (x - 960) * 0.3 - 26}Z`} fill={c} opacity={0.18 + 0.5 * o} />{[0, 1, 2].map((q) => { const u = (k + q / 3) % 1, y = Y + HH + 170 - u * 150, xx = x + (x - 960) * 0.3 * ((y - Y - HH) / 210), s = 1.1 - u * 0.4; return <path key={q} d={`M${xx - 24 * s} ${y + 12 * s}L${xx} ${y - 10 * s}L${xx + 24 * s} ${y + 12 * s}`} fill="none" stroke="#fff" strokeWidth={10 * s} strokeLinecap="round" strokeLinejoin="round" opacity={o * Math.sin(Math.PI * u)} />; })}</g>; })}
        {/* kepak kaca */}
        {Array.from({length: N}, (_, i) => { const x = X0 + i * GW, o = op(i), w = 96 * (1 - o * 0.94); return <g key={i}>{[[x + 34, 1], [x + GW - 34, -1]].map(([bx, d]) => <g key={d}><path d={`M${bx} ${Y + 96}h${d * w * 0.62}Q${bx + d * w} ${Y + 100} ${bx + d * w} ${Y + 140 + 20 * o}V${Y + 330}Q${bx + d * w} ${Y + 360} ${bx + d * w * 0.7} ${Y + 360}H${bx}Z`} fill={hk > 0.5 ? 'url(#gr)' : 'url(#g)'} /><path d={`M${bx + d * w * 0.25} ${Y + 120}L${bx + d * w * 0.8} ${Y + 230}`} stroke="#fff" strokeWidth={7} opacity={0.75 * (1 - o)} strokeLinecap="round" /></g>)}</g>; })}
        {/* kabinet */}
        {Array.from({length: N + 1}, (_, i) => { const x = X0 + i * GW, o = op(Math.min(N - 1, i)), c = hk > 0.5 ? RD : o > 0.4 ? '#12a150' : BL; return <g key={i}><path d={`M${x - 36} ${Y + HH}V${Y + 26}Q${x - 36} ${Y} ${x - 10} ${Y}H${x + 10}Q${x + 36} ${Y} ${x + 36} ${Y + 26}V${Y + HH}Z`} fill="#fff" stroke={K} strokeWidth={10} strokeLinejoin="round" /><path d={`M${x + 10} ${Y + 10}Q${x + 28} ${Y + 10} ${x + 28} ${Y + 28}V${Y + HH - 6}H${x + 10}Z`} fill="#dcdcd6" /><rect x={x - 23} y={Y + 26} width={46} height={58} rx={9} fill={K} />
          {hk > 0.5 ? <path d={`M${x - 11} ${Y + 44}l22 22M${x + 11} ${Y + 44}l-22 22`} stroke={RD} strokeWidth={8} strokeLinecap="round" opacity={wave(t, 14, i * 0.17) > -0.4 ? 1 : 0.2} /> : <path d={`M${x} ${Y + 40}v22m-12 -10l12 12l12 -12`} stroke={o > 0.4 ? '#4be08a' : '#8fb4ff'} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
          <circle cx={x} cy={Y + 128} r={17} fill="none" stroke={c} strokeWidth={8} /><circle cx={x} cy={Y + 128} r={5} fill={c} /><rect x={x - 23} y={Y + 180} width={46} height={HH - 210} rx={6} fill={c} opacity={0.95} /><path d={`M${x - 23} ${Y + 180 + 20}h46`} stroke="#fff" strokeWidth={6} opacity={0.6} transform={`translate(0 ${((t * 6 + i * 0.13) % 1) * (HH - 250)})`} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
