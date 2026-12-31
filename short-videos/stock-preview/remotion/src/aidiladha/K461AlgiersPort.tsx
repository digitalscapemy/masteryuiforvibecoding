import React from 'react';
import {f1, H, Lg, lerp, mix, mod, mulberry32, Svg, times, upDown, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Vektor geometri: kasbah putih bertingkat di kanan, pelabuhan dengan kren berpusing dan kapal kontena masuk; laut jalur bersudut. */
const BL = (() => { const r = mulberry32(33), o: {x: number; y: number; w: number; h: number; c: string; wd: number; d: boolean}[] = []; for (let k = 0; k < 9; k++) for (let i = 0; i < 12; i++) { const w = 88 + r() * 60, x = 860 + i * 104 + r() * 30 - k * 14, top = 240 + k * 62 + Math.max(0, (1240 - x) * 0.42) + r() * 26; if (top > 760 || x > W + 40) continue; o.push({x, y: top, w, h: 900 - top, c: ['#fffdf6', '#f3efe4', '#fbf3df', '#e9e6dc'][Math.floor(r() * 4)], wd: 1 + Math.floor(r() * 3), d: r() > 0.72}); } return o; })();
export const K461AlgiersPort: React.FC = () => {
  const t = useT(), ship = upDown(t, 0.02, 0.42, 0.58, 0.98), cr = 34 * wave(t, 1, 0.1), sx = lerp(-520, 150, ship);
  return (
    <Svg bg="#8fd0e0">
      <defs><Lg id="sk" s={[[0, '#5fb6d6'], [0.55, '#bfe4e2'], [0.75, '#fdeccb']]} /><Lg id="se" s={[[0, '#2f86b0'], [1, '#124f78']]} /></defs>
      <rect width={W} height={H} fill="url(#sk)" />
      <circle cx={420} cy={360} r={120} fill="#ffcf4d" /><circle cx={420} cy={360} r={160} fill="none" stroke="#ffcf4d" strokeWidth={6} strokeDasharray="4 21.13" strokeLinecap="round" strokeDashoffset={f1(-t * 25.13 * 4)} />
      {times(4, (i) => <path key={i} transform={`translate(${f1(mod(i * 560 + t * 2240, 2240) - 260)} ${120 + (i % 2) * 110})`} d="M0 40A40 40 0 0 1 40 0H150A40 40 0 0 1 150 40H210A20 20 0 0 1 210 80H20A20 20 0 0 1 0 40Z" fill="#ffffff" opacity={0.85} />)}
      <path d="M0 640L260 560L470 610L700 520L900 600V700H0Z" fill="#7fb8ad" /><path d="M0 660L340 610L620 650L860 600V700H0Z" fill="#5c9d94" />
      <path d={`M780 ${H}V700Q960 420 1240 330T1920 170V${H}Z`} fill="#6fa36a" />
      {BL.map((b, i) => (
        <g key={i} transform={`translate(${f1(b.x)} ${f1(b.y)})`}><rect width={f1(b.w)} height={f1(b.h)} fill={b.c} /><rect x={f1(b.w * 0.74)} width={f1(b.w * 0.26)} height={f1(b.h)} fill={mix(b.c, '#8fa9bd', 0.42)} /><rect x={-3} y={-6} width={f1(b.w + 6)} height={9} fill={mix(b.c, '#8fa9bd', 0.3)} />
          {times(b.wd, (k) => { const X = 12 + k * ((b.w * 0.74 - 14) / b.wd), o = 0.5 + 0.5 * wave(t, 1, i * 0.137 + k * 0.3); return <g key={k} transform={`translate(${f1(X)} 20)`}><rect width={16} height={26} fill="#1f4e78" /><rect x={-3} width={f1(4 + 7 * o)} height={26} fill="#3a8fc4" /><rect x={f1(15 - 7 * o)} width={f1(4 + 7 * o)} height={26} fill="#2f7fb4" /></g>; })}
          {b.d && <path d={`M${f1(b.w * 0.14)} -6A${f1(b.w * 0.24)} ${f1(b.w * 0.26)} 0 0 1 ${f1(b.w * 0.62)} -6Z`} fill="#fffdf6" />}{i % 5 === 2 && <path d={`M4 -6v-30M${f1(b.w * 0.6)} -6v-30M4 -32Q${f1(b.w * 0.3)} ${f1(-20 + 4 * wave(t, 2, i * 0.1))} ${f1(b.w * 0.6)} -32`} stroke="#4a6076" strokeWidth={3} fill="none" />}{i % 5 === 2 && times(3, (k) => <rect key={k} x={f1(12 + k * 17)} y={-27} width={13} height={f1(20 + 3 * wave(t, 2, k * 0.2 + i * 0.1))} fill={['#ff6b4a', '#ffcf4d', '#3a8fc4'][k]} />)}</g>
      ))}
      {/* menara segi empat */}
      <g transform="translate(1440 170)"><rect x={-34} y={0} width={68} height={260} fill="#fffdf6" /><rect x={14} y={0} width={20} height={260} fill="#c4d2dc" /><rect x={-40} y={-10} width={80} height={14} fill="#3a8fc4" /><rect x={-18} y={-66} width={36} height={58} fill="#fffdf6" /><rect x={6} y={-66} width={12} height={58} fill="#c4d2dc" /><path d="M-20 -66L0 -92L20 -66Z" fill="#3a8fc4" /><path d="M0 -92V-116" stroke="#e0a63a" strokeWidth={5} /><circle cy={-104} r={6} fill="#ffcf4d" />{[36, 110].map((y) => <path key={y} d={`M-22 ${y + 50}V${y + 14}Q-9 ${y - 6} 4 ${y + 14}V${y + 50}Z`} fill="#3a8fc4" />)}</g>
      {/* laut */}
      <rect y={690} width={W} height={H - 690} fill="url(#se)" />
      {times(12, (i) => <path key={i} d={'M' + times(42, (k) => `${k * 60 - 300} ${712 + i * 32 + (k % 2 ? 9 : 0)}`).join('L')} transform={`translate(${f1((i % 2 ? 1 : -1) * 120 * mod(t * (1 + (i % 2))))} 0)`} stroke={i % 3 ? '#4fa3c6' : '#7cc3d9'} strokeOpacity={0.55} strokeWidth={4 + i * 0.4} fill="none" />)}
      {/* jeti */}
      <path d={`M760 ${H}V830H1920V${H}Z`} fill="#c9b48c" /><path d="M760 830H1920V858H760Z" fill="#e6d3a8" /><path d={times(19, (i) => `M${800 + i * 62} 858v222`).join('')} stroke="#a89066" strokeWidth={5} opacity={0.6} />
      {/* kren */}
      {[[930, 1, 0], [1420, 0.86, 0.4]].map(([x, s, p], i) => { const a = i ? 34 * wave(t, 1, p) : cr, L = 330 * Math.cos((a * Math.PI) / 180); return <g key={i} transform={`translate(${x} 830) scale(${s})`}><path d="M-46 0L-20 -250H20L46 0" fill="none" stroke="#e2532f" strokeWidth={15} /><path d="M-38 -70H38M-30 -140H30M-38 -70L30 -140M38 -70L-30 -140M-30 -140L20 -230M30 -140L-20 -230" stroke="#e2532f" strokeWidth={7} /><rect x={-34} y={-296} width={68} height={50} fill="#ffcf4d" /><rect x={-24} y={-286} width={28} height={24} fill="#1f4e78" /><path d={`M${f1(L * 0.3)} -296L${f1(-L)} -330L${f1(L * 0.3)} -316Z`} fill="#e2532f" /><path d={`M0 -296V-400L${f1(-L)} -330M0 -400L${f1(L * 0.3)} -306`} stroke="#8a2f1c" strokeWidth={5} fill="none" />{(() => { const d = 110 + 70 * wave(t, 2, p); return <g><path d={`M${f1(-L * 0.9)} -326V${f1(-326 + d)}`} stroke="#33475c" strokeWidth={4} /><rect x={f1(-L * 0.9 - 40)} y={f1(-326 + d)} width={80} height={42} fill="#3a8fc4" /><path d={`M${f1(-L * 0.9 - 20)} ${f1(-326 + d)}v42M${f1(-L * 0.9)} ${f1(-326 + d)}v42M${f1(-L * 0.9 + 20)} ${f1(-326 + d)}v42`} stroke="#1f4e78" strokeWidth={4} /></g>; })()}</g>; })}
      {times(12, (i) => <rect key={i} x={1040 + (i % 6) * 58} y={800 - Math.floor(i / 6) * 32} width={54} height={30} fill={['#ff6b4a', '#3a8fc4', '#ffcf4d', '#5c9d94'][(i * 5) % 4]} stroke="#23425c" strokeOpacity={0.4} strokeWidth={2} />)}
      {/* kapal */}
      <g transform={`translate(${f1(sx)} ${f1(900 + 5 * wave(t, 2))})`}><path d={`M-30 66Q220 ${f1(86 + 6 * wave(t, 3))} 560 66L640 84H-120Z`} fill="#bfe4ec" opacity={0.6} /><path d="M0 0H560L516 74H40Z" fill="#d8432f" /><path d="M0 0H560L548 20H10Z" fill="#fffdf6" /><path d="M31 56H527L516 74H40Z" fill="#1f3a56" />{times(15, (i) => <rect key={i} x={150 + (i % 6) * 58} y={-32 - Math.floor(i / 6) * 32} width={54} height={30} fill={['#5c9d94', '#ffcf4d', '#3a8fc4', '#ff6b4a', '#f3efe4'][(i * 3) % 5]} stroke="#23425c" strokeOpacity={0.4} strokeWidth={2} />)}<rect x={36} y={-108} width={90} height={108} fill="#fffdf6" /><rect x={100} y={-108} width={26} height={108} fill="#c4d2dc" /><path d="M44 -92h50v16h-50zM44 -64h50v12h-50z" fill="#1f4e78" /><rect x={54} y={-146} width={30} height={40} fill="#ffcf4d" /><rect x={54} y={-146} width={30} height={10} fill="#d8432f" /></g>
      <Vig c="#0c2c44" o={0.28} />
    </Svg>
  );
};
