import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Garis bersih makmal: lima balang penetasan McDonald, telur bergolek ikut arus naik, anak ikan keluar ke palung. */
const LN = '#1c3f5c', OR = '#f28a3a', BG = '#f6f9fa', AQ = '#bfe6ee';
const JX = [330, 645, 960, 1275, 1590], r = mulberry32(70);
const EGGS = JX.map((_, j) => Array.from({length: 74}, () => ({ph: r(), k: 1 + Math.floor(r() * 2), side: r() > 0.5 ? 1 : -1, rr: 0.35 + r() * 0.65, s: 8 + r() * 5, c: r(), h: 0.6 + r() * 0.4, j})));
export const F325HatcheryJars: React.FC = () => {
  const t = useT();
  const T0 = 300;
  const jar = 'M-96 0V390C-96 452 -52 498 -26 506V520H26V506C52 498 96 452 96 390V0';
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: BG}}>
      <defs>
        <pattern id="g" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M48 0H0V48" stroke="#d9e6ec" strokeWidth="1.5" fill="none" /></pattern>
        <linearGradient id="wt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#9fd9e6" /><stop offset="0.35" stopColor="#e0f5f8" /><stop offset="1" stopColor="#a9dde8" /></linearGradient>
        <clipPath id="j"><path d={jar + 'Z'} /></clipPath>
      </defs>
      <rect width={W} height={H} fill={BG} /><rect width={W} height={H} fill="url(#g)" />
      <path d="M0 960H1920V1080H0Z" fill="#e2edf1" /><path d="M0 960H1920" stroke={LN} strokeWidth={6} />
      {/* paip bekalan atas */}
      <path d="M-20 196H1940V228H-20Z" fill="#fff" stroke={LN} strokeWidth={6} /><g transform={`translate(${((t * 5) % 1) * 96} 0)`}>{Array.from({length: 23}, (_, i) => <path key={i} d={`M${-120 + i * 96} 212h44`} stroke="#4fb3cc" strokeWidth={9} strokeLinecap="round" />)}</g>
      {/* palung keluar */}
      <path d="M120 862H1800V930H120Z" fill="#fff" stroke={LN} strokeWidth={6} strokeLinejoin="round" />
      <path d={`M126 ${884}` + Array.from({length: 43}, (_, i) => `L${126 + i * 39.8} ${(884 + 3.5 * Math.sin(TAU * (i / 7 - 3 * t))).toFixed(1)}`).join('') + 'V926H126Z'} fill={AQ} />
      {/* anak ikan berenang di palung */}
      {Array.from({length: 13}, (_, i) => { const u = (t * (1 + (i % 2)) + i * 0.618) % 1, x = 160 + u * 1600, y = 900 + (i % 3) * 8 - 3, w = wave(t, 16, i * 0.3) * 5; return <g key={i} transform={`translate(${x} ${y})`} opacity={Math.min(1, u * 14, (1 - u) * 14)}><path d={`M14 0C8 -6 0 -6 -5 -2L-22 ${w}L-5 2C0 6 8 6 14 0Z`} fill={OR} stroke={LN} strokeWidth={2.4} /><circle cx={7} cy={-1} r={2.4} fill={LN} /></g>; })}
      {[180, 1740].map((x) => <path key={x} d={`M${x} 930V960M${x - 26} 960h52`} stroke={LN} strokeWidth={8} />)}
      {JX.map((x, j) => (
        <g key={j}>
          {/* injap + tiub tengah */}
          <path d={`M${x} 228V262`} stroke={LN} strokeWidth={20} /><path d={`M${x} 228V262`} stroke="#fff" strokeWidth={9} /><rect x={x - 26} y={250} width={52} height={30} rx={8} fill="#fff" stroke={LN} strokeWidth={6} /><path d={`M${x + 26} 265h26m0 -16v32`} stroke={OR} strokeWidth={9} strokeLinecap="round" />
          <g transform={`translate(${x} ${T0})`}>
            <path d={jar + 'Z'} fill="url(#wt)" opacity={0.75} />
            <g clipPath="url(#j)">
              {/* garis arus */}
              {[-1, 1].map((s) => [0, 1].map((k) => <path key={`${s}${k}`} d={`M${s * 6} 500C${s * (40 + k * 26)} 480 ${s * (70 + k * 12)} 420 ${s * (72 + k * 10)} 340C${s * 70} ${240 - k * 40} ${s * 36} ${230 - k * 40} ${s * 24} ${290 - k * 30}V480`} stroke="#5cbcd2" strokeWidth={3.5} fill="none" strokeDasharray="22 26" strokeDashoffset={-((t * 6 + k * 0.4 + j * 0.2) % 1) * 48} opacity={0.6} />))}
              {EGGS[j].map((e, i) => { // peredaran: naik di tepi, turun di tengah
                const u = (t * e.k + e.ph) % 1, a = u * TAU, cx = e.side * (50 + 6 * e.rr), rx = 38 * e.rr, top = 250 + (1 - e.h) * 150, bot = 484 - (1 - e.rr) * 90, cy = (top + bot) / 2, ry = (bot - top) / 2;
                let X = cx + e.side * Math.sin(a) * rx; const Yy = cy + Math.cos(a) * ry; const lim = Yy > 390 ? 92 - ((Yy - 390) / 110) ** 2 * 66 : 90; X = Math.max(-lim + e.s, Math.min(lim - e.s, X)); if (Math.abs(X) < 14 + e.s * 0.6) X = e.side * (14 + e.s * 0.6);
                return <g key={i} transform={`translate(${X.toFixed(1)} ${Yy.toFixed(1)})`}><circle r={e.s} fill={e.c > 0.35 ? OR : '#ffbd78'} stroke={LN} strokeWidth={2.4} /><circle cx={-e.s * 0.3} cy={-e.s * 0.3} r={e.s * 0.28} fill="#fff" />{e.c > 0.55 && <circle cx={e.s * 0.25} cy={e.s * 0.15} r={e.s * 0.24} fill={LN} />}</g>; })}
              {Array.from({length: 9}, (_, i) => { const u = (t * (2 + (i % 2)) + i * 0.37 + j * 0.13) % 1; return <circle key={i} cx={-60 + (i * 53) % 120 + wave(t, 3, i * 0.2) * 5} cy={490 - u * 460} r={(3 + (i % 3) * 2) * Math.min(1, u * 8)} fill="#fff" stroke="#4fb3cc" strokeWidth={2.4} />; })}
              {/* tiub masuk */}
              <path d="M-9 -60V486H9V-60Z" fill="#fff" stroke={LN} strokeWidth={4} />{Array.from({length: 8}, (_, i) => <path key={i} d={`M0 ${-60 + ((i / 8 + t * 5) % 1) * 540}v24`} stroke="#4fb3cc" strokeWidth={6} strokeLinecap="round" />)}
              <path d={`M-100 ${34 + wave(t, 3, j * 0.2) * 3}Q0 ${34 - wave(t, 3, j * 0.2) * 5} 100 ${34 + wave(t, 3, j * 0.2) * 3}`} stroke="#4fb3cc" strokeWidth={5} fill="none" /><rect x={-100} y={-20} width={200} height={50} fill={BG} opacity={0.6} />
            </g>
            <path d={jar} fill="none" stroke={LN} strokeWidth={7} strokeLinejoin="round" /><path d="M-108 0H108" stroke={LN} strokeWidth={11} strokeLinecap="round" /><path d="M-76 60V380C-76 410 -66 436 -52 456" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.95} />
            {Array.from({length: 6}, (_, i) => <path key={i} d={`M96 ${90 + i * 48}h${i % 2 ? -14 : -24}`} stroke={LN} strokeWidth={4} />)}
            {/* muncung limpah ke palung */}
            <path d="M96 40H124C136 40 140 48 140 60V560" stroke={LN} strokeWidth={22} fill="none" strokeLinejoin="round" /><path d="M92 40H124C136 40 140 48 140 60V562" stroke="#e8f7fa" strokeWidth={11} fill="none" /><path d="M96 40H124C136 40 140 48 140 60V560" stroke="#4fb3cc" strokeWidth={5} fill="none" strokeDasharray="20 22" strokeDashoffset={-((t * 8 + j * 0.2) % 1) * 42} />
            {[0, 1].map((k) => { const u = (t * 4 + k / 2 + j * 0.2) % 1; return <ellipse key={k} cx={140} cy={584} rx={10 + u * 34} ry={2 + u * 6} fill="none" stroke="#4fb3cc" strokeWidth={4 * (1 - u)} />; })}
          </g>
          {/* pendakap */}
          <path d={`M${x - 60} 820h120l16 42h-152z`} fill="#fff" stroke={LN} strokeWidth={6} strokeLinejoin="round" />
        </g>
      ))}
      <path d="M150 560H1770" stroke={LN} strokeWidth={0} />
    </svg>
  );
};
void H;
