import React from 'react';
import {mulberry32, TAU, useT, wave} from '../lib';
import {cl, fr, LG, lerp, RG, row, Svg} from './N0401Kit';

/** Landasan dari udara: pesawat meluncur ke kanan lalu naik (bayang menjauh), lampu tepi berlari, 2028 dicat di ambang. */
const FI = (() => { const r = mulberry32(23); return Array.from({length: 26}, () => [r() * 1920, r() > 0.5 ? r() * 190 : 890 + r() * 190, 60 + r() * 200, 20 + r() * 50, r()]); })();
export const N0439RunwayThreshold: React.FC = () => {
  const t = fr(useT() + 0.66), u = cl((t - 0.06) / 0.44), x = -500 + 3100 * (0.35 * u + 0.65 * u * u), up = Math.max(0, (u - 0.5) / 0.5) ** 1.4, sh = 16 + 240 * up, T = 300, B = 780;
  const plane = (f: (c: string) => string, o: number) => <g opacity={o}><path d="M40 -26L-96 -268L-150 -268L-76 -24ZM40 26L-96 268L-150 268L-76 24Z" fill={f('#dfe5ea')} /><path d="M-196 -12L-262 -100L-296 -100L-268 -8ZM-196 12L-262 100L-296 100L-268 8Z" fill={f('#dfe5ea')} /><path d="M268 0C268 -18 220 -32 170 -33H-200Q-290 -22 -312 0Q-290 22 -200 33H170C220 32 268 18 268 0Z" fill={f('#ffffff')} /><path d="M-314 -5H-196V5H-314Z" fill={f('#f2652a')} /><path d="M214 -19Q236 -10 238 0T214 19L204 12V-12Z" fill={f('#2b3a4a')} />{[-96, 96].map((y) => <rect key={y} x={-34} y={y - 15} width={74} height={30} rx={14} fill={f('#f2652a')} />)}<path d="M170 -33H-200M170 33H-200" stroke={f('#c5cdd4')} strokeWidth={4} /></g>;
  return (
    <Svg bg="#6f8f5c">
      <defs><LG i="gr" s={['#7f9c5f', '#5b7d4e@0.5', '#86a064']} /><LG i="rw" s={['#4a4f57', '#5a6069@0.5', '#454a52']} /><LG i="dw" s={['#ffb25a/0.4', '#ffb25a/0.05@0.5', '#35508a/0.28']} v={[1, 0, 0, 1]} /><RG i="lp" s={['#fff6cf', '#ffe08a/0.7@0.25', '#ffe08a/0']} /><RG i="lb" s={['#dff6ff', '#6fc8ff/0.7@0.25', '#6fc8ff/0']} /></defs>
      <rect width={1920} height={1080} fill="url(#gr)" />{FI.map(([a, b, w, h, c], i) => <ellipse key={i} cx={a} cy={b} rx={w} ry={h} fill={c > 0.5 ? '#94b06f' : '#4c6e44'} opacity={0.35} />)}{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} y={i < 3 ? i * 84 : 850 + (i - 3) * 84} width={1920} height={42} fill="#fff" opacity={0.05} />)}
      <rect y={T - 26} width={1920} height={B - T + 52} fill="#39404a" /><rect y={T} width={1920} height={B - T} fill="url(#rw)" />{Array.from({length: 22}, (_, i) => <path key={i} d={`M${i * 92} ${T}V${B}`} stroke="#3a3f47" strokeWidth={2} opacity={0.5} />)}{Array.from({length: 16}, (_, i) => <path key={i} d={`M${560 + ((i * 337) % 1300)} ${450 + ((i * 53) % 190)}h${120 + ((i * 71) % 260)}`} stroke="#2a2e35" strokeWidth={9} opacity={0.35} strokeLinecap="round" />)}
      <path d={`M0 ${T + 16}H1920M0 ${B - 16}H1920`} stroke="#f2f2ea" strokeWidth={9} />
      {Array.from({length: 8}, (_, i) => <rect key={i} x={70} y={T + 44 + i * 51} width={230} height={27} fill="#f2f2ea" />)}
      <g transform="rotate(0)">{row('G', '2028', 900, 424, 138, 232, 92).map((g) => <path key={g.i} d={g.d} fill="none" stroke="#f2f2ea" strokeWidth={42} />)}</g>
      {[1480, 1700].map((a) => <rect key={a} x={a} y={532} width={150} height={16} fill="#f2f2ea" />)}{[1420, 1560, 1700].map((a) => [T + 64, B - 92].map((b) => <rect key={`${a}${b}`} x={a} y={b} width={90} height={26} fill="#f2f2ea" opacity={0.9} />))}
      {Array.from({length: 17}, (_, i) => [T - 12, B + 12].map((y) => { const p = Math.max(0, 1 - Math.abs(fr(t * 6 - i / 17) - 0.5) * 7); return <g key={`${i}${y}`}><circle cx={30 + i * 116} cy={y} r={16 + 30 * p} fill="url(#lp)" opacity={0.5 + 0.5 * p} /><circle cx={30 + i * 116} cy={y} r={5} fill="#fffbe6" /></g>; }))}{Array.from({length: 9}, (_, i) => <circle key={i} cx={28} cy={T + 30 + i * 52} r={24} fill="url(#lb)" opacity={0.7 + 0.3 * wave(t, 4, i * 0.1)} />)}
      {u > 0 && u < 1 && <><g transform={`translate(${x - sh * 0.5} ${540 + sh}) scale(${1 + 0.05 * up})`}>{plane(() => '#141a22', 0.42 - 0.2 * up)}</g><g transform={`translate(${x} ${540 - up * 70}) scale(${1 + 0.55 * up})`}>{plane((c) => c, 1)}<circle cx={-100} cy={-262} r={9 + 6 * Math.max(0, wave(t, 20))} fill="#ff4a3a" /><circle cx={-100} cy={262} r={9 + 6 * Math.max(0, wave(t, 20))} fill="#4affa0" /></g></>}
      {[0, 1].map((i) => { const v = fr(t + i * 0.5); return <g key={i} transform={`translate(${lerp(-500, 2300, v)} ${160 + i * 720}) scale(1.3)`} fill="#fff" opacity={0.42 * Math.sin(Math.PI * v)}><ellipse rx={260} ry={60} /><ellipse cx={-90} cy={-40} rx={130} ry={60} /><ellipse cx={100} cy={34} rx={150} ry={56} /></g>; })}
      <rect width={1920} height={1080} fill="url(#dw)" />{0 * TAU}
    </Svg>
  );
};
