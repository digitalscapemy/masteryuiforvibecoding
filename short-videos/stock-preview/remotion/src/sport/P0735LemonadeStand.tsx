import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';
import {fr, G, hold, lerp, seq, sm, Sv} from './P0601StartCorral';

const K = '#2c5a45';
/** Gerai lemonad tepi laluan; jag menuang, kincir kertas berpusing. */
export const P0735LemonadeStand: React.FC = () => {
  const t0 = useT(), t = t0, p = fr(t0 + 0.45), pour = hold(p, 0.2, 0.28, 0.62, 0.7), fill = p < 0.28 ? 0 : p < 0.62 ? (p - 0.28) / 0.34 : p < 0.86 ? 1 : 1 - (p - 0.86) / 0.14, tilt = -48 * pour;
  const lemon = (x: number, y: number, s: number, a: number, k: React.Key) => <g key={k} transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><path d="M-44 0C-40 -28 -20 -38 6 -36C32 -34 42 -18 54 -4C46 18 30 36 2 36C-22 36 -40 24 -44 0Z" fill="#ffd43b" /><path d="M-30 14C-14 32 24 32 44 8C36 24 24 36 2 36C-14 36 -24 28 -30 14Z" fill="#eeb31c" /><ellipse cx={-10} cy={-16} rx={16} ry={7} fill="#fff3a8" transform="rotate(-18 -10 -16)" /></g>;
  const slice = (x: number, y: number, R: number, a: number) => <g transform={`translate(${x} ${y}) rotate(${a})`}><circle r={R} fill="#ffc91f" /><circle r={R * 0.86} fill="#fffbe0" />{seq(8, (i) => <path key={i} d={`M0 ${-R * 0.1}L${R * 0.25} ${-R * 0.68}A${R * 0.74} ${R * 0.74} 0 0 0 ${-R * 0.25} ${-R * 0.68}Z`} fill="#ffe25a" transform={`rotate(${i * 45})`} />)}</g>;
  const wheel = (x: number, y: number, s: number, n: number, c: string[]) => <g><path d={`M${x} ${y}V${y + 190 * s}`} stroke="#fff" strokeWidth={9 * s} strokeLinecap="round" /><g transform={`translate(${x} ${y}) rotate(${n * 360 * t}) scale(${s})`}>{seq(4, (i) => <g key={i} transform={`rotate(${i * 90})`}><path d="M0 0L0 -84L62 -62Z" fill={c[0]} /><path d="M0 0L62 -62L40 -6Z" fill={c[1]} /></g>)}<circle r={11} fill="#fff" /></g></g>;
  const jug = (fillH: number) => <g><path d="M70 -120C140 -120 140 10 62 10" stroke="#dff3f0" strokeWidth={19} fill="none" opacity={0.9} /><path d="M-70 -160H76L66 50Q64 70 44 70H-38Q-58 70 -60 50Z" fill="#eefaf6" opacity={0.55} /><path d={`M${-67 + (60 - fillH) * 0.05} ${-fillH}H${72 - (60 - fillH) * 0.03}L64 48Q62 62 44 62H-38Q-54 62 -56 48Z`} fill="#ffe047" opacity={0.92} /><g opacity={0.95}>{slice(-20, 20, 27, 20)}{slice(28, -18, 24, 70)}</g><path d="M-70 -160L-96 -176L-62 -138Z" fill="#dff3f0" /><path d="M-54 -140L-46 40" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.8} /></g>;
  return (
    <Sv>
      <defs><G id="s" s={[[0, '#63c7e8'], [0.7, '#c5f0e6'], [1, '#f5fbd0']]} /><G id="g" s={[[0, '#8fd45a'], [1, '#4fae52']]} /><G id="wd" s={[[0, '#ffffff'], [1, '#e6efe4']]} /></defs>
      <rect width={W} height={H} fill="url(#s)" /><g transform={`translate(330 200)`}>{seq(16, (i) => <path key={i} d="M-9 -118L0 -160L9 -118Z" fill="#fff3a8" transform={`rotate(${i * 22.5 + t * 22.5})`} />)}<circle r={100} fill="#ffe25a" /><circle r={80} fill="#fff08f" /></g>
      {seq(3, (i) => <path key={i} d={`M${560 + i * 460 + 40 * wave(t, 1, i / 3)} ${170 + (i % 2) * 90}q-44 -4 -38 -36q8 -28 42 -22q22 -48 76 -32q46 -14 62 30q50 2 44 42q-6 20 -36 18Z`} fill="#fff" opacity={0.9} />)}
      <path d={sm([[-40, 640], [300, 530], [640, 610], [980, 520], [1360, 600], [1700, 520], [1980, 600]]) + 'V1100H-40Z'} fill="#9fdc7a" /><path d={sm([[-40, 720], [360, 640], [800, 710], [1260, 630], [1980, 710]]) + 'V1100H-40Z'} fill="url(#g)" />
      {[[90, 690, 1.1], [1800, 680, 1.25], [1640, 660, 0.8]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${1.6 * wave(t, 1, i * 0.3)})`}><path d="M-12 10L-7 -120H9L14 10Z" fill="#8a6a42" /><circle cy={-180} r={98} fill="#3f9f58" /><circle cx={-40} cy={-140} r={58} fill="#55b565" /><circle cx={42} cy={-150} r={62} fill="#348a4d" />{[[-30, -210], [34, -190], [-56, -140], [10, -150], [60, -130], [-4, -240]].map(([a, b], k) => <ellipse key={k} cx={a} cy={b} rx={13} ry={16} fill="#ffd43b" />)}</g>)}
      {/* jalan larian */}
      <path d="M-20 930H1940V1100H-20Z" fill="#6f7f8a" /><path d="M-20 916H1940V938H-20Z" fill="#f5fbf3" /><path d="M-20 1012H1940" stroke="#fff" strokeWidth={11} strokeDasharray="90 60" strokeDashoffset={150 * 4 * t} />
      {/* gerai */}
      <ellipse cx={1060} cy={932} rx={540} ry={22} fill={K} opacity={0.3} />
      <path d="M640 300H664V920H640ZM1456 300H1480V920H1456Z" fill="#fff" /><path d="M664 440H1456V640H664Z" fill="#2f7a55" /><path d="M664 440H1456V466H664Z" fill={K} />
      {[[760, '#ffd43b'], [900, '#ff9f4f'], [1240, '#ffd43b'], [1370, '#8fd45a']].map(([x, c], i) => <g key={i}><path d={`M${x} 466V${512 + 6 * wave(t, 2, i * 0.2)}`} stroke="#fff" strokeWidth={4} /><circle cx={x as number} cy={534 + 6 * wave(t, 2, i * 0.2)} r={25} fill={c as string} /><circle cx={(x as number) - 8} cy={526 + 6 * wave(t, 2, i * 0.2)} r={7} fill="#fff" opacity={0.7} /></g>)}
      <path d="M600 650H1520V690H600Z" fill="#fff" /><path d="M600 676H1520V692H600Z" fill="#cfdccb" /><path d="M630 692H1490V920H630Z" fill="url(#wd)" />{seq(11, (i) => <path key={i} d={`M${706 + i * 78} 692V920`} stroke="#d2dfd0" strokeWidth={5} />)}<path d="M630 692H1490V712H630Z" fill={K} opacity={0.16} />
      <g transform="translate(1060 806)"><circle r={92} fill="#ffd43b" /><circle r={92} fill="none" stroke="#fff" strokeWidth={9} />{slice(0, 0, 70, 360 * t)}</g>{[-1, 1].map((d) => <g key={d}>{lemon(1060 + d * 210, 806, 1, d * 18, 'a')}<path d={`M${1060 + d * 210} 774q${d * 24} -38 ${d * 62} -26q${-d * 14} 34 ${-d * 62} 26Z`} fill="#4fae52" /></g>)}
      {wheel(660, 120, 0.9, 2, ['#ff7f5f', '#ffb29a'])}{wheel(1470, 110, 1, -2, ['#4fb8d8', '#b5e4f0'])}
      {/* kaunter: gelas menunggu, longgokan lemon, jag */}
      {[[1300, 628], [1368, 628], [1334, 574], [1436, 630], [1402, 576], [1368, 524]].map(([x, y], i) => lemon(x, y - 2, 0.72, i * 37, i))}
      {[720, 800].map((x, i) => <g key={x} transform={`translate(${x} 650)`}><path d="M-32 -96H32L24 0H-24Z" fill="#eefaf6" opacity={0.6} /><path d="M-29 -70H29L23 -4H-23Z" fill="#ffe047" /><path d={`M8 -60L${26 + 2 * wave(t, 2, i * 0.4)} -140`} stroke="#ff7f5f" strokeWidth={9} strokeLinecap="round" />{slice(-28, -96, 19, 0)}</g>)}
      <g transform="translate(962 650)"><path d="M-38 -112H38L29 0H-29Z" fill="#eefaf6" opacity={0.65} />{fill > 0.01 && <path d={`M${-lerp(28, 36, fill)} ${-4 - 86 * fill}H${lerp(28, 36, fill)}L28 -4H-28Z`} fill="#ffe047" />}{fill > 0.1 && seq(3, (i) => <rect key={i} x={-22 + i * 15} y={-14 - 60 * fill + 7 * wave(t, 4, i * 0.3)} width={17} height={17} rx={4} fill="#fff" opacity={0.65} transform={`rotate(${i * 20} ${-14 + i * 15} ${-10 - 60 * fill})`} />)}<path d="M-28 -98L-22 -12" stroke="#fff" strokeWidth={6} opacity={0.7} /></g>
      {pour > 0.85 && <path d={`M968 500Q962 520 962 ${640 - 86 * fill}`} stroke="#ffe047" strokeWidth={17 + 2 * wave(t, 20)} fill="none" strokeLinecap="round" />}
      <g transform={`translate(${lerp(1120, 1124, pour)} ${lerp(592, 535, pour)}) rotate(${tilt}) scale(.8)`}>{jug(lerp(90, 60, pour))}</g>
      {/* bumbung jalur */}
      {seq(10, (i) => { const x = 570 + i * 98, b = 398 + 5 * wave(t, 3, i * 0.13); return <path key={i} d={`M${620 + i * 88} 220H${708 + i * 88}L${x + 98} ${358}V${b - 22}A49 46 0 0 1 ${x} ${b - 22}V358Z`} fill={i % 2 ? '#fff' : '#ffc91f'} />; })}<path d="M570 358H1550V368H570Z" fill={K} opacity={0.14} /><path d="M606 204H1514V228H606Z" fill={K} />
      {seq(12, (i) => { const u = fr(t * 2 + i / 12), a = i * 1.7; return <circle key={i} cx={1060 + Math.cos(a) * 760 * u + 0} cy={200 - 90 * Math.sin(Math.PI * u) + i * 6} r={5} fill="#fff" opacity={0.6 * (1 - u)} />; })}
      {seq(7, (i) => <g key={i} transform={`translate(${60 + i * 320} 916) rotate(${5 * wave(t, 2, i * 0.2)})`}>{[-1, 0, 1].map((d) => <path key={d} d={`M0 0Q${d * 20} -36 ${d * 30} -62`} stroke="#3f9f58" strokeWidth={8} strokeLinecap="round" fill="none" />)}<circle cx={0} cy={-64} r={13} fill="#fff" /><circle cx={0} cy={-64} r={6} fill="#ffc91f" /></g>)}
      <path d={`M0 ${TAU}`} opacity={0} />
    </Sv>
  );
};
