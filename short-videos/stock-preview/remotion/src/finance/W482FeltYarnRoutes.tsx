import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Tekstil felt: benua felt dijahit atas alas, benang bulu menghubungkan pin; pin tercabut, benang kendur lalu tegang semula. */
const ez = (x: number) => { const c = Math.min(1, Math.max(0, x)); return c * c * (3 - 2 * c); };
const CT: {d: string; c: [string, string]}[] = [
  {d: 'M560 250C610 190 760 170 850 200C930 220 900 290 840 300C850 350 790 370 770 420C740 470 700 430 690 390C640 380 560 330 560 250Z', c: ['#d99a2b', '#b3771a']},
  {d: 'M770 520C830 490 910 540 900 610C890 690 850 720 830 800C800 850 770 790 770 720C740 660 730 560 770 520Z', c: ['#7f9a6b', '#5d774b']},
  {d: 'M1060 230C1110 180 1210 190 1230 240C1260 290 1200 330 1140 330C1090 340 1030 290 1060 230Z', c: ['#8d4a6b', '#6a3150']},
  {d: 'M1070 400C1140 360 1260 380 1280 450C1300 530 1240 560 1230 640C1210 730 1150 740 1140 660C1120 590 1040 560 1040 490C1040 450 1050 420 1070 400Z', c: ['#cf6b4a', '#a54a2e']},
  {d: 'M1300 250C1400 180 1640 170 1740 240C1810 300 1750 380 1680 390C1660 460 1600 500 1560 450C1500 440 1480 500 1440 480C1420 420 1340 420 1310 360C1290 320 1270 280 1300 250Z', c: ['#5f93a0', '#3f6f7c']},
  {d: 'M1600 660C1660 610 1770 630 1780 700C1780 770 1700 790 1640 770C1590 760 1560 700 1600 660Z', c: ['#d99a2b', '#b3771a']}];
const PIN = [[700, 290], [830, 620], [1140, 260], [1160, 480], [1420, 320], [1640, 300], [1690, 700]];
const RT: [number, number, string][] = [[0, 2, '#c23b3b'], [2, 4, '#f4e8d4'], [4, 5, '#c23b3b'], [5, 6, '#f4e8d4'], [3, 6, '#e8b04a'], [1, 3, '#f4e8d4'], [0, 1, '#e8b04a'], [2, 3, '#c23b3b']];
const FZ = (() => { const r = mulberry32(8); return Array.from({length: 420}, () => [r() * W, r() * H, r() * 6.28, 8 + r() * 22, r()]); })();
export const W482FeltYarnRoutes: React.FC = () => {
  const t = useT(), PO = PIN.map((_, i) => { const a = [0.1, 0.62, 0.34, 0.5, 0.18, 0.7, 0.42][i]; const u = ez((t - a) / 0.05) - ez((t - a - 0.2) / 0.05); return i === 2 || i === 4 || i === 6 ? u : 0; });
  const land = PIN.map((_, i) => { const a = [0.1, 0.62, 0.34, 0.5, 0.18, 0.7, 0.42][i] + 0.25; return i % 2 === 0 && i ? Math.exp(-(((t - a) / 0.02) ** 2)) : 0; });
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="b" cx="0.6" cy="0.45" r="0.85"><stop offset="0" stopColor="#40566b" /><stop offset="1" stopColor="#24333f" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#b)" />{FZ.map(([x, y, a, l, p], i) => <path key={i} d={`M${x} ${y}q${Math.cos(a) * l * 0.5 + 4} ${Math.sin(a) * l * 0.5} ${Math.cos(a) * l} ${Math.sin(a) * l}`} stroke={p > 0.5 ? '#6f8799' : '#1c2832'} strokeWidth={2.4} fill="none" opacity={0.45} strokeLinecap="round" />)}
      <path d="M60 70H1860V1010H60Z" fill="none" stroke="#e8d9bd" strokeWidth={7} strokeDasharray="30 18" strokeLinecap="round" opacity={0.75} />
      {CT.map((q, i) => <g key={i} transform={`rotate(${wave(t, 1, i * 0.17) * 0.35} 1200 500)`}><path d={q.d} fill="#10181f" opacity={0.45} transform="translate(10 15)" /><path d={q.d} fill={q.c[1]} transform="translate(3 6)" /><path d={q.d} fill={q.c[0]} /><path d={q.d} fill="none" stroke={q.c[1]} strokeWidth={9} opacity={0.35} strokeDasharray="4 7" /><path d={q.d} fill="none" stroke="#fff3dc" strokeWidth={6} strokeDasharray="20 13" strokeLinecap="round" transform={(() => { const m = q.d.match(/-?\d+/g)!.map(Number), xs = m.filter((_, k) => k % 2 === 0), ys = m.filter((_, k) => k % 2), cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...ys) + Math.max(...ys)) / 2; return `translate(${cx * 0.1} ${cy * 0.1}) scale(0.9)`; })()} opacity={0.85} /></g>)}
      {/* benang */}
      {RT.map(([a, b, c], i) => { const la = PO[a], lb = PO[b], sl = Math.max(la, lb), A = [PIN[a][0] + la * 30, PIN[a][1] - la * 66], B = [PIN[b][0] + lb * 30, PIN[b][1] - lb * 66], L = Math.hypot(A[0] - B[0], A[1] - B[1]), mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2 + 26 + sl * L * 0.42 + wave(t, 3, i * 0.2) * (1 + 7 * sl), k = sl * 60 * (i % 2 ? 1 : -1), d = `M${A}C${A[0] + (mx - A[0]) * 0.6 + k} ${my + 14} ${B[0] + (mx - B[0]) * 0.6 + k} ${my + 14} ${B}`; return <g key={i} fill="none" strokeLinecap="round"><path d={d} stroke="#10181f" strokeWidth={13} opacity={0.4} transform={`translate(${6 + sl * 8} ${12 + sl * 14})`} /><path d={d} stroke={c} strokeWidth={13} /><path d={d} stroke="#3a2420" strokeWidth={13} strokeDasharray="2.5 11" opacity={0.32} /><path d={d} stroke="#fff" strokeWidth={4} strokeDasharray="7 6.5" opacity={0.42} transform="translate(-1 -3)" /></g>; })}
      {/* pin */}
      {PIN.map(([x, y], i) => { const l = PO[i], px = x + l * 30, py = y - l * 66; return <g key={i}><circle cx={x} cy={y} r={7} fill="#10181f" opacity={0.75} /><ellipse cx={x + 16 + l * 40} cy={y + 14 + l * 26} rx={24} ry={11} fill="#10181f" opacity={0.42 - 0.18 * l} /><g transform={`translate(${px} ${py}) rotate(${l * 24})`}><path d="M0 0L9 -46" stroke="#cfd8df" strokeWidth={6} strokeLinecap="round" /><circle cx={12} cy={-62} r={26} fill={['#c23b3b', '#e8b04a', '#c23b3b', '#f4e8d4', '#c23b3b', '#e8b04a', '#c23b3b'][i]} /><path d="M-8 -52A24 24 0 0 0 34 -48A26 26 0 0 1 -8 -52Z" fill="#000" opacity={0.25} /><circle cx={4} cy={-71} r={7} fill="#fff" opacity={0.75} /></g>{land[i] > 0.05 && <circle cx={x} cy={y} r={26 + 40 * (1 - land[i])} fill="none" stroke="#fff3dc" strokeWidth={7} strokeDasharray="13 11" opacity={land[i]} />}</g>; })}
      {/* gulungan benang */}
      <g transform={`translate(270 790) rotate(${wave(t, 1) * 14})`}><ellipse cx={22} cy={40} rx={170} ry={150} fill="#10181f" opacity={0.4} /><circle r={150} fill="#c23b3b" />{[-60, -20, 20, 62, 100].map((a, i) => Array.from({length: 5}, (_, k) => <path key={`${i}${k}`} transform={`rotate(${a + i * 7})`} d={`M-140 ${-54 + k * 26}Q0 ${-104 + k * 34} 140 ${-54 + k * 26}`} stroke={['#d65552', '#a92f32', '#e0706a', '#b23436', '#cc4744'][(i + k) % 5]} strokeWidth={14} fill="none" strokeLinecap="round" />))}<path d="M-96 -72A120 120 0 0 1 -20 -118" stroke="#ffb7ae" strokeWidth={10} strokeLinecap="round" fill="none" opacity={0.7} /></g><path d={`M390 880C470 960 ${520 + wave(t, 1) * 24} 940 600 900S760 940 ${830 + wave(t, 2) * 10} 960`} stroke="#10181f" strokeWidth={13} opacity={0.4} fill="none" transform="translate(6 12)" strokeLinecap="round" /><path d={`M390 880C470 960 ${520 + wave(t, 1) * 24} 940 600 900S760 940 ${830 + wave(t, 2) * 10} 960`} stroke="#c23b3b" strokeWidth={13} fill="none" strokeLinecap="round" />
    </svg></AbsoluteFill>
  );
};
