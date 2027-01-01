import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Papercut bayang: kubah takungan, empat menara angin, jalur angin turun menyejukkan air bawah tanah. */
const CX = 1060, LY = ['#f0c98d', '#e2a764', '#c98546', '#a56534'], r = mulberry32(6), SR = R(70, () => [r() * W, r() * 430, 1.5 + r() * 3, r()]);
export const G0631DomedCistern: React.FC = () => {
  const t = useT();
  const Cut = ({d, c, o = 12}: {d: string; c: string; o?: number}) => <g><path d={d} fill="#0a1230" opacity={0.32} transform={`translate(${o} ${o})`} /><path d={d} fill={c} /></g>;
  const Tow = (x: number, h: number) => <g key={x}><Cut d={`M${x - 46} 640V${640 - h}H${x + 46}V640Z`} c="#dca05f" /><Cut d={`M${x - 58} ${640 - h}V${616 - h}H${x + 58}V${640 - h}Z`} c="#f4d49d" o={5} />{[-26, 0, 26].map((o) => <path key={o} d={`M${x + o - 8} ${790 - h}V${672 - h}a8 8 0 0 1 16 0V${790 - h}Z`} fill="#24305e" />)}<path d={`M${x - 46} ${820 - h}H${x + 46}M${x - 46} ${836 - h}H${x + 46}`} stroke="#a56534" strokeWidth={5} /></g>;
  const wind = [[CX - 400, 1], [CX + 400, -1]];
  return (
    <Sv bg="#1c2858">
      <defs><G id="sk" c={['#141d47', '#2f3f80 1 .5', '#8a6a92 1 .8', '#f0a86c']} /><G id="wa" c={['#57d2d6', '#14688a']} /><G id="va" r c={['#46306a', '#2a1d4c', '#1a1236']} u="0.5 0.7 0.7" /></defs>
      <rect width={W} height={700} fill="url(#sk)" />{SR.map((s, i) => <circle key={i} cx={s[0]} cy={s[1]} r={s[2] * (0.8 + 0.4 * wave(t, 2, s[3]))} fill="#ffeec9" />)}
      <path d="M330 120A92 92 0 1 0 410 262A76 76 0 1 1 330 120Z" fill="#ffe7b4" />
      <Cut d={wl(-20, W + 20, 40, (x) => 560 - 50 * Math.sin(x / 260)) + 'V1100H-20Z'} c="#b06a5a" /><Cut d={wl(-20, W + 20, 40, (x) => 606 - 24 * Math.sin(x / 170 + 2)) + 'V1100H-20Z'} c="#c98a58" />
      {[CX - 400, CX + 400].map((x) => Tow(x, 430))}
      {[CX - 292, CX + 292].map((x) => Tow(x, 330))}
      <Cut d={`M${CX - 250} 640C${CX - 250} 470 ${CX - 130} 372 ${CX} 330C${CX + 130} 372 ${CX + 250} 470 ${CX + 250} 640Z`} c="#f0c98d" /><path d={`M${CX - 190} 640C${CX - 186} 510 ${CX - 100} 420 ${CX} 384`} stroke="#fff0cc" strokeWidth={9} fill="none" opacity={0.6} />{R(5, (i) => <path key={i} d={`M${CX - 246 + i * 20} ${610 - i * 52}Q${CX} ${640 - i * 50} ${CX + 246 - i * 20} ${610 - i * 52}`} stroke="#c98546" strokeWidth={5} fill="none" />)}<path d={`M${CX} 330V300`} stroke="#a56534" strokeWidth={9} /><circle cx={CX} cy={292} r={13} fill="#a56534" />
      {/* lapisan tanah bertindih */}
      {LY.map((c, i) => <Cut key={i} d={wl(-20, W + 20, 40, (x) => 640 + i * 86 + 10 * Math.sin(x / (110 + i * 40) + i)) + 'V1100H-20Z'} c={c} />)}
      {/* ruang bawah tanah */}
      <path d={`M${CX - 480} 1040V800C${CX - 470} 690 ${CX - 250} 660 ${CX} 660C${CX + 250} 660 ${CX + 470} 690 ${CX + 480} 800V1040Z`} fill="#6b3d22" /><path d={`M${CX - 456} 1022V806C${CX - 444} 706 ${CX - 240} 682 ${CX} 682C${CX + 240} 682 ${CX + 444} 706 ${CX + 456} 806V1022Z`} fill="url(#va)" />
      {wind.map(([x]) => <rect key={x} x={x - 26} y={360} width={52} height={420} fill="#2a1d4c" />)}
      {R(4, (i) => <path key={i} d={`M${CX - 330 + i * 220} 1022V820Q${CX - 330 + i * 220} 720 ${CX - 250 + i * 167} 690`} stroke="#8a5a7a" strokeWidth={20} fill="none" opacity={0.55} />)}
      <path d={wl(CX - 456, CX + 456, 50, (x) => 900 + 5 * Math.sin(TAU * (x / 152 + 2 * t))) + `V1022H${CX - 456}Z`} fill="url(#wa)" />{R(5, (i) => <path key={i} d={wl(CX - 440 + i * 16, CX + 440 - i * 16, 40, (x) => 916 + i * 21 + 4 * Math.sin(TAU * (x / 176 + (i % 2 ? 2 : -2) * t + i * 0.2)))} stroke="#d2fbf4" strokeWidth={4} strokeDasharray="70 40" fill="none" opacity={0.6} />)}
      {/* angin: panas masuk, sejuk di bawah */}
      {wind.map(([x, s], n) => R(4, (i) => { const o = (i - 1.5) * 12, d = `M${x - s * 420} ${250 + i * 26 + 10 * wave(t, 1, i * 0.2)}C${x - s * 200} ${230 + i * 20} ${x + o} ${270 + i * 10} ${x + o} 420V730C${x + o} 850 ${x + s * (160 + i * 50)} ${870 - i * 24} ${x + s * (340 + i * 14)} ${860 - i * 34}`; return <g key={`${n}${i}`} fill="none" strokeLinecap="round"><path d={d} stroke={i % 2 ? '#a9f0ee' : '#ffe2a8'} strokeWidth={6} strokeDasharray="90 110" strokeDashoffset={-t * 200 * (2 + (i % 2)) - i * 60} opacity={0.9} /></g>; }))}
      {/* tangga masuk kiri */}
      <path d={`M330 648H400V690H440V732H480V774H520V816H560V858H606V1022H${CX - 456}V840L330 690Z`} fill="#2a1d4c" /><path d="M330 648H400V690H440V732H480V774H520V816H560V858H606V900" stroke="#f4d49d" strokeWidth={9} fill="none" />
      <Cut d="M270 648V560Q270 500 330 500Q390 500 390 560V648H362V566Q362 528 330 528Q298 528 298 566V648Z" c="#f4d49d" o={6} />
      {[[90, 660, 1.2], [180, 690, 0.8], [1720, 690, 1.1], [1830, 670, 0.8]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${2 * wave(t, 1, i * 0.3)})`}>{[-60, -36, -12, 12, 36, 60].map((a, k) => <path key={k} d="M-9 0Q-12 -60 0 -104Q12 -60 9 0Z" fill={k % 2 ? '#4f7a58' : '#33593f'} transform={`rotate(${a})`} />)}</g>)}
    </Sv>
  );
};
