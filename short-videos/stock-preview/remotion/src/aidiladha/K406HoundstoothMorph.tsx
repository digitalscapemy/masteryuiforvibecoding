import React from 'react';
import {clamp, f1, H, Lg, lerp, mix, mulberry32, Rg, Svg, times, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Kain bulu houndstooth: gigi corak memanjang/mengecut (0 = petak dam, 1 = houndstooth) mengikut gelombang; tekstur twill di atas. */
const S = 60, NX = 25, NY = 19;
export const K406HoundstoothMorph: React.FC = () => {
  const t = useT(), r = mulberry32(3);
  let dark = '', red = '';
  for (let j = -1; j < NY; j++) for (let i = -1; i < NX; i++) {
    if ((i + j) % 2) continue;
    const x = i * S, y = j * S, k = clamp(0.5 + 0.62 * wave(t, 1, -(i * 0.035 + j * 0.05))), e = S * 0.5 * k, h = S / 2;
    // petak + 4 gigi serong gaya houndstooth
    const p = `M${x} ${y}H${x + S}V${y + S}H${x}Z` + `M${x} ${y}V${f1(y + h)}L${f1(x - e)} ${f1(y + h + e)}V${f1(y + h + e - h * k)}Z` + `M${x} ${f1(y + h)}V${y + S}L${f1(x - e)} ${f1(y + S + e)}V${f1(y + S + e - h * k)}Z`
      + `M${x + S} ${y}V${f1(y + h)}L${f1(x + S + e)} ${f1(y - e + h - h * k)}V${f1(y - e)}Z` + `M${x} ${y}H${f1(x + h)}L${f1(x + h + e)} ${f1(y - e)}H${f1(x + h + e - h * k)}Z` + `M${f1(x + h)} ${y + S}H${x + S}L${f1(x + h + (h - e))} ${f1(y + S + e)}H${f1(x + (h - e))}Z`;
    if ((i * 7 + j * 3) % 26 === 0) red += p; else dark += p;
  }
  return (
    <Svg bg="#efe6d6">
      <defs>
        <pattern id="tw" width={8} height={8} patternUnits="userSpaceOnUse"><path d="M-2 10L10 -2M-2 2L2 -2M6 10L10 6" stroke="#fff" strokeOpacity={0.13} strokeWidth={2.4} /><path d="M-2 6L6 -2M2 10L10 2" stroke="#000" strokeOpacity={0.14} strokeWidth={1.6} /></pattern>
        <Lg id="fade" x2={1} y2={0} s={[[0, '#efe6d6', 0], [0.56, '#efe6d6', 0], [0.74, '#efe6d6', 0.94], [1, '#efe6d6', 1]]} />
        <Lg id="lbl" y2={1} s={[[0, '#a83a2a'], [1, '#7f2519']]} /><Rg id="lt" s={[[0, '#fff6e0', 0.5], [1, '#fff6e0', 0]]} />
      </defs>
      <path d={dark} fill="#24262b" /><path d={red} fill="#a83a2a" />
      <rect width={W} height={H} fill="url(#fade)" />
      <path d={`M1330 0V${H}`} stroke="#c9b89a" strokeWidth={3} /><path d={times(28, (i) => `M1344 ${f1(((i + t * 4) % 28) * 40 - 20)}v22`).join('')} stroke="#a83a2a" strokeWidth={6} strokeLinecap="round" />
      <rect width={W} height={H} fill="url(#tw)" />
      <path d={times(420, () => { const x = r() * W, y = r() * H, a = r() * 6.28, l = 6 + r() * 14; return `M${f1(x)} ${f1(y)}q${f1(l * Math.cos(a))} ${f1(l * Math.sin(a))} ${f1(l * 1.6 * Math.cos(a + 0.7))} ${f1(l * 1.6 * Math.sin(a + 0.7))}`; }).join('')} stroke={mix('#8a7a63', '#ffffff', 0.2)} strokeOpacity={0.45} strokeWidth={1.2} fill="none" />
      <ellipse cx={f1(lerp(560, 760, 0.5 + 0.5 * wave(t, 1)))} cy={430} rx={760} ry={560} fill="url(#lt)" />
      <Vig c="#2a1c10" o={0.38} />
    </Svg>
  );
};
