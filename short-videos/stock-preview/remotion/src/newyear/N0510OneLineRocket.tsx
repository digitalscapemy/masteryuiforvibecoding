import React from 'react';
import {useT, wave} from '../lib';
import {along, cl, ez, fr, P2, Svg} from './N0401Kit';

/** Satu garisan berterusan: dari kiri bawah, membentuk roket, naik berpusing jadi letupan kelopak dan turun menulis 2028; garis dilukis, kekal, kemudian ditarik keluar dari ekor. */
const PTH = ['M-40 880C120 900 220 860 300 840C340 830 330 790 360 740C370 640 380 560 440 480C500 560 510 640 520 740C550 790 540 830 580 840C540 850 510 836 500 800C470 812 410 812 380 800C370 836 340 850 300 840C360 900 420 900 440 960C460 900 520 880 560 900C700 960 660 620 620 520', 'C590 440 640 380 700 330C640 250 690 170 740 200C770 220 740 290 716 330C760 260 850 230 870 280C880 330 790 345 724 340C800 360 860 430 820 460C780 480 740 410 716 352C730 430 690 500 650 470C620 440 670 380 704 346C620 380 550 340 570 300C600 260 670 300 704 334', 'C760 400 820 520 960 480C990 400 1120 400 1120 500C1120 600 1010 680 970 760C1020 730 1070 770 1130 750C1210 720 1190 430 1290 420C1390 420 1390 760 1285 762C1185 760 1200 480 1300 424C1350 400 1380 440 1420 480C1440 400 1560 400 1560 500C1560 600 1450 680 1410 760C1460 730 1510 770 1570 750C1660 720 1810 570 1790 490C1770 410 1640 410 1640 500C1650 600 1810 590 1810 680C1810 790 1620 790 1620 680C1640 590 1760 560 1790 490C1810 450 1860 440 1980 430'].join('');
const PT: P2[] = along(PTH, 900);
export const N0510OneLineRocket: React.FC = () => {
  const t = fr(useT() + 0.66), a = ez(t, 0.0, 0.58) * 0.85 + cl(t / 0.58) * 0.15, b = ez(t, 0.8, 1), k = Math.min(899, Math.floor(a * 899)), [hx, hy] = PT[k], on = t < 0.58;
  const near = (x: number, y: number, r: number) => ez(t, 0.1, 0.12) * (Math.hypot(hx - x, hy - y) < r ? 1 : 0);
  return (
    <Svg bg="#fdfdfb">
      <defs><pattern id="g" width={60} height={60} patternUnits="userSpaceOnUse"><circle cx={30} cy={30} r={1.8} fill="#c9c9c4" /></pattern></defs>
      <rect width={1920} height={1080} fill="url(#g)" />
      <circle cx={712} cy={338} r={230 * ez(t, 0.24, 0.42) * (1 - ez(t, 0.82, 0.94))} fill="#ffd6cc" /><path d="M360 740C370 640 380 560 440 480C500 560 510 640 520 740L500 800H380Z" fill="#e8402c" opacity={ez(t, 0.1, 0.2) * (1 - ez(t, 0.8, 0.86))} transform="translate(10 8)" /><rect x={930} y={452} width={910} height={320} rx={160} fill="#ffe9a8" opacity={ez(t, 0.42, 0.6) * (1 - ez(t, 0.9, 0.99))} transform="translate(12 12)" />
      <path d={PTH} pathLength={1} fill="none" stroke="#17171a" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`0 ${b} ${Math.max(0.00001, a - b)} 3`} />
      {on && <g><circle cx={hx} cy={hy} r={15} fill="#e8402c" /><circle cx={hx} cy={hy} r={28 + 7 * wave(t, 20)} fill="none" stroke="#e8402c" strokeWidth={4} opacity={0.5} /></g>}
      {Array.from({length: 10}, (_, i) => { const u = cl((t - 0.34 - i * 0.008) / 0.2), g = (i * Math.PI) / 5, r = 190 + 110 * ez(u), o = Math.sin(Math.PI * u); return u > 0 && u < 1 && <path key={i} d={`M${712 + r * Math.cos(g)} ${338 + r * Math.sin(g)}l${36 * Math.cos(g)} ${36 * Math.sin(g)}`} stroke="#e8402c" strokeWidth={10} strokeLinecap="round" opacity={o} />; })}
      {t > 0.56 && t < 0.86 && [[1030, 370], [1290, 350], [1490, 372], [1730, 352], [1880, 620], [900, 660]].map(([x, y], i) => { const s = ez(t, 0.57 + i * 0.012, 0.61 + i * 0.012) * (1 - ez(t, 0.8, 0.85)); return <path key={i} d="M0 -26L7 -7L26 0L7 7L0 26L-7 7L-26 0L-7 -7Z" fill={i % 2 ? '#e8402c' : '#f2b21c'} transform={`translate(${x} ${y}) scale(${s * (1 + 0.16 * wave(t, 6, i * 0.2))}) rotate(${40 * wave(t, 2, i * 0.3)})`} />; })}{0 * near(0, 0, 1)}
    </Svg>
  );
};
