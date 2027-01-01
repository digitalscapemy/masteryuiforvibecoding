import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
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

export const P0233UmpireChair = () => {
  const t = useT(), K = '#14365e', O = '#ff7b3a', n = 12, rot = t * TAU / n * 4, cx = 1330, cy = 250, pt = (i: number, k = 1) => { const a = rot + (i / n) * TAU; return [cx + Math.cos(a) * 360 * k, cy + 84 + Math.sin(a) * 74 * k]; };
  return <S bg="#eef4f6"><path d="M0 820H1920V1080H0Z" fill="#cfe3ea" /><path d="M0 850L1920 790V1080H0Z" fill="#8fc4d6" /><path d="M0 1010L1920 930M420 838L60 1080M980 818L900 1080" stroke="#fff" strokeWidth={13} /><path d="M0 850L1920 790" stroke="#fff" strokeWidth={13} />
    <g opacity={0.25}><ellipse cx={980 + wave(t, 1) * 12} cy={960} rx={330} ry={56} fill={K} /><path d="M1170 1000L1010 965" stroke={K} strokeWidth={14} /></g>
    <g stroke={K} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={`M120 ${640}Q520 ${672} 900 618`} strokeWidth={17} stroke="#fff" /><path d="M120 632Q520 664 900 610M120 648Q520 680 900 626" strokeWidth={4} /><path d={arr(30, (i: number) => { const x = 130 + i * 26.3, q = (x - 120) / 780; return `M${x} ${648 + 30 * 4 * q * (1 - q) * 0.9 - 22 * q}V${868 - 30 * q}`; }).join('') + arr(7, (k: number) => `M122 ${676 + k * 30}Q520 ${704 + k * 26} 900 ${650 + k * 30}`).join('')} strokeWidth={1.8} opacity={0.7} /><path d="M120 610V880M900 590V846" strokeWidth={15} /><circle cx={120} cy={602} r={11} fill={O} /><circle cx={900} cy={582} r={11} fill={O} />
      <path d="M1226 560L1130 1020M1430 560L1530 1000M1270 560L1222 960M1400 560L1440 950" strokeWidth={11} /><path d="M1210 660H1452M1190 750H1470M1172 840H1490M1152 930H1510" strokeWidth={9} /><path d="M1200 560H1456V590H1200Z" fill={O} /><path d="M1222 560V408Q1222 392 1240 392H1412Q1430 392 1430 408V560" fill="#fff" /><path d="M1242 420H1410V530H1242Z" fill="#cfe3ea" /><path d="M1178 500H1222M1430 500H1480M1186 500V560M1470 500V560" strokeWidth={9} />
      <path d="M1456 470h92l14 62h-106Z" fill="#fff" /><path d="M1474 490h56M1478 508h60" strokeWidth={4} /><path d={`M${cx} ${cy}V560`} strokeWidth={9} />
      {arr(n, (i: number) => { const a = pt(i), e = pt(i + 1), m = pt(i + 0.5, 1.03), front = Math.sin(rot + ((i + 0.5) / n) * TAU); return [front, <path key={i} d={`M${cx} ${cy - 40}Q${(cx + a[0]) / 2} ${cy - 30 + (a[1] - cy) * 0.2} ${a[0]} ${a[1]}Q${m[0]} ${m[1] - 16} ${e[0]} ${e[1]}Q${(cx + e[0]) / 2} ${cy - 30 + (e[1] - cy) * 0.2} ${cx} ${cy - 40}Z`} fill={i % 2 ? O : '#fff'} strokeWidth={5} />]; }).sort((a: A, b: A) => a[0] - b[0]).map((x: A) => x[1])}<path d={`M${cx} ${cy - 40}V${cy - 74}`} strokeWidth={9} /><circle cx={cx} cy={cy - 82} r={10} fill={O} />
      {(() => { const [s, u] = rally(t, 4), x = 510 + s * 330, y = 800 - flight(u, 2.4, 6.5) * 56; return <><ellipse cx={x} cy={880 - s * 14} rx={24} ry={6} fill={K} stroke="none" opacity={0.3} /><circle cx={x} cy={y} r={30} fill="#fff6a8" strokeWidth={5} /><path d={holesD(x, y, 30, t * 20, 0.5)} fill={K} stroke="none" /></>; })()}</g></S>;
};
