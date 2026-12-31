import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Line art seni bina: pintu sektor banjir berputar menutup muara; ombak ribut tertahan di luar. */
const INK = '#23407c', BG = '#f8f1e2', LT = '#7f97c6';
const ez = (x: number) => { const c = Math.min(1, Math.max(0, x)); return c * c * (3 - 2 * c); };
const PX = [170, 560, 950, 1340, 1730], WL = 800;
export const W443SurgeBarrier: React.FC = () => {
  const t = useT(), cl = (i: number) => ez((t - 0.14 - i * 0.035) / 0.2) * (1 - ez((t - 0.76 - i * 0.03) / 0.13)), surge = ez((t - 0.24) / 0.25) * (1 - ez((t - 0.66) / 0.16));
  const sea = (y: number, a: number, k: number, s: number, x0: number, x1: number) => Array.from({length: 49}, (_, i) => { const x = x0 + ((x1 - x0) * i) / 48; return `${i ? 'L' : 'M'}${x.toFixed(0)} ${(y + a * Math.sin((x / 1920) * 6.2832 * k + 6.2832 * s * t) + a * 0.4 * Math.sin((x / 1920) * 6.2832 * (k * 2 + 1) - 6.2832 * (s + 1) * t)).toFixed(1)}`; }).join('');
  const back = WL - 190 * surge;
  const house = (x: number, i: number) => <g key={x}><path d={`M${x} ${WL - 60}V320C${x} 236 ${x + 40} 200 ${x + 75} 190C${x + 110} 200 ${x + 150} 236 ${x + 150} 320V${WL - 60}Z`} fill={BG} strokeWidth={5} /><path d={`M${x + 75} 190V${WL - 60}M${x + 26} 246C${x + 24} 300 ${x + 24} 340 ${x + 24} ${WL - 60}M${x + 124} 246C${x + 126} 300 ${x + 126} 340 ${x + 126} ${WL - 60}`} strokeWidth={2.4} stroke={LT} />{Array.from({length: 13}, (_, k) => <path key={k} d={`M${x} ${330 + k * 32}H${x + 150}`} strokeWidth={2} stroke={LT} />)}<path d={`M${x + 12} 280Q${x + 75} 232 ${x + 138} 280`} strokeWidth={3} /><rect x={x + 52} y={560} width={46} height={80} fill={BG} strokeWidth={3} /><path d={`M${x + 75} 560V640`} strokeWidth={2} /><circle cx={x + 75} cy={150} r={9 + 3 * Math.max(0, wave(t, 5, i * 0.2)) * surge} fill="#d9583c" strokeWidth={3} /><path d={`M${x + 75} 190V160`} strokeWidth={4} /></g>;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>{PX.slice(0, 4).map((x, i) => <clipPath key={i} id={`b${i}`}><rect x={x + 150} y={200} width={PX[i + 1] - x - 150} height={WL + 60 - 200} /></clipPath>)}</defs>
      <rect width={W} height={H} fill={BG} /><g fill="none" stroke={INK} strokeLinecap="round" strokeLinejoin="round">
        {/* langit ribut */}
        {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${120 + i * 320 + wave(t, 1, i * 0.17) * 36} ${80 + (i % 3) * 46}h${150 + (i % 2) * 80}q26 0 26 22t-26 22h-60`} strokeWidth={3} stroke={LT} opacity={0.35 + 0.65 * surge} />)}
        {Array.from({length: 44}, (_, i) => { const u = (t * 6 + i * 0.137) % 1, x = (i * 179) % 1920, y = u * 620 + 40; return <path key={i} d={`M${x - u * 70} ${y}l-6 34`} strokeWidth={2.4} stroke={LT} opacity={surge * Math.sin(Math.PI * u)} />; })}
        <path d="M0 470L120 452L260 470L420 440L560 462L760 448L980 466L1200 446L1420 468L1640 444L1920 462" strokeWidth={2.4} stroke={LT} />
      </g>
      {/* laut belakang (ribut) */}
      {[0, 1, 2, 3].map((j) => <path key={j} d={sea(back + j * 38, 8 + 22 * surge, 5 + j, j % 2 ? 2 : -2, 0, W) + (j ? '' : 'V900H0Z')} fill={j ? 'none' : '#dfe8f3'} stroke={INK} strokeWidth={j ? 2.4 : 5} strokeDasharray={j ? '60 24' : undefined} />)}
      {surge > 0.05 && Array.from({length: 26}, (_, i) => { const u = (t * 5 + i * 0.173) % 1, b = i % 4, x = PX[b] + 190 + ((i * 53) % 190), a = -1.57 + ((i % 5) - 2) * 0.22; return <circle key={i} cx={x + Math.cos(a) * 150 * u} cy={back + 10 + Math.sin(a) * 170 * u + 190 * u * u} r={7 * (1 - u) + 2} fill="none" stroke={INK} strokeWidth={3} opacity={surge * (1 - u)} />; })}
      {/* pintu sektor */}
      {PX.slice(0, 4).map((x, i) => { const w = PX[i + 1] - x - 150, k = cl(i), top = WL + 70 - 310 * k; return <g key={i} clipPath={`url(#b${i})`} stroke={INK} strokeLinecap="round"><path d={`M${x + 140} ${top}H${x + 160 + w}V${top + 330}H${x + 140}Z`} fill={BG} strokeWidth={5} /><path d={`M${x + 150} ${top + 20}H${x + 150 + w}`} strokeWidth={9} stroke="#d9583c" /><path d={Array.from({length: 8}, (_, q) => `M${x + 150 + (q / 7) * w} ${top + 30}V${top + 330}`).join('') + Array.from({length: 7}, (_, q) => `M${x + 150 + (q / 7) * w} ${top + 40}L${x + 150 + ((q + 1) / 7) * w} ${top + 160}L${x + 150 + (q / 7) * w} ${top + 280}`).join('')} strokeWidth={2.6} fill="none" stroke={LT} /><path d={[70, 130, 190, 250].map((q) => `M${x + 150} ${top + q}Q${x + 150 + w / 2} ${top + q + 26} ${x + 150 + w} ${top + q}`).join('')} strokeWidth={3} fill="none" /></g>; })}
      <g fill="none" stroke={INK} strokeLinecap="round" strokeLinejoin="round">
        {/* lengan putar */}
        {PX.map((x, i) => { const k = (cl(Math.min(3, i)) + cl(Math.max(0, i - 1))) / 2; return <g key={i}>{house(x, i)}<g transform={`translate(${x + 75} ${WL - 110}) rotate(${-90 * k})`}><circle r={52} fill={BG} strokeWidth={5} /><circle r={34} strokeWidth={3} /><path d="M0 -52V52M-52 0H52M-37 -37L37 37M37 -37L-37 37" strokeWidth={3} stroke={LT} /><circle r={11} fill="#d9583c" strokeWidth={4} /><path d="M0 -44V-20" strokeWidth={8} stroke="#d9583c" /></g><path d={`M${x - 14} ${WL - 60}H${x + 164}V${WL + 60}H${x - 14}Z`} fill={BG} strokeWidth={5} /><path d={`M${x - 14} ${WL - 20}H${x + 164}M${x - 14} ${WL + 20}H${x + 164}M${x + 30} ${WL - 60}v40M${x + 110} ${WL - 60}v40M${x + 70} ${WL - 20}v40M${x + 30} ${WL + 20}v40M${x + 110} ${WL + 20}v40`} strokeWidth={2.6} stroke={LT} /></g>; })}
        {/* jambatan */}
        <path d={`M0 720H${PX[0]}M0 736H${PX[0]}M${PX[4] + 150} 720H1920M${PX[4] + 150} 736H1920`} strokeWidth={4} />
      </g>
      {/* air tenang hadapan */}
      <path d={sea(WL + 62, 4, 6, 1, 0, W) + `V${H}H0Z`} fill="#eef2ee" stroke={INK} strokeWidth={5} />{[0, 1, 2, 3, 4].map((j) => <path key={j} d={sea(WL + 96 + j * 38, 4, 5 + j, j % 2 ? 1 : -1, 0, W)} stroke={LT} strokeWidth={2.4} fill="none" strokeDasharray={`${70 + j * 26} ${60 + j * 18}`} strokeLinecap="round" />)}
      <g transform={`translate(${640 + wave(t, 1) * 30} ${WL + 150 + wave(t, 3) * 3}) rotate(${wave(t, 2) * 1.5})`} fill={BG} stroke={INK} strokeWidth={5} strokeLinejoin="round"><path d="M-110 0H110L84 40H-84Z" /><path d="M-6 0V-150L76 -20H-6M-18 -120L-74 -18H-18Z" /><path d="M-6 -150l26 -10l-26 -10Z" fill="#d9583c" /></g>
    </svg></AbsoluteFill>
  );
};
