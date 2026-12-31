import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const IN = '#1f1420', CR = '#fdf0dc', LM = '#b6e62e', MR = '#a3243f', ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** Lintah menyedot bateri (cryptojacking): badan mengembang dengan denyut tenaga, aras bateri susut sampai merah, kemudian terisi semula. */
export const Y097LeechBattery: React.FC = () => {
  const t = useT(), u = (t + 0.2) % 1, dr = ss(0.06, 0.62, u) - ss(0.74, 0.97, u), lv = 1 - 0.86 * dr, sw = 0.55 + 0.65 * dr, BX = 330, BY = 330, BW = 560, BH = 420, low = lv < 0.36;
  const N = 60, P = (k: number): [number, number] => { const a = wave(t, 2, k * 0.5) * 16 * k; return [BX + BW + 60 + 640 * k + 40 * Math.sin(k * 5 + TAU * t) * k * (1 - k), 520 - 230 * Math.sin(k * 2.5) * (0.9 + 0.1 * dr) + 330 * k * k + a]; };
  const wd = (k: number) => { const base = 30 + 118 * sw * Math.sin(Math.PI * Math.min(1, k * 0.94 + 0.05)) ** 0.8, pul = 13 * Math.exp(-(((((((k - t * 6) * 3) % 1) + 1.5) % 1 - 0.5) / 0.15) ** 2)) * (dr > 0.02 && u < 0.7 ? 1 : 0.3); return (base + pul) * (k > 0.94 ? Math.sqrt(Math.max(0, (1 - k) / 0.06)) : 1); };
  const A: string[] = [], B: string[] = [], C2: string[] = []; for (let i = 0; i <= N; i++) { const k = i / N, [x, y] = P(k), [x2, y2] = P(k + 0.01), l = Math.hypot(x2 - x, y2 - y), nx = -(y2 - y) / l, ny = (x2 - x) / l, w = wd(k); A.push(`${(x - nx * w).toFixed(1)} ${(y - ny * w).toFixed(1)}`); B.unshift(`${(x + nx * w).toFixed(1)} ${(y + ny * w).toFixed(1)}`); C2.unshift(`${(x + nx * w * 0.35).toFixed(1)} ${(y + ny * w * 0.35).toFixed(1)}`); }
  const [ex, ey] = P(0.16), col = low ? '#ff4a3a' : lv < 0.65 ? '#ffc12e' : LM;
  return (
    <AbsoluteFill style={{background: CR}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="d" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="8" cy="8" r="4" fill="#7a1830" /></pattern><clipPath id="b"><rect x={BX + 36} y={BY + 36} width={BW - 72} height={BH - 72} rx={26} /></clipPath><clipPath id="l"><path d={`M${A.join('L')}L${B.join('L')}Z`} /></clipPath></defs>
        <rect width={W} height={H} fill={CR} /><circle cx={620} cy={530} r={470} fill={LM} opacity={0.35 + 0.65 * lv} />
        <circle cx={620} cy={530} r={470} fill="none" stroke={IN} strokeWidth={0} />{Array.from({length: 20}, (_, i) => { const a = (i / 20) * TAU + t * (TAU / 20); return <path key={i} d={`M${620 + Math.cos(a) * 500} ${530 + Math.sin(a) * 500}L${620 + Math.cos(a) * 548} ${530 + Math.sin(a) * 548}`} stroke={MR} strokeWidth={15} strokeLinecap="round" opacity={0.75} />; })}
        <rect y={900} width={W} height={180} fill={MR} /><rect y={900} width={W} height={180} fill="url(#d)" opacity={0.6} /><path d="M0 900H1920" stroke={IN} strokeWidth={13} />
        <ellipse cx={640} cy={920} rx={360} ry={26} fill={IN} opacity={0.4} /><ellipse cx={1390} cy={930} rx={300 * sw + 90} ry={24} fill={IN} opacity={0.35} />
        {/* bateri */}
        <g strokeLinejoin="round" transform={`translate(${low ? wave(t, 40) * 4 : 0} 0)`}><path d={`M${BX + 90} ${BY + BH}V898M${BX + BW - 90} ${BY + BH}V898`} stroke={IN} strokeWidth={46} /><path d={`M${BX + 90} ${BY + BH}V890M${BX + BW - 90} ${BY + BH}V890`} stroke="#6f6478" strokeWidth={22} />
          <rect x={BX + BW - 6} y={BY + 126} width={66} height={168} rx={20} fill="#8f8298" stroke={IN} strokeWidth={15} /><rect x={BX} y={BY} width={BW} height={BH} rx={56} fill="#fff" stroke={IN} strokeWidth={17} /><rect x={BX + 36} y={BY + 36} width={BW - 72} height={BH - 72} rx={26} fill="#3a2c3c" />
          <g clipPath="url(#b)"><path d={`M${BX + 36} ${BY}H${BX + 36 + (BW - 72) * lv}` + Array.from({length: 13}, (_, i) => `L${(BX + 36 + (BW - 72) * lv + 11 * Math.sin(i * 1.1 + TAU * t * 5)).toFixed(1)} ${BY + 34 + i * 30}`).join('') + `V${BY + BH}H${BX + 36}Z`} fill={col} /><rect x={BX + 36} y={BY + 52} width={(BW - 72) * lv - 20 > 0 ? (BW - 72) * lv - 20 : 0} height={30} fill="#fff" opacity={0.4} />{[1, 2, 3].map((i) => <path key={i} d={`M${BX + 36 + ((BW - 72) * i) / 4} ${BY + 36}V${BY + BH - 36}`} stroke={IN} strokeWidth={9} opacity={0.55} />)}{Array.from({length: 7}, (_, i) => { const v = (t * 6 + i / 7) % 1; return u < 0.68 && <circle key={i} cx={BX + 60 + v * (BW - 60)} cy={BY + 210 + 60 * Math.sin(i * 2 + v * 5) * (1 - v)} r={11 * (1 - v * 0.4)} fill="#fffbe0" opacity={0.75} />; })}</g>
          <path d={`M${BX + 300} ${BY + 90}L${BX + 200} ${BY + 226}H${BX + 268}L${BX + 244} ${BY + 334}L${BX + 358} ${BY + 184}H${BX + 286}Z`} fill="#fff" stroke={IN} strokeWidth={13} /></g>
        {/* lintah */}
        <g strokeLinejoin="round"><path d={`M${A.join('L')}L${B.join('L')}Z`} fill={MR} stroke={IN} strokeWidth={26} /><path d={`M${A.join('L')}L${B.join('L')}Z`} fill={MR} />
          <g clipPath="url(#l)"><path d={`M${[...B].join('L')}L${[...C2].reverse().join('L')}Z`} fill="#e8687a" /><path d={`M${A.join('L')}L${B.join('L')}Z`} fill="url(#d)" opacity={0.4} />{Array.from({length: 17}, (_, i) => { const k = 0.1 + i * 0.052, [x, y] = P(k), [x2, y2] = P(k + 0.01), l = Math.hypot(x2 - x, y2 - y), nx = -(y2 - y) / l, ny = (x2 - x) / l, w = wd(k); return <path key={i} d={`M${x - nx * w} ${y - ny * w}Q${x + (x2 - x) * 13} ${y + (y2 - y) * 13} ${x + nx * w} ${y + ny * w}`} stroke={IN} strokeWidth={6} fill="none" opacity={0.42} />; })}
            {u < 0.7 && [0, 1, 2, 3, 4].map((i) => { const k = (t * 3 + i / 5) % 1, [x, y] = P(k * 0.9); return <circle key={i} cx={x} cy={y} r={wd(k * 0.9) * 0.36} fill={LM} opacity={0.75 * Math.sin(Math.PI * k)} />; })}</g>
          <path d={`M${A.slice(8, 40).map((p) => { const [x, y] = p.split(' ').map(Number); return `${x + 4} ${y + 24}`; }).join('L')}`} stroke="#ff9aa8" strokeWidth={15} fill="none" strokeLinecap="round" opacity={0.8} />
          <ellipse cx={BX + BW + 58} cy={522} rx={27} ry={54 + 4 * wave(t, 6)} fill="#7a1830" stroke={IN} strokeWidth={13} />
          <g transform={`translate(${ex + 14} ${ey - 26 - 12 * sw})`}>{[-30, 34].map((x, i) => <g key={x}><circle cx={x} cy={i * -8} r={27} fill="#fff" stroke={IN} strokeWidth={9} /><circle cx={x - 7} cy={i * -8 + 4} r={11} fill={IN} /><path d={`M${x - 28} ${i * -8 - 12 + 12 * dr}Q${x} ${i * -8 - 34 + 24 * dr} ${x + 28} ${i * -8 - 12 + 12 * dr}`} fill={MR} stroke={IN} strokeWidth={8} /></g>)}</g></g>
        {low && [0, 1, 2].map((i) => <path key={i} d={`M${BX + 120 + i * 160} ${BY - 40}l${-10 + i * 10} -54`} stroke="#ff4a3a" strokeWidth={17} strokeLinecap="round" opacity={0.5 + 0.5 * wave(t, 8)} />)}
        <rect x={22} y={22} width={W - 44} height={H - 44} fill="none" stroke={IN} strokeWidth={12} />
      </svg>
    </AbsoluteFill>
  );
};
