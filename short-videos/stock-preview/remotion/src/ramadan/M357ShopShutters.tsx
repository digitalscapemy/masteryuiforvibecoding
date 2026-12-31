import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

/** Lima pintu gulung kedai naik turun bergilir, gaya Bauhaus: bulatan, segi tiga, jalur. Dinding atas kosong untuk teks. */
const N = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const RED = '#d8402f', YEL = '#f2b632', BLU = '#1f4e8c', INK = '#1d1c22', CRM = '#f3e8d2', TEA = '#2f8a80';
const BW = 336, TOP = 540, BOT = 970, HH = BOT - TOP;

const Lamps: React.FC<{t: number}> = ({t}) => <g>{N(4, (i) => <g key={i} transform={`translate(${-111 + i * 74} 0) rotate(${wave(t, 3, i * 0.2) * 5})`}><path d={`M0 0V${60 + (i % 2) * 90}`} stroke={INK} strokeWidth={5} /><g transform={`translate(0 ${60 + (i % 2) * 90})`}><path d="M-28 0A28 28 0 0 1 28 0Z" fill={RED} /><path d="M-28 0H28L0 66Z" fill={i % 2 ? CRM : BLU} /><circle cy={18} r={11} fill={YEL} /></g></g>)}<rect x={-150} y={310} width={300} height={16} fill={INK} />{N(3, (i) => <g key={i} transform={`translate(${-100 + i * 100} 310)`}><rect x={-26} y={-52} width={52} height={52} fill={[RED, CRM, BLU][i]} /><circle cy={-26} r={15} fill={[CRM, RED, YEL][i]} /></g>)}</g>;
const Rugs: React.FC<{t: number}> = ({t}) => <g>{N(3, (i) => { const s = wave(t, 2, i * 0.25) * 7; return <g key={i} transform={`translate(${-104 + i * 104} 20) skewX(${s * 0.4})`}><rect x={-44} width={88} height={330} fill={[RED, BLU, TEA][i]} /><rect x={-34} y={12} width={68} height={306} fill={CRM} /><path d={N(6, (k) => `M0 ${22 + k * 48}l30 24l-30 24l-30 -24Z`).join('')} fill={[BLU, YEL, RED][i]} /><path d={N(6, (k) => `M0 ${34 + k * 48}l15 12l-15 12l-15 -12Z`).join('')} fill={CRM} /><path d={N(8, (k) => `M${-40 + k * 11.4} 330v18`).join('')} stroke={INK} strokeWidth={4} /></g>; })}<rect x={-156} y={12} width={312} height={12} fill={INK} /></g>;
const Pots: React.FC<{t: number}> = () => <g>{N(2, (q) => <rect key={q} x={-156} y={170 + q * 180} width={312} height={14} fill={INK} />)}{N(6, (i) => { const x = -100 + (i % 3) * 100, y = 170 + Math.floor(i / 3) * 180, c = [YEL, RED, CRM, BLU, YEL, RED][i]; return <g key={i} transform={`translate(${x} ${y})`}><path d="M-34 0A36 40 0 1 1 34 0Z" fill={c} /><path d="M32 -30L56 -58L62 -50L36 -12Z" fill={c} /><path d="M-32 -44A18 18 0 0 0 -32 -10" stroke={c} strokeWidth={9} fill="none" /><path d="M-14 -66H14L0 -90Z" fill={INK} /><path d="M0 0V-64A36 38 0 0 1 34 0Z" fill={INK} opacity={0.2} /></g>; })}</g>;
const Fruit: React.FC<{t: number}> = () => <g>{N(4, (row) => <g key={row} transform={`translate(0 ${66 + row * 92})`}><path d={`M-150 26H150L138 58H-138Z`} fill={row % 2 ? YEL : TEA} /><path d={`M0 26H150L138 58H0Z`} fill={INK} opacity={0.18} />{N(7, (i) => <circle key={i} cx={-126 + i * 42} cy={12} r={21} fill={[RED, YEL, '#8a4a2c', CRM][(row + (i > 3 ? 1 : 0)) % 4]} />)}{N(7, (i) => <path key={i} d={`M${-126 + i * 42} -9A21 21 0 0 1 ${-126 + i * 42} 33Z`} fill={INK} opacity={0.18} />)}</g>)}</g>;
const Clocks: React.FC<{t: number}> = ({t}) => <g>{[[-82, 96, 62, BLU], [84, 108, 48, RED], [-70, 268, 46, YEL], [78, 256, 68, TEA]].map(([x, y, r, c], i) => <g key={i} transform={`translate(${x} ${y})`}><circle r={r as number} fill={c as string} /><circle r={(r as number) * 0.76} fill={CRM} />{N(12, (k) => <circle key={k} cx={Math.cos(k / 12 * TAU) * (r as number) * 0.62} cy={Math.sin(k / 12 * TAU) * (r as number) * 0.62} r={k % 3 ? 2 : 4.5} fill={INK} />)}<path d={`M0 0V${-(r as number) * 0.5}`} transform={`rotate(${t * 720 + i * 70})`} stroke={INK} strokeWidth={6} /><path d={`M0 0V${-(r as number) * 0.34}`} transform={`rotate(${t * 360 + i * 130})`} stroke={RED} strokeWidth={8} /><circle r={6} fill={INK} /></g>)}<rect x={-150} y={352} width={300} height={90} fill={RED} /><path d="M-150 352h100v90zM50 352h100v90z" fill={INK} opacity={0.2} /></g>;
const IN = [Lamps, Rugs, Pots, Fruit, Clocks], SC = [BLU, RED, YEL, TEA, BLU], BG = [YEL, '#e9d6ae', TEA, '#f0d9a6', '#e6c98a'];
const ease = (x: number) => x * x * (3 - 2 * x);

export const M357ShopShutters: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: CRM}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>{N(5, (i) => <clipPath key={i} id={`c${i}`}><rect x={-BW / 2 + 12} width={BW - 24} height={HH} /></clipPath>)}</defs>
        <rect width={W} height={H} fill={CRM} /><path d="M0 0H1920V416H0Z" fill="#ecdcbc" /><path d="M0 0H560A560 560 0 0 1 0 416Z" fill="#e4d0aa" opacity={0.6} />
        {/* bulan dan bintang geometri */}
        <g transform="translate(1650 196)"><circle r={132} fill={RED} /><g transform={`rotate(${wave(t, 1) * 14})`}><circle cx={34} cy={-26} r={104} fill="#ecdcbc" /></g><g transform={`translate(58 -30) rotate(${t * 90})`}><path d="M0 -44L12 -12L44 0L12 12L0 44L-12 12L-44 0L-12 -12Z" fill={BLU} /></g></g>
        {N(9, (i) => <g key={i} transform={`translate(${96 + i * 150} ${i % 2 ? 356 : 330}) rotate(${t * 90 * (i % 2 ? 1 : -1)})`}><path d="M0 -13L4 -4L13 0L4 4L0 13L-4 4L-13 0L-4 -4Z" fill={i % 2 ? RED : BLU} opacity={0.75} /></g>)}
        <rect y={404} width={W} height={20} fill={INK} />
        {N(5, (i) => {
          const op = ease(Math.min(1, 1.25 * pulse(t, 0.12 + i * 0.19, 0.17))), lift = 34 + op * (HH - 74), In = IN[i], x = 24 + BW / 2 + i * (BW + 48);
          return (
            <g key={i} transform={`translate(${x} ${TOP})`}>
              <rect x={-BW / 2} width={BW} height={HH} fill={INK} /><g clipPath={`url(#c${i})`}><rect x={-BW / 2} width={BW} height={HH} fill={BG[i]} /><path d={`M-90 0H90L${BW / 2} ${HH}H${-BW / 2}Z`} fill="#fff3cf" opacity={0.35 * op} /><In t={t} />
                <g transform={`translate(0 ${-lift})`}><rect x={-BW / 2} width={BW} height={HH} fill={SC[i]} />{N(18, (k) => <g key={k}><rect x={-BW / 2} y={k * 24} width={BW} height={12} fill="#fff" opacity={0.13} /><rect x={-BW / 2} y={k * 24 + 21} width={BW} height={3} fill={INK} opacity={0.5} /></g>)}<path d={i % 2 ? 'M0 110L92 270H-92Z' : 'M-92 190A92 92 0 0 1 92 190A92 92 0 0 1 -92 190Z'} fill={i % 2 ? YEL : CRM} opacity={0.9} /><path d={i % 2 ? 'M0 110L92 270H0Z' : 'M-92 190A92 92 0 0 0 92 190Z'} fill={i === 2 ? RED : i % 2 ? CRM : RED} opacity={0.9} /><rect x={-BW / 2} y={HH - 22} width={BW} height={22} fill={INK} /><rect x={-34} y={HH - 16} width={68} height={9} rx={4} fill={YEL} /></g>
                <rect x={-BW / 2} width={BW} height={HH} fill={INK} opacity={0.1 * (1 - op)} /></g>
              {/* awning */}
              {N(7, (k) => { const w = (BW + 28) / 7, q = -(BW + 28) / 2 + k * w, f = wave(t, 2, k * 0.13 + i * 0.2) * 5; return <path key={k} d={`M${q} -116H${q + w}V${-8 + f}A${w / 2} ${w / 2} 0 0 1 ${q} ${-8 + f}Z`} fill={k % 2 ? CRM : [RED, BLU, TEA, RED, YEL][i]} />; })}
              <path d={`M${-(BW + 28) / 2} -116H${(BW + 28) / 2}V-98H${-(BW + 28) / 2}Z`} fill={INK} opacity={0.25} />
              <g transform="translate(0 -62)"><circle r={0} /></g>
            </g>
          );
        })}
        {N(4, (i) => <rect key={i} x={24 + BW + i * (BW + 48) + 14} y={424} width={20} height={546} fill={[RED, BLU, YEL, TEA][i]} />)}
        <rect y={970} width={W} height={14} fill={INK} /><rect y={984} width={W} height={96} fill="#c9b48c" />{N(17, (i) => <path key={i} d={`M${i * 120 - 30} 984H${i * 120 + 30}L${i * 120 - 10 + (i - 8) * 9} 1080H${i * 120 - 80 + (i - 8) * 9}Z`} fill={INK} opacity={0.12} />)}
        {N(5, (i) => { const op = Math.min(1, 1.25 * pulse(t, 0.12 + i * 0.19, 0.17)); return <path key={i} d={`M${40 + i * 384} 984H${344 + i * 384}L${390 + i * 384} 1080H${-6 + i * 384}Z`} fill={YEL} opacity={0.6 * op} />; })}
      </svg>
    </AbsoluteFill>
  );
};
