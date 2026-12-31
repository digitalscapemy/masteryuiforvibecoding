import React from 'react';
import {f1, H, lit, mod, mulberry32, Svg, times, useT, W, wave} from './K401CounterchangeCamels';
import {Coco} from './K451TerengganuStiltHouse';

/** Woodcut berwarna: rumah shanasheel di tepi terusan, perahu mashoof hanyut; pantulan dipecah jalur mendatar beralun. */
const K = '#2a1a10', B = [{x: -30, w: 330, c: '#c97f3f', o: 0}, {x: 310, w: 300, c: '#e2b35f', o: 40}, {x: 620, w: 360, c: '#a8552f', o: -26}, {x: 990, w: 310, c: '#d99a4a', o: 30}, {x: 1310, w: 350, c: '#8f8a48', o: -10}, {x: 1670, w: 300, c: '#c97f3f', o: 36}];
const House: React.FC<{b: (typeof B)[number]; t: number; i: number}> = ({b, t, i}) => {
  const y = 250 + b.o, h = 700 - y, w = b.w, s = '#6b3a1f';
  return (
    <g transform={`translate(${b.x} ${y})`}>
      <rect width={w} height={h} fill={b.c} stroke={K} strokeWidth={6} /><path d={times(Math.floor(h / 22), (k) => `M4 ${k * 22 + 11}H${w - 4}`).join('') + times(Math.floor(h / 22) * 6, (k) => `M${f1(((k % 6) + (Math.floor(k / 6) % 2) * 0.5) * (w / 6))} ${Math.floor(k / 6) * 22 + 11}v22`).join('')} stroke={K} strokeOpacity={0.3} strokeWidth={3} />
      <path d={`M-10 0H${w + 10}V-20H-10Z`} fill={lit(b.c, -0.3)} stroke={K} strokeWidth={5} /><path d={times(Math.floor(w / 26), (k) => `M${k * 26 + 4} -20l9 -20l9 20z`).join('')} fill={lit(b.c, -0.3)} stroke={K} strokeWidth={4} strokeLinejoin="round" />
      {/* shanasheel menganjur */}
      <g transform={`translate(${w * 0.1} 44)`}><path d={`M-14 210L10 256H${w * 0.8 - 10}L${w * 0.8 + 14} 210Z`} fill={lit(s, -0.3)} stroke={K} strokeWidth={5} /><rect x={-14} width={w * 0.8 + 28} height={212} fill={s} stroke={K} strokeWidth={6} /><path d={`M-22 0L${w * 0.4} -34L${w * 0.8 + 22} 0Z`} fill={lit(s, 0.14)} stroke={K} strokeWidth={5} strokeLinejoin="round" />
        {times(4, (k) => { const X = (k * w * 0.8) / 4 + 2, W2 = (w * 0.8) / 4 - 8, op = 0.5 + 0.5 * wave(t, 1, i * 0.17 + k * 0.11); return <g key={k} transform={`translate(${f1(X)} 20)`}><path d={`M0 100V22Q${f1(W2 / 2)} -14 ${f1(W2)} 22V100Z`} fill="#f2c25a" stroke={K} strokeWidth={4} /><path d={`M0 100V22Q${f1(W2 / 2)} -14 ${f1(W2)} 22V100Z`} fill="#3f6f6a" opacity={f1((1 - op * 0.8) * 100) / 100} /><path d={`M${f1(W2 / 2)} 4V100M0 40H${f1(W2)}M0 70H${f1(W2)}M${f1(W2 * 0.25)} 14V100M${f1(W2 * 0.75)} 14V100`} stroke={K} strokeWidth={3.4} /><rect y={112} width={f1(W2)} height={66} fill={lit(s, 0.18)} stroke={K} strokeWidth={4} /><path d={`M0 112L${f1(W2)} 178M${f1(W2)} 112L0 178M${f1(W2 / 2)} 112V178`} stroke={K} strokeWidth={3} /></g>; })}</g>
      <path d={`M${w * 0.38} ${h}V${h - 104}Q${w * 0.5} ${h - 150} ${w * 0.62} ${h - 104}V${h}Z`} fill="#3f6f6a" stroke={K} strokeWidth={5} /><path d={`M${w * 0.5} ${h - 126}V${h}`} stroke={K} strokeWidth={4} />{[0.12, 0.74].map((u) => <path key={u} d={`M${w * u} ${h - 30}V${h - 84}Q${w * (u + 0.07)} ${h - 108} ${w * (u + 0.14)} ${h - 84}V${h - 30}Z`} fill={K} />)}
    </g>
  );
};
export const K476BasraShanasheel: React.FC = () => {
  const t = useT(), r = mulberry32(5), row = <g>{B.map((b, i) => <House key={i} b={b} t={t} i={i} />)}</g>;
  return (
    <Svg bg="#f3d9a0">
      <defs>{times(16, (i) => <clipPath key={i} id={`s${i}`}><rect y={728 + i * 22} width={W} height={13} /></clipPath>)}</defs>
      <rect width={W} height={H} fill="#f3d390" /><path d={times(16, (i) => `M-20 ${20 + i * 15}` + times(9, (k) => `q55 ${f1(-5 + ((i * 3 + k * 5) % 7) * 1.6)} 110 0t110 0`).join('')).join('')} stroke="#e2a64a" strokeWidth={5} fill="none" strokeDasharray="150 34" strokeDashoffset={f1(-t * 184)} />
      <circle cx={1190} cy={130} r={78} fill="#e2703a" stroke={K} strokeWidth={5} />
      {[[300, 700, 480, -34], [985, 700, 510, 30], [1665, 700, 500, -30]].map(([x, y, h, b], i) => <Coco key={i} x={x} y={y} h={h} b={b} t={t} ph={i * 0.31} c={K} c2="#5f6b2f" tr={K} />)}
      {row}
      <rect y={694} width={W} height={34} fill="#b98a4a" stroke={K} strokeWidth={6} /><path d={times(40, (i) => `M${i * 50 + 12} 698v28`).join('')} stroke={K} strokeWidth={4} />
      {/* air + pantulan jalur */}
      <rect y={728} width={W} height={352} fill="#4f7f74" />
      {times(16, (i) => <g key={i} clipPath={`url(#s${i})`} opacity={0.75 - i * 0.03}><g transform={`translate(${f1((8 + i * 1.6) * wave(t, 2, i * 0.13))} 1428) scale(1 -1)`}>{i < 15 && <use href="#rowr" />}</g></g>)}
      <defs><g id="rowr">{B.map((b, i) => <g key={i} transform={`translate(${b.x} ${250 + b.o})`}><rect width={b.w} height={450 - b.o} fill={lit(b.c, -0.12)} /><rect x={b.w * 0.06} y={44} width={b.w * 0.88} height={212} fill="#5a3018" />{times(4, (k) => <rect key={k} x={b.w * 0.1 + (k * b.w * 0.8) / 4 + 4} y={64} width={b.w * 0.2 - 10} height={96} fill="#e2b04a" />)}<rect x={b.w * 0.38} y={346 - b.o} width={b.w * 0.24} height={104} fill="#2f5a56" /></g>)}</g></defs>
      <path d={times(26, (i) => { const y = 742 + i * 13, x = r() * W, l = 60 + r() * 180; return `M${f1(x)} ${y}q${f1(l / 2)} -7 ${f1(l)} 0`; }).join('')} transform={`translate(${f1(16 * wave(t, 1))} 0)`} stroke="#f3d9a0" strokeWidth={5} fill="none" strokeLinecap="round" />
      {/* mashoof */}
      {[[0.1, 850, 0.72, 1], [0.62, 960, 1.05, -1]].map(([p, y, s, d], i) => { const x = mod((p as number) + (d as number) * t) * 2560 - 320; return <g key={i} transform={`translate(${f1(x)} ${f1((y as number) + 4 * wave(t, 2, i * 0.4))}) scale(${(s as number) * (d as number)} ${s})`}><path d="M-250 -58C-190 -20 -120 0 0 0S190 -20 250 -58C210 26 110 40 0 40S-210 26 -250 -58Z" fill={i ? '#7a4a24' : '#33241a'} stroke={K} strokeWidth={7} strokeLinejoin="round" /><path d="M-190 -14C-110 16 110 16 190 -14" stroke="#e2b35f" strokeWidth={5} fill="none" />{times(7, (k) => <g key={k} transform={`translate(${-96 + k * 32} -10)`}>{i ? <circle r={19} cy={-8 - (k % 2) * 8} fill={['#5f7f35', '#8fa84a'][k % 2]} stroke={K} strokeWidth={4} /> : <path d="M-14 8L-10 -26H10L14 8Z" fill={['#d9702f', '#e2b35f'][k % 2]} stroke={K} strokeWidth={4} />}</g>)}<path d={`M150 -40L${f1(200 + 10 * wave(t, 3))} 86`} stroke={K} strokeWidth={9} strokeLinecap="round" /><path d="M-270 34q-60 -12 -120 4M-250 56q-50 -8 -100 6" stroke="#f3d9a0" strokeWidth={6} fill="none" strokeLinecap="round" /></g>; })}
      <path d={times(500, () => `M${f1(r() * W)} ${f1(r() * H)}l${f1(3 + r() * 9)} ${f1(-1 + r() * 2)}`).join('')} stroke="#fbeac4" strokeOpacity={0.4} strokeWidth={2.4} /><rect x={9} y={9} width={W - 18} height={H - 18} fill="none" stroke={K} strokeWidth={18} />
    </Svg>
  );
};
