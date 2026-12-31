import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Low-poly senja: jentolak teleskop memanjangkan lengan, meletak bale di puncak timbunan, kemudian mengangkatnya semula ke bawah (gelung ulang-alik). */
const ss = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * v * (v * (v * 6 - 15) + 10); };
const rnd = mulberry32(287);
const mix = (a: number[], b: number[], k: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(',')})`;
/** langit segi tiga */
const SKY = (() => { const NX = 13, NY = 7, p = Array.from({length: (NX + 1) * (NY + 1)}, (_, i) => { const c = i % (NX + 1), r = Math.floor(i / (NX + 1)); return [c * 160 - 80 + (c && c < NX ? (rnd() - 0.5) * 90 : 0), r * 118 - 40 + (r ? (rnd() - 0.5) * 66 : 0)]; }); const out: {d: string; k: number; x: number; j: number}[] = []; for (let r = 0; r < NY; r++) for (let c = 0; c < NX; c++) { const a = r * (NX + 1) + c, q = [a, a + 1, a + NX + 1, a + NX + 2]; [[q[0], q[1], q[2]], [q[1], q[3], q[2]]].forEach((f) => { const v = f.map((i) => p[i]); out.push({d: `M${v.map((z) => z.map((n) => n.toFixed(1)).join(' ')).join('L')}Z`, k: (v[0][1] + v[1][1] + v[2][1]) / 3 / 780, x: (v[0][0] + v[1][0] + v[2][0]) / 3, j: rnd()}); }); } return out; })();
const skyc = (k: number, j: number) => { const s = [[52, 36, 96], [112, 62, 138], [214, 104, 132], [255, 168, 108], [255, 216, 140]], q = Math.min(3.999, Math.max(0, k * 4 + (j - 0.5) * 0.5)), i = Math.floor(q); return mix(s[i], s[i + 1], q - i); };
const HAY = [[255, 226, 140], [240, 186, 82], [206, 142, 52], [150, 92, 42]];
const Bale: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => { const w = 176, h = 104, d = 46; const r = mulberry32(Math.round(x * 3 + y)); const T: React.ReactNode[] = []; for (let i = 0; i < 4; i++) { const a = -w / 2 + (i * w) / 4, b = a + w / 4, m = -h * (0.35 + r() * 0.3); T.push(<path key={`a${i}`} d={`M${a} 0L${a} ${-h}L${b} ${m}Z`} fill={mix(HAY[1], HAY[2], r())} />, <path key={`b${i}`} d={`M${a} ${-h}H${b}V${m}Z`} fill={mix(HAY[0], HAY[1], r())} />, <path key={`c${i}`} d={`M${a} 0H${b}V${m}Z`} fill={mix(HAY[1], HAY[2], 0.3 + r() * 0.6)} />); } return <g transform={`translate(${x} ${y}) scale(${s})`}><path d={`M${-w / 2} ${-h}L${-w / 2 + d} ${-h - 26}H${w / 2 + d}L${w / 2} ${-h}Z`} fill="#ffeeb4" /><path d={`M${w / 2} 0V${-h}L${w / 2 + d} ${-h - 26}V-26Z`} fill={mix(HAY[2], HAY[3], 0.55)} />{T}{[-0.26, 0.26].map((q) => <path key={q} d={`M${w * q + d * 0.9} ${-h - 25}L${w * q} ${-h}V0`} stroke="#7a3f5c" strokeWidth={5} fill="none" />)}</g>; };

export const F287Telehandler: React.FC = () => {
  const t = (useT() + 0.2) % 1, q = useT();
  // turun ambil (0) → angkat → panjang ke puncak → letak → tarik balik
  const g = (a: number, b: number, w: number) => ss((t - a) / w) * (1 - ss((t - b) / w)), lf = g(0.04, 0.76, 0.2), e = g(0.18, 0.64, 0.18), dn = g(0.34, 0.54, 0.1);
  const PV = {x: 470, y: 560}, ang = 25 - lf * 43 + dn * 15 + wave(q, 3) * 0.15, len = 440 + e * 210, a = (ang * Math.PI) / 180;
  const tx = PV.x + Math.cos(a) * len, ty = PV.y + Math.sin(a) * len;
  const Wh: React.FC<{x: number}> = ({x}) => <g transform={`translate(${x} 838)`}>{Array.from({length: 12}, (_, i) => { const A = (i * TAU) / 12, B = ((i + 1) * TAU) / 12; return <path key={i} d={`M0 0L${Math.cos(A) * 96} ${Math.sin(A) * 96}L${Math.cos(B) * 96} ${Math.sin(B) * 96}Z`} fill={['#2b2140', '#352a4e', '#241b36'][i % 3]} />; })}{Array.from({length: 6}, (_, i) => { const A = (i * TAU) / 6, B = ((i + 1) * TAU) / 6; return <path key={i} d={`M0 0L${Math.cos(A) * 52} ${Math.sin(A) * 52}L${Math.cos(B) * 52} ${Math.sin(B) * 52}Z`} fill={['#ffd257', '#ffc02e', '#e89a1e'][i % 3]} />; })}<circle r={15} fill="#5a3a5f" /></g>;
  return (
    <AbsoluteFill style={{background: '#6a3f88'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        {SKY.map((s, i) => { const f = skyc(s.k, s.j + 0.35 * wave(q, 1, s.x / 1900 + s.k * 0.5)); return <path key={i} d={s.d} fill={f} stroke={f} strokeWidth={1.4} />; })}
        <path d="M0 700L180 600L330 660L520 560L740 670L900 610L1120 690L1330 570L1560 680L1740 610L1920 680V800H0Z" fill="#8a4a82" /><path d="M180 600L250 690L330 660ZM520 560L600 690L740 670ZM1330 570L1420 700L1560 680ZM1740 610L1800 700L1920 680Z" fill="#74397a" />
        <path d="M0 760L300 730L700 752L1100 728L1500 750L1920 730V1080H0Z" fill="#c96f5a" />{Array.from({length: 26}, (_, i) => { const x = (i % 13) * 160 - 60, y = i < 13 ? 760 : 930; return <path key={i} d={`M${x} ${y}L${x + 200} ${y + 6}L${x + 90} ${y + 170}Z`} fill={['#b75c56', '#d9805e', '#a44f55', '#c4685a'][(i * 7) % 4]} opacity={0.8} />; })}
        {/* silo jauh */}
        {[90, 180].map((x, i) => <g key={x}><path d={`M${x} 740V${590 + i * 34}H${x + 40}V740Z`} fill="#a8608c" /><path d={`M${x + 40} 740V${590 + i * 34}H${x + 74}V740Z`} fill="#7e4279" /><path d={`M${x - 4} ${590 + i * 34}L${x + 37} ${552 + i * 34}L${x + 78} ${590 + i * 34}Z`} fill="#d98590" /></g>)}
        {/* bayang */}
        <path d="M90 938L960 938L1020 964L60 968Z" fill="#5d2b52" opacity={0.5} /><path d="M1080 938H1860L1890 962H1070Z" fill="#5d2b52" opacity={0.5} />
        {/* timbunan bale: 4,3,2 + puncak oleh jentera */}
        {[0, 1, 2, 3].map((i) => <Bale key={i} x={1190 + i * 180} y={940} />)}{[0, 1, 2].map((i) => <Bale key={i} x={1190 + i * 180} y={836} />)}{[0, 1].map((i) => <Bale key={i} x={1190 + i * 180} y={732} />)}
        {/* badan jentera */}
        <path d="M190 820L210 700H330L360 640H760L820 720L840 820Z" fill="#ffc02e" /><path d="M210 700H330L360 640L300 760Z" fill="#ffe07a" /><path d="M360 640H760L640 730L300 760Z" fill="#ffd257" /><path d="M760 640L820 720L840 820L640 730Z" fill="#e89a1e" /><path d="M190 820H840L640 730L300 760Z" fill="#f0a82a" /><path d="M160 826H860V856H160Z" fill="#3a2a52" />
        {/* kabin */}
        <path d="M520 700L540 470H690L740 600V700Z" fill="#3a2a52" /><path d="M540 684L556 490H620V684Z" fill="#a8d8f0" /><path d="M556 490H620L548 590Z" fill="#dff4ff" /><path d="M634 684V490H680L722 604V684Z" fill="#7fb4dc" /><path d="M634 490H680L722 604L634 560Z" fill="#b4e0f4" /><path d="M524 474L536 450H696L708 474Z" fill="#ffd257" />
        <Wh x={300} /><Wh x={736} />
        {/* omboh hidraulik */}
        <path d={`M560 700L${PV.x + Math.cos(a) * 300 - Math.sin(a) * -20} ${PV.y + Math.sin(a) * 300 + 20}`} stroke="#3a2a52" strokeWidth={26} /><path d={`M${560 + (PV.x + Math.cos(a) * 300 - 560) * 0.45} ${700 + (PV.y + Math.sin(a) * 300 + 20 - 700) * 0.45}L${PV.x + Math.cos(a) * 300} ${PV.y + Math.sin(a) * 300 + 20}`} stroke="#d9e2f0" strokeWidth={13} />
        {/* bale pada garpu */}
        <g transform={`translate(${tx} ${ty})`}><path d="M-6 -56H20V96H-6Z" fill="#3a2a52" /><path d="M14 88H190V100H14Z" fill="#54416e" /><path d="M-26 -14H6V24H-26Z" fill="#e89a1e" /><Bale x={112} y={88} /></g>
        {/* lengan */}
        <g transform={`translate(${PV.x} ${PV.y}) rotate(${ang})`}><path d={`M280 -20H${len}V20H280Z`} fill="#fff0b8" /><path d={`M280 2H${len}V20H280Z`} fill="#e8c46a" /><path d={`M160 -28H${370 + e * 110}V28H160Z`} fill="#ffd257" /><path d={`M160 4H${370 + e * 110}V28H160Z`} fill="#e89a1e" /><path d="M-50 -40H350V40H-50L-70 10Z" fill="#ffc02e" /><path d="M-50 -40H350L250 0L-20 6Z" fill="#ffe07a" /><path d="M-70 10L-20 6L250 0L350 40H-50Z" fill="#e89a1e" /><path d="M250 0L350 -40V40Z" fill="#c97a14" /><circle r={21} fill="#3a2a52" /><circle r={10} fill="#d9e2f0" /></g>
        {/* cebisan jerami */}
        {Array.from({length: 16}, (_, i) => { const z = (q * 2 + i / 16) % 1; return <path key={i} transform={`translate(${tx + 60 + ((i * 37) % 120) + Math.sin(z * 9 + i) * 14} ${ty + 100 + z * (900 - ty)}) rotate(${z * 400 + i * 50})`} d="M-9 -2L9 0L-7 3Z" fill={i % 2 ? '#ffe9a6' : '#f0ba52'} opacity={Math.min(1, z * 8, (1 - z) * 5)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
