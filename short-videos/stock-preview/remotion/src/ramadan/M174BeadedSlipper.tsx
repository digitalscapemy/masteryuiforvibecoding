import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kasut manik: manik melompat dari mangkuk dan memenuhi muka selipar; bunga peranakan terbentuk manik demi manik. */
const sm = (v: number) => { const x = Math.max(0, Math.min(1, v)); return x * x * (3 - 2 * x); };
const S = 19, UX = 880, UY = 612;
/** Muka kasut: kawasan antara lengkung atas dan tapak. */
const topY = (x: number) => UY - 218 * Math.pow(Math.sin(Math.PI * Math.min(1, Math.max(0, (x - UX) / 760)) * 0.72 + 0.02), 0.8);
const botY = (x: number) => UY + 40 + 26 * Math.sin(((x - UX) / 760) * Math.PI);
const CUT = (y: number) => UX + 545 + (y - UY) * -0.35 + 40 * Math.sin((y - UY + 200) / 90);
const COL = {p: '#f58aa8', d: '#d9366b', w: '#fff6ea', t: '#58c4bd', y: '#ffc94d', g: '#4b9f6a', b: '#c4e8ef'};
const FL = [[1110, 510, 84], [1295, 520, 70], [975, 588, 46]];
const color = (x: number, y: number) => {
  for (const [a, b, r] of FL) { const d = Math.hypot(x - a, y - b), an = Math.atan2(y - b, x - a), e = r * (0.74 + 0.26 * Math.cos(an * 5)); if (d < r * 0.24) return COL.y; if (d < e * 0.68) return COL.p; if (d < e) return COL.d; if (d < e + 15 && Math.cos(an * 5) < -0.3) return COL.g; }
  return (Math.round((x + y) / S / 2) + Math.round((x - y) / S / 2)) % 4 === 0 ? COL.t : (Math.round(x / S) + Math.round(y / S)) % 2 ? COL.b : COL.w;
};
const BE = (() => { const r = mulberry32(5), o: {x: number; y: number; c: string; q: number; h: number; p: number}[] = []; let j = 0; for (let y = UY - 230; y < UY + 60; y += S * 0.86, j++) for (let x = UX + (j % 2) * S * 0.5; x < UX + 640; x += S) if (y > topY(x) + 12 && y < botY(x) - 10 && x < CUT(y) - 12) o.push({x, y, c: color(x, y), q: 0, h: 120 + r() * 260, p: r()}); o.sort((a, b) => a.x - b.x + (a.y - b.y) * 0.4); return o.map((b, i) => ({...b, q: i / o.length})); })();
const outline = () => { let d = `M${UX} ${botY(UX)}`; for (let x = UX; x <= UX + 560; x += 14) { const y = topY(x); if (x > CUT(y)) break; d += `L${x} ${y.toFixed(1)}`; } for (let y = topY(UX + 545) ; y < botY(UX + 560); y += 12) d += `L${CUT(y).toFixed(1)} ${y.toFixed(1)}`; for (let x = UX + 530; x >= UX; x -= 14) d += `L${x} ${botY(x).toFixed(1)}`; return d + 'Z'; };
const OUT = outline(), BX = 420, BYY = 850;
const Shoe: React.FC<{children?: React.ReactNode}> = ({children}) => (
  <g>
    <path d={`M${UX - 14} ${UY + 44}C${UX + 160} ${UY + 98} ${UX + 420} ${UY + 84} ${UX + 560} ${UY + 24}S${UX + 760} ${UY - 60} ${UX + 830} ${UY - 66}L${UX + 838} ${UY + 150}H${UX + 760}C${UX + 740} ${UY + 60} ${UX + 660} ${UY + 60} ${UX + 540} ${UY + 104}C${UX + 380} ${UY + 158} ${UX + 80} ${UY + 160} ${UX - 10} ${UY + 104}Z`} fill="url(#sole)" />
    <path d={`M${UX - 14} ${UY + 44}C${UX + 160} ${UY + 98} ${UX + 420} ${UY + 84} ${UX + 560} ${UY + 24}S${UX + 760} ${UY - 60} ${UX + 830} ${UY - 66}C${UX + 850} ${UY - 90} ${UX + 800} ${UY - 112} ${UX + 740} ${UY - 104}C${UX + 620} ${UY - 86} ${UX + 560} ${UY - 40} ${UX + 440} ${UY - 24}Z`} fill="url(#ins)" />
    <path d={`M${UX - 12} ${UY + 50}C${UX + 160} ${UY + 104} ${UX + 420} ${UY + 90} ${UX + 560} ${UY + 30}S${UX + 760} ${UY - 54} ${UX + 832} ${UY - 60}`} stroke="#ffd98a" strokeWidth={6} fill="none" />
    <path d={OUT} fill="#c98ba0" />{children}
    <path d={OUT} fill="none" stroke="#b3345f" strokeWidth={12} strokeLinejoin="round" /><path d={OUT} fill="none" stroke="#ffd98a" strokeWidth={4} strokeDasharray="3 9" strokeLinecap="round" />
  </g>
);

export const M174BeadedSlipper: React.FC = () => {
  const t0 = useT(), t = (t0 + 0.66) % 1;
  return (
    <AbsoluteFill style={{background: '#f7c9cf'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.6" cy="0.4" r="0.9"><stop offset="0" stopColor="#fff1ec" /><stop offset="0.55" stopColor="#fbd3d3" /><stop offset="1" stopColor="#e79cab" /></radialGradient>
          <linearGradient id="sole" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c04a74" /><stop offset="1" stopColor="#6d1d3e" /></linearGradient>
          <linearGradient id="ins" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#a86a4a" /><stop offset="1" stopColor="#f3c9a2" /></linearGradient>
          <linearGradient id="cu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#74cfc8" /><stop offset="1" stopColor="#2b827f" /></linearGradient>
          <linearGradient id="bw" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" /><stop offset="0.4" stopColor="#eef4f4" /><stop offset="1" stopColor="#a7bcc2" /></linearGradient>
          <radialGradient id="sh"><stop offset="0.2" stopColor="#7a2740" stopOpacity="0.5" /><stop offset="1" stopColor="#7a2740" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* kusyen satin */}
        <path d="M720 830C700 760 820 748 1240 748S1850 760 1840 830C1900 900 1890 980 1830 1010C1500 1070 1000 1070 740 1010C670 980 660 900 720 830Z" fill="#8d2f50" opacity={0.25} transform="translate(0 24)" />
        <path d="M720 830C700 760 820 748 1240 748S1850 760 1840 830C1900 900 1890 980 1830 1010C1500 1070 1000 1070 740 1010C670 980 660 900 720 830Z" fill="url(#cu)" /><path d="M740 836C860 790 1640 790 1820 836" stroke="#d8fbf5" strokeWidth={14} opacity={0.45} fill="none" strokeLinecap="round" /><path d="M760 990C1000 1034 1560 1034 1810 990M900 900C1000 930 1100 930 1160 910M1700 900C1600 940 1500 930 1450 916" stroke="#16605e" strokeWidth={8} opacity={0.4} fill="none" strokeLinecap="round" />
        {[[726, 838], [1836, 838], [752, 1006], [1822, 1006]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${(i % 2 ? -1 : 1) * (50 + wave(t0, 1, i * 0.2) * 6)})`}><circle r={15} fill="#ffd98a" />{[-2, -1, 0, 1, 2].map((k) => <path key={k} d={`M0 10L${k * 7} 66`} stroke="#f0b13c" strokeWidth={6} strokeLinecap="round" />)}</g>)}
        <ellipse cx={1300} cy={790} rx={560} ry={50} fill="url(#sh)" />
        {/* pasangan di belakang, sudah siap */}
        <g transform="translate(250 -84) scale(0.86)" opacity={0.96}><Shoe>{BE.map((b, i) => <circle key={i} cx={b.x} cy={b.y} r={9.2} fill={b.c} />)}<path d={OUT} fill="#d9708f" opacity={0.28} /></Shoe></g>
        <g transform="translate(0 20)"><Shoe>
          {BE.map((b, i) => { const a = 0.04 + b.q * 0.46, on = Math.max(0, Math.min(1, (t - a) / 0.09)), off = Math.max(0, Math.min(1, (t - 0.82 - b.p * 0.06) / 0.1)), k = sm(on) * (1 - sm(off)); if (k <= 0) return null; const x = BX + (b.x - BX) * k, y = BYY - 20 + (b.y - BYY + 20) * k - Math.sin(Math.PI * k) * b.h; const tw = Math.max(0, wave(t0, 2, b.p + b.x / 900)); return <g key={i}>{k > 0.98 && <circle cx={x + 1.5} cy={y + 2.5} r={9.4} fill="#7a2740" opacity={0.4} />}<circle cx={x} cy={y} r={9.2} fill={b.c} stroke="#7a2740" strokeOpacity={0.25} strokeWidth={1.2} /><circle cx={x - 3} cy={y - 3} r={2.5 + tw * 1.3} fill="#fff" opacity={0.6 + 0.4 * tw} /></g>; })}
        </Shoe></g>
        {/* mangkuk manik */}
        <ellipse cx={BX + 10} cy={968} rx={230} ry={40} fill="url(#sh)" /><ellipse cx={BX} cy={BYY} rx={180} ry={44} fill="#8fa9b0" />
        {Array.from({length: 74}, (_, i) => { const a = i * 2.39996, r = Math.sqrt(i / 74), x = BX + Math.cos(a) * r * 154, y = BYY - 8 + Math.sin(a) * r * 30 - (1 - r) * 26; return <g key={i}><circle cx={x} cy={y} r={11} fill={Object.values(COL)[i % 7]} stroke="#7a2740" strokeOpacity={0.3} /><circle cx={x - 3.5} cy={y - 3.5} r={3} fill="#fff" opacity={0.85} /></g>; })}
        <path d={`M${BX - 180} ${BYY}C${BX - 170} ${BYY + 90} ${BX - 90} ${BYY + 122} ${BX} ${BYY + 122}S${BX + 170} ${BYY + 90} ${BX + 180} ${BYY}A180 44 0 0 1 ${BX - 180} ${BYY}Z`} fill="url(#bw)" />{Array.from({length: 7}, (_, i) => { const u = (i - 3) / 3.4, x = BX + u * 160, y = BYY + 74 - u * u * 26; return <g key={i} transform={`translate(${x} ${y}) scale(${Math.cos(u) * 0.9 + 0.1} 1)`}>{Array.from({length: 5}, (_, k) => <circle key={k} cx={Math.cos(k * TAU / 5) * 9} cy={Math.sin(k * TAU / 5) * 9} r={7} fill="#f58aa8" />)}<circle r={5} fill="#ffc94d" /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
