import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Flat: kereta beroda petak terhentak di jalan rata; barang syiling melambung, ekonomi tersangkut-sangkut. */
const S = 118, HL = (S / 2) * Math.SQRT2, SP = S; // setiap suku pusingan maju S
const Q = 16; // suku pusingan setiap kitar
const wheel = (u: number) => { const k = Math.floor(u), f = u - k, e = f < 0.75 ? (f / 0.75) ** 1.7 : 1, a = e * Math.PI / 2; return {ang: (k + e) * 90, x: (k + 0) * SP + (S / 2 - HL * Math.cos(Math.PI / 4 + a) * 1) , y: HL * Math.sin(Math.PI / 4 + a), thud: f > 0.7 ? Math.exp(-(f - 0.75 < 0 ? 0 : f - 0.75) * 18) : 0}; };
export const W487SquareWheel: React.FC = () => {
  const t = useT(), u = t * Q, a = wheel(u), b = wheel(u + 0.5), BX = 1130, WX = 210, RY = 850;
  const y1 = RY - a.y, y2 = RY - b.y, tl = Math.atan2(y2 - y1, WX * 2) * 57.3, my = (y1 + y2) / 2, scroll = ((u % Q) * SP), road = Q * SP; // 1888
  const jx = 7 * Math.sin(TAU * u), r = mulberry32(3);
  const loop = (k: number, x: number, w: number) => ((((x - scroll * k) % w) + w) % w);
  const th = Math.max(a.thud, b.thud), bn = (p: number) => Math.abs(Math.sin(Math.PI * ((u + p) % 1))) * 34;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <rect width={W} height={H} fill="#ffd65c" /><circle cx={420} cy={300} r={130} fill="#fff1c2" />
      {[0, 1, 2].map((o) => <g key={o} transform={`translate(${-((scroll * 0.5) % (road / 2)) + o * (road / 2)} 0)`}>{[[190, 150, 1], [640, 250, 0.72]].map(([x, y, k]) => <path key={x} transform={`translate(${x} ${y}) scale(${k})`} d="M-150 40H150A44 44 0 0 0 130 -40A60 60 0 0 0 20 -60A50 50 0 0 0 -70 -30A40 40 0 0 0 -150 40Z" fill="#fff" />)}</g>)}
      {/* bukit & bangunan parallax */}
      {[0, 1].map((o) => <g key={o} transform={`translate(${-((scroll * 0.5) % (road / 2)) + o * road} 0)`}>{[0, 1].map((m) => <path key={m} transform={`translate(${m * road / 2} 0)`} d={`M0 ${RY}V700Q236 520 472 700T944 700V${RY}Z`} fill="#ffb84a" />)}</g>)}
      {Array.from({length: 9}, (_, i) => { const x = loop(1, i * (road / 9) + r() * 40, road) - 0, h = 90 + r() * 210, w = 90 + r() * 60; return [-road, 0, road].map((o) => <g key={`${i}${o}`} transform={`translate(${x + o} ${RY})`}><rect y={-h} width={w} height={h} fill="#f08f35" />{Array.from({length: Math.floor(h / 46)}, (_, k) => <rect key={k} x={16} y={-h + 18 + k * 44} width={w - 32} height={16} fill="#ffd65c" />)}</g>); })}
      <rect y={RY} width={W} height={H - RY} fill="#2748b8" /><rect y={RY} width={W} height={14} fill="#16307f" />{Array.from({length: 18}, (_, i) => <rect key={i} x={loop(1, i * (road / 16), road / 16 * 18) - 118} y={RY + 92} width={70} height={16} rx={8} fill="#fff" />)}{Array.from({length: 18}, (_, i) => <rect key={`s${i}`} x={loop(1, i * (road / 16) + 40, road / 16 * 18) - 118} y={RY + 170} width={34} height={12} rx={6} fill="#4a6ce0" />)}
      <ellipse cx={BX} cy={RY + 24} rx={430} ry={17} fill="#16307f" />
      {/* kereta */}
      <g transform={`translate(${BX + jx} ${my}) rotate(${tl})`}>
        {/* syiling dalam trak */}
        {[[-330, 0], [-262, 0.3], [-194, 0.6], [-126, 0.15], [-296, 0.45], [-228, 0.8], [-160, 0.5]].map(([x, p], i) => { const up = bn(p) * (i > 3 ? 1.6 : 1), y = -176 - (i > 3 ? 58 : 0) - up; return <g key={i} transform={`translate(${x} ${y}) rotate(${Math.sin(TAU * (u + p) ) * 12})`}><circle r={38} fill="#c98a12" cx={5} /><circle r={38} fill="#ffc02e" stroke="#16307f" strokeWidth={7} /><circle r={22} fill="none" stroke="#16307f" strokeWidth={5} /></g>; })}
        <path d="M-392 -190H-84V-30H-392Z" fill="#fff" stroke="#16307f" strokeWidth={11} strokeLinejoin="round" /><path d="M-392 -190H-84V-150H-392Z" fill="#e6ecfb" /><path d="M-320 -146V-40M-240 -146V-40M-160 -146V-40" stroke="#c2cff2" strokeWidth={9} />
        <path d="M-84 -30V-270H60C110 -270 140 -240 160 -176L262 -150C300 -140 312 -110 312 -30Z" fill="#ff5a47" stroke="#16307f" strokeWidth={11} strokeLinejoin="round" /><path d="M-54 -240H52C90 -240 108 -214 122 -170H-54Z" fill="#cfe6ff" stroke="#16307f" strokeWidth={9} strokeLinejoin="round" /><path d="M-30 -230L-54 -190V-170H-20L16 -240Z" fill="#fff" /><rect x={272} y={-112} width={42} height={34} rx={8} fill="#fff1c2" stroke="#16307f" strokeWidth={8} /><path d="M20 -160V-40" stroke="#b83426" strokeWidth={7} /><rect x={36} y={-140} width={44} height={13} rx={6} fill="#16307f" /><rect x={-404} y={-42} width={732} height={26} rx={8} fill="#16307f" />
      </g>
      {[[a, -WX, y1], [b, WX, y2]].map(([w, dx, y], i) => { const q = w as typeof a; return <g key={i} transform={`translate(${BX + (dx as number) + jx} ${y}) rotate(${q.ang})`}><rect x={-S / 2} y={-S / 2} width={S} height={S} rx={9} fill="#16307f" /><rect x={-S / 2 + 22} y={-S / 2 + 22} width={S - 44} height={S - 44} rx={6} fill="#cfd9f5" /><circle r={13} fill="#16307f" /><circle cx={22} cy={-22} r={6} fill="#16307f" /><circle cx={-22} cy={-22} r={6} fill="#16307f" /><circle cx={22} cy={22} r={6} fill="#16307f" /><circle cx={-22} cy={22} r={6} fill="#16307f" /></g>; })}
      {[a, b].map((w, i) => w.thud > 0.03 && <g key={i} transform={`translate(${BX + (i ? WX : -WX) + 60} ${RY - 4})`} opacity={w.thud}>{[-50, -20, 12, 40].map((q) => <path key={q} transform={`rotate(${q})`} d={`M0 ${-24 - 40 * (1 - w.thud)}v-26`} stroke="#fff" strokeWidth={10} strokeLinecap="round" />)}</g>)}
      {[0, 1, 2].map((i) => { const v = (t * 8 + i / 3) % 1; return <circle key={i} cx={BX - 430 - v * 190} cy={my - 40 - v * 70} r={14 + v * 34} fill="#fff" opacity={0.9 * (1 - v)} />; })}
      <path d="" strokeWidth={th + wave(t, 1)} />
    </svg></AbsoluteFill>
  );
};
