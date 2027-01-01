import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Flat geometri: dzo bermuatan menyeberang jambatan gantung yang beralun di lembah Himalaya. */
const COL = ['#2f6fc0', '#f5f0e2', '#d9402f', '#3f9a5a', '#f2b92f'];
export const G0026DzoBridge: React.FC = () => {
  const t = useT(), deck = (x: number) => { const u = x / W; return 690 + 120 * Math.sin(u * Math.PI) + wave(t, 3, -u * 1.5) * 13 * Math.sin(u * Math.PI); }, rail = (x: number) => { const u = x / W; return 470 + 170 * Math.sin(u * Math.PI) + wave(t, 3, -u * 1.5) * 13 * Math.sin(u * Math.PI); }, line = (f: (x: number) => number, d = 0) => 'M' + Array.from({length: 49}, (_, i) => `${i * 40} ${(f(i * 40) + d).toFixed(1)}`).join('L');
  const dzo = (o: number, i: number) => { const u = (o + t) % 1, x = -260 + u * (W + 520), y = deck(Math.max(0, Math.min(W, x))), a = (Math.atan2(deck(x + 60) - deck(x - 60), 120) * 180) / Math.PI, k = 14, S = ((W + 520) / k) * 0.62 / 0.82, b = wave(t, k * 2, i * 0.3) * 4;
    const lg4 = (X: number, p: number, h: boolean, f: boolean) => { const [dx, dy] = gait(t * k + p + i * 0.3, S, 26), fx = X + dx, [kx, ky] = ik(X, -104, fx, dy - 24, 46, 42, h ? 1 : -1); return <path key={X + p} d={tube([X, -104, kx, ky, fx, dy - 20, fx, dy - 3], [28, 16, 11, 12])} fill={f ? '#17130f' : '#2a211a'} />; };
    return <g key={i} transform={`translate(${x} ${y}) rotate(${a}) scale(1.06)`}>{lg4(92, 0.25, false, true)}{lg4(-92, 0, true, true)}<g transform={`translate(0 ${b})`}>
      <path d={tube([-140, -170, -180, -120, -184 + wave(t, 4, i * 0.2) * 14, -60], [13, 18, 24])} fill="#2a211a" /><path d={sm([-144, -186, -60, -204, 30, -206, 100, -232, 148, -200, 150, -130, 100, -70, -90, -66, -150, -110])} fill="#2a211a" /><path d={hairs([140, -110, 90, -70, 0, -62, -90, -66, -146, -110], 60, 40, 3 + i, 0, false)} stroke="#2a211a" strokeWidth={8} fill="none" strokeLinecap="round" />
      <path d="M-70 -206L-62 -120L60 -120L54 -210Z" fill={COL[(i * 2 + 2) % 5]} /><path d="M-66 -176H56M-64 -150H58" stroke="#f2b92f" strokeWidth={7} strokeDasharray="12 8" />
      <path d={sm([-80, -210, -90, -270, -40, -296, 20, -292, 60, -262, 54, -212])} fill={i ? '#c98a4a' : '#8fa35a'} /><path d="M-40 -296Q-30 -250 -40 -208M20 -292Q24 -250 18 -210M-88 -250Q-10 -240 60 -250" stroke="#4a2f18" strokeWidth={6} fill="none" /><rect x={-60} y={-330} width={104} height={40} rx={18} fill={COL[(i + 3) % 5]} />
      <g transform={`rotate(${wave(t, k, i * 0.3) * 3} 130 -190)`}><path d={tube([158, -250, 130, -300, 166, -346], [11, 9, 2])} fill="#e9dcc0" /><path d={tube([182, -246, 206, -292, 190, -340], [11, 9, 2])} fill="#e9dcc0" /><path d={sm([118, -214, 160, -256, 202, -240, 236, -180, 226, -152, 190, -156, 150, -150])} fill="#2a211a" /><path d={sm([214, -184, 238, -176, 232, -152, 206, -156])} fill="#8b7a68" /><path d={hairs([140, -246, 166, -258, 196, -244], 16, 30, 5, 0.5, false)} stroke="#17130f" strokeWidth={7} fill="none" /><circle cx={194} cy={-206} r={6} fill="#fff" /><circle cx={196} cy={-205} r={3.4} fill="#000" /><path d="M128 -166Q160 -128 190 -152" stroke="#d9402f" strokeWidth={10} fill="none" /><circle cx={160} cy={-130} r={11} fill="#f2b92f" /></g></g>{lg4(108, 0.75, false, false)}{lg4(-106, 0.5, true, false)}</g>; };
  return (
    <AbsoluteFill style={{background: '#7fc4e8'}}><Svg>
      <defs>{lg('s', [[0, '#3f8fd0'], [0.7, '#bfe4f2'], [1, '#e9f4ee']])}{lg('r', [[0, '#3a7f9a'], [1, '#7cc4cc']])}</defs><rect width={W} height={H} fill="url(#s)" />
      {[0, 1, 2].map((i) => <path key={i} transform={`translate(${((t + i / 3) % 1) * 2600 - 340} ${110 + i * 60})`} d="M-140 24H150A30 30 0 0 0 120 -14A44 44 0 0 0 40 -30A56 56 0 0 0 -60 -20A40 40 0 0 0 -140 24Z" fill="#fff" opacity={0.85} />)}
      {[['M-60 800L260 210L420 420L640 120L900 520L1080 300L1420 800Z', '#8fb3cf', 'M260 210L330 302L290 330L250 300L204 314ZM640 120L740 274L690 300L640 250L590 300L530 270Z'], ['M700 820L1120 330L1300 500L1560 180L1960 640V820Z', '#6b93b8', 'M1120 330L1190 396L1150 420L1110 396L1052 410ZM1560 180L1690 330L1620 350L1570 310L1510 350L1450 320Z']].map(([d, c, s], i) => <g key={i}><path d={d} fill={c} /><path d={s} fill="#fff" /></g>)}
      <path d="M640 120L900 520L760 800H600Z M1560 180L1960 640V820H1640Z" fill="#1f3f63" opacity={0.14} />
      <path d="M560 1100L840 700H1080L1360 1100Z" fill="url(#r)" />{R(5, 16, (r, i) => { const u = (r() + t * 2) % 1, y = 700 + u * u * 390, w0 = 120 + u * u * 320; return <path key={i} d={`M${960 + (r() - 0.5) * w0 * 1.6} ${y}h${20 + u * 90}`} stroke="#fff" strokeWidth={3 + u * 7} opacity={0.7 * Math.sin(u * Math.PI)} strokeLinecap="round" />; })}
      <path d="M-20 640L240 620L420 720L640 860L800 1100H-20Z" fill="#3f6f4f" /><path d="M1940 620L1680 610L1480 740L1280 870L1120 1100H1940Z" fill="#4a7f58" /><path d="M-20 740L200 760L420 900L560 1100H-20ZM1940 740L1700 780L1520 920L1380 1100H1940Z" fill="#2c5340" />
      {R(7, 20, (r, i) => { const L = i % 2, x = L ? r() * 420 : 1920 - r() * 420, y = 760 + r() * 300, s = 0.6 + r() * 0.7; return <path key={i} transform={`translate(${x} ${y}) scale(${s})`} d="M0 -110L34 -40H16L44 0H-44L-16 -40H-34Z" fill={i % 3 ? '#1f4031' : '#386b4c'} />; })}
      <path d={line(rail, -36)} stroke="#4a2f18" strokeWidth={7} fill="none" />{Array.from({length: 49}, (_, i) => <path key={i} d={`M${i * 40} ${rail(i * 40) - 36}V${deck(i * 40) - 24}`} stroke="#4a2f18" strokeWidth={4} />)}
      {dzo(0.62, 0)}{dzo(0.27, 1)}{dzo(0.94, 2)}
      <path d={line(deck, 8)} stroke="#6b4322" strokeWidth={22} fill="none" /><path d={line(deck, -2)} stroke="#a8713c" strokeWidth={8} fill="none" />{Array.from({length: 64}, (_, i) => <path key={i} d={`M${i * 30 + 10} ${deck(i * 30 + 10) - 4}v22`} stroke="#3b2210" strokeWidth={4} />)}
      <path d={line(rail)} stroke="#5f3c1d" strokeWidth={9} fill="none" />{Array.from({length: 25}, (_, i) => <path key={i} d={`M${i * 80} ${rail(i * 80)}V${deck(i * 80) + 4}`} stroke="#5f3c1d" strokeWidth={5} />)}
      {Array.from({length: 26}, (_, i) => { const u = i / 25, x = -10 + u * (W + 20), y = 330 + 150 * Math.sin(u * Math.PI) + wave(t, 2, -u) * 8, f = wave(t, 4, -u * 2) * 15; return <g key={i}><path d={`M${x + 8} ${y}H${x + 62}C${x + 62 + f} ${y + 22} ${x + 60 - f} ${y + 40} ${x + 62 + f} ${y + 60}H${x + 8 + f}C${x + 6 - f} ${y + 40} ${x + 10 + f} ${y + 22} ${x + 8} ${y}Z`} fill={COL[i % 5]} /></g>; })}
      <path d={'M' + Array.from({length: 49}, (_, i) => { const u = i / 48; return `${-10 + u * (W + 20)} ${330 + 150 * Math.sin(u * Math.PI) + wave(t, 2, -u) * 8}`; }).join('L')} stroke="#5f3c1d" strokeWidth={5} fill="none" />
    </Svg></AbsoluteFill>
  );
};
