import React from 'react';
import {f1, H, Lg, lit, mix, poly, Svg, times, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Corak kiub isometrik hitam berjalur emas geometri; setiap kiub naik turun mengikut gelombang bulat. */
const S = 92, CX = S * Math.cos(Math.PI / 6), CY = S * 0.5;
export const K431RhombilleCubes: React.FC = () => {
  const t = useT(), cubes: {x: number; y: number; z: number; k: number}[] = [];
  for (let r = -2; r < 17; r++) for (let c = -2; c < 14; c++) { const x = c * 2 * CX + (r % 2 ? CX : 0) - 40, y = 250 + r * (CY * 1.5 + S * 0.25) * 1.0 + r * 0; const d = Math.hypot(x - 1250, (y - 700) * 1.6) / 900; cubes.push({x, y, z: 0.5 + 0.5 * wave(t, 1, -d), k: d}); }
  return (
    <Svg bg="#d8c6a6">
      <defs>
        <Lg id="bg" s={[[0, '#efe3cb'], [0.35, '#d9c7a5'], [1, '#a68c62']]} /><Lg id="tp" x2={1} s={[[0, '#4a4a50'], [1, '#26262b']]} />
        <Lg id="fd" s={[[0, '#efe3cb', 1], [0.2, '#efe3cb', 0.92], [0.42, '#efe3cb', 0]]} /><Lg id="gd" x2={1} y2={0} s={[[0, '#a8741c'], [0.5, '#f7dd8c'], [1, '#b8862a']]} />
      </defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {cubes.map((q, i) => {
        const h = S * (0.62 + 0.9 * q.z), y = q.y - 74 * q.z, x = q.x, g = q.z;
        const T = [[x, y - CY], [x + CX, y], [x, y + CY], [x - CX, y]], L = [[x - CX, y], [x, y + CY], [x, y + CY + h], [x - CX, y + h]], R = [[x + CX, y], [x, y + CY], [x, y + CY + h], [x + CX, y + h]];
        const band = (a: number[], b: number[], k: number, w: number) => poly([[a[0], a[1] + k], [b[0], b[1] + k], [b[0], b[1] + k + w], [a[0], a[1] + k + w]]);
        const e = h * 0.2, w = 15, m = (a: number[], b: number[]) => times(4, (n) => { const u = (n + 0.5) / 4, px = a[0] + (b[0] - a[0]) * u, py = a[1] + (b[1] - a[1]) * u + e + w / 2; return `M${f1(px - 5)} ${f1(py)}l5 -4l5 4l-5 4z`; }).join('');
        return (
          <g key={i}>
            <path d={poly(L)} fill={mix('#131316', '#2a2a30', g * 0.8)} /><path d={poly(R)} fill={mix('#0a0a0c', '#17171b', g)} />
            <path d={band(T[3], T[2], e, w)} fill={mix('#8a641f', '#e9bd55', g)} /><path d={band(T[2], T[1], e, w)} fill={mix('#6b4a14', '#b98a30', g)} /><path d={m(T[3], T[2]) + m(T[2], T[1])} fill="#1a140a" />
            <path d={poly(T)} fill={mix('#2b2b31', '#57565d', g)} /><path d={`M${f1(T[3][0])} ${f1(T[3][1])}L${f1(T[0][0])} ${f1(T[0][1])}L${f1(T[1][0])} ${f1(T[1][1])}`} fill="none" stroke={lit('#57565d', 0.35)} strokeOpacity={0.35 + 0.5 * g} strokeWidth={2.4} />
          </g>
        );
      })}
      <rect width={W} height={H} fill="url(#fd)" />
      <Vig c="#3a2a12" o={0.36} />
    </Svg>
  );
};
