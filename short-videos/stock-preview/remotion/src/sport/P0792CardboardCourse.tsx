import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {fr, G, mix, seq, sm, Sv} from './P0601StartCorral';

const r = mulberry32(1231), FL = seq(260, () => [r() * W, r() * H, r() * 180, 4 + r() * 14, r()]);
/** Diorama kadbod laluan: awan, pokok dan gerbang bergerak pada batang tarik. */
export const P0792CardboardCourse: React.FC = () => {
  const t = useT();
  // kepingan kadbod: sisi tebal beralun + muka
  const Cb = ({d, c = '#cf9f6c', th = 9, line}: {d: string; c?: string; th?: number; line?: string}) => <g><path d={d} fill="#3a2314" opacity={0.28} transform={`translate(${th * 1.7} ${th * 2})`} /><path d={d} fill="#8a5f3a" transform={`translate(${th * 0.75} ${th * 0.75})`} /><path d={d} fill="none" stroke="#e9c79a" strokeWidth={3} strokeDasharray="3 5" transform={`translate(${th * 0.5} ${th * 0.5})`} opacity={0.8} /><path d={d} fill={c} /><path d={d} fill="url(#co)" opacity={c === '#cf9f6c' || c === '#b98656' || c === '#dcb384' ? 0.9 : 0.35} /><path d={d} fill="none" stroke="#fff" strokeWidth={2} opacity={0.35} />{line && <path d={line} stroke="#7a4f2c" strokeWidth={4} fill="none" strokeDasharray="13 9" opacity={0.75} />}</g>;
  const stick = (x: number, y0: number, y1: number) => <g><path d={`M${x + 9} ${y0}V${y1}`} stroke="#3a2314" strokeWidth={15} opacity={0.22} /><path d={`M${x} ${y0}V${y1}`} stroke="#e6c08c" strokeWidth={15} /><path d={`M${x + 4} ${y0}V${y1}`} stroke="#b98656" strokeWidth={5} /></g>;
  const cloud = 'M-130 40Q-176 30 -160 -8Q-140 -40 -98 -26Q-78 -84 -10 -66Q50 -88 72 -28Q130 -40 146 4Q150 40 110 42Z', hill = (y: number, a: number, p: number) => sm(seq(9, (i) => [i * 200 + 120, y - a * Math.sin(i * 1.1 + p)])) + `L1760 1010H120Z`, tree = (s: number) => `M${-9 * s} 90V30H${-62 * s}L${-34 * s} -16H${-50 * s}L${-20 * s} -66H${-34 * s}L0 -128L${34 * s} -66H${20 * s}L${50 * s} -16H${34 * s}L${62 * s} 30H${9 * s}V90Z`;
  return (
    <Sv bg="#e9d3b5">
      <defs><pattern id="co" width={15} height={15} patternUnits="userSpaceOnUse"><rect width={15} height={15} fill="#fff" opacity={0} /><rect width={5} height={15} fill="#7a4f2c" opacity={0.11} /><rect x={9} width={3} height={15} fill="#fff" opacity={0.13} /></pattern><G id="bg" s={[[0, '#f6e6cd'], [0.75, '#ecd2ae'], [1, '#d9b688']]} /><G id="tb" s={[[0, '#b98d5f'], [1, '#8f653d']]} /><G id="lt" r a={[0.3, 0.1, 0.95]} s={[[0, '#fff6e0', 0.45], [0.5, '#fff', 0], [1, '#3a2314', 0.34]]} /></defs>
      <rect width={W} height={H} fill="url(#bg)" /><rect y={930} width={W} height={150} fill="url(#tb)" /><path d={`M0 930H${W}`} stroke="#e6c08c" strokeWidth={4} />
      {/* kotak: dinding belakang */}
      <Cb d="M150 90H1770V960H150Z" c="#dcb384" th={15} /><Cb d="M190 130H1730V940H190Z" c="#c9e3ea" th={0} />
      {/* matahari berputar atas paku */}
      <g transform={`translate(1430 300) rotate(${360 * t / 1 * 1})`}><Cb d={seq(24, (i) => { const a = (i / 24) * TAU, d = i % 2 ? 84 : 128; return `${i ? 'L' : 'M'}${(Math.cos(a) * d).toFixed(1)} ${(Math.sin(a) * d).toFixed(1)}`; }).join('') + 'Z'} c="#f2b84a" /><circle r={60} fill="#fff3d0" /><circle r={12} fill="#a8722f" /><circle cx={-3} cy={-3} r={5} fill="#f6e0b0" /></g>
      {[[480, 290, 0], [1010, 230, 0.4], [1215, 380, 0.7]].map(([x, y, p], i) => { const d = 34 * wave(t, 1, p), v = 9 * wave(t, 2, p); return <g key={i}><path d={`M${x + d} 130V${y + v - 40}`} stroke="#8f653d" strokeWidth={4} /><g transform={`translate(${x + d} ${y + v}) scale(${1.05 - i * 0.1}) rotate(${2 * wave(t, 1, p + 0.2)})`}><Cb d={cloud} c="#fffaf0" /></g></g>; })}
      <g transform={`translate(${12 * wave(t, 1)} 0)`}><Cb d="M190 760L430 480L560 600L760 400L940 620L1120 500L1440 760V950H190Z" c="#b98656" line="M240 780L430 540L560 650L760 462L935 674L1120 556L1380 770" /><path d="M760 400L706 466L748 490L772 462L806 494L826 482ZM430 480L388 530L420 546L440 522L470 544L486 534Z" fill="#fffaf0" /></g>
      <g transform={`translate(${-14 * wave(t, 1, 0.15)} 0)`}><Cb d={hill(750, 50, 0.4)} /></g>
      {/* pokok tarik turun naik */}
      {[[330, 760, 1.1, 0], [520, 730, 0.85, 0.3], [1260, 720, 0.9, 0.5], [1600, 750, 1.15, 0.75]].map(([x, y, s, p], i) => { const d = 24 * wave(t, 2, p); return <g key={i}>{stick(x, y + d + 60, 1000)}<g transform={`translate(${x} ${y + d}) scale(${s}) rotate(${3 * wave(t, 2, p + 0.2)})`}><Cb d={tree(1)} c={i % 2 ? '#5f9f78' : '#3f8467'} /></g></g>; })}
      <g transform={`translate(${16 * wave(t, 1, 0.3)} 0)`}><Cb d={hill(850, 40, 2.2)} c="#dcb384" line={sm(seq(9, (i) => [i * 200 + 120, 884 - 40 * Math.sin(i * 1.1 + 2.2)]))} /></g>
      {/* gerbang penamat merah */}
      {(() => { const d = 14 * wave(t, 2, 0.1); return <g transform={`translate(930 ${840 + d})`}>{stick(-150, 60, 200)}{stick(150, 60, 200)}<Cb d="M-210 90V-190Q-210 -240 -160 -240H160Q210 -240 210 -190V90H130V-150H-130V90Z" c="#d9442f" th={12} />{seq(15, (i) => seq(2, (j) => <path key={`${i}${j}`} d={`M${-128 + i * 17} ${-222 + j * 17}h17v17h-17Z`} fill={(i + j) % 2 ? '#fffaf0' : '#3a2a22'} />))}{seq(7, (i) => <path key={i} d={`M${-112 + i * 32} -150h28l-14 ${34 + 4 * wave(t, 4, i * 0.13)}Z`} fill={i % 2 ? '#fffaf0' : '#f2b84a'} stroke="#8f653d" strokeWidth={2} />)}</g>; })()}
      {/* jalan kadbod depan + kasut luncur pada alur */}
      <Cb d="M150 900H1770V1000H150Z" c="#b98656" th={14} />{seq(14, (i) => { const x = 170 + fr(i / 14 + t * 2) * 1560; return <path key={i} d={`M${x} 944h62v12h-62Z`} fill="#fffaf0" opacity={Math.min(1, (x - 160) / 40, (1710 - x) / 40)} />; })}
      <clipPath id="bx"><rect x={165} y={100} width={1590} height={980} /></clipPath><g clipPath="url(#bx)">{seq(3, (i) => { const u = fr(t + i / 3), x = -60 + u * 2040, j = 11 * Math.abs(wave(t, 9, i * 0.3)), o = 1; return <g key={i} opacity={o}><g transform={`translate(${x} ${888 - j}) rotate(${4 * wave(t, 9, i * 0.3)})`}><Cb d="M-84 34V-50Q-60 -74 -34 -44Q-4 -30 22 -58Q56 -6 104 6Q116 16 112 34Z" c={['#d9442f', '#fffaf0', '#f2b84a'][i]} th={7} /><path d="M-90 30H116V50Q112 56 100 56H-78Q-90 54 -90 44Z" fill="#fffaf0" stroke="#8f653d" strokeWidth={3} /><path d="M10 -40l22 20M32 -22l22 16M-64 -14h34" stroke={i === 1 ? '#d9442f' : '#fffaf0'} strokeWidth={8} strokeLinecap="round" /></g></g>; })}</g>
      <path d="M0 0H150V1080H0ZM1770 0H1920V1080H1770Z" fill="#e9cda4" opacity={0} />
      {FL.map(([x, y, a, l, p], i) => <path key={i} d={`M${x} ${y}l${Math.cos(a) * l} ${Math.sin(a) * l}`} stroke={p > 0.5 ? '#fff' : '#6b4526'} strokeWidth={1.6} opacity={0.22} />)}<rect width={W} height={H} fill="url(#lt)" />{mix('#000000', '#000000', 0) === '' ? <path d="M0 0" /> : null}
    </Sv>
  );
};
