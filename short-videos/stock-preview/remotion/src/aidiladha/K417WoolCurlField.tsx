import React, {useMemo} from 'react';
import {f1, H, Lg, mix, mulberry32, Rg, Svg, times, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Bulu biri-biri: ratusan ikal pusar tersusun rapat; kelegaan ikal bernafas mengikut gelombang angin. */
export const K417WoolCurlField: React.FC = () => {
  const t = useT();
  const cur = useMemo(() => { const r = mulberry32(14), o: {x: number; y: number; s: number; a: number; d: number; k: number}[] = []; for (let j = -1; j < 13; j++) for (let i = -1; i < 21; i++) o.push({x: i * 98 + (j % 2 ? 49 : 0) + (r() - 0.5) * 34, y: j * 90 + (r() - 0.5) * 30, s: 60 + r() * 20, a: r() * 6.28, d: r() > 0.5 ? 1 : -1, k: r()}); return o; }, []);
  return (
    <Svg bg="#a08a6c">
      <defs>
        <Rg id="base" cx={0.35} cy={0.3} r={0.9} s={[[0, '#d8c4a2'], [0.6, '#b59a75'], [1, '#7a6248']]} />
        <Rg id="sun" s={[[0, '#fff6df', 0.7], [1, '#fff6df', 0]]} /><Lg id="cp" x1={1} y1={0} x2={0.35} y2={0.7} s={[[0, '#fbf3e2', 0.93], [0.45, '#fbf3e2', 0.6], [1, '#fbf3e2', 0]]} />
      </defs>
      <rect width={W} height={H} fill="url(#base)" />
      {cur.map((c, i) => {
        const w = wave(t, 1, -(c.x * 0.5 + c.y) / 1500), turns = 1.75 + 0.55 * w, sc = 1 + 0.1 * w, rot = c.a + 0.5 * wave(t, 1, -(c.x * 0.5 + c.y) / 1500 + 0.2);
        const p = times(24, (n) => { const k = n / 23, a = rot + c.d * k * turns * 6.2832, q = c.s * sc * (1 - k * 0.93) ** 0.86; return `${f1(q * Math.cos(a))} ${f1(q * Math.sin(a) * 0.94)}`; }).join('L');
        const col = mix(mix('#e6d6b8', '#fffaf0', 0.5 + 0.5 * w), '#d9c19a', c.k * 0.4);
        return <g key={i} transform={`translate(${f1(c.x + 8 * w)} ${f1(c.y - 4 * w)})`} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={`M${p}`} transform="translate(5 8)" stroke="#6e563b" strokeOpacity={0.5} strokeWidth={21} /><path d={`M${p}`} stroke={mix(col, '#8d7350', 0.38)} strokeWidth={19} /><path d={`M${p}`} transform="translate(-2 -3)" stroke={col} strokeWidth={11} /></g>;
      })}
      <ellipse cx={f1(640 + 160 * wave(t, 1))} cy={360} rx={760} ry={560} fill="url(#sun)" opacity={0.55} />
      <rect width={W} height={H} fill="url(#cp)" />
      <Vig c="#3f2c18" o={0.42} cx={0.6} cy={0.42} />
    </Svg>
  );
};
