import React, {useMemo} from 'react';
import {f1, H, Lg, lit, mulberry32, Rg, Svg, TAU, times, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Terrazzo: serpihan batu hanyut dalam pusaran perlahan (orbit elips berfasa ikut kedudukan) dan berpusing penuh; tompok tengah lapang. */
const COL = ['#e07a5f', '#2f6f73', '#f2b880', '#3d405b', '#81b29a', '#d9a6a0', '#1f3d4a', '#ffffff', '#c98b4b'];
export const K416TerrazzoTide: React.FC = () => {
  const t = useT();
  const chips = useMemo(() => {
    const r = mulberry32(44), out: {x: number; y: number; s: number; d: string; hl: string; c: string; k: number; a: number}[] = [];
    let tries = 0;
    while (out.length < 330 && tries++ < 9000) {
      const s = out.length < 46 ? 46 + r() * 40 : out.length < 140 ? 20 + r() * 20 : 6 + r() * 11, x = r() * (W + 160) - 80, y = r() * (H + 160) - 80;
      if (((x - 960) / 520) ** 2 + ((y - 540) / 250) ** 2 < 1 || out.some((o) => Math.hypot(o.x - x, o.y - y) < (o.s + s) * 1.02 + 5)) continue;
      const n = 5 + Math.floor(r() * 4), p = times(n, (i) => { const a = ((i + r() * 0.6) / n) * TAU, q = s * (0.66 + r() * 0.36); return [q * Math.cos(a) * 1.05, q * Math.sin(a) * 0.86]; });
      out.push({x, y, s, d: 'M' + p.map((v) => v.map(f1).join(' ')).join('L') + 'Z', hl: 'M' + p.map((v) => v.map((z) => f1(z * 0.62)).join(' ')).join('L') + 'Z', c: COL[Math.floor(r() * COL.length)], k: s > 40 ? 0 : [-1, 1, 1, -1, 2][Math.floor(r() * 5)], a: r() * 360});
    }
    return out;
  }, []);
  const dust = useMemo(() => { const r = mulberry32(9); return times(5, () => times(170, () => `M${f1(r() * W)} ${f1(r() * H)}h.1`).join('')); }, []);
  return (
    <Svg bg="#f3efe8">
      <defs><Lg id="bs" x2={1} s={[[0, '#fbf8f2'], [1, '#e8e1d6']]} /><Lg id="pol" x2={1} y2={0} s={[[0, '#ffffff', 0], [0.45, '#ffffff', 0.5], [0.55, '#ffffff', 0.5], [1, '#ffffff', 0]]} /><Rg id="cc" s={[[0, '#fffdf9', 0.9], [0.7, '#fffdf9', 0.5], [1, '#fffdf9', 0]]} /></defs>
      <rect width={W} height={H} fill="url(#bs)" />
      {dust.map((d, i) => <path key={i} d={d} stroke={['#b9ab96', '#7f8f8c', '#d39c86', '#9aa7a0', '#cdbfa6'][i]} strokeWidth={3 + i} strokeLinecap="round" opacity={0.55} />)}
      <ellipse cx={960} cy={540} rx={640} ry={340} fill="url(#cc)" />
      {chips.map((c, i) => {
        const ph = Math.atan2(c.y - 540, c.x - 960) / TAU, R = 26, dx = R * wave(t, 1, ph * 2), dy = R * 0.7 * wave(t, 1, ph * 2 + 0.25), rot = c.a + (c.k === 0 ? 16 * wave(t, 1, i * 0.13) : 360 * c.k * t);
        return <g key={i} transform={`translate(${f1(c.x + dx)} ${f1(c.y + dy)}) rotate(${f1(rot)})`}><path d={c.d} fill={c.c} stroke={lit(c.c, -0.16)} strokeWidth={1.6} />{c.s > 18 && <path d={c.hl} fill={lit(c.c, 0.14)} opacity={0.7} />}{c.s > 40 && <path d={`M${f1(-c.s * 0.4)} ${f1(c.s * 0.1)}q${f1(c.s * 0.3)} ${f1(-c.s * 0.3)} ${f1(c.s * 0.7)} ${f1(-c.s * 0.1)}M${f1(-c.s * 0.2)} ${f1(c.s * 0.32)}q${f1(c.s * 0.2)} ${f1(-c.s * 0.16)} ${f1(c.s * 0.5)} ${f1(-c.s * 0.04)}`} stroke={lit(c.c, 0.4)} strokeOpacity={0.6} strokeWidth={2.4} fill="none" />}</g>;
      })}
      <g transform={`translate(${f1(-1200 + t * 4300)} 0) skewX(-24)`}><rect width={620} height={H} fill="url(#pol)" opacity={0.55} /></g>
      <Vig c="#4a3a2a" o={0.2} />
    </Svg>
  );
};
