import React, {useMemo} from 'react';
import {f1, H, Lg, mix, mod, mulberry32, Svg, times, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Lukisan minyak rata: sapuan berus pendek membentuk bukit; busut jerami kon, rumah bumbung curam, kabus lembah dan asap cerobong. */
const hill = (k: number, x: number) => [430 + 60 * Math.sin(x / 300 + 0.4) + 24 * Math.sin(x / 120), 560 + 70 * Math.sin(x / 380 + 2.2) + 20 * Math.sin(x / 140 + 1), 700 + 60 * Math.sin(x / 460 + 4.2) + 14 * Math.sin(x / 170), 860 + 44 * Math.sin(x / 520 + 1.1)][k];
const HC = [['#8fa9b4', '#a9bcc0', '#7c98a6'], ['#6f8f78', '#88a586', '#5a7c68'], ['#7f9a4a', '#9fb45c', '#66853f'], ['#8aa23f', '#b3bb58', '#5f7f34']];
export const K460BosniaHaystacks: React.FC = () => {
  const t = useT();
  const st = useMemo(() => HC.map((c, k) => { const r = mulberry32(k * 9 + 5), o = c.map(() => ''); for (let i = 0; i < 520; i++) { const x = r() * W, y = hill(k, x) + 8 + r() ** 1.3 * (k === 3 ? 230 : 190), s = (hill(k, x + 5) - hill(k, x - 5)) / 10, l = 22 + r() * 40 + k * 6; o[Math.floor(r() * 3)] += `M${f1(x)} ${f1(y)}l${f1(l)} ${f1(l * s + (r() - 0.5) * 8)}`; } return o; }), []);
  const Hay: React.FC<{x: number; k: number; s: number; sd: number}> = ({x, k, s, sd}) => { const r = mulberry32(sd); return <g transform={`translate(${x} ${f1(hill(k, x) + 60 * s)}) scale(${s})`}><ellipse cx={30} cy={4} rx={96} ry={16} fill="#33421c" opacity={0.45} /><path d="M0 -196V-150" stroke="#5a4028" strokeWidth={9} strokeLinecap="round" /><path d="M-74 0C-92 -60 -52 -124 0 -168C52 -124 92 -60 74 0Q0 18 -74 0Z" fill="#c99a3f" />{['#e6be62', '#a87a2c', '#f4d88a'].map((c, i) => <path key={i} d={times(34, () => { const v = r(), y = -8 - v * 142, w = 74 * (1 - v ** 1.5), u = (r() * 2 - 1) * (i === 2 ? -0.5 : 1) - (i === 2 ? 0.3 : 0), x0 = u * w * 0.86; return `M${f1(x0)} ${f1(y)}l${f1(u * 12)} ${f1(20 + r() * 12)}`; }).join('')} stroke={c} strokeWidth={6} strokeLinecap="round" />)}</g>; };
  const House: React.FC<{x: number; k: number; s: number; c: string; f?: number}> = ({x, k, s, c, f = 1}) => (
    <g transform={`translate(${x} ${f1(hill(k, x) + 66 * s)}) scale(${s * f} ${s})`}><ellipse cx={20} cy={6} rx={130} ry={18} fill="#2c3a1c" opacity={0.4} /><rect x={-80} y={-96} width={160} height={100} fill={c} /><rect x={20} y={-96} width={60} height={100} fill={mix(c, '#3a2a20', 0.24)} /><rect x={-80} y={-26} width={160} height={30} fill="#a59c8c" /><path d="M-104 -90L-46 -232H50L104 -90Z" fill="#6b4634" /><path d="M20 -90L30 -232H50L104 -90Z" fill="#4a2e24" />{times(6, (i) => <path key={i} d={`M${-98 + i * 9} ${-106 - i * 22}H${98 - i * 9}`} stroke="#8d6048" strokeWidth={4} opacity={0.7} />)}<rect x={-20} y={-262} width={26} height={54} fill="#9a8d7c" /><path d="M-26 -262H12L-7 -282Z" fill="#5a3a2c" />{[-60, -18, 40].map((u, i) => <g key={u}><rect x={u} y={-78} width={26} height={34} fill="#f6efdc" /><rect x={u + 4} y={-74} width={18} height={26} fill={i === 1 ? '#f2c25a' : '#3f5560'} /><path d={`M${u + 13} -74v26M${u + 4} -61h18`} stroke="#f6efdc" strokeWidth={3} /></g>)}<rect x={-14} y={-26} width={24} height={30} fill="#5a3a2c" />
      {times(8, (i) => { const u = mod(i / 8 + t * 2), o = Math.min(1, u * 6) * (1 - u) * 0.62; return <ellipse key={i} cx={f1(-7 + (u * 120 + 12 * Math.sin(u * 8 + i)) * f)} cy={f1(-280 - u * 170)} rx={f1(11 + u * 42)} ry={f1(8 + u * 24)} fill="#f3f1ea" opacity={f1(o * 100) / 100} />; })}</g>
  );
  const mist = (y: number, k: number, o: number) => <g opacity={o}>{times(7, (i) => { const x = mod(i * 420 + (k % 2 ? 1 : -1) * t * 2940, 2940) - 480; return <path key={i} transform={`translate(${f1(x)} ${f1(y + ((i * 37) % 50) + 8 * wave(t, 1, i * 0.2))}) scale(${1.3 + (i % 3) * 0.3} 1)`} d="M-230 0C-180 -26 -120 -14 -90 -24C-40 -42 30 -36 70 -20C120 -34 200 -20 230 0C190 20 110 12 60 22C0 32 -90 18 -130 20C-180 22 -220 12 -230 0Z" fill="#f4f3ea" />; })}</g>;
  return (
    <Svg bg="#c9d8d4">
      <defs><Lg id="sk" s={[[0, '#9fbccb'], [0.3, '#cfdcd6'], [0.55, '#f6e3bd']]} /></defs>
      <rect width={W} height={H} fill="url(#sk)" />
      <path d={(() => { const r = mulberry32(2); return times(150, () => { const x = r() * W, y = r() * 430, l = 40 + r() * 90; return `M${f1(x)} ${f1(y)}q${f1(l / 2)} ${f1(-8 + r() * 10)} ${f1(l)} 0`; }).join(''); })()} stroke="#fff8e2" strokeOpacity={0.3} strokeWidth={12} strokeLinecap="round" fill="none" />
      {HC.map((c, k) => (
        <g key={k}>
          <path d={`M0 ${H}` + times(65, (i) => `L${i * 30} ${f1(hill(k, i * 30))}`).join('') + `V${H}Z`} fill={c[0]} />
          {st[k].map((d, i) => <path key={i} d={d} stroke={c[i]} strokeWidth={11 + k * 2} strokeLinecap="round" opacity={0.85} />)}
          {k === 1 && times(46, (i) => { const x = i * 43 + ((i * 29) % 24), y = hill(1, x) + 24, h = 46 + ((i * 17) % 34); return <path key={i} d={`M${x} ${f1(y)}l-15 0l${f1(15 + 1.5 * wave(t, 1, i * 0.1))} ${-h}l${f1(15 - 1.5 * wave(t, 1, i * 0.1))} ${h}z`} fill={i % 2 ? '#3f6250' : '#4f7359'} />; })}
          {k === 1 && <g><House x={560} k={1} s={0.42} c="#efe6d2" /><House x={1450} k={1} s={0.46} c="#e9dcc2" f={-1} /></g>}
          {k === 2 && <g><House x={1130} k={2} s={0.82} c="#f4ecda" /><House x={1650} k={2} s={0.92} c="#efe2c6" f={-1} /><Hay x={860} k={2} s={0.52} sd={4} /><Hay x={1400} k={2} s={0.56} sd={6} /><Hay x={330} k={2} s={0.6} sd={9} /></g>}
          {k < 3 && mist(hill(k, 900) + 90 + k * 12, k, [0.75, 0.62, 0.4][k])}
        </g>
      ))}
      <Hay x={1260} k={3} s={1.15} sd={11} /><Hay x={1620} k={3} s={1} sd={12} /><Hay x={520} k={3} s={1.24} sd={13} />
      <path d={times(17, (i) => { const x = i * 122 - 20, y = hill(3, x) + 176; return `M${x} ${f1(y)}V${f1(y - 84)}`; }).join('')} stroke="#6b4a30" strokeWidth={14} strokeLinecap="round" />{[-62, -30].map((d) => <path key={d} d={'M' + times(17, (i) => { const x = i * 122 - 20; return `${x} ${f1(hill(3, x) + 176 + d + ((i * 7) % 5))}`; }).join('L')} stroke="#8a6444" strokeWidth={10} fill="none" strokeLinecap="round" />)}
      <Vig c="#23301c" o={0.36} />
    </Svg>
  );
};
