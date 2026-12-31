import React, {useMemo} from 'react';
import {f1, H, Lg, mod, mulberry32, Rg, Svg, times, useT, Vig, W, wave} from './K401CounterchangeCamels';
import {Coco} from './K451TerengganuStiltHouse';

/** Jelapang padi Sasak (lumbung) berbumbung topi: ribuan helai jerami bertekstur; padi beralun, kabus melintas di kaki Rinjani. */
const RF = 'M-214 0C-206 -70 -166 -110 -150 -190C-132 -290 -80 -352 0 -372C80 -352 132 -290 150 -190C166 -110 206 -70 214 0C120 34 -120 34 -214 0Z';
/** separuh lebar bumbung pada ketinggian v (0 bawah..1 puncak) */
const hw = (v: number) => (v < 0.3 ? 214 - v * 185 : v < 0.6 ? 158 - (v - 0.3) * 60 : 140 * Math.sqrt(Math.max(0, 1 - ((v - 0.6) / 0.4) ** 2.1)));
export const K487SasakLumbung: React.FC = () => {
  const t = useT();
  const straw = useMemo(() => [1, 2, 3, 4].map((sd) => { const r = mulberry32(sd * 7), o = ['', '', '', '']; for (let i = 0; i < 620; i++) { const v = r() * 0.97, w = hw(v), u = r() * 2 - 1, y = -v * 368 + 8, x = u * w, l = 26 + r() * 34, dx = (u * (hw(Math.max(0, v - 0.09)) - w)) * (l / 33); const k = u > 0.35 ? (r() > 0.4 ? 0 : 1) : u < -0.2 ? (r() > 0.4 ? 3 : 2) : 1 + Math.floor(r() * 2); o[k] += `M${f1(x)} ${f1(y)}l${f1(dx + (r() - 0.5) * 6)} ${f1(l)}`; } let e = ''; for (let i = 0; i < 86; i++) { const u = (i / 85) * 2 - 1, x = u * 212, y = 26 * (1 - u * u); e += `M${f1(x)} ${f1(y - 8)}l${f1(u * 7 + (r() - 0.5) * 5)} ${f1(24 + r() * 20)}`; } return {o, e}; }), []);
  const Lb: React.FC<{x: number; y: number; s: number; k: number}> = ({x, y, s, k}) => (
    <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse cx={20} cy={226} rx={220} ry={26} fill="#24381a" opacity={0.45} />
      {[-128, -46, 46, 128].map((p, i) => <g key={p}><path d={`M${p - 11} 224L${p - 8} 60H${p + 8}L${p + 11} 224Z`} fill={i % 3 ? '#6b4526' : '#8a5c34'} /><ellipse cx={p} cy={74} rx={30} ry={9} fill="#a8794a" /><ellipse cx={p} cy={71} rx={30} ry={8} fill="#c99a63" /><path d={`M${p - 22} 226h44l-6 -14h-32z`} fill="#8f8a78" /></g>)}
      <rect x={-172} y={136} width={344} height={17} fill="#a8794a" /><rect x={-172} y={136} width={344} height={5} fill="#dcb27c" /><path d={times(14, (i) => `M${-160 + i * 25} 138v14`).join('')} stroke="#6b4526" strokeWidth={3} />
      <rect x={-160} y={32} width={320} height={34} fill="#7a5230" /><path d="M-160 40H160M-160 56H160" stroke="#c99a63" strokeWidth={5} />
      <path d={RF} fill="#b98f4a" />{straw[k].o.map((d, i) => <path key={i} d={d} stroke={['#6b4a1f', '#96702f', '#cfa75a', '#f0d48c'][i]} strokeWidth={4.6} strokeLinecap="round" />)}<path d={straw[k].e} stroke="#8a662c" strokeWidth={5} strokeLinecap="round" /><path d={straw[k].e} transform="translate(-3 -3)" stroke="#e2c074" strokeWidth={2.6} strokeLinecap="round" />
      <path d="M-46 -40V-124Q0 -168 46 -124V-40Z" fill="#6b4526" /><path d="M-34 -46V-120Q0 -152 34 -120V-46Z" fill="#a8794a" /><path d="M0 -136V-46M-34 -84H34M-34 -64L0 -84L34 -64M-34 -104L0 -84L34 -104" stroke="#5a3518" strokeWidth={5} fill="none" /><path d="M-58 -34Q0 -20 58 -34L54 -48Q0 -36 -54 -48Z" fill="#c99a63" />
      <path d="M-26 -366Q0 -388 26 -366L20 -352Q0 -364 -20 -352Z" fill="#6b4a1f" />
    </g>
  );
  const mist = (y: number, k: number, o: number) => <g opacity={o}>{times(6, (i) => { const x = mod(i * 480 + (k % 2 ? 1 : -1) * t * 2880, 2880) - 460; return <ellipse key={i} cx={f1(x)} cy={f1(y + ((i * 41) % 50) + 9 * wave(t, 1, i * 0.21))} rx={340} ry={52} fill="url(#ms)" />; })}</g>;
  const rice = (y0: number, n: number, h0: number, sd: number, cs: string[]) => { const r = mulberry32(sd); return times(n, (i) => { const x = (i / n) * (W + 40) - 20 + r() * 14, y = y0 + r() * 40, h = h0 * (0.8 + r() * 0.4), s = (0.5 + 0.5 * wave(t, 2, -x / 1300 + r() * 0.05)) * h * 0.34 + h * 0.1; return <g key={i}><path d={`M${f1(x - 4)} ${f1(y)}Q${f1(x)} ${f1(y - h * 0.7)} ${f1(x + s)} ${f1(y - h)}Q${f1(x + 6)} ${f1(y - h * 0.6)} ${f1(x + 5)} ${f1(y)}Z`} fill={cs[i % 3]} />{i % 2 === 0 && <path d={`M${f1(x + s * 0.7)} ${f1(y - h * 0.94)}Q${f1(x + s * 1.5)} ${f1(y - h * 1.06)} ${f1(x + s * 1.9)} ${f1(y - h * 0.76)}`} stroke="#e8c14a" strokeWidth={h0 * 0.08} strokeDasharray={`${h0 * 0.07} ${h0 * 0.045}`} fill="none" strokeLinecap="round" />}</g>; }); };
  return (
    <Svg bg="#c9e0d2">
      <defs><Lg id="sk" s={[[0, '#7fb9d2'], [0.45, '#d9e8d8'], [0.65, '#fbe9c0']]} /><Rg id="ms" s={[[0, '#ffffff', 0.9], [0.6, '#ffffff', 0.5], [1, '#ffffff', 0]]} /><Lg id="rj" s={[[0, '#6f8fa8'], [1, '#a9c4b8']]} /></defs>
      <rect width={W} height={H} fill="url(#sk)" />
      <path d="M0 620L160 560L330 450L470 330L560 262L610 280L650 268L720 330L860 440L1040 530L1240 580L1920 610V760H0Z" fill="url(#rj)" /><path d="M560 262L610 280L650 268L690 306L640 330L600 316L560 340L520 296ZM470 330L500 400M720 330L690 420M610 300L620 440" fill="#dfe8ea" stroke="#5f7f98" strokeWidth={5} strokeOpacity={0.4} />{mist(480, 0, 0.75)}
      <path d="M0 680Q260 600 560 640T1200 630T1920 610V820H0Z" fill="#6f9f6a" />{times(8, (i) => <Coco key={i} x={60 + i * 250 + ((i * 61) % 60)} y={680} h={190 + ((i * 47) % 70)} b={i % 2 ? 22 : -24} t={t} ph={i * 0.19} c="#3f7a4a" c2="#5f9a58" tr="#6b6a48" />)}{mist(650, 1, 0.55)}
      <path d="M0 730Q500 700 1000 724T1920 716V1080H0Z" fill="#8fb04a" />{rice(792, 110, 46, 3, ['#9fbf4f', '#86a83f', '#b8cc5f'])}
      <Lb x={860} y={640} s={0.52} k={3} /><Lb x={1720} y={650} s={0.66} k={2} />
      <path d="M0 830Q600 800 1100 822T1920 812V1080H0Z" fill="#7a9f3f" /><Lb x={1290} y={708} s={1.12} k={0} />
      {rice(985, 120, 96, 8, ['#8fb544', '#6f9836', '#a9c654'])}{rice(1090, 110, 150, 12, ['#5f8a2f', '#4a7428', '#7fa63c'])}
      {times(7, (i) => { const x = mod(i * 0.045 + t) * 2200 - 140, y = 220 + i * 17 + 10 * wave(t, 2, i * 0.2), w = 13 * wave(t, 9, i * 0.17); return <path key={i} d={`M${f1(x - 28)} ${f1(y - w)}Q${f1(x - 10)} ${f1(y - 7)} ${f1(x)} ${f1(y)}Q${f1(x + 10)} ${f1(y - 7)} ${f1(x + 28)} ${f1(y - w)}`} stroke="#ffffff" strokeWidth={6} fill="none" strokeLinecap="round" />; })}
      <Vig c="#1c2f12" o={0.32} />
    </Svg>
  );
};
