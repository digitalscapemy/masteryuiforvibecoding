import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Risograph: pedimen bank disangga empat tiang syiling yang menyusut tak sekata sehingga bumbung senget. */
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const DOT: React.FC<{id: string; c: string; s: number; r: number; a: number}> = ({id, c, s, r, a}) => <pattern id={id} width={s} height={s} patternUnits="userSpaceOnUse" patternTransform={`rotate(${a})`}><circle cx={s / 2} cy={s / 2} r={r} fill={c} /></pattern>;
const GR = many(6, 420, (r) => ({x: r() * W, y: r() * H, s: 1 + r() * 2.6}));
const XS = [500, 800, 1120, 1420];

export const W217CoinColumns: React.FC = () => {
  const t = useT();
  const n = XS.map((_, i) => 12 + 5 * wave(t, 1, 0.25 - i * 0.13)), hh = 25, top = n.map((v) => 900 - v * hh), sl = (top[3] - top[0]) / (XS[3] - XS[0]), mid = (top[0] + top[3]) / 2, ang = Math.atan(sl) * 180 / Math.PI;
  const lineY = (x: number) => mid + (x - 960) * sl, tops = XS.map((x) => lineY(x));
  return (
    <AbsoluteFill style={{background: '#f6efe0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <DOT id="d1" c="#ff4b3e" s={13} r={4.2} a={20} /><DOT id="d2" c="#1f4fb8" s={12} r={3.6} a={50} /><DOT id="d3" c="#1f4fb8" s={15} r={2.4} a={10} />
        </defs>
        <rect width={W} height={H} fill="#f6efe0" />
        <circle cx={960} cy={560} r={520} fill="#ffc9b8" /><circle cx={960} cy={560} r={520} fill="url(#d1)" opacity={0.35} /><g transform={`rotate(${t * 15} 960 560)`}>{seq(24).map((i) => <path key={i} transform={`rotate(${i * 15} 960 560)`} d="M960 20L972 -120H948Z" fill="#ff4b3e" opacity={0.75} />)}</g>
        <path d="M0 940H1920V1080H0Z" fill="#1f4fb8" /><path d="M0 940H1920V1080H0Z" fill="url(#d1)" opacity={0.5} transform="translate(5 -4)" />
        <rect x={330} y={900} width={1260} height={42} fill="#1f4fb8" /><rect x={336} y={894} width={1260} height={20} fill="#ff4b3e" opacity={0.85} />
        {XS.map((x, i) => { const H0 = 900 - tops[i], c = Math.max(4, Math.round(H0 / hh)), st = H0 / c; return <g key={x}>
          {seq(c).map((k) => { const y = 900 - (k + 1) * st, dx = Math.sin(k * 2.1 + i) * 9 + wave(t, 2, k * 0.06 + i * 0.2) * k * 0.35, w = 84; return <g key={k} transform={`translate(${x + dx} ${y})`}><path d={`M${-w} 8V${st + 6}Q0 ${st + 32} ${w} ${st + 6}V8Z`} fill="#1f4fb8" /><path d={`M${-w + 6} 6V${st}Q0 ${st + 25} ${w + 5} ${st}V6Z`} fill="#ffb347" /><path d={`M10 14V${st + 17}Q60 ${st + 14} ${w + 5} ${st}V6Z`} fill="url(#d1)" opacity={0.9} />{seq(9).map((q) => <path key={q} d={`M${-66 + q * 17} ${17 - Math.abs(q - 4) * 1.4}v${st - 4}`} stroke="#1f4fb8" strokeWidth={3.5} />)}<ellipse cy={6} rx={w} ry={19} fill="#1f4fb8" /><ellipse cx={5} cy={3} rx={w - 2} ry={17} fill="#ffd27a" /></g>; })}
        </g>; })}
        <g transform={`translate(960 ${mid}) rotate(${ang})`}>
          <rect x={-590} y={-52} width={1180} height={56} fill="#1f4fb8" /><rect x={-583} y={-58} width={1180} height={50} fill="#fffaf0" /><rect x={-583} y={-58} width={1180} height={50} fill="url(#d3)" opacity={0.6} />{seq(26).map((i) => <rect key={i} x={-566 + i * 44.6} y={-30} width={24} height={20} fill="#1f4fb8" />)}
          <path d="M-640 -56L0 -292L640 -56Z" fill="#1f4fb8" /><path d="M-618 -64L7 -294L640 -64Z" fill="#ff4b3e" opacity={0.92} /><path d="M-440 -84L4 -248L450 -84Z" fill="#fffaf0" /><path d="M-440 -84L4 -248L450 -84Z" fill="url(#d2)" opacity={0.7} /><circle cy={-140} r={42} fill="#1f4fb8" /><circle cx={5} cy={-144} r={36} fill="#ffb347" />
        </g>
        {GR.map((g, i) => <circle key={i} cx={g.x} cy={g.y} r={g.s} fill={i % 3 ? '#f6efe0' : '#1f4fb8'} opacity={i % 3 ? 0.8 : 0.35} />)}
      </svg>
    </AbsoluteFill>
  );
};
