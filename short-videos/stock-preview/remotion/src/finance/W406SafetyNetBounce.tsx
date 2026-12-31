import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Line art: jaring keselamatan menangkap syiling yang jatuh dan melantunkannya. */
const X0 = 360, X1 = 1560, Y = 640, NX = 24, NY = 7;
const DROP = [{x: 0.3, p: 0, r: 58}, {x: 0.52, p: 0.36, r: 74}, {x: 0.71, p: 0.68, r: 52}];
const dipOf = (u: number) => (u < 0.3 ? 0 : u < 0.98 ? Math.exp(-(u - 0.3) * 6.5) * Math.sin(((u - 0.3) / 0.68) * TAU * 2.5) * 1.35 : 0);
export const W406SafetyNetBounce: React.FC = () => {
  const t = useT();
  const st = DROP.map((d) => { const u = (t + d.p) % 1; return {...d, u, dip: dipOf(u)}; });
  const z = (a: number) => { let s = 46 * Math.sin(Math.PI * a) + 7 * wave(t, 2, a) * Math.sin(Math.PI * a); st.forEach((d) => { s += d.dip * d.r * 2.7 * Math.exp(-(((a - d.x) / 0.13) ** 2)) * Math.min(1, Math.sin(Math.PI * a) * 1.6); }); return s; };
  const pt = (i: number, j: number) => { const a = i / NX, b = j / NY, dp = b * 150, k = 1 - 0.1 * b; return [960 + (X0 + a * (X1 - X0) - 960) * (1.12 - 0.12 * b) * k + b * 0, Y + dp - 70 + z(a) * (0.55 + 0.45 * Math.sin(Math.PI * (0.15 + 0.7 * b)))]; };
  const path = (p: number[][]) => p.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join('');
  const rows = Array.from({length: NY + 1}, (_, j) => path(Array.from({length: NX + 1}, (_, i) => pt(i, j)))), cols = Array.from({length: NX + 1}, (_, i) => path(Array.from({length: NY + 1}, (_, j) => pt(i, j))));
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="bg" cx="0.5" cy="0.55" r="0.7"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#ece8df" /></radialGradient><radialGradient id="sh"><stop offset="0" stopColor="#1a1a22" stopOpacity="0.2" /><stop offset="1" stopColor="#1a1a22" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#bg)" />
      <ellipse cx={960} cy={985} rx={820} ry={52} fill="url(#sh)" />
      <g fill="none" stroke="#1d1d26" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round">
        <path d="M80 980H1840" /><path d="M120 1000h90M260 1006h40M1480 1004h120M1660 1000h40" strokeWidth={3} />
        {[-1, 1].map((s) => { const px = 960 + s * 760; return <g key={s}><path d={`M${px} 980V470M${px + s * 34} 980V470`} fill="#fff" /><path d={`M${px} 470H${px + s * 34}`} />{Array.from({length: 12}, (_, i) => <path key={i} d={`M${px} ${500 + i * 40}L${px + s * 34} ${520 + i * 40}L${px} ${540 + i * 40}`} strokeWidth={3} />)}<path d={`M${px - s * 24} 980H${px + s * 62}`} strokeWidth={10} /><circle cx={px + s * 17} cy={452} r={16} fill="#f0b63c" /><path d={`M${px + s * 34} 500L${px + s * 150} 980M${px + s * 34} 620L${px + s * 110} 980`} strokeWidth={3} /></g>; })}
      </g>
      <g fill="none" stroke="#1d1d26" strokeLinecap="round">
        {[-1, 1].map((s) => { const c0 = s < 0 ? pt(0, 0) : pt(NX, 0), c1 = s < 0 ? pt(0, NY) : pt(NX, NY), px = 960 + s * 760; return <g key={s} strokeWidth={4}><path d={`M${px} 500L${c0[0]} ${c0[1]}`} /><path d={`M${px} 720L${c1[0]} ${c1[1]}`} /><path d={`M${px} 610L${(c0[0] + c1[0]) / 2} ${(c0[1] + c1[1]) / 2}`} strokeWidth={3} />{[c0, c1].map((c, i) => <circle key={i} cx={c[0]} cy={c[1]} r={9} fill="#f0b63c" strokeWidth={3} />)}</g>; })}
        <path d={rows.slice(0, 4).join('')} strokeWidth={2.4} /><path d={cols.join('')} strokeWidth={2.2} opacity={0.85} />
      </g>
      {st.map((d, i) => {
        const nx = pt(d.x * NX, 3.2), rest = nx[1] - d.r * 0.86; let y, o = 1, sc = 1;
        if (d.u < 0.3) { const f = d.u / 0.3; y = -120 + (rest + 120) * f * f; } else { const v = d.u - 0.3; const h = v < 0.16 ? 0 : v < 0.4 ? 300 * Math.sin(((v - 0.16) / 0.24) * Math.PI) : 0; y = rest - h; if (d.u > 0.86) { sc = Math.max(0, 1 - (d.u - 0.86) / 0.12); o = sc; } }
        const flip = d.u < 0.3 ? Math.cos(d.u * 10.5 * Math.PI / 3.15 * 2) : d.u < 0.7 && d.u > 0.46 ? Math.cos((d.u - 0.46) / 0.24 * TAU) : 1, sx = 0.16 + 0.84 * Math.abs(flip);
        return <g key={i} transform={`translate(${nx[0]} ${y}) scale(${sc})`} opacity={o}>
          {d.u < 0.3 && d.u > 0.08 && [-0.6, 0, 0.6].map((k) => <path key={k} d={`M${k * d.r} ${-d.r - 26}v${-70 - 40 * (1 - Math.abs(k))}`} stroke="#1d1d26" strokeWidth={4} strokeLinecap="round" />)}
          <g transform={`scale(${sx} 1)`}><circle cx={9} r={d.r} fill="#c98b20" stroke="#1d1d26" strokeWidth={5} /><circle r={d.r} fill="#f0b63c" stroke="#1d1d26" strokeWidth={5} /><circle r={d.r * 0.72} fill="none" stroke="#1d1d26" strokeWidth={3} /><path d={`M${-d.r * 0.3} ${d.r * 0.25}L${-d.r * 0.05} ${-d.r * 0.05}L${d.r * 0.1} ${d.r * 0.1}L${d.r * 0.36} ${-d.r * 0.28}M${d.r * 0.12} ${-d.r * 0.3}H${d.r * 0.37}V${-d.r * 0.04}`} stroke="#1d1d26" strokeWidth={5} fill="none" strokeLinejoin="round" strokeLinecap="round" /></g></g>;
      })}
      <g fill="none" stroke="#1d1d26" strokeLinecap="round"><path d={rows.slice(4).join('')} strokeWidth={2.6} /><path d={rows[NY]} strokeWidth={7} /><path d={rows[0]} strokeWidth={5} /></g>
      {st.map((d, i) => d.u > 0.3 && d.u < 0.42 ? <g key={i} transform={`translate(${pt(d.x * NX, 3)[0]} ${pt(d.x * NX, 3)[1]})`} stroke="#d8432f" strokeWidth={5} strokeLinecap="round" opacity={1 - (d.u - 0.3) / 0.12}>{[-150, -125, -55, -30].map((a) => { const c = Math.cos(a * TAU / 360), s = Math.sin(a * TAU / 360), q = 100 + (d.u - 0.3) * 500; return <path key={a} d={`M${c * q} ${s * q}L${c * (q + 34)} ${s * (q + 34)}`} />; })}</g> : null)}
    </svg></AbsoluteFill>
  );
};
