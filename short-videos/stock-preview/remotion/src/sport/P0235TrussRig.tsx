import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const RG = ({id, s, o, c = [0.5, 0.5, 0.5]}: A) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]}>{s.map((k: A, i: number) => <stop key={i} offset={Array.isArray(k) ? k[0] : i / (s.length - 1)} stopColor={Array.isArray(k) ? k[1] : k} stopOpacity={Array.isArray(k) ? k[2] ?? 1 : o ? o[i] : 1} />)}</radialGradient>;
const R = ({f, o, ...p}: A) => <rect x={0} y={0} width={W} height={H} fill={f} opacity={o} {...p} />;
const ell = (x: number, y: number, a: number, b: number, r = 0) => { const c = Math.cos(r) * a, s = Math.sin(r) * a, d = (r * 180) / Math.PI; return `M${(x - c).toFixed(1)} ${(y - s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x + c).toFixed(1)} ${(y + s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x - c).toFixed(1)} ${(y - s).toFixed(1)}Z`; };
/** Lubang bola pickleball (n = 40 luar, 26 dalam dewan) pada sfera yang diputar a (menegak) dan b (mendatar). */
const holesD = (x: number, y: number, r: number, a = 0, b = 0, n = 40, hr = 0.115) => arr(n, (i: number) => {
  const v = 1 - (2 * (i + 0.5)) / n, q = Math.sqrt(1 - v * v), th = i * 2.399963 + a, X = q * Math.cos(th), Z0 = q * Math.sin(th), Y = v * Math.cos(b) - Z0 * Math.sin(b), Z = v * Math.sin(b) + Z0 * Math.cos(b);
  return Z < 0.08 ? '' : ell(x + X * r * 0.985, y + Y * r * 0.985, Math.max(0.1, r * hr * Z), r * hr, Math.atan2(Y, X));
}).join('');
/** Tinggi bola satu pukulan: u 0..1 dari paddle ke paddle, melantun pada ub. */
const flight = (u: number, h0 = 2.6, hm = 3, ub = 0.74, hb = 1) => { if (u < ub) { const q = u / ub; return h0 * (1 - q) + 4 * hm * q * (1 - q); } const q = (u - ub) / (1 - ub); return h0 * q + 4 * hb * q * (1 - q); };
/** Rali: n pukulan (genap) setiap loop. Pulang [s -1..1, u, arah]. */
const rally = (t: number, n = 4) => { const q = fr(t) * n, i = Math.floor(q) % 2, u = q % 1; return [i ? 1 - 2 * u : -1 + 2 * u, u, i ? -1 : 1]; };

export const P0235TrussRig = () => {
  const t = useT(), lift = 0.5 - 0.5 * Math.cos(TAU * t), y = 560 - 300 * lift, L = 700, Rr = 1780, x0 = (i: number) => L + ((Rr - L) * i) / 18, [s, u] = rally(t, 4), bx = 1240 + s * 330, by = 924 - flight(u, 2.6, 4.6) * 29, wh = lift * 1400, W1 = '#eaf6ff';
  return <S bg="#0f4c8a"><defs><RG id="bg" s={['#1a64ad', '#0e4682', '#0a3564']} c={[0.55, 0.45, 0.8]} /></defs><R f="url(#bg)" /><path d={arr(49, (i: number) => `M${i * 40} 0V1080`).join('') + arr(28, (i: number) => `M0 ${i * 40}H1920`).join('')} stroke="#7fbcf2" strokeWidth={1} opacity={0.22} /><path d={arr(10, (i: number) => `M${i * 200} 0V1080`).join('') + arr(6, (i: number) => `M0 ${i * 200}H1920`).join('')} stroke="#9fd0ff" strokeWidth={1.6} opacity={0.3} />
    <g stroke={W1} fill="none" strokeWidth={4} strokeLinejoin="round" strokeLinecap="round"><path d="M620 90H1860M620 130H1860" strokeWidth={5} /><path d={arr(31, (i: number) => `M${620 + i * 40} ${i % 2 ? 90 : 130}L${660 + i * 40} ${i % 2 ? 130 : 90}`).join('')} strokeWidth={2.5} />
      {[820, 1240, 1660].map((x, i) => <g key={i}><path d={`M${x} 190V${y - 46}`} strokeWidth={3} strokeDasharray="7 6" strokeDashoffset={-y} /><path d={`M${x} ${y - 46}L${x - 50} ${y}M${x} ${y - 46}L${x + 50} ${y}`} strokeWidth={3.5} /><circle cx={x} cy={y - 50} r={7} /><rect x={x - 24} y={134} width={48} height={60} rx={8} fill="#0e4682" /><g transform={`translate(${x} 164) rotate(${wh})`}><circle r={16} /><path d="M-16 0H16M0 -16V16" strokeWidth={2.5} /></g></g>)}
      <rect x={L} y={y} width={Rr - L} height={52} fill="#0e4682" /><path d={arr(18, (i: number) => `M${x0(i)} ${i % 2 ? y : y + 52}L${x0(i + 1)} ${i % 2 ? y + 52 : y}`).join('') + arr(19, (i: number) => `M${x0(i)} ${y}v52`).join('')} strokeWidth={2.5} />
      {arr(8, (i: number) => { const x = 770 + i * 134, a = wave(t, 1, i * 0.12) * 22; return <g key={i} transform={`translate(${x} ${y + 52})`}><path d="M-15 0V14H15V0" /><g transform={`translate(0 14) rotate(${a})`}><rect x={-17} y={2} width={34} height={44} rx={7} fill="#0e4682" /><path d="M-21 46H21" /><path d={`M-17 50L${-50} ${190 + lift * 160}M17 50L50 ${190 + lift * 160}`} strokeWidth={2} strokeDasharray="4 12" opacity={0.55} /></g></g>; })}
      <path d="M640 930H1860" strokeWidth={6} /><path d={arr(30, (i: number) => `M${650 + i * 41} 932l-22 24`).join('')} strokeWidth={2} /><path d="M1240 930V838" strokeWidth={8} /><path d="M1228 836H1252" strokeWidth={8} /><path d="M845 922V930M1635 922V930M1114 922V930M1366 922V930" strokeWidth={7} stroke="#ffd23f" /><circle cx={bx} cy={by} r={15} fill="#0e4682" stroke="#ffd23f" /><path d={holesD(bx, by, 15, t * 20, 0, 20, 0.16)} fill="#ffd23f" stroke="none" />
      <g strokeWidth={2.5} stroke="#ffd23f"><path d={`M1840 ${y + 26}V926M1828 ${y + 42}L1840 ${y + 26}L1852 ${y + 42}M1828 910L1840 926L1852 910M1790 ${y + 26}H1860`} /><path d="M845 1000H1635M861 990L845 1000L861 1010M1619 990L1635 1000L1619 1010M845 980V1020M1635 980V1020" />{arr(9, (i: number) => <path key={i} d={`M${845 + i * 98.75} 994v12`} />)}</g>
      <g opacity={0.9}><rect x={90} y={90} width={420} height={900} strokeWidth={3} strokeDasharray="2 0" opacity={0.35} /><g transform="translate(300 860)"><path d="M0 0m-74 0a74 30 0 1 0 148 0a74 30 0 1 0 -148 0M-74 0v24a74 30 0 0 0 148 0v-24" strokeWidth={3} /><g transform={`rotate(${wh / 3}) `}><path d="M0 0" /></g></g></g></g></S>;
};
