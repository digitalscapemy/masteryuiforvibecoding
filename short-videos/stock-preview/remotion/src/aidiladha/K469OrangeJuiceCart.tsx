import React from 'react';
import {f1, H, Lg, lit, mod, mulberry32, Rg, sm, Svg, times, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Gerai jus oren: oren turun gelongsor ke roda pemerah, jus mengalir mengisi gelas pada talam bergerak; kanopi beralun. */
const Orange: React.FC<{x: number; y: number; r: number; a?: number; half?: boolean}> = ({x, y, r, a = 0, half}) => (
  <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(a)})`}><circle r={r} fill={half ? '#f7a823' : '#f28a1c'} /><circle r={r} fill="none" stroke="#c9600f" strokeWidth={2.4} />{half ? <g><circle r={r * 0.84} fill="#fff0c4" />{times(8, (i) => <path key={i} transform={`rotate(${i * 45})`} d={`M0 ${-r * 0.1}C${-r * 0.26} ${-r * 0.4} ${-r * 0.24} ${-r * 0.72} 0 ${-r * 0.76}C${r * 0.24} ${-r * 0.72} ${r * 0.26} ${-r * 0.4} 0 ${-r * 0.1}Z`} fill="#ffb62e" />)}</g> : <g><ellipse cx={-r * 0.32} cy={-r * 0.36} rx={r * 0.3} ry={r * 0.18} fill="#ffd08a" transform={`rotate(${-35 - a})`} opacity={0.8} /><circle cx={r * 0.1} cy={-r * 0.72} r={r * 0.09} fill="#4f7a2f" /></g>}</g>
);
export const K469OrangeJuiceCart: React.FC = () => {
  const t = useT(), r = mulberry32(3);
  // laluan oren di gelongsor
  const chute = (u: number): [number, number] => (u < 0.72 ? [690 + (u / 0.72) * 330, 428 + (u / 0.72) * 88 + 5 * Math.sin((u / 0.72) * 15)] : [1020 + ((u - 0.72) / 0.28) * 70, 516 + ((u - 0.72) / 0.28) ** 2 * 60]);
  return (
    <Svg bg="#fbe3bb">
      <defs>
        <Lg id="sk" s={[[0, '#ffd9a0'], [0.6, '#fff0d0']]} /><Lg id="fl" s={[[0, '#e2b887'], [1, '#b98554']]} /><Lg id="wd" s={[[0, '#2f8a66'], [1, '#1b5c46']]} /><Lg id="jc" x2={1} y2={0} s={[[0, '#ffb62e'], [0.5, '#ffd05a'], [1, '#f79a1c']]} /><Rg id="mt" cx={0.35} cy={0.3} r={0.8} s={[[0, '#ffffff'], [0.5, '#c9d2d6'], [1, '#7f8d94']]} />
      </defs>
      <rect width={W} height={H} fill="url(#sk)" />
      {/* dinding kota & menara jauh */}
      <path d={`M0 760V470H120V440H160V470H240V440H280V470H420V430H520V300H610V430H760V470H1500V440H1540V470H1640V440H1680V470H${W}V760Z`} fill="#eab98a" /><path d="M520 300V270H545V300H556V270H580V300H590V270H610V300ZM548 270V226H582V270Z" fill="#eab98a" /><path d="M540 350h50v34h-50zM540 400h50v14h-50z" fill="#d99a68" />
      <rect y={740} width={W} height={340} fill="url(#fl)" /><path d={times(9, (i) => `M0 ${752 + i * i * 4.6}H${W}`).join('') + times(25, (i) => `M${960 + (i - 12) * 90} 740L${960 + (i - 12) * 210} ${H}`).join('')} stroke="#9a6a3e" strokeOpacity={0.3} strokeWidth={3} />
      <ellipse cx={730} cy={986} rx={620} ry={42} fill="#6b3f1c" opacity={0.35} />
      {/* badan gerai */}
      {[330, 1120].map((x) => <g key={x}><rect x={x - 12} y={236} width={24} height={360} fill="#8a5a34" /><rect x={x - 12} y={236} width={8} height={360} fill="#b98250" /></g>)}
      <rect x={200} y={590} width={1050} height={290} rx={14} fill="url(#wd)" />{times(6, (i) => <g key={i} transform={`translate(${290 + i * 175} 740)`}><path d="M-62 -100H62V100H-62Z" fill="none" stroke="#e8b84a" strokeWidth={5} /><path d="M0 -84L46 0L0 84L-46 0Z" fill="#e8b84a" /><path d="M0 -52L28 0L0 52L-28 0Z" fill="#d8432f" /><circle r={11} fill="#fff4d8" /></g>)}
      <rect x={176} y={572} width={1100} height={32} rx={8} fill="#c98f52" /><rect x={176} y={572} width={1100} height={9} rx={4} fill="#f0c184" />
      {[380, 1070].map((x) => <g key={x} transform={`translate(${x} 910)`}><circle r={84} fill="#7a4a28" /><circle r={66} fill="#e2b06a" /><g transform={`rotate(${f1(3 * wave(t, 1))})`}>{times(10, (i) => <path key={i} transform={`rotate(${i * 36})`} d="M-6 0L-5 -72H5L6 0Z" fill="#7a4a28" />)}</g><circle r={66} fill="none" stroke="#5a3418" strokeWidth={6} /><circle r={18} fill="#d8432f" stroke="#5a3418" strokeWidth={5} /></g>)}
      {/* piramid oren */}
      {times(7, (k) => times(7 - k, (i) => <Orange key={`${k}${i}`} x={262 + i * 60 + k * 30} y={544 - k * 50} r={31} a={(i * 37 + k * 71) % 360} half={k === 0 && i % 3 === 1} />))}
      {times(9, (i) => <path key={i} transform={`translate(${250 + i * 50} ${568 - (i % 2) * 5}) rotate(${f1((i % 2 ? 24 : -24) + 4 * wave(t, 2, i * 0.13))})`} d="M0 0C-16 -8 -26 -26 -22 -44C-6 -38 4 -22 0 0Z" fill={i % 2 ? '#4f9a3f' : '#2f7a34'} />)}
      {/* gelongsor */}
      <path d="M660 424L1014 520L1034 516V544L1008 548L654 450Z" fill="#8f9ba1" /><path d="M660 424L1014 520" stroke="#e4eaec" strokeWidth={7} strokeLinecap="round" />{[720, 900].map((x) => <path key={x} d={`M${x} ${f1(440 + (x - 660) * 0.27)}V576`} stroke="#8f9ba1" strokeWidth={12} />)}
      {times(5, (i) => { const u = mod(i / 5 + t * 2), [x, y] = chute(u); return <Orange key={i} x={x} y={y - 26} r={f1(29 * Math.min(1, u / 0.07) * (1 - sm((u - 0.86) / 0.14)))} a={u * 760} />; })}
      {/* mesin pemerah */}
      <g transform="translate(1100 440)"><rect x={-86} y={-110} width={196} height={252} rx={26} fill="url(#mt)" stroke="#6b7a82" strokeWidth={5} /><circle cy={30} r={88} fill="#33434b" stroke="#6b7a82" strokeWidth={6} /><g transform={`translate(-34 30) rotate(${f1(t * 720)})`}>{times(8, (i) => <path key={i} transform={`rotate(${i * 45})`} d="M-9 -26L-6 -44H6L9 -26Z" fill="#f2a93a" />)}<circle r={33} fill="#ffcf5a" /><circle r={9} fill="#6b7a82" /><path d="M0 -26V26M-26 0H26" stroke="#d98a1c" strokeWidth={5} /></g><g transform={`translate(36 30) rotate(${f1(-t * 720 + 22.5)})`}>{times(8, (i) => <path key={i} transform={`rotate(${i * 45})`} d="M-9 -26L-6 -44H6L9 -26Z" fill="#e2852a" />)}<circle r={33} fill="#ffb84a" /><circle r={9} fill="#6b7a82" /><path d="M0 -26V26M-26 0H26" stroke="#c9701c" strokeWidth={5} /></g><rect x={-60} y={-88} width={144} height={20} rx={10} fill="#d8432f" />{times(3, (i) => <circle key={i} cx={-30 + i * 42} cy={-52} r={9} fill={['#4fbf6a', '#ffcf5a', '#e2533a'][i]} opacity={0.55 + 0.45 * wave(t, 3, i / 3)} />)}<path d="M-14 112H34V142H22V152H-2V142H-14Z" fill="#6b7a82" /></g>
      {/* gelas bergerak: satu gelas maju setiap 1/4 loop */}
      {(() => { const st = 4, q = mod(t * st), mv = sm((q - 0.72) / 0.28); return <g><rect x={960} y={668} width={500} height={20} rx={10} fill="#c98f52" /><rect x={960} y={668} width={500} height={6} rx={3} fill="#f0c184" />{times(4, (i) => { const pos = i + mv, X = 1000 + pos * 110, fill = pos < 1 ? 0 : pos >= 2 ? 1 : i === 1 && mv === 0 ? Math.min(1, q / 0.66) : 1; const o = Math.min(1, pos * 4, (4 - pos) * 3); return <g key={i} transform={`translate(${f1(X)} 668)`} opacity={f1(o * 100) / 100}><path d={`M${-27 + 5 * (1 - fill)} ${f1(-4 - 74 * fill)}H${27 - 5 * (1 - fill)}L22 -4H-22Z`} fill="url(#jc)" /><path d="M-30 -92L-23 0H23L30 -92" fill="#ffffff" fillOpacity={0.25} stroke="#ffffff" strokeWidth={5} strokeLinejoin="round" />{fill > 0.95 && <ellipse cy={-78} rx={26} ry={6} fill="#ffe08a" />}<path d="M-20 -80L-15 -14" stroke="#ffffff" strokeWidth={5} strokeOpacity={0.7} /></g>; })}{q < 0.68 && <rect x={1101} y={590} width={18} height={f1((76 - 74 * Math.min(1, q / 0.66)) * Math.min(1, q / 0.06))} rx={8} fill="#ffb62e" />}</g>; })()}
      {/* kanopi */}
      <g>{times(12, (i) => { const x = 150 + i * 96, s = 9 * wave(t, 1, -i * 0.08), c = i % 2 ? '#fff4dc' : '#e2533a'; return <g key={i}><path d={`M${x + 40 - i * 4} 150H${x + 136 - i * 4}L${x + 96} 262H${x}Z`} fill={c} /><path d={`M${x} 260H${x + 96}V${f1(290 + s * 0.4)}Q${x + 48} ${f1(336 + s)} ${x} ${f1(290 + s * 0.4)}Z`} fill={lit(c, -0.1)} /></g>; })}<rect x={186} y={138} width={1112} height={20} rx={8} fill="#8a5a34" /></g>
      {times(5, (i) => <g key={i} transform={`translate(${470 + i * 130} 262) rotate(${f1(6 * wave(t, 1, i * 0.17))})`}><path d="M0 0V56" stroke="#7a5230" strokeWidth={4} /><Orange x={0} y={80} r={24} half={i % 2 === 0} /></g>)}
      {times(5, (i) => <Orange key={i} x={1420 + i * 92 + r() * 20} y={972 + (i % 2) * 44} r={34} a={i * 70 + 24 * wave(t, 1, i * 0.2)} half={i === 2} />)}
      <Vig c="#5a2c0c" o={0.24} />
    </Svg>
  );
};
