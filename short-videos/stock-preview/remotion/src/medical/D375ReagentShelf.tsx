import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Rak botol reagen di hadapan tingkap kaca berwarna: cahaya menyapu, bayang warna jatuh ke dinding dan meja. */
const r = mulberry32(375), LD = '#1c1512';
const CO = [['#ffb13d', '#b85a08'], ['#3f6fff', '#122a8c'], ['#3fc47a', '#0c5a34'], ['#e8504a', '#7a1420'], ['#8f5be0', '#3a1a80'], ['#5fd0d8', '#13616e']];
const BT = [0, 1].flatMap((s) => { const o = []; let x = 300; while (x < 1600) { const w = 84 + r() * 60, k = Math.floor(r() * 4), h = 170 + r() * 130; o.push({s, x: x + w / 2, w, h: k === 2 ? Math.min(h, 200) : h, k, c: Math.floor(r() * 6), l: 0.35 + r() * 0.4, p: r()}); x += w + 24 + r() * 16; } return o; });
const PAN = Array.from({length: 12}, (_, i) => Array.from({length: 7}, (_, j) => ({c: (i * 5 + j * 3 + Math.floor(r() * 3)) % 6, l: r()})));
const pth = (b: typeof BT[0], m = 0) => { const w = b.w / 2 - m, h = b.h - m; return b.k === 0 ? `M${-w} -6Q${-w} 0 ${-w + 8} 0H${w - 8}Q${w} 0 ${w} -6V${-h * 0.66}Q${w} ${-h * 0.78} ${w * 0.36} ${-h * 0.84}V${-h}H${-w * 0.36}V${-h * 0.84}Q${-w} ${-h * 0.78} ${-w} ${-h * 0.66}Z` : b.k === 1 ? `M${-w} -6Q${-w} 0 ${-w + 8} 0H${w - 8}Q${w} 0 ${w} -10L${w * 0.32} ${-h * 0.62}V${-h}H${-w * 0.32}V${-h * 0.62}L${-w} -10Z` : b.k === 2 ? `M${-w * 0.6} 0H${w * 0.6}Q${w * 1.25} ${-h * 0.3} ${w * 0.8} ${-h * 0.56}Q${w * 0.5} ${-h * 0.72} ${w * 0.34} ${-h * 0.76}V${-h}H${-w * 0.34}V${-h * 0.76}Q${-w * 0.5} ${-h * 0.72} ${-w * 0.8} ${-h * 0.56}Q${-w * 1.25} ${-h * 0.3} ${-w * 0.6} 0Z` : `M${-w * 0.8} -6Q${-w * 0.8} 0 ${-w * 0.7} 0H${w * 0.7}Q${w * 0.8} 0 ${w * 0.8} -6V${-h * 0.86}H${w * 0.6}V${-h}H${-w * 0.6}V${-h * 0.86}H${-w * 0.8}Z`; };

export const D375ReagentShelf: React.FC = () => {
  const t = useT(), sun = 960 + 760 * wave(t, 1), YS = [470, 850];
  const lit = (x: number) => Math.exp(-(((x - sun) / 420) ** 2));
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>{CO.map((c, i) => <linearGradient key={i} id={`b${i}`}><stop offset="0" stopColor={c[1]} /><stop offset="0.25" stopColor={c[0]} /><stop offset="0.65" stopColor={c[0]} stopOpacity="0.85" /><stop offset="1" stopColor={c[1]} /></linearGradient>)}<radialGradient id="sn"><stop offset="0" stopColor="#fff6d8" stopOpacity="0.85" /><stop offset="0.5" stopColor="#ffe6a8" stopOpacity="0.3" /><stop offset="1" stopColor="#ffe6a8" stopOpacity="0" /></radialGradient><linearGradient id="wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9a6438" /><stop offset="1" stopColor="#4d2c16" /></linearGradient><radialGradient id="v" cx="0.5" cy="0.45" r="0.75"><stop offset="0.5" stopColor="#120a08" stopOpacity="0" /><stop offset="1" stopColor="#120a08" stopOpacity="0.8" /></radialGradient></defs>
      <rect width={W} height={H} fill="#2a1d18" />
      {/* tingkap berpetak kaca pudar */}
      <g>{PAN.map((c, i) => c.map((p, j) => { const x = i * 160, y = j * 150 - 10, L = lit(x + 80), cc = CO[p.c]; return <g key={`${i}${j}`}><rect x={x} y={y} width={160} height={150} fill={cc[1]} /><path d={`M${x + 80} ${y}L${x + 160} ${y + 75}L${x + 80} ${y + 150}L${x} ${y + 75}Z`} fill={cc[0]} opacity={0.32 + 0.6 * L} /><path d={`M${x} ${y}h80l-80 75ZM${x + 160} ${y + 150}h-80l80 -75Z`} fill={CO[(p.c + 2) % 6][0]} opacity={0.16 + 0.5 * L} /><path d={`M${x + 80} ${y}L${x + 160} ${y + 75}L${x + 80} ${y + 150}L${x} ${y + 75}ZM${x} ${y}h160v150h-160Z`} fill="none" stroke={LD} strokeWidth={7} strokeLinejoin="round" /></g>; }))}</g>
      <circle cx={sun} cy={330} r={620} fill="url(#sn)" />
      <path d="M0 0H200V1080H0ZM1720 0H1920V1080H1720Z" fill="#1f1410" /><path d="M200 0V1080M1720 0V1080" stroke="#6b4526" strokeWidth={26} /><path d="M192 0V1080M1712 0V1080" stroke="#b98552" strokeWidth={5} opacity={0.6} />
      {/* bayang warna di dinding tepi & meja */}
      {[0, 1].map((s) => <g key={s}><rect x={200} y={YS[s]} width={1520} height={34} fill="url(#wd)" /><rect x={200} y={YS[s]} width={1520} height={7} fill="#d9a56b" opacity={0.7} /><rect x={200} y={YS[s] + 34} width={1520} height={26} fill="#0f0806" opacity={0.5} /></g>)}
      <rect y={960} width={W} height={120} fill="url(#wd)" />
      {BT.map((b, i) => { const L = lit(b.x), sh = (b.x - sun) * 0.3; return <path key={i} d={`M${b.x - b.w * 0.4} ${b.s ? 966 : YS[0] + 6}L${b.x + b.w * 0.4} ${b.s ? 966 : YS[0] + 6}L${b.x + b.w * 0.6 + sh} ${b.s ? 1080 : YS[0] + 30}H${b.x - b.w * 0.6 + sh}Z`} fill={CO[b.c][0]} opacity={0.18 + 0.5 * L} />; })}
      {BT.map((b, i) => {
        const L = lit(b.x), y = YS[b.s], hl = -b.h * 0.66 * b.l - 14, cl = `k${i}`;
        return <g key={i} transform={`translate(${b.x} ${y})`}><clipPath id={cl}><path d={pth(b, 7)} /></clipPath><ellipse cy={2} rx={b.w * 0.55} ry={7} fill="#0f0806" opacity={0.6} /><path d={pth(b)} fill={`url(#b${b.c})`} opacity={0.62} /><path d={pth(b)} fill={CO[b.c][0]} opacity={0.1 + 0.55 * L} />
          <g clipPath={`url(#${cl})`}><rect x={-b.w} y={hl + 3 * wave(t, 2, b.p)} width={b.w * 2} height={b.h} fill={CO[b.c][1]} opacity={0.62 - 0.25 * L} /><ellipse cy={hl + 3 * wave(t, 2, b.p)} rx={b.w * 0.5} ry={6} fill="#fff" opacity={0.25 + 0.35 * L} /></g>
          <rect x={-b.w * 0.3} y={-b.h * 0.44} width={b.w * 0.6} height={b.h * 0.26} rx={4} fill="#f3e3c2" opacity={b.k === 2 ? 0 : 0.92} />{b.k !== 2 && <><path d={`M${-b.w * 0.2} ${-b.h * 0.37}h${b.w * 0.4}M${-b.w * 0.2} ${-b.h * 0.3}h${b.w * 0.26}`} stroke="#6b4526" strokeWidth={5} strokeLinecap="round" opacity={0.7} /></>}
          <path d={`M${-b.w * 0.34} ${-b.h * 0.56}V${-b.h * 0.14}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.35 + 0.5 * L} /><path d={pth(b)} fill="none" stroke={LD} strokeWidth={5} strokeLinejoin="round" />
          <path d={b.k === 3 ? `M${-b.w * 0.4} ${-b.h - 26}H${b.w * 0.4}V${-b.h}H${-b.w * 0.4}Z` : `M${-b.w * 0.2} ${-b.h - 6}L${-b.w * 0.26} ${-b.h - 30}Q0 ${-b.h - 46} ${b.w * 0.26} ${-b.h - 30}L${b.w * 0.2} ${-b.h - 6}Z`} fill={b.k % 2 ? '#8a5a30' : CO[b.c][0]} stroke={LD} strokeWidth={5} strokeLinejoin="round" /></g>;
      })}
      {Array.from({length: 40}, (_, i) => { const x = (i * 211) % 1500 + 210, y = (i * 137) % 900 + 40; return <circle key={i} cx={x + 20 * wave(t, 1, i * 0.1)} cy={y + 24 * wave(t, 1, i * 0.17)} r={2 + (i % 3)} fill="#fff2cf" opacity={0.7 * lit(x)} />; })}
      <rect width={W} height={H} fill="url(#v)" />
    </svg>
  );
};
