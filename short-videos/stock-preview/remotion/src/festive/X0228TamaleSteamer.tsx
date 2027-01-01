import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const fr = (v: number) => ((v % 1) + 1) % 1;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const rot = (a: number, x = 0, y = 0) => `rotate(${a.toFixed(2)} ${x} ${y})`;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;

/** tamale balut kulit jagung dalam pengukus | wap berombak, penutup terangkat | dapur Mexico berubin | depan | riso dua warna | kuning, terracotta, teal | atas */
export const X0228TamaleSteamer: React.FC = () => {
  const t = useT();
  const lid = 26 + 20 * Math.max(0, wave(t, 6)) + 12 * Math.max(0, wave(t, 10, 0.3)), la = 3 * wave(t, 5), cx = 960;
  const Tam = (x: number, y: number, a: number, i: number) => <g key={i} transform={tr(x, y + 4 * wave(t, 6, i / 7), 1, a)}><path d="M-52 190V-60Q-64 -120 -20 -150Q0 -186 22 -148Q64 -118 52 -60V190Z" fill="#ffd05a" /><path d="M-52 190V-60Q-64 -120 -20 -150L-6 190Z" fill="#f0a92e" /><path d="M-20 -150Q-46 -190 -70 -196Q-40 -210 -6 -168ZM20 -150Q40 -200 76 -200Q40 -222 4 -170Z" fill="#ffe59a" />{N(5).map((k) => <path key={k} d={`M${-36 + k * 19} 180Q${-40 + k * 20} 20 ${-22 + k * 12} -110`} stroke="#c9641f" strokeWidth={3} fill="none" opacity={0.7} />)}<path d="M-54 -10Q0 14 54 -10" stroke="#127475" strokeWidth={13} fill="none" /><path d="M0 2L-26 36M0 2L28 34" stroke="#127475" strokeWidth={9} strokeLinecap="round" /></g>;
  return <Sv bg="#f6e7cf"><defs><pattern id="dt" width={14} height={14} patternUnits="userSpaceOnUse"><circle cx={7} cy={7} r={3.2} fill="#d9502c" /></pattern><pattern id="dk" width={12} height={12} patternUnits="userSpaceOnUse"><circle cx={6} cy={6} r={2.6} fill="#0b4f54" /></pattern></defs>
    <rect y={560} width={W} height={360} fill="#ffc94f" />{N(13).map((i) => N(3).map((j) => <g key={`${i}${j}`} transform={tr(i * 156 + 20, 620 + j * 120)}><path d="M0 -56L56 0L0 56L-56 0Z" fill={(i + j) % 2 ? '#127475' : '#e2602f'} /><path d="M0 -30L30 0L0 30L-30 0Z" fill="#f6e7cf" /><circle r={11} fill={(i + j) % 2 ? '#e2602f' : '#127475'} /></g>))}
    <rect y={900} width={W} height={180} fill="#e2602f" /><rect y={900} width={W} height={180} fill="url(#dt)" opacity={0.4} /><path d="M0 900H1920" stroke="#0b4f54" strokeWidth={10} />
    {N(9).map((i) => { const k = fr(i / 9 + t * 2), x = cx + (i - 4) * 90 + 46 * Math.sin(TAU * (k * 1.5 + i * 0.3)), s = 30 + 110 * k; return <circle key={i} cx={x + (i - 4) * 50 * k} cy={430 - k * 420} r={s} fill={i % 2 ? '#a9d8cf' : '#d5ece2'} opacity={0.75 * Math.sin(k * Math.PI)} />; })}
    {[-250, -130, 0, 125, 248].map((x, i) => Tam(cx + x, 500 + Math.abs(x) * 0.08, x * 0.05, i))}{[-190, -62, 64, 190].map((x, i) => Tam(cx + x, 548, x * 0.04, i + 5))}
    <path d={`M${cx - 380} 570H${cx + 380}L${cx + 350} 900Q${cx + 340} 950 ${cx + 290} 950H${cx - 290}Q${cx - 340} 950 ${cx - 350} 900Z`} fill="#127475" /><path d={`M${cx + 120} 570H${cx + 380}L${cx + 350} 900Q${cx + 340} 950 ${cx + 290} 950H${cx + 80}Z`} fill="url(#dk)" opacity={0.8} /><path d={`M${cx - 330} 620L${cx - 312} 880`} stroke="#a9d8cf" strokeWidth={18} strokeLinecap="round" /><rect x={cx - 400} y={552} width={800} height={38} rx={19} fill="#0b4f54" />
    {[-1, 1].map((s) => <path key={s} d={`M${cx + s * 372} 660Q${cx + s * 480} 650 ${cx + s * 470} 720Q${cx + s * 460} 770 ${cx + s * 364} 760`} stroke="#0b4f54" strokeWidth={28} fill="none" />)}
    {[[-210, '#ffc94f'], [-70, '#f6e7cf'], [70, '#ffc94f'], [210, '#f6e7cf']].map(([x, c], i) => <g key={i} transform={tr(cx + +x, 765)}>{N(8).map((k) => <ellipse key={k} cy={-32} rx={12} ry={26} fill={String(c)} transform={rot(k * 45)} />)}<circle r={15} fill="#e2602f" /></g>)}
    <g transform={`translate(${cx} ${360 - lid * 1.6}) ${rot(la)}`}><path d="M-360 0Q-330 -170 0 -180Q330 -170 360 0Z" fill="#1b8f8c" /><path d="M60 -178Q330 -160 360 0H120Z" fill="url(#dk)" opacity={0.7} /><path d="M-290 -50Q-230 -130 -90 -146" stroke="#a9d8cf" strokeWidth={18} strokeLinecap="round" fill="none" /><rect x={-384} y={-16} width={768} height={34} rx={17} fill="#0b4f54" /><rect x={-22} y={-216} width={44} height={44} fill="#0b4f54" /><ellipse cy={-226} rx={62} ry={24} fill="#e2602f" /></g>
  </Sv>;
};
