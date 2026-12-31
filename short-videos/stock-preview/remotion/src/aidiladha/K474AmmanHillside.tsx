import React, {useMemo} from 'react';
import {f1, H, mulberry32, Rg, sm, Svg, times, upDown, useT, W, wave} from './K401CounterchangeCamels';

/** Satu garis: tujuh garis langit bertingkat dilukis serentak dari kiri ke kanan membentuk bukit berumah; merpati terbang mengelilingi. */
export const K474AmmanHillside: React.FC = () => {
  const t = useT(), u = 0.24 + 0.76 * upDown((t + 0.4) % 1, 0.02, 0.44, 0.62, 0.98);
  const L = useMemo(() => times(7, (k) => {
    const r = mulberry32(k * 13 + 4), base = (x: number) => 960 - k * 96 - (230 - k * 4) * Math.exp(-(((x - 1200) / 560) ** 2)) + k * 14; let x = -20 + r() * 30, y = base(0), d = `M-30 ${f1(y)}`; const win: string[] = [];
    while (x < W + 20) {
      const w = 54 + r() * 66, top = base(x + w / 2) - 34 - r() * 60, q = r(); d += `H${f1(x)}V${f1(top)}`;
      if (q > 0.93 && k < 6) d += `H${f1(x + w * 0.2)}C${f1(x + w * 0.2)} ${f1(top - w * 0.44)} ${f1(x + w * 0.8)} ${f1(top - w * 0.44)} ${f1(x + w * 0.8)} ${f1(top)}`;
      else if (q > 0.78) d += `H${f1(x + w * 0.3)}V${f1(top - 20)}H${f1(x + w * 0.36)}V${f1(top - 34)}H${f1(x + w * 0.62)}V${f1(top - 20)}H${f1(x + w * 0.68)}V${f1(top)}`;
      else if (q > 0.62) d += `H${f1(x + w * 0.4)}V${f1(top - 40)}H${f1(x + w * 0.26)}H${f1(x + w * 0.4)}V${f1(top - 26)}H${f1(x + w * 0.56)}H${f1(x + w * 0.4)}V${f1(top)}`;
      y = base(x + w); d += `H${f1(x + w)}V${f1(y)}`;
      const n = Math.floor(w / 26); for (let i = 0; i < n; i++) { const wx = x + 11 + i * 25, wy = top + 14; if (r() > 0.25 && wy + 16 < y - 2) win.push(`M${f1(wx)} ${f1(wy)}h9v15h-9z`); }
      x += w + (r() > 0.7 ? 14 : 0);
    }
    return {d, win};
  }), []);
  const bx = -30 + u * (W + 60);
  return (
    <Svg bg="#f8f1e2">
      <defs><Rg id="bg" cx={0.62} cy={0.6} r={0.8} s={[[0, '#fffaf0'], [1, '#efe2c8']]} /><clipPath id="rv"><rect width={f1(Math.max(0, bx))} height={H} /></clipPath></defs>
      <rect width={W} height={H} fill="url(#bg)" /><circle cx={1330} cy={330} r={128} fill="#f2a65a" opacity={0.9} /><circle cx={1330} cy={330} r={150} fill="none" stroke="#f2a65a" strokeWidth={3} strokeDasharray="2 13.7" strokeLinecap="round" strokeDashoffset={f1(-t * 15.7 * 6)} />
      {[...L].reverse().map((q, i) => { const k = 6 - i; return (
        <g key={k}>
          <g clipPath="url(#rv)"><path d={q.d + `V${H + 20}H-30Z`} fill="#fbf5e8" fillOpacity={0.96} stroke="none" /><path d={q.d} fill="none" stroke="#2a2622" strokeWidth={4.4 - k * 0.3} strokeLinejoin="round" strokeLinecap="round" /></g>
          {q.win.map((w, j) => { const wx = +w.slice(1).split(' ')[0], on = sm((bx - wx - 20) / 80), g = 0.5 + 0.5 * wave(t, 1, wx / 1900 + k * 0.17); return on > 0.02 ? <path key={j} d={w} fill={g > 0.62 && j % 3 === 0 ? '#f2a65a' : 'none'} stroke="#2a2622" strokeWidth={2.4} opacity={f1(on * 100) / 100} /> : null; })}
        </g>); })}
      {/* hujung pena */}
      <g transform={`translate(${f1(bx)} ${f1(560 - 230 * Math.exp(-(((bx - 1200) / 560) ** 2)))})`} opacity={sm((0.985 - u) / 0.02)}><path d="M0 0L16 -34L190 -232L222 -204L46 -10Z" fill="#2a2622" /><path d="M0 0L16 -34L46 -10Z" fill="#e2b06a" /><path d="M60 -84L92 -58" stroke="#f2a65a" strokeWidth={9} /></g>
      {/* merpati */}
      {times(13, (i) => { const a = 6.2832 * (t + i / 13) + 0.2 * Math.sin(i * 2.1), R = 1 + 0.18 * Math.sin(i * 1.7), [x, y] = [760 + 420 * R * Math.cos(a), 190 + 96 * R * Math.sin(a) + 14 * wave(t, 2, i * 0.2)], f = -Math.sin(a) >= 0 ? 1 : -1, w = wave(t, 12, i * 0.31), s = 0.7 + 0.22 * Math.sin(a); return <g key={i} transform={`translate(${f1(x)} ${f1(y)}) scale(${f1(f * s * 100) / 100} ${f1(s * 100) / 100})`} fill="none" stroke="#2a2622" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round"><path d="M-34 4C-18 -2 6 -8 20 -10C30 -16 38 -10 42 -4C30 8 4 14 -16 8L-34 12Z" fill="#fffaf0" /><path d={`M4 -8C${f1(-4)} ${f1(-8 - 22 * w)} ${f1(-16)} ${f1(-14 - 34 * w)} ${f1(-26)} ${f1(-12 - 36 * w)}C-20 ${f1(-2 - 10 * w)} -14 2 -8 2`} fill="#fffaf0" /></g>; })}
      <path d={`M0 ${H - 5}H${W}`} stroke="#2a2622" strokeWidth={5} /><rect x={12} y={12} width={W - 24} height={H - 24} fill="none" stroke="#2a2622" strokeOpacity={0.1} strokeWidth={3} />
    </Svg>
  );
};
