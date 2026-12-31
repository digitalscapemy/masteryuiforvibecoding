import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Garis neon loji penapisan: aliran jingga dalam paip, suar membakar, bahagian kiri dirampas magenta. */
const T: React.FC<{d: string; c: string; o?: number; w?: number}> = ({d, c, o = 1, w = 5}) => <g fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={o}><path d={d} stroke={c} strokeWidth={w * 4.6} opacity={0.12} /><path d={d} stroke={c} strokeWidth={w * 2.4} opacity={0.25} /><path d={d} stroke={c} strokeWidth={w} /><path d={d} stroke="#fff" strokeWidth={w * 0.36} opacity={0.8} /></g>;
const CY = '#2fd8ff', OR = '#ff9a2e', MG = '#ff3fa0';
const col = (x: number, y: number, w: number, h: number) => `M${x} ${y}V${y - h}Q${x} ${y - h - w * 0.5} ${x + w / 2} ${y - h - w * 0.5}T${x + w} ${y - h}V${y}`;
const G = 850;
const PIPES = [`M60 ${G - 60}H330V${G - 260}H470`, `M560 ${G - 420}H640V${G - 120}H860`, `M960 ${G - 330}H1060V${G - 200}H1210`, `M1310 ${G - 480}H1390V${G - 90}H1560`, `M230 ${G - 30}H1700`, `M1120 ${G - 60}V${G - 150}H1240`];
const SP = (() => { const r = mulberry32(8); return Array.from({length: 40}, () => ({p: r(), x: (r() - 0.5) * 60, v: 0.5 + r() * 0.8, s: 2 + r() * 4})); })();

export const Y358RefineryNeon: React.FC = () => {
  const t = useT(), hk = 0.5 - 0.5 * Math.cos(6.283 * t), fl = hk > 0.4 && wave(t, 37) > 0.75 ? 0.35 : 1, C = (x: number) => (hk * 1500 - 100 > x ? MG : CY);
  const art = (
    <g>
      {/* tangki bulat */}
      <T c={C(120)} o={C(120) === MG ? fl : 1} d={`M100 ${G}V${G - 60}M300 ${G}V${G - 60}M76 ${G - 130}A124 124 0 1 1 324 ${G - 130}A124 124 0 1 1 76 ${G - 130}`} /><T c={C(120)} w={3} d={`M76 ${G - 130}Q200 ${G - 86} 324 ${G - 130}M200 ${G - 254}V${G - 290}H250`} />
      {/* menara suling */}
      <T c={C(470)} d={col(470, G, 90, 470)} />{Array.from({length: 7}, (_, i) => <T key={i} c={C(470)} w={3} d={`M452 ${G - 70 - i * 62}H578`} o={0.55 + 0.45 * Math.max(0, wave(t, 3, -i / 7))} />)}<T c={C(470)} w={3} d={`M590 ${G}V${G - 460}M612 ${G}V${G - 460}${Array.from({length: 14}, (_, i) => `M590 ${G - 24 - i * 32}H612`).join('')}`} />
      <T c={C(860)} d={col(860, G, 100, 330)} /><T c={C(860)} w={3} d={`M860 ${G - 110}H960M860 ${G - 220}H960M874 ${G - 330}H946`} />
      {/* relau dengan api */}
      <T c={C(700)} d={`M690 ${G}V${G - 90}L730 ${G - 150}V${G - 250}H790V${G - 150}L830 ${G - 90}V${G}Z`} />{[0, 1, 2].map((i) => <T key={i} c={OR} w={4} d={`M${720 + i * 40} ${G - 14}Q${706 + i * 40 + 6 * wave(t, 5, i * 0.3)} ${G - 40} ${720 + i * 40 + 5 * wave(t, 6, i * 0.2)} ${G - 66 - 8 * wave(t, 7, i * 0.4)}Q${734 + i * 40} ${G - 40} ${720 + i * 40} ${G - 14}`} />)}
      <T c={C(1210)} d={col(1210, G, 100, 540)} />{Array.from({length: 5}, (_, i) => <T key={i} c={C(1210)} w={3} d={`M1190 ${G - 90 - i * 100}H1330V${G - 116 - i * 100}M1190 ${G - 90 - i * 100}V${G - 116 - i * 100}M1190 ${G - 116 - i * 100}H1330`} />)}
      {/* tangki silinder */}
      {[1450, 1630].map((x) => <g key={x}><T c={C(x)} d={`M${x} ${G}V${G - 190}A75 22 0 0 1 ${x + 150} ${G - 190}V${G}M${x} ${G - 190}A75 22 0 0 0 ${x + 150} ${G - 190}`} /><T c={C(x)} w={3} d={`M${x} ${G - 40}L${x + 150} ${G - 160}`} /></g>)}
      {/* cerobong suar */}
      <T c={C(1790)} d={`M1800 ${G}L1818 ${G - 560}H1842L1860 ${G}`} /><T c={C(1790)} w={3} d={Array.from({length: 6}, (_, i) => `M${1803 + i * 3} ${G - 80 - i * 86}L${1853 - i * 3} ${G - 150 - i * 80}M${1857 - i * 3} ${G - 80 - i * 86}L${1807 + i * 3} ${G - 150 - i * 80}`).join('')} />
      {PIPES.map((d, i) => <g key={i}><T c={C(200 + i * 220)} w={5} d={d} o={0.75} /><path d={d} fill="none" stroke={OR} strokeWidth={13} opacity={0.25} strokeDasharray="60 120" strokeDashoffset={-t * 180 * 6} strokeLinecap="round" /><path d={d} fill="none" stroke="#ffd9a0" strokeWidth={6} strokeDasharray="60 120" strokeDashoffset={-t * 180 * 6} strokeLinecap="round" /></g>)}
      {/* injap */}
      {[[330, G - 160], [640, G - 270], [1060, G - 265], [1390, G - 280]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${t * 360 * (i % 2 ? 2 : -2)})`}><circle r={27} fill="#0a0618" /><T c={C(x)} w={4} d="M-25 0A25 25 0 1 1 25 0A25 25 0 1 1 -25 0M-25 0H25M0 -25V25" /></g>)}
    </g>
  );
  const FX = 1830, FY = G - 572;
  return (
    <AbsoluteFill style={{background: '#0a0618'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0a0618" /><stop offset="0.78" stopColor="#1c0f3a" /><stop offset="0.79" stopColor="#0c0820" /><stop offset="1" stopColor="#060312" /></linearGradient><radialGradient id="fg"><stop offset="0" stopColor="#ff9a2e" stopOpacity="0.6" /><stop offset="1" stopColor="#ff9a2e" stopOpacity="0" /></radialGradient><linearGradient id="mk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.4" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#b)" />{Array.from({length: 60}, (_, i) => <circle key={i} cx={(i * 331) % W} cy={(i * 197) % 460} r={1.2 + (i % 3) * 0.8} fill="#cfd8ff" opacity={0.3 + 0.3 * wave(t, 1 + (i % 3), i * 0.17)} />)}
        <circle cx={FX} cy={FY - 90} r={560 + 20 * wave(t, 5)} fill="url(#fg)" />
        {/* suar */}
        {[1, 0.66, 0.36].map((s, i) => { const f = (k: number, a: number) => a * wave(t, k, i * 0.2); return <path key={s} d={`M${FX - 24 * s} ${FY}C${FX - 80 * s + f(4, 9)} ${FY - 80 * s} ${FX - 30 * s + f(5, 14)} ${FY - 140 * s} ${FX - 60 * s + f(3, 22)} ${FY - 260 * s + f(6, 14)}C${FX + 10 * s} ${FY - 210 * s} ${FX + 30 * s + f(5, 10)} ${FY - 180 * s} ${FX + 40 * s + f(4, 12)} ${FY - 140 * s}C${FX + 80 * s} ${FY - 90 * s} ${FX + 50 * s} ${FY - 40 * s} ${FX + 24 * s} ${FY}Z`} fill={['#ff5a1f', '#ff9a2e', '#fff0b0'][i]} opacity={0.9} />; })}
        {SP.map((q, i) => { const k = (t * 4 * 1 + q.p) % 1; return <circle key={i} cx={FX + q.x * (1 + k) - k * k * 260 * q.v} cy={FY - 110 - k * 330 * q.v} r={q.s * (1 - k)} fill="#ffc46b" />; })}
        <T c="#7a5cff" w={4} d={`M0 ${G}H1920`} />{art}
        {/* pantulan lantai basah */}
        <g transform={`translate(0 ${G * 2 + 6}) scale(1 -1)`} opacity={0.16}><path d={`${col(470, G, 90, 200)}${col(860, G, 100, 200)}${col(1210, G, 100, 200)}M1450 ${G}V${G - 190}H1600V${G}M1630 ${G}V${G - 190}H1780V${G}M100 ${G}V${G - 60}M300 ${G}V${G - 60}M76 ${G - 130}A124 124 0 0 0 324 ${G - 130}`} fill="none" stroke={hk > 0.5 ? MG : CY} strokeWidth={9} /></g>
        {Array.from({length: 24}, (_, i) => <path key={i} d={`M${(i * 173) % W} ${G + 26 + ((i * 47) % 190)}h${50 + (i % 5) * 26}`} stroke={i % 3 ? '#2fd8ff' : '#ff9a2e'} strokeWidth={3} opacity={0.16 + 0.12 * wave(t, 2, i * 0.21)} strokeLinecap="round" />)}
      </svg>
    </AbsoluteFill>
  );
};
