import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Blueprint: penyulingan air mawar, kelopak mendidih, wap ke gelung penyejuk, titisan masuk botol. */
const R = mulberry32(9), L = '#e9f6ff', D = '#8fc7ee', PK = '#ffb3c7';
const PET = Array.from({length: 22}, () => ({x: -118 + R() * 236, y: R(), p: R(), k: 1 + Math.floor(R() * 2), a: R() * 360, s: 0.6 + R() * 0.7}));
const BUB = Array.from({length: 26}, () => ({x: -120 + R() * 240, p: R(), k: 2 + Math.floor(R() * 3), r: 4 + R() * 9}));
const s0 = {fill: 'none', stroke: L, strokeWidth: 5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
const thin = {...s0, strokeWidth: 2.2, stroke: D};
const dim = (x1: number, y1: number, x2: number, y2: number) => { const a = Math.atan2(y2 - y1, x2 - x1), c = (x: number, y: number, q: number) => `M${x + Math.cos(a + q) * 16} ${y + Math.sin(a + q) * 16}L${x} ${y}L${x + Math.cos(a - q) * 16} ${y + Math.sin(a - q) * 16}`; return `M${x1} ${y1}L${x2} ${y2}` + c(x1, y1, 0.35) + c(x2, y2, Math.PI - 0.35); };
const PIPE = 'M560 392C560 300 620 262 700 270L1130 350C1186 362 1206 392 1206 440';
const COIL = (() => { let d = ''; for (let i = 0; i <= 200; i++) { const u = i / 200, a = u * TAU * 5 + Math.PI / 2; d += `${i ? 'L' : 'M'}${(1206 - 92 * Math.cos(a)).toFixed(1)} ${(470 + u * 270 - 17 * Math.sin(a) + 0).toFixed(1)}`; } return d; })();
export const M417RosewaterStill: React.FC = () => {
  const t = useT();
  const flame = (x: number, h: number, p: number) => { const k = h * (1 + 0.16 * wave(t, 5, p) + 0.08 * wave(t, 9, p * 2)), s = 9 * wave(t, 4, p); return `M${x - 20} 938C${x - 30} ${938 - k * 0.4} ${x - 8 + s} ${938 - k * 0.6} ${x + s} ${938 - k}C${x + 10 + s} ${938 - k * 0.6} ${x + 30} ${938 - k * 0.4} ${x + 20} 938Z`; };
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.45" cy="0.5" r="0.85"><stop offset="0" stopColor="#1f63a8" /><stop offset="1" stopColor="#0e3468" /></radialGradient>
          <clipPath id="pot"><path d="M400 640C400 800 440 868 560 868C680 868 720 800 720 640Z" /></clipPath>
          <clipPath id="bot"><path d="M1462 800C1436 830 1420 850 1420 880V930H1580V880C1580 850 1564 830 1538 800Z" /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <path d={Array.from({length: 65}, (_, i) => `M${i * 30} 0V${H}`).join('') + Array.from({length: 37}, (_, i) => `M0 ${i * 30}H${W}`).join('')} stroke="#7db7e6" strokeWidth={1} opacity={0.18} /><path d={Array.from({length: 13}, (_, i) => `M${i * 150} 0V${H}`).join('') + Array.from({length: 8}, (_, i) => `M0 ${i * 150}H${W}`).join('')} stroke="#7db7e6" strokeWidth={2} opacity={0.26} />
        <rect x={40} y={40} width={W - 80} height={H - 80} {...thin} strokeWidth={3} />
        {/* garis bina */}
        <g strokeDasharray="16 10" {...thin} opacity={0.75}><path d="M560 200V1000M1206 260V980M1500 640V990" /><circle cx={560} cy={640} r={226} /><path d="M330 640H790" /></g>
        <path d={dim(330, 400, 330, 868) + dim(400, 1008, 720, 1008) + dim(1380, 460, 1380, 760) + dim(1100, 1008, 1312, 1008)} {...thin} /><path d="M314 400h70M314 868h70M400 990v36M720 990v36M1100 990v36M1312 990v36M1340 460h56M1340 760h56" {...thin} />
        {/* dapur */}
        <path d="M430 960H690M400 960L430 890H690L720 960Z" {...s0} />
        {[470, 530, 590, 650].map((x, i) => <g key={x}><path d={flame(x, 74 + (i % 2) * 16, i * 0.23)} fill="#ffd18a" fillOpacity={0.35} stroke="#ffe2ad" strokeWidth={4} strokeLinejoin="round" /></g>)}
        {/* periuk */}
        <g clipPath="url(#pot)">
          <path d={`M390 ${690 + 5 * wave(t, 3)}Q475 ${690 - 12 * wave(t, 3)} 560 ${690 + 5 * wave(t, 3)}T730 ${690 + 5 * wave(t, 3)}V880H390Z`} fill="#7fd0ff" fillOpacity={0.2} stroke={L} strokeWidth={3.5} />
          {BUB.map((b, i) => { const p = (t * b.k * 2 + b.p) % 1; return <circle key={i} cx={560 + b.x + 6 * wave(t, 4, b.p)} cy={866 - p * 172} r={b.r * Math.min(1, p * 5) * (p > 0.95 ? (1 - p) * 20 : 1)} fill="none" stroke={L} strokeWidth={2.6} />; })}
          {PET.map((b, i) => { const q = t * b.k + b.p, x = 560 + b.x * Math.cos(TAU * q) * 0.9, y = 786 + Math.sin(TAU * q) * 74 * (0.5 + b.y * 0.6); return <g key={i} transform={`translate(${x} ${y}) rotate(${b.a + 360 * q}) scale(${b.s})`}><path d="M0 18C-26 6 -22 -18 -7 -20C-3 -14 3 -14 7 -20C22 -18 26 6 0 18Z" fill={PK} fillOpacity={0.75} stroke="#fff" strokeWidth={2.4} /></g>; })}
        </g>
        <path d="M400 640C400 800 440 868 560 868C680 868 720 800 720 640Z" {...s0} strokeWidth={7} /><path d="M384 624H736V648H384Z" {...s0} fill="#174f8c" />
        <path d="M400 624C400 500 520 480 536 392H584C600 480 720 500 720 624Z" {...s0} strokeWidth={6} fill="#5fb2ee" fillOpacity={0.12} /><path d="M430 606C440 528 520 500 546 440" {...thin} strokeWidth={4} /><path d="M524 376H596V400H524Z" {...s0} fill="#174f8c" />
        {/* wap dalam kubah */}
        {[-70, -24, 24, 70].map((x, i) => <path key={x} d={`M${560 + x} 612C${560 + x + 22} 570 ${560 + x * 0.5 - 18} 540 ${560 + x * 0.3} 500C${560 + x * 0.2} 460 560 440 560 404`} {...thin} stroke={PK} strokeWidth={4.5} strokeDasharray="22 28" strokeDashoffset={-t * 50 * (8 + (i % 2) * 2)} />)}
        {/* paip */}
        <path d={PIPE} fill="none" stroke={L} strokeWidth={42} strokeLinecap="butt" /><path d={PIPE} fill="none" stroke="#1a559a" strokeWidth={31} /><path d={PIPE} fill="none" stroke={PK} strokeWidth={9} strokeDasharray="26 34" strokeDashoffset={-t * 60 * 12} strokeLinecap="round" opacity={0.9} /><path d={PIPE} fill="none" stroke="#fff" strokeWidth={4} strokeDasharray="8 52" strokeDashoffset={-t * 60 * 16} strokeLinecap="round" transform="translate(0 -9)" opacity={0.7} />
        {/* tong penyejuk */}
        <path d="M1080 452H1332L1312 780H1100Z" {...s0} strokeWidth={7} fill="#5fb2ee" fillOpacity={0.14} /><path d="M1088 540H1326M1096 690H1317" {...thin} strokeWidth={4} />
        <path d={`M1084 ${486 + 3 * wave(t, 2)}Q1145 ${486 - 8 * wave(t, 2)} 1206 ${486 + 3 * wave(t, 2)}T1330 ${486 + 3 * wave(t, 2)}`} {...thin} stroke={L} strokeWidth={3.5} />
        <path d={COIL} fill="none" stroke={L} strokeWidth={19} strokeLinejoin="round" /><path d={COIL} fill="none" stroke="#1a559a" strokeWidth={12} /><path d={COIL} fill="none" stroke={PK} strokeWidth={6} strokeDasharray="14 22" strokeDashoffset={-t * 36 * 22} strokeLinecap="round" />
        <path d="M1206 740C1206 762 1240 760 1300 762L1470 764Q1500 764 1500 786" fill="none" stroke={L} strokeWidth={26} /><path d="M1206 740C1206 762 1240 760 1300 762L1470 764Q1500 764 1500 788" fill="none" stroke="#1a559a" strokeWidth={17} /><path d="M1206 740C1206 762 1240 760 1300 762L1470 764Q1500 764 1500 788" fill="none" stroke={PK} strokeWidth={6} strokeDasharray="12 24" strokeDashoffset={-t * 36 * 14} strokeLinecap="round" />
        {/* botol + titisan */}
        <g clipPath="url(#bot)"><path d={`M1400 ${872 + 3 * wave(t, 5)}Q1450 ${872 - 7 * wave(t, 5)} 1500 ${872 + 3 * wave(t, 5)}T1600 ${872 + 3 * wave(t, 5)}V940H1400Z`} fill={PK} fillOpacity={0.6} stroke="#fff" strokeWidth={3} /></g>
        <path d="M1470 760V800C1436 830 1420 850 1420 880V930H1580V880C1580 850 1564 830 1530 800V760" {...s0} strokeWidth={6} /><path d="M1440 890V912" {...s0} />
        {[0, 1].map((i) => { const p = (t * 5 + i * 0.5) % 1, y = 790 + p * p * 80; return <path key={i} d={`M1500 ${y - 13}C1488 ${y + 2} 1492 ${y + 12} 1500 ${y + 12}C1508 ${y + 12} 1512 ${y + 2} 1500 ${y - 13}Z`} fill={PK} stroke="#fff" strokeWidth={2.4} opacity={Math.min(1, p * 6)} />; })}
        {[0, 1].map((i) => { const p = (t * 5 + i * 0.5) % 1; return <ellipse key={i} cx={1500} cy={874} rx={10 + p * 52} ry={2 + p * 6} fill="none" stroke="#fff" strokeWidth={3 * (1 - p)} opacity={1 - p} />; })}
        <path d="M1390 940H1610" {...s0} />
        {/* bunga mawar rujukan */}
        <g transform={`translate(1660 300) rotate(${t * 60})`}>{[96, 74, 52, 31].map((r, k) => <g key={r} transform={`rotate(${k * 30})`}>{Array.from({length: 6}, (_, i) => <path key={i} d={`M0 0C${-r * 0.62} ${-r * 0.3} ${-r * 0.5} ${-r} 0 ${-r}C${r * 0.5} ${-r} ${r * 0.62} ${-r * 0.3} 0 0Z`} fill="#1a559a" stroke={k % 2 ? PK : L} strokeWidth={3.6} transform={`rotate(${i * 60})`} />)}</g>)}<circle r={9} fill={PK} /></g>
        <circle cx={1660} cy={300} r={128} {...thin} strokeDasharray="16 10" /><path d={dim(1532, 460, 1788, 460)} {...thin} /><path d="M1532 440v40M1788 440v40" {...thin} />
      </svg>
    </AbsoluteFill>
  );
};
