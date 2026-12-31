import React, {useMemo} from 'react';
import {f1, H, Lg, mod, mulberry32, Rg, Svg, times, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Gouache tebal: yurt putih berhias corak tanduk di padang rumput, kawah atas api, reben berkibar, kuda jauh meragut dan awan melintas. */
const orn = 'M0 0C-22 -2 -26 -26 -8 -28C4 -28 4 -12 -6 -14M0 0C22 -2 26 -26 8 -28C-4 -28 -4 -12 6 -14M0 0V14';
const Yurt: React.FC<{x: number; y: number; s: number; c: string; t: number; ph: number}> = ({x, y, s, c, t, ph}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={26} cy={6} rx={300} ry={30} fill="#3c5a2a" opacity={0.42} />
    <path d="M-250 0V-150H250V0Q0 34 -250 0Z" fill="#f4ecda" /><path d="M90 24Q180 18 250 0V-150H140Z" fill="#cfc4ac" /><path d="M-266 -146C-220 -250 -110 -316 -40 -326H40C110 -316 220 -250 266 -146Q0 -110 -266 -146Z" fill="#fbf5e6" /><path d="M40 -326C110 -316 220 -250 266 -146Q210 -134 140 -130C140 -210 100 -290 40 -326Z" fill="#d9cfb8" />
    <path d="M-266 -146Q0 -110 266 -146L262 -112Q0 -76 -262 -112Z" fill={c} />{times(11, (i) => { const u = (i - 5) / 5.5; return <path key={i} transform={`translate(${f1(u * 252)} ${f1(-112 + 28 * (1 - u * u) - 6)}) scale(${f1((1 - Math.abs(u) * 0.35) * 0.8)} 0.62)`} d={orn} stroke="#fff4d8" strokeWidth={7} fill="none" strokeLinecap="round" />; })}
    <path d="M-190 -238L-90 -128M190 -238L90 -128M-70 -308L-40 -122M70 -308L40 -122" stroke={c} strokeWidth={9} strokeLinecap="round" /><ellipse cy={-326} rx={46} ry={13} fill="#7a4a2c" /><path d="M-40 -326Q0 -352 40 -326M-20 -330Q0 -350 20 -330" stroke="#7a4a2c" strokeWidth={6} fill="none" />
    <g transform="translate(-60 0)"><path d="M-52 16V-124H52V22Z" fill={c} /><path d="M-40 14V-112H-2V17ZM4 17V-112H40V20Z" fill="#c9773a" />{[-21, 22].map((u) => [-86, -44, -4].map((v) => <path key={`${u}${v}`} transform={`translate(${u} ${v}) scale(0.5)`} d={orn} stroke="#fff4d8" strokeWidth={7} fill="none" strokeLinecap="round" />))}</g>
    <path d="M-250 -60Q0 -28 250 -60" stroke={c} strokeWidth={7} fill="none" opacity={0.8} />
    {[-120, 60].map((x0, i) => <path key={i} d={`M${x0} -300C${f1(x0 + 46)} ${f1(-316 + 14 * wave(t, 3, ph))} ${f1(x0 + 90)} ${f1(-296 + 16 * wave(t, 3, ph + 0.15))} ${f1(x0 + 140)} ${f1(-314 + 18 * wave(t, 3, ph + 0.3))}`} stroke={i ? '#e2b03a' : c} strokeWidth={10} fill="none" strokeLinecap="round" />)}
  </g>
);
export const K479KazakhYurts: React.FC = () => {
  const t = useT();
  const hill = (k: number, x: number) => [470 + 40 * Math.sin(x / 330) + 20 * Math.sin(x / 120 + 2), 560 + 34 * Math.sin(x / 420 + 1.6), 690 + 26 * Math.sin(x / 520 + 3.6)][k];
  const br = useMemo(() => times(3, (k) => { const r = mulberry32(k + 3), o = ['', '', '']; for (let i = 0; i < 420; i++) { const x = r() * W, y = hill(k, x) + 6 + r() ** 1.2 * [100, 140, 380][k], l = 24 + r() * 50 + k * 14; o[Math.floor(r() * 3)] += `M${f1(x)} ${f1(y)}q${f1(l / 2)} ${f1(-4 + r() * 6)} ${f1(l)} 0`; } return o; }), []);
  const PC = [['#a9c17a', '#bccf8a', '#93ad68'], ['#8fb052', '#a9c465', '#799b45'], ['#7ba03f', '#97b94f', '#648a35']];
  const r = mulberry32(8);
  return (
    <Svg bg="#bfe0ea">
      <defs><Lg id="sk" s={[[0, '#4f9fd6'], [0.6, '#bfe3ea'], [1, '#fdf0cf']]} /><Rg id="fr" s={[[0, '#ffd05a', 0.7], [1, '#ff8a2a', 0]]} /></defs>
      <rect width={W} height={620} fill="url(#sk)" />
      {times(5, (i) => { const x = mod(i * 520 + t * 2600, 2600) - 340, y = 120 + (i % 3) * 84; return <g key={i} transform={`translate(${f1(x)} ${y}) scale(${1 + (i % 2) * 0.3})`}><path d="M-170 30C-190 0 -150 -20 -120 -8C-110 -48 -50 -56 -24 -26C6 -60 70 -48 78 -12C120 -24 170 0 158 30Z" fill="#ffffff" /><path d="M-170 30C-140 14 -100 24 -60 16C0 8 60 24 158 30Z" fill="#cfe0ea" /><path d="M-100 -10C-86 -30 -60 -32 -44 -20M0 -30C20 -44 46 -38 56 -22" stroke="#e6eef4" strokeWidth={7} fill="none" strokeLinecap="round" /></g>; })}
      <path d="M0 500L180 400L300 450L470 330L640 440L820 360L1010 470L1220 350L1400 440L1600 340L1760 430L1920 370V600H0Z" fill="#8fa9c6" /><path d="M470 330L530 370L500 384L452 372ZM1220 350L1270 384L1236 396L1190 380ZM1600 340L1652 378L1616 390L1566 374Z" fill="#f4f8fc" />
      {[0, 1, 2].map((k) => (
        <g key={k}><path d={`M0 ${H}` + times(49, (i) => `L${i * 40} ${f1(hill(k, i * 40))}`).join('') + `V${H}Z`} fill={PC[k][0]} />{br[k].map((d, i) => <path key={i} d={d} stroke={PC[k][i]} strokeWidth={10 + k * 5} strokeLinecap="round" fill="none" opacity={0.8} />)}
          {k === 0 && <g><Yurt x={330} y={540} s={0.26} c="#b8392e" t={t} ph={0.2} /><Yurt x={560} y={556} s={0.3} c="#2f6f8a" t={t} ph={0.5} /></g>}
          {k === 1 && times(5, (i) => { const x = 330 + i * 118 + (i % 2) * 30, n = 9 * Math.max(-0.4, wave(t, 1, i * 0.23)), s = 0.62 + (i % 2) * 0.1; return <g key={i} transform={`translate(${x} ${f1(hill(1, x) + 50 + (i % 3) * 22)}) scale(${i % 2 ? -s : s} ${s})`} fill={['#5a3420', '#8a5a34', '#2f2420'][i % 3]}><ellipse cy={2} rx={62} ry={7} fill="#3c5a2a" opacity={0.4} /><path d="M-44 -50L-48 0H-38L-32 -44M-26 -46L-26 0H-16L-14 -46M24 -46L22 0H32L36 -48M42 -50L48 0H57L56 -54" /><path d="M-56 -56C-52 -80 0 -80 40 -78L62 -66C58 -44 40 -38 0 -38C-34 -36 -56 -38 -56 -56Z" /><g transform={`rotate(${f1(30 + n)} 48 -66)`}><path d="M36 -78L86 -112L112 -96L106 -84L88 -86L60 -50Z" /><path d="M36 -80L84 -114" stroke="#1c1410" strokeWidth={9} /></g><path d={`M-54 -68Q${f1(-76 + 8 * wave(t, 2, i * 0.2))} -44 ${f1(-68 + 10 * wave(t, 2, i * 0.2))} -18`} stroke="#1c1410" strokeWidth={9} fill="none" strokeLinecap="round" /></g>; })}
        </g>
      ))}
      <Yurt x={1330} y={900} s={1.14} c="#b8392e" t={t} ph={0.1} /><Yurt x={1800} y={840} s={0.8} c="#2f7a5c" t={t} ph={0.6} />
      {/* kawah atas api */}
      <g transform="translate(700 930)"><ellipse cx={8} cy={26} rx={130} ry={20} fill="#3c5a2a" opacity={0.5} /><circle cy={-10} r={f1(120 + 10 * wave(t, 4))} fill="url(#fr)" />{times(7, (i) => <path key={i} d={`M${-62 + i * 20} 16C${f1(-74 + i * 20 + 6 * wave(t, 5, i * 0.17))} -10 ${f1(-60 + i * 20 + 8 * wave(t, 4, i * 0.23))} -26 ${f1(-52 + i * 20 + 7 * wave(t, 6, i * 0.3))} ${f1(-44 - 12 * wave(t, 5, i * 0.27))}C${-44 + i * 20} -20 ${-36 + i * 20} -6 ${-44 + i * 20} 16Z`} fill={['#ff8a2a', '#ffc23f', '#f2552a'][i % 3]} />)}<path d="M-80 22L70 6M-70 4L84 22" stroke="#5a3420" strokeWidth={16} strokeLinecap="round" /><path d="M-112 -78C-106 0 106 0 112 -78Z" fill="#2b2b2e" /><ellipse cy={-78} rx={118} ry={22} fill="#4a4a4e" /><ellipse cy={-78} rx={100} ry={15} fill="#e2a24a" />{times(8, (i) => <circle key={i} cx={-70 + i * 20} cy={f1(-78 + 5 * Math.sin(i * 2))} r={f1(5 + 3 * Math.max(0, wave(t, 4, i * 0.21)))} fill={i % 2 ? '#f7d28a' : '#d8602a'} />)}<path d="M-104 -84L-150 40M104 -84L150 40" stroke="#3a3a3e" strokeWidth={8} strokeLinecap="round" />
        {times(9, (i) => { const u = mod(i / 9 + t * 3), o = Math.min(1, u * 5) * (1 - u) * 0.6; return <ellipse key={i} cx={f1(u * 70 + 22 * Math.sin(u * 6 + i))} cy={f1(-100 - u * 300)} rx={f1(20 + u * 60)} ry={f1(15 + u * 38)} fill="#ffffff" opacity={f1(o * 100) / 100} />; })}</g>
      {times(130, (i) => { const x = r() * W, y = 1000 + r() * 90, h = 34 + r() * 60, s = 8 * wave(t, 2, -x / 1500); return <path key={i} d={`M${f1(x - 6)} ${f1(y)}Q${f1(x + s * 0.4)} ${f1(y - h * 0.6)} ${f1(x + s)} ${f1(y - h)}Q${f1(x + 5)} ${f1(y - h * 0.4)} ${f1(x + 7)} ${f1(y)}Z`} fill={['#4f7a2c', '#6f9a3c', '#8fb84a'][i % 3]} />; })}
      {times(24, (i) => { const x = 30 + i * 80 + r() * 30, y = 970 + r() * 80, s = 5 * wave(t, 2, -x / 1500); return <g key={i} transform={`translate(${f1(x + s)} ${f1(y)})`}>{times(5, (k) => <circle key={k} cx={f1(8 * Math.cos(k * 1.257))} cy={f1(8 * Math.sin(k * 1.257))} r={6} fill={i % 3 ? '#fff4e0' : '#e2475a'} />)}<circle r={5} fill="#f2c14e" /></g>; })}
      <Vig c="#1f3a24" o={0.26} />
    </Svg>
  );
};
