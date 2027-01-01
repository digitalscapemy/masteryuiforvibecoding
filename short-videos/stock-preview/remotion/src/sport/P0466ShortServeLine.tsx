import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, useT, wave} from '../lib';
import {mod, lerp, clamp, ss, Shuttle, Grain, Svg} from './bm';

const PTH = 'M-40 812C180 808 300 812 430 806C520 802 540 700 604 604C640 548 700 560 716 604C738 664 690 742 626 738C556 732 540 660 590 590C640 520 720 470 790 498C880 536 900 610 980 590C1120 556 1180 450 1330 470C1470 490 1540 640 1600 806C1660 812 1800 810 1960 812';
export const P0466ShortServeLine: React.FC = () => {
  const t = useT(), L = 3200, d = mod(t + 0.5), head = ss(0, 0.5, d) * 1, tail = ss(0.55, 0.97, d), INK = '#1c1b1f';
  const u = ss(0.28, 0.47, d), arcP = (k: number) => { const e = k; return [lerp(790, 1330, e) + 270 * ss(0.75, 1, e), 498 - 90 * Math.sin(Math.PI * Math.min(1, e * 1.05)) + 300 * ss(0.62, 1, e)]; }; void u;
  return (
    <AbsoluteFill><Svg bg="#f6f0e2">
      <circle cx={1330} cy={430} r={250} fill="#e2452f" opacity={0.92} /><circle cx={1330} cy={430} r={250 + 24 * wave(t, 1)} fill="none" stroke="#e2452f" strokeWidth={4} opacity={0.4} />
      <g stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={L} strokeDashoffset={L * (1 - head + tail * 0)} opacity={1 - ss(0.9, 0.99, d) * 0}>
        <path d="M-40 840H1960" pathLength={L} strokeDashoffset={L * (1 - ss(0, 0.2, d) + 0) - L * ss(0.8, 1, d)} />
        <path d="M260 1010C300 940 330 860 372 760C390 716 420 700 442 660C470 606 452 510 512 440C574 366 680 384 700 470C718 552 640 650 552 654C496 656 462 640 442 660" pathLength={L} strokeDashoffset={L * (1 - ss(0.06, 0.34, d)) - L * ss(0.66, 0.94, d)} />
        <path d="M494 500L626 642M522 452L672 604M562 416L696 556M612 404L704 506M470 566L566 652M682 426L492 620M636 400L470 572M700 470L540 652M704 530L596 650" strokeWidth={4} pathLength={L} strokeDashoffset={L * (1 - ss(0.22, 0.42, d)) - L * ss(0.62, 0.86, d)} />
        <path d="M1010 840V560M980 560H1040M986 600H1034M986 640H1034M986 680H1034M986 720H1034" pathLength={L} strokeDashoffset={L * (1 - ss(0.1, 0.36, d)) - L * ss(0.7, 0.92, d)} />
        <path d="M730 470C860 420 960 470 1060 500C1180 540 1290 640 1370 820" strokeDasharray="2 24" strokeWidth={9} strokeDashoffset={0} opacity={ss(0.3, 0.46, d) * (1 - ss(0.72, 0.86, d))} />
      </g>
      {(() => { const k = clamp((d - 0.4) / 0.28), b = (q: number) => { const n = [730, 470, 860, 380, 1120, 400, 1370, 800], v = 1 - q, f = (i: number) => v ** 3 * n[i] + 3 * v * v * q * n[i + 2] + 3 * v * q * q * n[i + 4] + q ** 3 * n[i + 6]; return [f(0), f(1)]; }; const e = 1 - (1 - k) ** 1.3, p = b(e), a = b(Math.max(0, e - 0.01)), z = b(Math.min(1, e + 0.01)), o = ss(0.3, 0.38, d) * (1 - ss(0.86, 0.95, d)); return <g opacity={o}><Shuttle x={p[0]} y={p[1]} s={1.9} rot={(Math.atan2(z[1] - a[1], z[0] - a[0]) * 360) / TAU} tilt={0.3} spin={TAU * t} line={2.8} pal={{v: '#fffaf0', v2: '#f1e7d3', ln: INK, th: INK, cork: '#e2452f', cork2: '#b5301f', band: INK}} /></g>; })()}
      {void arcP}
    </Svg><Grain a={0.07} /></AbsoluteFill>
  );
};
