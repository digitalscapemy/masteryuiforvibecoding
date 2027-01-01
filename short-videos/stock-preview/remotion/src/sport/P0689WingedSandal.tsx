import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {fr, seq, Sv} from './P0601StartCorral';

const T = '#d9743a', K = '#1d1410', r = mulberry32(481), CRK = seq(16, () => { let x = r() * W, y = r() * H; const a = r() * TAU; return 'M' + seq(6, () => { x += Math.cos(a + (r() - 0.5) * 2) * 34; y += Math.sin(a + (r() - 0.5) * 2) * 34; return `${x.toFixed(0)} ${y.toFixed(0)}`; }).join('L'); }), SP = seq(260, () => [r() * W, r() * H, 1 + r() * 3, r()]);
/** Sandal bersayap gaya tembikar hitam-terakota; jalur kunci Greek berjalan. */
export const P0689WingedSandal: React.FC = () => {
  const t = useT(), fw = 17 * wave(t, 4), Q = 96, key = (y: number, d: number) => <g transform={`translate(${-Q + fr(d * t * 3) * Q} ${y})`}>{seq(23, (i) => <path key={i} d={`M${i * Q} 62H${i * Q + 72}V12H${i * Q + 20}V40H${i * Q + 48}`} fill="none" stroke={K} strokeWidth={11} />)}</g>;
  const feather = (i: number, n: number, row: number) => { const a = -168 + i * (row ? 15 : 13) - fw * (1 - i / n) * (row ? 0.7 : 1), L = (row ? 190 : 330) - i * (row ? 12 : 24); return <g key={`${row}${i}`} transform={`rotate(${a})`}><path d={`M0 -17C${L * 0.4} -34 ${L * 0.85} -26 ${L} 0C${L * 0.85} 20 ${L * 0.4} 24 0 17Z`} fill={K} stroke={T} strokeWidth={5} /><path d={`M16 0H${L - 24}`} stroke={T} strokeWidth={4} />{seq(Math.floor(L / 34), (k) => <path key={k} d={`M${34 + k * 32} 0l-12 -14M${34 + k * 32} 0l-12 12`} stroke={T} strokeWidth={3} />)}</g>; };
  return (
    <Sv bg={T}>
      <defs><radialGradient id="v" cx={0.5} cy={0.5} r={0.75}><stop offset={0.35} stopColor="#f09a5c" stopOpacity={0.55} /><stop offset={1} stopColor="#8f3f18" stopOpacity={0.55} /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#v)" />{SP.map(([x, y, s, a], i) => <circle key={i} cx={x} cy={y} r={s} fill={a > 0.5 ? K : '#f7b47e'} opacity={0.2} />)}
      {[0, 1].map((k) => <g key={k}><rect y={k ? 966 : 0} width={W} height={114} fill={K} /><rect y={k ? 980 : 14} width={W} height={86} fill={T} /></g>)}{key(20, 1)}{key(986, -1)}
      {/* lidah api / palmette */}
      {seq(25, (i) => <g key={i}>{[130, 950].map((y, k) => <path key={k} d={`M${i * 80 - 18} ${y}Q${i * 80} ${y + (k ? -62 : 62)} ${i * 80 + 18} ${y}Z`} fill={K} />)}</g>)}
      <circle cx={960} cy={540} r={372} fill={K} opacity={0.1} /><circle cx={960} cy={540} r={372} fill="none" stroke={K} strokeWidth={8} /><circle cx={960} cy={540} r={352} fill="none" stroke={K} strokeWidth={3} />
      {seq(48, (i) => { const a = (i / 48) * TAU + (t * TAU) / 12; return <path key={i} d={`M0 -9Q17 -14 30 0Q17 9 0 9Z`} fill={K} transform={`translate(${960 + Math.cos(a) * 392} ${540 + Math.sin(a) * 392}) rotate(${(a * 180) / Math.PI + 62})`} />; })}
      <g transform={`translate(0 ${9 * wave(t, 4, 0.2)}) rotate(-8 960 600)`}>
        {/* tapak */}
        <path d="M650 708C720 726 820 704 930 712C1060 720 1190 738 1300 714C1330 706 1330 688 1306 684C1200 690 1090 676 960 676C850 676 740 690 664 678C640 676 632 700 650 708Z" fill={K} /><path d="M668 696C800 706 860 690 960 694C1080 700 1200 712 1298 698" stroke={T} strokeWidth={4} fill="none" strokeDasharray="14 8" />
        {/* jalinan tali sandal (kosong, tiada kaki) */}
        {[['M1230 690C1200 620 1120 600 1060 684'], ['M1160 692C1130 590 1040 560 980 680'], ['M1080 690C1050 560 930 520 860 680']].map(([d], i) => <g key={i}><path d={d} stroke={K} strokeWidth={34} fill="none" strokeLinecap="round" /><path d={d} stroke={T} strokeWidth={4} fill="none" strokeDasharray="10 9" /></g>)}
        <path d="M660 690C640 610 640 530 664 452C690 440 740 440 770 452C776 520 812 560 860 590C910 620 950 650 980 690" fill="none" stroke={K} strokeWidth={32} strokeLinejoin="round" /><path d="M660 690C640 610 640 530 664 452C690 440 740 440 770 452C776 520 812 560 860 590C910 620 950 650 980 690" fill="none" stroke={T} strokeWidth={4} strokeDasharray="10 9" />
        <path d="M648 560C700 580 770 570 830 560" stroke={K} strokeWidth={28} fill="none" strokeLinecap="round" /><circle cx={716} cy={452} r={24} fill={K} /><circle cx={716} cy={452} r={12} fill={T} />
        {/* sayap */}
        <g transform="translate(712 560)">{seq(8, (i) => feather(7 - i, 8, 0))}{seq(6, (i) => feather(5 - i, 6, 1))}<path d="M-34 0A38 38 0 1 1 42 0A38 38 0 1 1 -34 0Z" fill={K} stroke={T} strokeWidth={5} /><path d="M4 0m-20 0a20 20 0 1 1 20 20a13 13 0 1 1 0 -26" stroke={T} strokeWidth={5} fill="none" /></g>
      </g>
      {/* dahan zaitun tepi */}
      {[-1, 1].map((d) => <g key={d} transform={`translate(${960 + d * 690} 540) scale(${d} 1) rotate(${2.5 * wave(t, 2)})`}><path d="M0 290C-46 150 -46 -120 20 -290" stroke={K} strokeWidth={8} fill="none" />{seq(11, (i) => { const y = 240 - i * 50, x = -34 + Math.abs(i - 5) ** 2 * 1.6; return <g key={i}><path d="M0 0Q26 -30 74 -26Q52 10 0 0Z" fill={K} transform={`translate(${x} ${y}) rotate(${-20 + 4 * wave(t, 2, i * 0.1)})`} /><path d="M0 0Q-26 -30 -74 -26Q-52 10 0 0Z" fill={K} transform={`translate(${x} ${y + 14}) rotate(${20 - 4 * wave(t, 2, i * 0.1)})`} />{i % 3 === 1 && <ellipse cx={x + 26} cy={y + 20} rx={10} ry={14} fill={K} />}</g>; })}</g>)}
      {CRK.map((d, i) => <path key={i} d={d} stroke="#5c2c14" strokeWidth={2} fill="none" opacity={0.4} />)}
    </Sv>
  );
};
