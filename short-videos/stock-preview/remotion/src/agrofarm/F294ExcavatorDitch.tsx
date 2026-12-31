import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Jengkaut mengorek parit ladang: keratan lapisan tanah, lengan dua sendi (kinematik songsang) korek → angkat → tuang → balik. */
const ss = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * (3 - 2 * v); };
const GY = 640, PV = {x: 1310, y: 560}, L1 = 520, L2 = 410;
type K = [number, number, number, number]; // masa, x, y, sudut baldi
const KEY: K[] = [[0, 740, 590, 46], [0.12, 742, 690, 38], [0.3, 984, 702, -8], [0.39, 1000, 640, -84], [0.54, 800, 350, -86], [0.64, 470, 352, -84], [0.73, 462, 350, 58], [0.82, 480, 352, 60], [1, 740, 590, 46]];
const pose = (t: number) => { let i = 0; while (i < KEY.length - 2 && KEY[i + 1][0] <= t) i++; const a = KEY[i], b = KEY[i + 1], q = ss((t - a[0]) / (b[0] - a[0])); return [1, 2, 3].map((k) => a[k] + (b[k] - a[k]) * q); };
const rnd = mulberry32(2940);
const LAY = [{y: 0, c: '#6b4a2f'}, {y: 56, c: '#9a6638'}, {y: 170, c: '#c08a4a'}, {y: 290, c: '#a9977c'}];
const ST = Array.from({length: 60}, () => ({x: rnd() * W, y: GY + 70 + rnd() * 370, r: 7 + rnd() * 22, s: rnd() * 99, c: Math.floor(rnd() * 3)}));
const FAL = Array.from({length: 80}, () => ({d: rnd(), dx: rnd() - 0.5, r: 7 + rnd() * 15, c: Math.floor(rnd() * 3), a: rnd() * 360}));
const LMP = Array.from({length: 26}, () => ({u: rnd(), v: rnd(), r: 11 + rnd() * 12, c: Math.floor(rnd() * 3)}));
const PIL = Array.from({length: 90}, () => { const a = rnd() * Math.PI, q = Math.sqrt(rnd()); return {x: Math.cos(a) * q * 200, y: -Math.sin(a) * q * 104, r: 11 + rnd() * 15, c: Math.floor(rnd() * 3)}; }).sort((a, b) => a.y - b.y);
const EC = ['#7a5233', '#8f633d', '#5f3f28'];
const rock = (r: number, s: number) => { const q = mulberry32(Math.round(s * 50) + 1); return Array.from({length: 7}, (_, i) => { const a = (i / 7) * TAU, z = r * (0.75 + q() * 0.4); return `${i ? 'L' : 'M'}${(Math.cos(a) * z).toFixed(1)} ${(Math.sin(a) * z * 0.8).toFixed(1)}`; }).join('') + 'Z'; };
const BK = 'M-24 -8C-104 18 -128 116 -58 158C-20 176 40 172 78 156L36 6C24 -16 -6 -18 -24 -8Z';

export const F294ExcavatorDitch: React.FC = () => {
  const t0 = useT(), t = (t0 + 0.2) % 1, [bx, by, ba] = pose(t);
  const dx = bx - PV.x, dy = by - PV.y, D = Math.min(L1 + L2 - 1, Math.hypot(dx, dy)), th = Math.atan2(dy, dx), al = Math.acos((L1 * L1 + D * D - L2 * L2) / (2 * L1 * D)), a1 = th + al, ex = PV.x + Math.cos(a1) * L1, ey = PV.y + Math.sin(a1) * L1;
  const fill = ss((t - 0.14) / 0.17) * (1 - ss((t - 0.67) / 0.09)), pile = 0.84 + 0.16 * ss((t - 0.76) / 0.12) - 0.16 * ss((t - 0.2) / 0.3) * (t < 0.6 ? 1 : 0) - (t >= 0.6 ? 0.16 : 0) + (t < 0.6 ? 0.16 : 0);
  const shake = (wave(t0, 23) * 1.3) + (t > 0.12 && t < 0.38 ? wave(t0, 31) * 2 : 0), sc = Math.min(1, pile);
  const cut = 1000 - 0; void cut;
  const seg = (x: number, y: number, X: number, Y: number) => ({l: Math.hypot(X - x, Y - y), a: (Math.atan2(Y - y, X - x) * 180) / Math.PI});
  const s2 = seg(ex, ey, bx, by), s1 = (a1 * 180) / Math.PI;
  const cyl = (x: number, y: number, X: number, Y: number, k = 0.5) => <g><path d={`M${x} ${y}L${X} ${Y}`} stroke="#e8eef0" strokeWidth={13} strokeLinecap="round" /><path d={`M${x} ${y}L${x + (X - x) * k} ${y + (Y - y) * k}`} stroke="#2c3338" strokeWidth={24} strokeLinecap="round" /></g>;
  const TR = 'M610 640C626 700 640 800 690 850C740 884 980 890 1040 862C1084 830 1096 720 1108 640Z';
  const at = (o: number, p: number) => [PV.x + Math.cos(a1) * o - Math.sin(a1) * p, PV.y + Math.sin(a1) * o + Math.cos(a1) * p];
  const [c1x, c1y] = at(250, 24), [c2x, c2y] = at(300, 62 * 1), sa = (s2.a * Math.PI) / 180, b2 = [ex - Math.cos(sa) * 66 , ey - Math.sin(sa) * 66];
  return (
    <AbsoluteFill style={{background: '#cdeee0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="k294" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fd8cf" /><stop offset="1" stopColor="#f0f7dc" /></linearGradient><linearGradient id="y294" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd84f" /><stop offset="1" stopColor="#f0a51e" /></linearGradient><clipPath id="g294"><path d={`M0 ${GY}H610C626 700 640 800 690 850C740 884 980 890 1040 862C1084 830 1096 720 1108 640H${W}V${H}H0Z`} /></clipPath></defs>
        <rect width={W} height={GY + 20} fill="url(#k294)" />
        {[[0.1, 150, 1.1], [0.5, 90, 0.75], [0.8, 220, 0.9]].map(([x0, y, s], i) => <path key={i} transform={`translate(${((x0 + t0) % 1) * 2500 - 300} ${y}) scale(${s})`} d="M-140 26H150C186 26 184 -14 148 -16C140 -56 82 -64 62 -36C42 -78 -32 -76 -42 -28C-90 -44 -116 -16 -110 2C-150 0 -160 26 -140 26Z" fill="#fff" opacity={0.85} />)}
        <path d="M0 560C240 500 480 520 700 548S1300 500 1920 556V660H0Z" fill="#a5d6a0" /><path d="M0 600C300 560 700 590 1000 596S1600 560 1920 592V660H0Z" fill="#82c283" />{Array.from({length: 17}, (_, i) => <path key={i} d={`M${i * 116} 648L${200 + i * 92} 590`} stroke="#6db073" strokeWidth={7} />)}
        {Array.from({length: 9}, (_, i) => { const x = 60 + i * 222, w = wave(t0, 1, i * 0.13) * 3; return <g key={i} transform={`translate(${x} 592) scale(${0.8 + (i % 3) * 0.2})`}><rect x={-5} y={-30} width={10} height={36} fill="#7a5a3a" /><ellipse cx={w} cy={-64} rx={34} ry={46} fill={i % 2 ? '#4f9f6a' : '#5fae72'} /><ellipse cx={w - 9} cy={-76} rx={16} ry={22} fill="#8fd08a" /></g>; })}
        {/* dinding belakang parit */}
        <path d={TR} fill="#4f3521" /><path d="M640 640C660 700 676 780 716 822C760 850 960 856 1012 832C1050 800 1062 710 1074 640Z" fill="#5f4129" />
        {/* lapisan tanah */}
        <g clipPath="url(#g294)">{LAY.map((l, i) => <path key={i} d={`M-10 ${GY + l.y}C300 ${GY + l.y - (i ? 16 : 0)} 600 ${GY + l.y + (i ? 18 : 0)} 960 ${GY + l.y}S1600 ${GY + l.y - (i ? 20 : 0)} 1940 ${GY + l.y}V1100H-10Z`} fill={l.c} />)}{ST.map((s, i) => <g key={i} transform={`translate(${s.x} ${s.y})`}><path d={rock(s.r, s.s)} fill={['#d8c4a0', '#7f5a37', '#e7d9bd'][s.c]} opacity={0.75} /></g>)}
          {[80, 230, 380, 520, 1180, 1330, 1500, 1680, 1840].map((x, i) => <path key={x} d={`M${x} ${GY}C${x - 6} ${GY + 40} ${x + 10} ${GY + 70} ${x} ${GY + 120}M${x} ${GY + 34}C${x - 24} ${GY + 50} ${x - 30} ${GY + 66} ${x - 36} ${GY + 90}M${x + 3} ${GY + 50}C${x + 24} ${GY + 62} ${x + 30} ${GY + 80} ${x + 34} ${GY + 100}`} stroke="#e8d3a8" strokeWidth={4 + (i % 2)} fill="none" opacity={0.6} />)}</g>
        <path d={`M-10 ${GY}H612M1106 ${GY}H1930`} stroke="#5aa84f" strokeWidth={24} strokeLinecap="round" /><path d={`M-10 ${GY - 7}H606M1112 ${GY - 7}H1930`} stroke="#8fd06a" strokeWidth={9} strokeLinecap="round" />
        {/* air bertakung di dasar parit */}
        <path d={`M700 850C760 ${836 + wave(t0, 2) * 3} 940 ${838 - wave(t0, 2) * 3} 1036 852C1000 878 750 880 700 850Z`} fill="#6cc3d6" /><path d={`M770 ${848 + wave(t0, 2, 0.2) * 2}h70M900 ${852 - wave(t0, 2) * 2}h60`} stroke="#e4fbff" strokeWidth={4} strokeLinecap="round" />
        {/* longgokan */}
        <g transform={`translate(400 ${GY + 4}) scale(${0.94 + sc * 0.06} ${sc})`}><path d="M-232 0C-180 -40 -90 -118 0 -122C90 -118 180 -40 232 0Z" fill="#5f3f28" />{PIL.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={p.r} fill={EC[p.c]} />)}</g>
        {/* tanah tertumpah */}
        {FAL.map((f, i) => { const q = (t - 0.665 - f.d * 0.11) / 0.055; if (q < 0 || q > 1) return null; const x0 = bx + 6 + f.dx * 80, y0 = by + 110; return <path key={i} transform={`translate(${x0 - (x0 - 400 - f.dx * 190) * q * 0.5} ${y0 + (GY - 80 - y0) * q * q}) rotate(${f.a + q * 200})`} d={rock(f.r * Math.min(1, (1 - q) * 6), i)} fill={EC[f.c]} />; })}
        {/* jentera */}
        <g transform={`translate(0 ${shake})`}>
          <rect x={1240} y={560} width={460} height={84} rx={42} fill="#262c31" /><rect x={1254} y={574} width={432} height={56} rx={28} fill="#454e55" />{Array.from({length: 23}, (_, i) => <rect key={i} x={1262 + i * 19} y={556} width={11} height={10} rx={3} fill="#454e55" />)}{[1290, 1370, 1450, 1530, 1610, 1656].map((x, i) => <circle key={x} cx={i === 5 ? 1650 : x} cy={602} r={i === 0 || i === 5 ? 25 : 17} fill="#8a959c" stroke="#262c31" strokeWidth={6} />)}
          <rect x={1420} y={522} width={130} height={40} fill="#2c3338" />
          <path d="M1262 528V470H1470V372H1700C1730 372 1742 392 1742 420V528Z" fill="url(#y294)" /><path d="M1600 392H1700C1716 392 1722 402 1722 418V508H1600Z" fill="#d98c12" />{[1622, 1648, 1674, 1700].map((x) => <path key={x} d={`M${x} 412V490`} stroke="#8a560a" strokeWidth={9} strokeLinecap="round" />)}<path d="M1270 514H1740" stroke="#c77f10" strokeWidth={9} />
          <path d="M1372 480V300C1372 280 1384 268 1404 268H1532V480Z" fill="#2c3338" /><path d="M1390 464V306C1390 294 1398 286 1410 286H1452V464Z" fill="#a9e0ea" /><path d="M1466 464V286H1516V464Z" fill="#84c6d6" /><path d="M1404 440L1430 300" stroke="#fff" strokeWidth={10} opacity={0.7} strokeLinecap="round" /><path d="M1360 272C1362 254 1376 250 1390 250H1544V272Z" fill="#ffd84f" /><path d="M1640 372V324C1640 312 1654 312 1660 304" stroke="#2c3338" strokeWidth={17} fill="none" /><rect x={1430} y={230} width={34} height={20} rx={7} fill={wave(t0, 10) > 0 ? '#ff8a2c' : '#c75a14'} />
          {[0, 1, 2, 3].map((i) => { const q = (t0 * 5 + i / 4) % 1; return <circle key={i} cx={1664 + q * 60} cy={296 - q * 130} r={(8 + q * 26) * Math.min(1, (1 - q) * 4)} fill="#fff" opacity={0.6} />; })}
          {/* lengan: silinder boom, boom, silinder stick, stick, baldi */}
          {cyl(1300, 500, c1x, c1y, 0.55)}
          <g transform={`rotate(${ba} ${bx} ${by}) translate(${bx} ${by})`}>{fill > 0.02 && <g>{LMP.map((l, i) => <circle key={i} cx={-40 + l.u * 92 + (1 - l.v) * 8} cy={24 + l.v * 118} r={l.r * Math.min(1, fill * 1.4)} fill={EC[l.c]} opacity={l.u * 0.8 < fill ? 1 : 0} />)}<path d="M34 12C62 40 80 100 78 150L20 150L0 20Z" fill={EC[1]} opacity={fill > 0.85 ? 1 : 0} /></g>}<path d={BK} fill="#39434a" /><path d="M-20 4C-88 28 -106 108 -50 144" stroke="#7f8d96" strokeWidth={9} fill="none" strokeLinecap="round" />{[0, 1, 2].map((i) => <path key={i} d={`M${38 + i * 14} ${168 - i * 5}l${22} ${8}l-8 -20Z`} fill="#dfe6ea" />)}</g>
          <g transform={`translate(${ex} ${ey}) rotate(${s2.a})`}><path d={`M-78 -20L-40 -34H70L${s2.l} -17V17L60 32H-40Z`} fill="#f0a51e" stroke="#b87410" strokeWidth={4} strokeLinejoin="round" /><path d={`M-30 -22H66L${s2.l - 20} -9`} stroke="#ffe58a" strokeWidth={7} fill="none" strokeLinecap="round" /></g>
          <g transform={`translate(${PV.x} ${PV.y}) rotate(${s1})`}><path d={`M-24 0C-24 -30 0 -34 20 -30C120 20 200 58 270 54C350 48 440 10 ${L1} -22C${L1 + 26} -20 ${L1 + 28} 18 ${L1} 24C440 66 350 108 262 106C170 104 80 60 0 30C-18 26 -24 14 -24 0Z`} fill="url(#y294)" stroke="#b87410" strokeWidth={4} /><path d={`M30 -12C130 34 200 72 270 70C350 64 440 28 ${L1 - 14} -4`} stroke="#fff0a8" strokeWidth={8} fill="none" strokeLinecap="round" /></g>
          {cyl(c2x, c2y, b2[0], b2[1], 0.55)}
          {[[PV.x, PV.y, 21], [ex, ey, 19], [bx, by, 16]].map(([x, y, r], i) => <g key={i}><circle cx={x} cy={y} r={r} fill="#2c3338" /><circle cx={x} cy={y} r={r * 0.45} fill="#dfe6ea" /></g>)}
        </g>
        {/* bibir tanah hadapan baldi di dalam parit */}
        {t > 0.13 && t < 0.42 && Array.from({length: 9}, (_, i) => <circle key={i} cx={bx + 70 + i * 13} cy={by + 142 - ((i * 7) % 5) * 9} r={(13 + ((i * 5) % 9)) * Math.min(1, (t - 0.13) * 14, (0.42 - t) * 14)} fill={EC[i % 3]} />)}
        <path d="M690 852C740 886 980 892 1040 864" stroke="#4f3521" strokeWidth={13} fill="none" strokeLinecap="round" />
        {Array.from({length: 60}, (_, i) => { const x = i * 33 + ((i * 17) % 13), s = wave(t0, 2, -x / 1500) * 5, h = 16 + ((i * 29) % 20); return (x < 600 || x > 1116) && <path key={i} d={`M${x} ${GY - 2}q-2 ${-h * 0.6} ${-7 + s} ${-h}M${x + 6} ${GY - 2}q1 ${-h * 0.7} ${4 + s} ${-h * 1.2}`} stroke="#4f9a45" strokeWidth={5} fill="none" strokeLinecap="round" />; })}
      </svg>
    </AbsoluteFill>
  );
};
