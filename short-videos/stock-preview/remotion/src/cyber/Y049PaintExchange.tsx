import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const YE = '#ffd02e', BL = '#2f7df0', GN = '#2fb66a', IN = '#20254a';
/** Pertukaran kunci dengan cat: baldi kuning dan biru menuang ke balang, pusaran bercampur jadi hijau, kunci hijau muncul. */
export const Y049PaintExchange: React.FC = () => {
  const t = useT(), u = (t + 0.3) % 1;
  const tilt = ss(0.02, 0.12, u) - ss(0.48, 0.6, u), pour = ss(0.1, 0.14, u) - ss(0.47, 0.51, u), lv = ss(0.12, 0.5, u) - ss(0.76, 0.96, u), mix = ss(0.3, 0.6, u), CX = 960, B = 900, top = B - 40 - 330 * lv;
  const kv = ss(0.54, 0.66, u) - ss(0.74, 0.84, u);
  const mc = (a: number[], b: number[], k: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(',')})`;
  const cy = mc([255, 208, 46], [47, 182, 106], mix), cb = mc([47, 125, 240], [47, 182, 106], mix);
  const surf = (o: number, y: number) => 'M' + Array.from({length: 33}, (_, i) => `${CX - 232 + i * 14.5} ${(y + Math.sin(i * 0.55 + TAU * (t * 3 + o)) * 9 * (0.4 + pour)).toFixed(1)}`).join('L');
  const Bucket: React.FC<{s: number; c: string; d: string}> = ({s, c, d}) => (
    <g transform={`translate(${CX + s * (430 - 70 * tilt)} ${330 + wave(t, 1, s * 0.1) * 8}) scale(${s} 1) rotate(${-74 * tilt})`} strokeLinejoin="round">
      <path d="M-120 -120A120 96 0 0 1 120 -120" fill="none" stroke={IN} strokeWidth={10} />
      <path d="M-128 -120H128L100 130H-100Z" fill="#f4f6fb" stroke={IN} strokeWidth={10} /><path d="M60 -120H128L100 130H50Z" fill="#c9d2e6" /><path d="M-124 -84L-102 116H102L124 -84C70 -50 40 -96 -10 -64C-60 -36 -80 -76 -124 -84Z" fill={c} opacity={0} /><rect x={-88} y={-40} width={176} height={104} fill={c} stroke={IN} strokeWidth={8} /><path d="M-60 32C-40 -20 0 40 20 -6C36 -30 60 -20 62 6" fill="none" stroke={d} strokeWidth={14} strokeLinecap="round" /><rect x={-140} y={-138} width={280} height={28} rx={14} fill="#fff" stroke={IN} strokeWidth={10} /><path d={`M-120 -112h40v${40 + 20 * tilt}a14 14 0 0 1 -28 0v-14a6 6 0 0 0 -12 0Z`} fill={c} stroke={IN} strokeWidth={0} />
    </g>);
  // mulut baldi selepas senget
  const lip = (s: number) => { const a = (-74 * tilt * Math.PI) / 180, x = -138, y = -124; return [CX + s * (430 - 70 * tilt + (x * Math.cos(a) - y * Math.sin(a))), 330 + wave(t, 1, s * 0.1) * 8 + x * Math.sin(a) + y * Math.cos(a)]; };
  return (
    <AbsoluteFill style={{background: '#ffece0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><clipPath id="jar"><path d={`M${CX - 224} 470V${B - 60}Q${CX - 224} ${B - 6} ${CX - 170} ${B - 6}H${CX + 170}Q${CX + 224} ${B - 6} ${CX + 224} ${B - 60}V470Z`} /></clipPath></defs>
        <rect width={W} height={H} fill="#ffece0" /><path d="M0 0H700C560 240 620 520 380 700C240 800 80 780 0 820Z" fill="#fff3b8" /><path d="M1920 0H1240C1360 260 1290 500 1530 690C1660 790 1840 770 1920 830Z" fill="#cfe2ff" />
        {Array.from({length: 26}, (_, i) => <circle key={i} cx={(i * 211) % 1920} cy={60 + ((i * 137) % 700)} r={7 + (i % 4) * 5} fill={i % 2 ? '#fff' : i % 4 ? '#ffc2a6' : '#b8e8c9'} opacity={0.75} transform={`translate(0 ${wave(t, 1, i * 0.13) * 12})`} />)}
        <rect y={B} width={W} height={180} fill="#ff9f7a" /><rect y={B} width={W} height={18} fill="#ffc2a6" />
        {/* tompok cat */}
        <path d="M300 960C340 930 460 936 470 966C520 970 510 1004 460 1000C420 1024 320 1016 316 992C270 990 270 964 300 960Z" fill={YE} /><path d="M1460 976C1490 940 1600 940 1620 972C1680 976 1670 1010 1610 1008C1570 1030 1480 1020 1470 1004C1430 1002 1430 980 1460 976Z" fill={BL} />
        <ellipse cx={CX} cy={B + 6} rx={280} ry={24} fill={IN} opacity={0.22} />
        <path d={`M${CX - 232} 440V${B - 60}Q${CX - 232} ${B} ${CX - 170} ${B}H${CX + 170}Q${CX + 232} ${B} ${CX + 232} ${B - 60}V440Z`} fill="#fff" opacity={0.6} />
        {/* cecair */}
        <g clipPath="url(#jar)">{lv > 0.001 && <>
          <path d={`${surf(0, top)}L${CX + 240} ${B}L${CX - 240} ${B}Z`} fill={cy} />
          <path d={`M${CX + Math.sin(TAU * t * 2) * 40 * (1 - mix)} ${top - 12}C${CX + 130 * Math.sin(TAU * (t * 2 + 0.2))} ${top + 90} ${CX - 130 * Math.sin(TAU * (t * 2 + 0.4))} ${top + 200} ${CX + 60 * Math.sin(TAU * (t * 2))} ${B + 10}H${CX + 250}V${top - 12}Z`} fill={cb} />
          {[0, 1, 2].map((i) => { const a = TAU * (t * 3 + i / 3), y = top + 80 + i * 80; return <path key={i} d={`M${CX - 180 * Math.cos(a) - 20} ${y}C${CX - 90 * Math.cos(a)} ${y - 50} ${CX + 90 * Math.cos(a)} ${y + 50} ${CX + 180 * Math.cos(a) + 20} ${y}`} stroke={i % 2 ? cy : mc([255, 255, 255], [160, 240, 190], 0.6)} strokeWidth={26 - i * 5} fill="none" strokeLinecap="round" opacity={0.75 * (1 - ss(0.62, 0.72, u))} />; })}
          <path d={surf(0, top)} fill="none" stroke="#fff" strokeWidth={9} opacity={0.6} /></>}</g>
        {/* aliran */}
        {pour > 0.01 && [[-1, YE], [1, BL]].map(([s, c]) => { const [x, y] = lip(s as number), ex = CX + (s as number) * 78, w = 25 * pour; return <path key={s as number} d={`M${x} ${y - 16}Q${x - (s as number) * 100} ${y + 4} ${ex + (s as number) * w} ${top + 26}H${ex - (s as number) * w}Q${x - (s as number) * 150} ${y + 40} ${x} ${y + 26}Z`} fill={c as string} stroke={c as string} strokeWidth={10} strokeLinejoin="round" />; })}
        {pour > 0.3 && Array.from({length: 8}, (_, i) => { const v = (t * 9 + i / 8) % 1, s = i % 2 ? 1 : -1; return <circle key={i} cx={CX + s * (78 + v * 70 + (i % 3) * 10)} cy={top - 80 * v * (1 - v) * 4 * (0.6 + (i % 3) * 0.3) + 10} r={9 * (1 - v)} fill={s < 0 ? YE : BL} />; })}
        <path d={`M${CX - 232} 440V${B - 60}Q${CX - 232} ${B} ${CX - 170} ${B}H${CX + 170}Q${CX + 232} ${B} ${CX + 232} ${B - 60}V440`} fill="none" stroke={IN} strokeWidth={12} /><rect x={CX - 256} y={424} width={512} height={34} rx={17} fill="#fff" stroke={IN} strokeWidth={11} /><path d={`M${CX - 194} 500V${B - 110}`} stroke="#fff" strokeWidth={20} strokeLinecap="round" opacity={0.85} /><path d={`M${CX - 160} 500V640`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.7} />
        {/* kunci hijau */}
        <g transform={`translate(${CX} ${700 - 460 * kv}) scale(${0.4 + 0.75 * kv}) rotate(${-90 * (1 - kv)})`} opacity={Math.min(1, kv * 4)}><circle r={190} fill="#fff" opacity={0.75} /><path d="M-150 0A64 64 0 1 1 -28 -20H130V60H98V26H70V48H40V20H-28A64 64 0 0 1 -150 0ZM-88 -26A26 26 0 1 0 -87.9 -26Z" fillRule="evenodd" fill={GN} stroke={IN} strokeWidth={11} strokeLinejoin="round" /><path d="M-134 -8A48 48 0 0 1 -96 -46" stroke="#b8f5cf" strokeWidth={10} fill="none" strokeLinecap="round" /></g>
        <Bucket s={-1} c={YE} d="#fff3b8" /><Bucket s={1} c={BL} d="#cfe2ff" />
      </svg>
    </AbsoluteFill>
  );
};
