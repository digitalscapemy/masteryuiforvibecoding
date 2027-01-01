import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Miniatur berbingkai: tiga Kankrej tanduk sabit berjalan di kaki bukit pasir. */
const FLO = Array.from({length: 54}, (_, i) => i);
export const G0014KankrejDunes: React.FC = () => {
  const t = useT(), k = 5, S = 120, tr = (S / 0.62) * k, L = '#3b1f2b';
  const cow = (x: number, y: number, s: number, ph: number, body: string, dark: string) => {
    const b = wave(t, k * 2, ph) * 4, nd = wave(t, k, ph) * 2.5;
    const leg = (X: number, p: number, hind: boolean, f: boolean) => { const [dx, dy] = gait(t * k + p + ph, S, 40), fx = X + dx, fy = dy - 8, [kx, ky] = ik(X, -190 + b, fx, fy - 40, 88, 78, hind ? 1 : -1); return <g key={X + p}><path d={tube([X, -190 + b, kx, ky, fx, fy - 36, fx + 2, fy], hind ? [50, 24, 14, 15] : [38, 21, 13, 15])} fill={f ? dark : body} stroke={L} strokeWidth={4} /><path d={`M${fx - 15} ${fy + 8}l3 -18h26l8 18Z`} fill={L} /></g>; };
    return <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse cx={0} cy={6} rx={300} ry={20} fill="#b4523a" opacity={0.35} />
      {leg(140, 0.25, false, true)}{leg(-210, 0, true, true)}
      <g transform={`translate(0 ${b})`}><path d={tube([-280, -330, -320, -240, -312 + wave(t, 3, ph) * 20, -130, -320 + wave(t, 3, ph - 0.1) * 40, -50], [15, 9, 8, 18])} fill={dark} stroke={L} strokeWidth={4} />
        <path d={sm([-276, -340, -170, -364, -40, -350, 50, -366, 96, -440, 160, -440, 190, -376, 240, -380, 250, -300, 210, -190, 150, -130, 190, -70, 150, -100, 60, -130, -120, -134, -230, -150, -290, -230])} fill={body} stroke={L} strokeWidth={6} /><path d={sm([60, -360, 104, -432, 154, -432, 186, -370, 200, -260, 130, -180, 70, -260])} fill={dark} opacity={0.55} />
        <path d="M-120 -366C-130 -280 -120 -210 -96 -160L70 -156C60 -230 40 -300 46 -356Z" fill="#c2253f" stroke={L} strokeWidth={5} /><path d="M-106 -350C-114 -280 -106 -220 -84 -176L54 -172C46 -230 30 -290 34 -342Z" fill="none" stroke="#f7c64a" strokeWidth={6} />{[0, 1, 2].map((i) => [0, 1].map((j) => <path key={i + '' + j} transform={`translate(${-70 + i * 44} ${-310 + j * 74 + i * 2})`} d="M0 -16L12 0L0 16L-12 0Z" fill="#f7c64a" />))}{Array.from({length: 9}, (_, i) => <path key={i} d={`M${-94 + i * 20} -158v${22 + wave(t, 5, i * 0.1 + ph) * 3}`} stroke="#f7c64a" strokeWidth={7} strokeLinecap="round" />)}
        <g transform={`rotate(${nd} 210 -370)`}><path d={tube([262, -470, 220, -540, 232, -640, 300, -700], [22, 21, 16, 3])} fill="#5a4038" stroke={L} strokeWidth={5} /><path d={tube([296, -474, 372, -520, 400, -620, 360, -706], [22, 21, 16, 3])} fill="#7a5a4c" stroke={L} strokeWidth={5} /><path d="M232 -552l-22 4M236 -590l-22 0M380 -556l22 6M394 -596l20 2" stroke="#f7c64a" strokeWidth={7} />
          <path d={sm([206, -400, 240, -478, 300, -490, 340, -450, 372, -370, 396, -300, 370, -268, 320, -290, 276, -330, 230, -320])} fill={body} stroke={L} strokeWidth={6} /><path d={sm([354, -318, 388, -316, 394, -288, 368, -270, 340, -288])} fill={L} />
          <path d={sm([248, -450, 200, -440, 150, -390, 170, -370, 214, -388, 258, -416])} fill={body} stroke={L} strokeWidth={5} /><path d={sm([300, -424, 322, -438, 346, -422, 322, -412])} fill="#fff" stroke={L} strokeWidth={4} /><circle cx={326} cy={-424} r={8} fill={L} />
          <path d="M214 -330Q260 -290 300 -316" stroke="#c2253f" strokeWidth={14} fill="none" /><circle cx={262} cy={-292} r={16} fill="#f7c64a" stroke={L} strokeWidth={4} /><path d="M290 -478Q320 -440 330 -400" stroke="#f7c64a" strokeWidth={6} fill="none" strokeDasharray="4 12" strokeLinecap="round" /></g></g>
      {leg(176, 0.75, false, false)}{leg(-236, 0.5, true, false)}</g>;
  };
  const P = tr / 2;
  return (
    <AbsoluteFill style={{background: '#f6a5a0'}}><Svg>
      <defs><clipPath id="fr"><path d="M110 1000V330Q110 110 330 110H1590Q1810 110 1810 330V1000Z" /></clipPath></defs>
      <rect width={W} height={H} fill="#1f6f6b" />
      {FLO.map((i) => { const u = (i / 54 + t / 54 * 2) % 1, per = 2 * (1860 + 1020), d = u * per, x = d < 1860 ? 30 + d : d < 2880 ? 1890 : d < 4740 ? 1890 - (d - 2880) : 30, y = d < 1860 ? 30 : d < 2880 ? 30 + d - 1860 : d < 4740 ? 1050 : 1050 - (d - 4740); return <g key={i} transform={`translate(${x + (x < 40 ? 26 : x > 1880 ? -26 : 0)} ${y + (y < 40 ? 26 : y > 1040 ? -18 : 0)}) rotate(${u * 1440})`}>{i % 2 ? <path d="M0 -20C14 -8 14 8 0 20C-14 8 -14 -8 0 -20Z" fill="#8fd0a5" /> : [0, 72, 144, 216, 288].map((a) => <ellipse key={a} transform={`rotate(${a})`} cy={-13} rx={9} ry={12} fill="#f59ab0" />)}{i % 2 ? null : <circle r={7} fill="#f7c64a" />}</g>; })}
      <path d="M100 1010V330Q100 100 330 100H1590Q1820 100 1820 330V1010Z" fill="#f7c64a" />
      <g clipPath="url(#fr)">
        <rect width={W} height={H} fill="#f8b3a4" /><rect y={100} width={W} height={260} fill="#f7c9b0" /><circle cx={480} cy={320} r={96} fill="#f3573e" /><circle cx={480} cy={320} r={116} fill="none" stroke="#f7c64a" strokeWidth={6} strokeDasharray="6 18" strokeLinecap="round" transform={`rotate(${t * 60} 480 320)`} />
        {[0, 1, 2, 3].map((i) => <path key={i} transform={`translate(${((i / 4 + t) % 1) * 2300 - 200} ${190 + (i % 2) * 90})`} d="M-90 10C-110 -20 -60 -34 -44 -16C-36 -46 20 -46 26 -18C50 -34 84 -16 76 10" fill="none" stroke="#fff3da" strokeWidth={9} strokeLinecap="round" />)}
        {[[560, 110, '#e98b5b', 0.25, 760], [650, 80, '#dd6f45', 0.5, 640]].map(([y, a, c, s, per], m) => { const Q = (tr * +s) / Math.max(1, Math.round((tr * +s) / +per)), pts: number[] = []; for (let x = -Q; x < W + Q * 2; x += Q / 8) { const u = ((x / Q) % 1 + 1) % 1; pts.push(x, +y - +a * (u < 0.6 ? Math.sin(u / 0.6 * Math.PI / 2) ** 2 : Math.cos((u - 0.6) / 0.4 * Math.PI / 2) ** 2)); } return <g key={m} transform={`translate(${-((t * tr * +s) % Q)} 0)`}><path d={sm(pts, false) + `L${W + Q * 2} 1100L${-Q} 1100Z`} fill={c as string} />{[30, 60, 90].map((d) => <path key={d} d={sm(pts, false)} transform={`translate(0 ${d})`} stroke="#fff3da" strokeWidth={3} opacity={0.3} fill="none" />)}</g>; })}
        <rect y={700} width={W} height={400} fill="#eda257" />
        <g transform={`translate(${-((t * tr) % P)} 0)`}>{Array.from({length: Math.ceil(W / P) + 2}, (_, m) => <g key={m} transform={`translate(${m * P} 0)`}>{R(6, 9, (r, i) => { const x = r() * P, y = 740 + r() * 250; return <g key={i} transform={`translate(${x} ${y})`}>{i % 3 ? <path d="M-14 0q4 -20 -8 -34M0 0v-40M14 0q-4 -20 8 -34" stroke="#3f7f5a" strokeWidth={5} fill="none" strokeLinecap="round" /> : <path d="M-30 0q30 -16 60 0" stroke="#c9743c" strokeWidth={5} fill="none" />}</g>; })}</g>)}</g>
        {cow(1480, 850, 0.72, 0.35, '#b9aeb4', '#6f6672')}{cow(470, 860, 0.72, 0.7, '#d9cfcc', '#8a7f86')}{cow(960, 965, 1.04, 0, '#e9e2dc', '#857a84')}
      </g>
    </Svg></AbsoluteFill>
  );
};
