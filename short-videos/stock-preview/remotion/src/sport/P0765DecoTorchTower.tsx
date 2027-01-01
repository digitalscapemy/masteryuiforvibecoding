import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';
import {fr, G, pl, seq, Sv} from './P0601StartCorral';

/** Menara obor art deco di tengah lorong balapan; simetri emas dan teal. */
export const P0765DecoTorchTower: React.FC = () => {
  const t = useT(), g = 'url(#au)', CX = 960;
  const fl = (k: number, c: string, p: number) => <path d={`M${-70 * k} 0C${-118 * k} ${-70 * k} ${-70 * k} ${-130 * k} ${-36 * k + 15 * k * wave(t, 4, p)} ${-176 * k}C${-22 * k} ${-142 * k} ${-16 * k} ${-132 * k} ${-4 * k} ${-148 * k}C${18 * k} ${-190 * k} ${4 * k + 20 * k * wave(t, 3, p)} ${-236 * k} ${16 * k + 24 * k * wave(t, 5, p)} ${-272 * k}C${44 * k} ${-210 * k} ${36 * k} ${-160 * k} ${50 * k} ${-134 * k}C${62 * k} ${-148 * k} ${66 * k} ${-160 * k} ${68 * k + 7 * k * wave(t, 4, p + 0.3)} ${-180 * k}C${114 * k} ${-110 * k} ${112 * k} ${-50 * k} ${70 * k} 0Z`} fill={c} />;
  const half = <g>
    {/* kipas sinar statik berbingkai emas */}{seq(7, (i) => <path key={i} d={pl([[0, 330], [60 + i * 150, -40], [60 + i * 150 + 74, -40]])} fill={g} opacity={0.14} />)}
    {/* pencakar kembar bertingkat */}{[[250, 560, 92, 3], [380, 660, 104, 4], [520, 760, 118, 3], [670, 690, 96, 5], [800, 800, 150, 2]].map(([x, y, w, n], i) => <g key={i}><path d={`M${x - w / 2} 860V${y}H${x - w / 3}V${y - 40}H${x - w / 6}V${y - 74}H${x + w / 6}V${y - 40}H${x + w / 3}V${y}H${x + w / 2}V860Z`} fill={i % 2 ? '#0f5f63' : '#0b3f46'} stroke={g} strokeWidth={4} /><path d={`M${x} ${y - 74}v-44`} stroke={g} strokeWidth={4} />{seq(n * 3, (k) => { const a = (k % n) * (w * 0.72 / n) - w * 0.36 + (w * 0.72) / n / 2, b = y + 26 + Math.floor(k / n) * 44; return b < 830 ? <rect key={k} x={x + a - 5} y={b} width={10} height={24} fill="#f7dc95" opacity={0.45 + 0.45 * wave(t, 1 + (k % 2), k * 0.17 + i * 0.3)} /> : null; })}</g>)}
    {/* lorong balapan memancar */}{seq(8, (i) => <path key={i} d={pl([[i * 22, 860], [i * 190, 1090]], false)} stroke={g} strokeWidth={i === 0 ? 0 : 5} />)}
  </g>;
  return (
    <Sv>
      <defs><G id="bg" s={[[0, '#07090d'], [0.55, '#0c2024'], [1, '#0f4a4e']]} /><linearGradient id="au" x1="0" y1="0" x2="0.4" y2="1"><stop offset={0} stopColor="#fff0b8" /><stop offset={0.4} stopColor="#dcb04e" /><stop offset={0.7} stopColor="#a87722" /><stop offset={1} stopColor="#f0cf7a" /></linearGradient><G id="gl" r s={[[0, '#ffcf7a', 0.75], [0.35, '#ff9a3a', 0.3], [1, '#ff9a3a', 0]]} /></defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {/* sinar berputar */}<g transform={`rotate(${30 * t} ${CX} 330)`}>{seq(24, (i) => <path key={i} d={pl([[CX, 330], [CX + Math.cos((i / 24) * TAU) * 1500, 330 + Math.sin((i / 24) * TAU) * 1500], [CX + Math.cos(((i + 0.45) / 24) * TAU) * 1500, 330 + Math.sin(((i + 0.45) / 24) * TAU) * 1500]])} fill={i % 2 ? '#0f6a6c' : '#dcb04e'} opacity={i % 2 ? 0.3 : 0.15} />)}</g>
      {seq(4, (i) => { const u = fr(t * 2 + i / 4); return <circle key={i} cx={CX} cy={330} r={170 + u * 480} fill="none" stroke={g} strokeWidth={5} opacity={0.6 * (1 - u)} />; })}<circle cx={CX} cy={260} r={380} fill="url(#gl)" opacity={0.85 + 0.15 * wave(t, 3)} />
      <path d="M-10 860H1930V1090H-10Z" fill="#7f2f1f" /><path d="M-10 860H1930V1090H-10Z" fill="#07090d" opacity={0.35} />
      <g transform={`translate(${CX} 0)`}>{half}<g transform="scale(-1 1)">{half}</g></g><path d="M-10 852H1930V866H-10Z" fill={g} />
      {seq(7, (k) => [-1, 1].map((d) => seq(4, (i) => { const u = fr((i + t * 4) / 4), e = u * u, y = 866 + e * 224, x = CX + d * (k + 0.5) * (22 + e * 168); return k % 2 ? null : <path key={`${k}${d}${i}`} d={`M${x - 5 - e * 26} ${y + 4 + e * 15}L${x} ${y - 6 - e * 15}L${x + 5 + e * 26} ${y + 4 + e * 15}L${x} ${y}Z`} fill={g} opacity={Math.min(1, u * 5) * Math.min(1, (1 - u) * 6)} />; })))}
      {/* menara */}
      <g transform={`translate(${CX} 0)`}><path d="M-150 870V800H-118V720H-90V640H-62V450H62V640H90V720H118V800H150V870Z" fill="#0a0c10" stroke={g} strokeWidth={7} strokeLinejoin="round" />{[-36, -12, 12, 36].map((x) => <path key={x} d={`M${x} 466V${860}`} stroke={g} strokeWidth={6} />)}{[-76, 76].map((x) => <path key={x} d={`M${x} 656V860`} stroke={g} strokeWidth={6} />)}{[-104, 104].map((x) => <path key={x} d={`M${x} 736V860`} stroke={g} strokeWidth={6} />)}<path d="M-62 560H62L0 620ZM-62 690H62L0 750Z" fill="#0f6a6c" stroke={g} strokeWidth={5} />
        <path d="M-62 450L-128 350H128L62 450Z" fill={g} stroke="#07090d" strokeWidth={4} />{seq(7, (i) => <path key={i} d={`M${(i - 3) * 18} 446L${(i - 3) * 36} 354`} stroke="#07090d" strokeWidth={4} />)}<path d="M-150 326H150V352H-150Z" fill={g} stroke="#07090d" strokeWidth={4} />
        <g transform="translate(0 326)">{fl(1, '#e0702a', 0)}{fl(0.72, '#f7b03c', 0.15)}{fl(0.42, '#fff1c0', 0.3)}</g></g>
      {/* bingkai deco */}<path d={`M30 30H${W - 30}V${H - 30}H30ZM48 48V${H - 48}H${W - 48}V48Z`} fillRule="evenodd" fill={g} />{[[1, 1], [-1, 1], [1, -1], [-1, -1]].map(([a, b], i) => <g key={i} transform={`translate(${a > 0 ? 48 : W - 48} ${b > 0 ? 48 : H - 48}) scale(${a} ${b})`}><path d="M0 0H190L0 190Z" fill="#07090d" />{seq(6, (k) => <path key={k} d={`M0 0L${190 - k * 38} ${k * 38}`} stroke={g} strokeWidth={5} />)}<path d="M190 0L0 190" stroke={g} strokeWidth={7} /><circle r={46} fill={g} /></g>)}
    </Sv>
  );
};
