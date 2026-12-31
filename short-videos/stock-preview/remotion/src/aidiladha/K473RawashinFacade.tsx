import React from 'react';
import {f1, H, Lg, lit, mulberry32, Rg, Svg, times, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Fasad Al-Balad: rawashin (tingkap kayu menganjur) turquoise dan coklat; bidai setiap satu terangkat bergilir seperti gelombang. */
const T = 4, S = [{x: 40, c: '#2f9a96', w: 300}, {x: 400, c: '#7a4a2c', w: 270}, {x: 730, c: '#3fa7a0', w: 320}, {x: 1110, c: '#8a5632', w: 260}];
const Rosh: React.FC<{c: string; w: number; h: number; t: number; ph: number; k: number}> = ({c, w, h, t, ph, k}) => {
  const o = 0.5 + 0.5 * wave(t, 1, ph), d = lit(c, -0.32), l = lit(c, 0.24), n = 3, pw = (w - 40) / n;
  return (
    <g>
      <path d={`M22 14H${w + 34}V${h + 50}H52Z`} fill="#4a3420" opacity={0.3} />
      {/* mahkota */}
      <path d={`M-8 0H${w + 8}V-14H-8Z`} fill={d} /><path d={times(Math.floor(w / 22), (i) => `M${i * 22 + 2} -14q9 -${22 + (i % 2) * 8} 18 0z`).join('')} fill={c} />
      <rect width={w} height={h} fill={c} /><rect x={w - 16} width={16} height={h} fill={d} />
      <rect x={8} y={10} width={w - 24} height={h * 0.16} fill={d} /><path d={times(Math.floor((w - 40) / 26), (i) => `M${20 + i * 26} ${10 + h * 0.08}l10 -${f1(h * 0.055)}l10 ${f1(h * 0.055)}l-10 ${f1(h * 0.055)}z`).join('')} fill={l} />
      {times(n, (i) => { const x = 16 + i * pw, y = h * 0.24, H2 = h * 0.4, a = o * 0.86, oh = H2 * (1 - a * 0.62); return (
        <g key={i} transform={`translate(${f1(x)} ${f1(y)})`}><rect width={pw - 8} height={H2} fill="#2a1a12" /><rect width={pw - 8} height={H2} fill="#ffcf7a" opacity={f1(0.55 * o * 100) / 100} /><path d={`M4 ${H2}V${H2 * 0.7}h${pw - 16}v${H2 * 0.3}z`} fill="#3a2418" opacity={0.6} />
          <path d={`M0 ${oh}L${-6 * a - 2} ${oh + 14 * a}H${pw - 6 + 6 * a}L${pw - 8} ${oh}Z`} fill="#1c100a" opacity={0.3} />
          <path d={`M0 0H${pw - 8}L${f1(pw - 8 + 7 * a)} ${f1(oh)}H${f1(-7 * a)}Z`} fill={lit(c, 0.1 + 0.16 * a)} />{times(7, (m) => { const v = (m + 0.6) / 7, yy = oh * v; return <path key={m} d={`M${f1(-7 * a * v + 5)} ${f1(yy)}H${f1(pw - 13 + 7 * a * v)}`} stroke={d} strokeWidth={f1(Math.max(2, (oh / 7) * 0.4))} />; })}</g>
      ); })}
      {/* panel bawah berkisi */}
      <rect x={8} y={h * 0.7} width={w - 24} height={h * 0.24} fill={d} />{times(n, (i) => <g key={i} transform={`translate(${f1(16 + i * pw)} ${f1(h * 0.72)})`}><rect width={f1(pw - 8)} height={f1(h * 0.2)} fill={l} opacity={0.9} /><path d={times(6, (m) => `M${f1((m * (pw - 8)) / 6)} 0L${f1(((m + 1) * (pw - 8)) / 6)} ${f1(h * 0.2)}M${f1(((m + 1) * (pw - 8)) / 6)} 0L${f1((m * (pw - 8)) / 6)} ${f1(h * 0.2)}`).join('')} stroke={d} strokeWidth={3} /></g>)}
      {/* kaki berukir */}
      <path d={`M0 ${h}H${w}L${w - 26} ${h + 22}H26Z`} fill={d} /><path d={`M26 ${h + 22}H${w - 26}L${w * 0.64} ${h + 46}H${w * 0.36}Z`} fill={c} />
      {k % 2 === 0 && times(4, (i) => <g key={i} transform={`translate(${f1(36 + (i * (w - 80)) / 3)} ${h * 0.7})`}>{times(5, (m) => <ellipse key={m} rx={6} ry={16} cy={-12} transform={`rotate(${f1(-50 + m * 25 + 5 * wave(t, 2, i * 0.2 + m * 0.1))})`} fill={m % 2 ? '#5f9a4a' : '#7fb85a'} />)}<circle cy={-24} r={7} fill="#e2476a" /></g>)}
    </g>
  );
};
export const K473RawashinFacade: React.FC = () => {
  const t = useT(), r = mulberry32(8);
  return (
    <Svg bg="#efe3cd">
      <defs><Lg id="wl" x2={1} s={[[0, '#f8efdd'], [0.7, '#eddfc4'], [1, '#d6c19c']]} /><Rg id="sn" s={[[0, '#fff6d6', 0.75], [1, '#fff6d6', 0]]} /></defs>
      <rect width={W} height={H} fill="url(#wl)" />
      <path d={times(260, () => { const x = r() * W, y = r() * H, a = 14 + r() * 44; return `M${f1(x)} ${f1(y)}l${f1(a)} ${f1(-3 + r() * 6)}l${f1(-6 + r() * 12)} ${f1(10 + r() * 18)}l${f1(-a)} ${f1(-2 + r() * 5)}z`; }).join('')} fill="#d9c5a0" opacity={0.3} />
      {[250, 606, 962].map((y) => <g key={y}><rect y={y} width={1430} height={18} fill="#d9c3a0" /><rect y={y} width={1430} height={6} fill="#fff8e6" /><path d={times(36, (i) => `M${i * 40 + 4} ${y + 18}h28l-14 14z`).join('')} fill="#cdb48c" /></g>)}
      <rect x={1410} width={26} height={H} fill="#cdb48c" /><rect x={1410} width={8} height={H} fill="#fff8e6" />
      {times(T, (j) => S.map((q, i) => { const h = 236 + ((i + j) % 2) * 26, y = -110 + j * 356 + (1 - ((i + j) % 2)) * 14; return <g key={`${i}${j}`} transform={`translate(${q.x + (j % 2 ? 6 : 0)} ${y})`}><Rosh c={(i + j) % 3 === 0 ? '#7a4a2c' : q.c} w={q.w} h={h} t={t} ph={-(i * 0.11 + j * 0.16)} k={i + j} /></g>; }))}
      <ellipse cx={f1(500 + 260 * wave(t, 1))} cy={220} rx={760} ry={560} fill="url(#sn)" opacity={0.75} />
      {/* bayang pelepah kurma di dinding kosong */}
      <g fill="#a88a5c" opacity={0.3} transform={`translate(1930 210) rotate(${f1(3 * wave(t, 1))})`}>{times(6, (i) => <path key={i} transform={`rotate(${f1(140 + i * 19 + 3 * wave(t, 2, i * 0.12))})`} d={'M0 -6C120 -40 260 -34 400 30' + times(15, (m) => `L${390 - m * 25} ${26 - m * 2.6}L${378 - m * 25} ${74 - m * 3}L${368 - m * 25} ${20 - m * 2.4}`).join('') + 'L0 8Z'} />)}</g>
      <Vig c="#4a3218" o={0.3} />
    </Svg>
  );
};
