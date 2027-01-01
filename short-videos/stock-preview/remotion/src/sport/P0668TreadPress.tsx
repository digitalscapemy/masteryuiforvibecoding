import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';
import {clamp, ease, fr, G, lerp, seq, sm, Sv} from './P0601StartCorral';

const r = mulberry32(391), ST = seq(90, () => [r() * W, 700 + r() * 360, 4 + r() * 20, r()]), LUG = seq(11, (i) => 560 + i * 82), GS = seq(120, () => [r() * W, 20 + r() * 60, r()]);
/** Tapak kasut denai menekan tanah lembap: keratan rentas. */
export const P0668TreadPress: React.FC = () => {
  const t = useT(), u = fr(t * 2 + 0.3), p = u < 0.28 ? ease(u / 0.28) : u < 0.5 ? 1 : 1 - ease((u - 0.5) / 0.3), lift = (1 - p) * 300, dep = 46, tilt = u >= 0.5 ? 13 * Math.sin(Math.PI * clamp((u - 0.5) / 0.5)) : -7 * (1 - p), mark = u < 0.2 ? clamp(1 - u / 0.2) * 0 + ease((u - 0.16) / 0.12) : u > 0.88 ? 1 - ease((u - 0.88) / 0.12) : 1;
  const ys = 640, surf: number[][] = [[-40, ys]], k = mark; for (let x = 0; x < 520; x += 40) surf.push([x, ys - 4 * Math.sin(x / 30)]); surf.push([526, ys - 16 * k]);
  LUG.forEach((x, i) => { surf.push([x - 30, ys + 2 - 6 * k], [x - 24, ys + dep * k], [x + 24, ys + dep * k], [x + 30, ys + 2 - 6 * k]); void i; }); surf.push([1434, ys - 18 * k]); for (let x = 1470; x < 1960; x += 40) surf.push([x, ys - 4 * Math.sin(x / 30)]);
  const top = 'M' + surf.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L');
  return (
    <Sv>
      <defs><G id="s" s={[[0, '#cfe6c2'], [1, '#f2f3d6']]} /><G id="d" s={[[0, '#6b452b'], [0.35, '#54341f'], [1, '#2e1b10']]} /><G id="so" s={[[0, '#55b84a'], [1, '#2c7d33']]} /><G id="mi" s={[[0, '#fdfdf6'], [1, '#c9d2c0']]} /></defs>
      <rect width={W} height={H} fill="url(#s)" />
      {[[560, '#a9cf9d', 90], [610, '#7fb47c', 60]].map(([y, c, a], j) => <path key={j} d={sm(seq(14, (i) => [i * 160 - 80, +y - +a * Math.abs(Math.sin(i * 1.1 + j))])) + 'V700H-80Z'} fill={c as string} />)}
      {GS.filter(([x]) => x < 500 || x > 1460).map(([x, h, q], i) => <path key={i} d={`M${x - 5} ${ys + 4}Q${x} ${ys - h * 0.6} ${x + 14 * wave(t, 2, q) + 10} ${ys - h}Q${x + 6} ${ys - h * 0.5} ${x + 6} ${ys + 4}Z`} fill={q > 0.5 ? '#4f9a4a' : '#3b7f40'} />)}
      {/* tanah */}
      <path d={top + `L1960 1100L-40 1100Z`} fill="url(#d)" /><path d={top} stroke="#8a5c3a" strokeWidth={12} fill="none" strokeLinejoin="round" />
      <path d={`M-40 790C400 770 700 ${800 + 14 * p} 960 ${806 + 16 * p}S1600 770 1960 796V1100H-40Z`} fill="#4a2c19" opacity={0.7} /><path d={`M-40 930C500 910 900 ${936 + 6 * p} 1960 920V1100H-40Z`} fill="#2a1810" opacity={0.8} />
      {ST.map(([x, y, s, q], i) => { const d = Math.exp(-(((x - 970) / 420) ** 2)) * Math.exp(-(y - 680) / 130) * 16 * p; return <g key={i}><ellipse cx={x} cy={y + d} rx={s} ry={s * 0.72} fill={q > 0.66 ? '#b0977a' : q > 0.33 ? '#7d6048' : '#937657'} transform={`rotate(${q * 90} ${x} ${y})`} /><ellipse cx={x - s * 0.25} cy={y + d - s * 0.25} rx={s * 0.35} ry={s * 0.18} fill="#fff" opacity={0.22} /></g>; })}
      {/* gelombang tekanan */}
      {seq(4, (i) => { const q = clamp((u - 0.22 - i * 0.05) / 0.3); return q > 0 && q < 1 ? <path key={i} d={`M${970 - 300 - 200 * q} ${720 + 60 * q}Q970 ${840 + 180 * q} ${970 + 300 + 200 * q} ${720 + 60 * q}`} stroke="#ffd58a" strokeWidth={9 * (1 - q)} fill="none" opacity={(1 - q) * 0.8} strokeLinecap="round" /> : null; })}
      {[[240, 20], [1650, 34], [1780, 8]].map(([x, o], i) => <path key={i} d={sm(seq(6, (j) => [x + 12 * Math.sin(j * 1.4 + o + 3 * wave(t, 1)), 680 + j * 46]))} stroke="#c9a679" strokeWidth={7 - i} fill="none" strokeLinecap="round" opacity={0.7} />)}
      {/* kasut */}
      <g transform={`translate(0 ${-lift + 0}) rotate(${tilt} ${u >= 0.5 ? 1380 : 560} ${ys})`}>
        {LUG.map((x, i) => <path key={i} d={`M${x - 30} ${ys - 2}H${x + 30}L${x + 23} ${ys + dep}H${x - 23}Z`} fill={i % 2 ? '#2b7a32' : '#3a9a3f'} />)}
        <path d={`M492 ${ys - 40}Q480 ${ys + 4} 520 ${ys + 6}H1420Q1490 ${ys} 1480 ${ys - 46}Z`} fill="url(#so)" /><path d={`M470 ${ys - 130}C440 ${ys - 96} 460 ${ys - 36} 500 ${ys - 28}H1440C1510 ${ys - 34} 1520 ${ys - 92} 1480 ${ys - 116}C1200 ${ys - 86} 760 ${ys - 80} 470 ${ys - 130}Z`} fill="url(#mi)" />{seq(4, (i) => <path key={i} d={`M490 ${ys - 104 + i * 17}C760 ${ys - 70 + i * 12} 1200 ${ys - 74 + i * 12} 1488 ${ys - 96 + i * 16}`} stroke="#9fb092" strokeWidth={3} fill="none" opacity={0.6} />)}
        <path d={`M470 ${ys - 126}C440 ${ys - 260} 450 ${ys - 460} 500 ${ys - 700}H820C830 ${ys - 560} 930 ${ys - 420} 1120 ${ys - 320}C1260 ${ys - 250} 1480 ${ys - 250} 1484 ${ys - 112}C1200 ${ys - 82} 760 ${ys - 76} 470 ${ys - 126}Z`} fill="#3d4b3f" /><path d={`M1240 ${ys - 262}C1180 ${ys - 210} 1170 ${ys - 140} 1180 ${ys - 88}C1290 ${ys - 92} 1400 ${ys - 102} 1484 ${ys - 112}C1480 ${ys - 220} 1360 ${ys - 246} 1240 ${ys - 262}Z`} fill="#222c25" /><path d={`M470 ${ys - 126}C452 ${ys - 210} 450 ${ys - 290} 456 ${ys - 370}C560 ${ys - 350} 620 ${ys - 220} 620 ${ys - 102}C566 ${ys - 108} 516 ${ys - 116} 470 ${ys - 126}Z`} fill="#222c25" />
        <path d={`M700 ${ys - 130}L770 ${ys - 230}L830 ${ys - 150}L890 ${ys - 250}L960 ${ys - 130}Z`} fill="#ffb52e" strokeLinejoin="round" stroke="#ffb52e" strokeWidth={12} />{seq(5, (i) => <path key={i} d={`M${860 + i * 62} ${ys - 560 + i * 66}l-64 58`} stroke="#ffb52e" strokeWidth={17} strokeLinecap="round" />)}
      </g>
      {/* ketulan lumpur */}
      {seq(16, (i) => { const q = clamp((u - 0.24) / 0.3), d = i % 2 ? 1 : -1, x = 970 + d * (460 + (i * 23) % 90) + d * q * (60 + (i * 47) % 170), y = ys - 10 - 4 * (40 + (i * 31) % 90) * q * (1 - q); return q > 0 && q < 1 ? <circle key={i} cx={x} cy={y} r={lerp(13, 5, q) * (0.5 + fr(i * 0.37))} fill="#54341f" /> : null; })}
    </Sv>
  );
};
