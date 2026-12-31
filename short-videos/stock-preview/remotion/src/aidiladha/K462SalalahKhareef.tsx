import React from 'react';
import {f1, H, Lg, mod, mulberry32, Svg, times, useT, Vig, W, wave} from './K401CounterchangeCamels';
import {Coco} from './K451TerengganuStiltHouse';

/** Poster perjalanan retro: lembah Dhofar musim khareef; bukit hijau berlapis, air terjun jalur, sungai berkelok, kabus melintang. */
const L = [['#3f8f6a', 330], ['#2f7d58', 420], ['#24694a', 520], ['#1b563c', 640]] as [string, number][];
const rg = (k: number, x: number) => L[k][1] + [70 * Math.sin(x / 210 + 1) - 50 * Math.exp(-(((x - 1330) / 260) ** 2)), 84 * Math.sin(x / 300 + 2.6), 70 * Math.sin(x / 260 + 2.74) + 30 * Math.sin(x / 110), 60 * Math.sin(x / 380 + 3.4)][k];
export const K462SalalahKhareef: React.FC = () => {
  const t = useT(), r = mulberry32(9);
  const mist = (y: number, k: number, s: number, o: number) => <g opacity={o}>{times(6, (i) => { const x = mod(i * 460 + (k % 2 ? -1 : 1) * t * 2760, 2760) - 420; return <path key={i} transform={`translate(${f1(x)} ${f1(y + ((i * 43) % 46) + 9 * wave(t, 1, i * 0.21 + k * 0.2))}) scale(${s} ${s * 0.8})`} d="M-260 16H-190Q-180 -18 -130 -14Q-100 -50 -40 -36Q0 -64 60 -34Q110 -46 140 -14Q190 -18 200 16H270Q250 34 190 32H-190Q-250 34 -260 16Z" fill="#eaf3e6" />; })}</g>;
  return (
    <Svg bg="#e9e3bf">
      <defs><Lg id="sk" s={[[0, '#a9cdbf'], [0.35, '#dfe6c4'], [0.6, '#f4e6b8']]} /><Lg id="wf" s={[[0, '#ffffff'], [1, '#cfe9e6']]} /><Lg id="rv" s={[[0, '#8fcfc9'], [1, '#2f8d93']]} /></defs>
      <rect width={W} height={H} fill="url(#sk)" />
      {times(7, (i) => <path key={i} d={`M${-40 + i * 60} ${70 + i * 34}H${W + 40}`} stroke="#fff8df" strokeOpacity={0.28} strokeWidth={12 - i} strokeDasharray={`${240 + i * 60} ${70 + i * 20}`} strokeDashoffset={f1((i % 2 ? 1 : -1) * t * (310 + i * 80))} strokeLinecap="round" />)}
      {L.map(([c], k) => (
        <g key={k}>
          <path d={`M0 ${H}` + times(97, (i) => `L${i * 20} ${f1(rg(k, i * 20))}`).join('') + `V${H}Z`} fill={c} />
          <path d={`M0 ${H}` + times(97, (i) => `L${i * 20} ${f1(rg(k, i * 20) + 34 + 14 * Math.sin(i / 3 + k))}`).join('') + `V${H}Z`} fill={['#4b9c74', '#398a62', '#2d7752', '#226346'][k]} opacity={0.7} />
          <path d={`M0 ${H}` + times(97, (i) => `L${i * 20} ${f1(rg(k, i * 20) + 96 + 18 * Math.sin(i / 4 + k * 2))}`).join('') + `V${H}Z`} fill={c} opacity={0.8} />
          {k === 1 && <g>{/* tebing + air terjun */}
            <path d="M1180 470L1215 420L1300 398L1400 402L1470 436L1500 640L1160 650Z" fill="#8a7650" /><path d="M1215 420L1300 398L1320 640H1180Z" fill="#a8925f" /><path d="M1240 452L1250 640M1420 430L1440 640M1370 420L1380 640" stroke="#5f5034" strokeWidth={9} />
            <path d="M1300 398H1356L1376 660H1284Z" fill="url(#wf)" />{times(8, (i) => <path key={i} d={`M${1306 + i * 6.6} 400L${1290 + i * 11.6} 660`} stroke={i % 2 ? '#8fcfd0' : '#ffffff'} strokeWidth={5} strokeDasharray="38 24" strokeDashoffset={f1(-t * 62 * (10 + (i % 3) * 2))} strokeLinecap="round" />)}</g>}
          {k === 0 && mist(400, 0, 1, 0.85)}{k === 1 && mist(560, 1, 1.1, 0.8)}{k === 2 && mist(690, 2, 1.2, 0.72)}
          {k === 2 && times(9, (i) => i === 5 || i === 6 ? null : <Coco key={i} x={60 + i * 214 + ((i * 61) % 50)} y={rg(2, 60 + i * 214) + 90} h={150 + ((i * 41) % 60)} b={i % 2 ? 24 : -26} t={t} ph={i * 0.19} c="#123f2c" c2="#1b563c" tr="#3f3a22" n={8} />)}
        </g>
      ))}
      {/* sungai */}
      <path d={`M1240 700C1120 740 1380 770 1300 810C1180 860 900 850 820 920C760 975 820 1030 700 ${H}H1520C1560 1010 1330 980 1420 920C1500 860 1500 800 1430 760C1400 735 1390 720 1400 700Z`} fill="url(#rv)" />
      {times(13, (i) => { const y = 740 + i * 26, w = 60 + i * 22, x = 1330 - i * 26 + 40 * Math.sin(i * 1.2); return <path key={i} d={`M${f1(x - w)} ${y}q${f1(w * 0.5)} -9 ${w} 0t${w} 0`} stroke="#dff3ec" strokeWidth={5} strokeOpacity={0.75} fill="none" strokeDasharray={`${w * 0.5} ${w * 0.25}`} strokeDashoffset={-t * w * 0.75 * 4} strokeLinecap="round" />; })}
      {/* rumput + batu + kelapa depan */}
      {[[640, 1000, 60], [1540, 960, 74], [1690, 1030, 96], [480, 1050, 80]].map(([x, y, s], i) => <g key={i}><path d={`M${x - s} ${y}L${x - s * 0.6} ${y - s * 0.6}L${x} ${y - s * 0.74}L${x + s * 0.7} ${y - s * 0.4}L${x + s} ${y}Z`} fill="#6b6247" /><path d={`M${x - s * 0.6} ${y - s * 0.6}L${x} ${y - s * 0.74}L${x - s * 0.1} ${y}H${x - s}Z`} fill="#9a8d63" /></g>)}
      {times(120, (i) => { const x = r() * W, y = 1000 + r() * 90; if (x > 740 && x < 1480) return null; const h = 40 + r() * 80, s = 8 * wave(t, 2, -x / 1400); return <path key={i} d={`M${f1(x - 7)} ${f1(y)}Q${f1(x + s * 0.4)} ${f1(y - h * 0.6)} ${f1(x + s)} ${f1(y - h)}Q${f1(x + 6)} ${f1(y - h * 0.4)} ${f1(x + 8)} ${f1(y)}Z`} fill={['#8fb84a', '#5f9a3f', '#b8cc5a'][i % 3]} />; })}
      <Coco x={210} y={1060} h={660} b={90} t={t} ph={0.2} c="#0e3626" c2="#17503a" tr="#4a3f24" /><Coco x={1790} y={1080} h={520} b={-60} t={t} ph={0.6} c="#0e3626" c2="#17503a" tr="#4a3f24" />
      {mist(960, 3, 1.5, 0.3)}
      <path d={times(1500, () => `M${f1(r() * W)} ${f1(r() * H)}h.1`).join('')} stroke="#fff6d8" strokeOpacity={0.16} strokeWidth={3} strokeLinecap="round" /><rect x={14} y={14} width={W - 28} height={H - 28} fill="none" stroke="#f6eccb" strokeWidth={28} /><Vig c="#0b2a1c" o={0.2} />
    </Svg>
  );
};
