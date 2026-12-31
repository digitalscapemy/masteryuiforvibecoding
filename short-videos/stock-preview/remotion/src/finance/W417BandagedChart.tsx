import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Pelekat die-cut: garis carta patah dibalut plaster, kemudian sembuh dan naik. */
const S = (x: number) => 1 / (1 + Math.exp(-x));
const Stk: React.FC<{children: (o: boolean) => React.ReactNode}> = ({children}) => <g><g transform="translate(10 16)" opacity={0.16} style={{filter: 'none'}}>{children(true)}</g>{children(true)}{children(false)}</g>;
const Aid: React.FC<{o: boolean}> = ({o}) => o ? <rect x={-206} y={-78} width={412} height={156} rx={78} fill="#fff" stroke="#fff" strokeWidth={34} /> : (
  <g><rect x={-200} y={-72} width={400} height={144} rx={72} fill="#f3b98c" /><path d="M-128 72H128A72 72 0 0 0 200 0C196 40 160 50 128 50H-128C-160 50 -196 40 -200 0A72 72 0 0 0 -128 72Z" fill="#d98f60" opacity={0.7} /><rect x={-70} y={-72} width={140} height={144} fill="#fbdcc0" />{Array.from({length: 9}, (_, i) => <circle key={i} cx={-38 + (i % 3) * 38} cy={-38 + Math.floor(i / 3) * 38} r={7} fill="#e0a479" />)}{[-1, 1].map((s) => [0, 1, 2, 3, 4, 5].map((i) => <circle key={`${s}${i}`} cx={s * (104 + (i % 3) * 26)} cy={i < 3 ? -20 : 20} r={5} fill="#d98f60" />))}<path d="M-150 -48C-130 -56 -100 -56 -84 -56" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.7} /></g>);
export const W417BandagedChart: React.FC = () => {
  const t = useT(), heal = S((t - 0.42) * 26) * (1 - S((t - 0.88) * 55)), aid = S((t - 0.16) * 60) * (1 - S((t - 0.9) * 70)), press = Math.exp(-(((t - 0.2) / 0.025) ** 2));
  const y = (a: number, b: number) => a + (b - a) * heal;
  const L = [[330, 420], [520, 340], [700, 470]], Rr = [[y(830, 800), y(700, 560)], [y(1010, 980), y(620, 440)], [y(1180, 1160), y(760, 500)], [y(1300, 1380), y(690, 270)]];
  const gap = (1 - heal) * 1, bp = [(L[2][0] + Rr[0][0]) / 2, (L[2][1] + Rr[0][1]) / 2], ang = Math.atan2(Rr[0][1] - L[2][1], Rr[0][0] - L[2][0]) * 57.3 - 45 * 0;
  const a = [Rr[3][0] - Rr[2][0], Rr[3][1] - Rr[2][1]], th = Math.atan2(a[1], a[0]) * 57.3;
  const jag = gap > 0.05 ? `L${L[2][0] + 20} ${L[2][1] + 60}` : '';
  const p1 = 'M' + L.map((q) => q.join(' ')).join('L') + jag, p2 = 'M' + (gap > 0.05 ? `${Rr[0][0] - 20} ${Rr[0][1] - 60}L` : `${L[2].join(' ')}L`) + Rr.map((q) => q.join(' ')).join('L');
  const col = `rgb(${Math.round(226 - 170 * heal)},${Math.round(72 + 104 * heal)},${Math.round(80 + 40 * heal)})`, dk = `rgb(${Math.round(160 - 130 * heal)},${Math.round(38 + 92 * heal)},${Math.round(54 + 30 * heal)})`;
  const head = (o: boolean) => <path transform={`translate(${Rr[3].join(' ')}) rotate(${th})`} d="M-20 -86L96 0L-20 86Z" fill={o ? '#fff' : col} stroke={o ? '#fff' : col} strokeWidth={o ? 58 : 24} strokeLinejoin="round" />;
  const beat = 1 + 0.05 * Math.max(0, wave(t, 5));
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d9d3fb" /><stop offset="1" stopColor="#b3a8ef" /></linearGradient><pattern id="g" width="80" height="80" patternUnits="userSpaceOnUse"><path d="M80 0H0V80" fill="none" stroke="#fff" strokeWidth={3} opacity={0.35} /></pattern></defs>
      <rect width={W} height={H} fill="url(#b)" /><rect width={W} height={H} fill="url(#g)" />
      <g transform={`rotate(${wave(t, 1) * 0.7} 860 520)`}>
        <Stk>{(o) => <g fill="none" strokeLinejoin="round" strokeLinecap="round"><path d={p1} stroke={o ? '#fff' : col} strokeWidth={o ? 96 : 60} /><path d={p2} stroke={o ? '#fff' : col} strokeWidth={o ? 96 : 60} />{head(o)}{!o && <><path d={p1} transform="translate(0 18)" stroke={dk} strokeWidth={12} opacity={0.5} /><path d={p2} transform="translate(0 18)" stroke={dk} strokeWidth={12} opacity={0.5} /><path d={p1} transform="translate(-4 -16)" stroke="#fff" strokeWidth={8} opacity={0.5} /><path d={p2} transform="translate(-4 -16)" stroke="#fff" strokeWidth={8} opacity={0.5} /></>}</g>}</Stk>
        {gap > 0.05 && aid < 0.6 && [[-46, -8], [30, 26], [6, -44]].map(([x, yy], i) => <path key={i} transform={`translate(${bp[0] + x} ${bp[1] + yy + wave(t, 2, i * 0.3) * 6}) rotate(${i * 50})`} d="M-14 10L0 -16L15 9Z" fill={col} stroke="#fff" strokeWidth={8} strokeLinejoin="round" />)}
        <g transform={`translate(${bp[0]} ${bp[1] - (1 - aid) * 420}) rotate(${ang * 0.5 + 24 + (1 - aid) * 60}) scale(${(1.06 - 0.05 * press) * Math.min(1, aid * 3 + 0.001)})`} opacity={Math.min(1, aid * 4)}><Stk>{(o) => <Aid o={o} />}</Stk></g>
        {press > 0.02 && Array.from({length: 8}, (_, i) => <path key={i} transform={`translate(${bp[0]} ${bp[1]}) rotate(${i * 45 + 20})`} d={`M${250 + (1 - press) * 40} 0h54`} stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={press} />)}
      </g>
      <g transform={`translate(1640 780) rotate(${8 + wave(t, 1, 0.3) * 3}) scale(${beat})`}><Stk>{(o) => <path d="M0 96C-150 6 -128 -104 -58 -104C-24 -104 -8 -84 0 -62C8 -84 24 -104 58 -104C128 -104 150 6 0 96Z" fill={o ? '#fff' : '#ff7d93'} stroke={o ? '#fff' : 'none'} strokeWidth={o ? 36 : 0} strokeLinejoin="round" />}</Stk><path d="M-80 -20C-88 -58 -66 -76 -48 -76" stroke="#fff" strokeWidth={12} strokeLinecap="round" fill="none" opacity={0.8} /></g>
      <g transform={`translate(1650 250) rotate(${wave(t, 1, 0.6) * 7})`}><Stk>{(o) => o ? <path d="M0 -92L24 -26L92 0L24 26L0 92L-24 26L-92 0L-24 -26Z" fill="#fff" stroke="#fff" strokeWidth={32} strokeLinejoin="round" /> : <path d="M0 -92L24 -26L92 0L24 26L0 92L-24 26L-92 0L-24 -26Z" fill="#ffcf4d" />}</Stk></g>
      <g transform={`translate(1240 890) rotate(${-10 + wave(t, 1, 0.8) * 3})`}><Stk>{(o) => <g stroke={o ? '#fff' : 'none'} strokeWidth={o ? 32 : 0} strokeLinejoin="round">{[[-84, 54, '#7fd1c8'], [-18, 92, '#4fb3a9'], [48, 138, '#2f8f88']].map(([x, h, c]) => <rect key={x as number} x={x as number} y={60 - (h as number) * (0.85 + 0.15 * heal)} width={48} height={(h as number) * (0.85 + 0.15 * heal)} rx={8} fill={o ? '#fff' : (c as string)} />)}</g>}</Stk></g>
    </svg></AbsoluteFill>
  );
};
