import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Satu garisan panjang melukis surau bumbung gonjong Minangkabau, blok warna masuk di belakang garisan, kemudian garisan ditarik keluar. */
const INK = '#2a1420';
// satu laluan berterusan: tanah kiri -> tangga -> dinding -> gonjong -> dinding kanan -> pokok kelapa -> tanah kanan
const LINE = 'M-60 902C120 888 260 912 420 900C470 896 500 892 520 860L560 860L560 826L600 826L600 792L640 792L640 760L690 760'
  + 'L690 560C690 548 684 540 668 534C606 510 540 430 510 300C580 420 660 470 760 474C742 420 736 350 722 262C770 372 830 420 930 424C922 350 936 270 960 150C984 270 998 350 990 424C1090 420 1150 372 1198 262C1184 350 1178 420 1160 474C1260 470 1340 420 1410 300C1380 430 1314 510 1252 534C1236 540 1230 548 1230 560'
  + 'L1230 760L1180 760L1180 660C1180 630 1160 610 1130 600C1100 610 1080 630 1080 660L1080 760L1020 760L1020 650C1020 600 990 570 960 556C930 570 900 600 900 650L900 760L840 760L840 660C840 630 820 610 790 600C760 610 740 630 740 660L740 760L1262 760L1262 792L1226 792L1226 896L1196 896L1196 792L1104 792L1104 900L1074 900L1074 792L846 792L846 900L816 900L816 792L724 792L724 896C900 912 1300 906 1420 896'
  + 'C1480 890 1520 880 1530 850C1546 760 1540 640 1500 520C1440 500 1390 530 1370 590C1400 470 1450 440 1500 512C1470 420 1410 400 1350 430C1420 370 1490 400 1508 500C1520 400 1580 370 1650 420C1590 420 1540 440 1516 510C1580 460 1640 490 1660 570C1620 520 1570 500 1520 520C1564 640 1572 760 1560 850C1566 886 1620 900 1700 896C1800 890 1880 908 1990 898';
const COLS: {d: string; c: string; o: number}[] = [
  {d: 'M668 552L700 540H1230L1246 560V772H680Z', c: '#fbf1dc', o: 0.2},
  {d: 'M524 330C592 440 670 490 774 492C754 430 748 370 738 290C786 390 840 440 946 442C938 370 950 290 974 176C998 290 1012 370 1004 442C1104 438 1164 392 1212 288C1198 372 1192 440 1174 494C1274 488 1354 440 1424 326C1392 452 1326 530 1262 556H684C620 530 556 452 524 330Z', c: '#d8432f', o: 0.32},
  {d: 'M908 772V660C908 612 940 584 972 570C1004 584 1034 612 1034 660V772Z', c: '#1f7a73', o: 0.5}, {d: 'M750 772V670C750 642 772 622 802 612C832 622 852 642 852 670V772Z', c: '#1f7a73', o: 0.55}, {d: 'M1092 772V670C1092 642 1112 622 1142 612C1172 622 1192 642 1192 670V772Z', c: '#1f7a73', o: 0.48},
  {d: 'M736 800H770V910H736ZM828 800H862V910H828ZM1086 800H1120V910H1086ZM1208 800H1242V910H1208Z', c: '#7a3b2a', o: 0.6}, {d: 'M676 770H1276V806H676Z', c: '#7a3b2a', o: 0.56},
  {d: 'M1376 610C1396 480 1450 420 1512 500C1530 400 1600 380 1662 434C1610 430 1560 450 1530 516C1600 470 1650 500 1676 590C1630 536 1580 510 1530 530C1480 510 1410 530 1376 610Z', c: '#2f8a5b', o: 0.8}, {d: 'M1514 530C1556 640 1560 760 1546 860H1572C1584 760 1576 640 1534 528Z', c: '#b06a3a', o: 0.84},
];
const rd = mulberry32(8);
const HT = Array.from({length: 26}, (_, r) => Array.from({length: 46}, (_, c) => ({x: c * 44 + (r % 2) * 22, y: r * 22 + 560, r: Math.max(0, (r - 3) * 0.36)}))).flat().filter((d) => d.r > 0.4);
const PAD = Array.from({length: 7}, (_, i) => ({y: 930 + i * 26, p: rd(), a: 14 + rd() * 10}));
const e = (x: number) => { const k = Math.min(1, Math.max(0, x)); return k * k * (3 - 2 * k); };

export const M117GonjongLine: React.FC = () => {
  const t = (useT() + 0.55) % 1;
  const head = e((t - 0.02) / 0.5), tail = e((t - 0.66) / 0.3);
  return (
    <AbsoluteFill style={{background: '#f7b52c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fbc646" /><stop offset="1" stopColor="#f29a1f" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {HT.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r={d.r} fill="#e0761a" opacity={0.5} />)}
        <path d="M0 720C180 640 300 560 470 640C600 560 700 500 860 610C1010 520 1180 540 1330 620C1500 520 1700 560 1920 700V1080H0Z" fill="#ea8a1c" opacity={0.75} />
        {/* sawah bergelombang */}
        <path d="M0 908C300 890 600 924 960 908S1640 896 1920 912V1080H0Z" fill="#e4641f" />
        {PAD.map((p, i) => <path key={i} d={`M-100 ${p.y}` + Array.from({length: 11}, () => `q50 ${-p.a} 100 0t100 0`).join('')} transform={`translate(${-(((t * (1 + (i % 2)) + p.p) % 1) * 200) + 100} 0)`} stroke={i % 2 ? '#fbc646' : INK} strokeWidth={4} fill="none" opacity={i % 2 ? 0.75 : 0.32} />)}
        {COLS.map((c, i) => { const k = e((head - c.o * 0.96 - 0.05) / 0.14) * (1 - e((tail - c.o * 0.96) / 0.14)); return k > 0.001 ? <path key={i} d={c.d} fill={c.c} opacity={k} transform={`translate(${(1 - k) * 26} ${(1 - k) * -16})`} /> : null; })}
        {/* burung satu lengkung */}
        {[0, 1, 2].map((i) => { const x = 240 + i * 92 + wave(t, 1, i * 0.08) * 40, y = 300 - (i % 2) * 46 + wave(t, 1, 0.25 + i * 0.1) * 16, f = wave(t, 7, i * 0.3) * 15; return <path key={i} d={`M${x - 40} ${y - f}Q${x - 18} ${y - 18} ${x} ${y}Q${x + 18} ${y - 18} ${x + 40} ${y - f}`} stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />; })}
        <path d={LINE} pathLength={1000} fill="none" stroke={INK} strokeWidth={8.5} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${Math.max(0.01, (head - tail) * 1000)} 2000`} strokeDashoffset={-tail * 1000} opacity={head - tail > 0.002 ? 1 : 0} />
        {/* bunyi gong: gelung kecil di hujung gonjong bila siap */}
        {[[510, 300], [722, 262], [960, 150], [1198, 262], [1410, 300]].map(([x, y], i) => { const q = (t - 0.5 - i * 0.022) / 0.13; return q > 0 && q < 1 ? <g key={i}>{Array.from({length: 7}, (_, k) => { const a = -Math.PI + (k * Math.PI) / 6; return <path key={k} d={`M${x + Math.cos(a) * (16 + q * 30)} ${y + Math.sin(a) * (16 + q * 30)}L${x + Math.cos(a) * (16 + q * 30 + 22 * Math.sin(q * Math.PI))} ${y + Math.sin(a) * (16 + q * 30 + 22 * Math.sin(q * Math.PI))}`} stroke={INK} strokeWidth={6 * Math.sin(q * Math.PI)} strokeLinecap="round" />; })}</g> : null; })}
      </svg>
    </AbsoluteFill>
  );
};
