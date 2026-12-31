import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Papan pemuka jentera pada waktu malam: jarum menyapu, bar suhu dan minyak, skrin laluan ladang; tiada angka atau huruf. */
const OR = '#ff9b2e', CY = '#35d6e8', RD = '#ff4a3c', GR = '#74f08a';
const pol = (r: number, a: number): [number, number] => { const q = ((a - 90) * Math.PI) / 180; return [Math.cos(q) * r, Math.sin(q) * r]; };
const arc = (r: number, a0: number, a1: number) => { const [x, y] = pol(r, a0), [X, Y] = pol(r, a1); return `M${x.toFixed(1)} ${y.toFixed(1)}A${r} ${r} 0 ${Math.abs(a1 - a0) > 180 ? 1 : 0} ${a1 > a0 ? 1 : 0} ${X.toFixed(1)} ${Y.toFixed(1)}`; };
const Gauge: React.FC<{x: number; y: number; r: number; v: number; c: string; red?: number; n: number; children?: React.ReactNode}> = ({x, y, r, v, c, red = 0.82, n, children}) => {
  const A0 = -132, A1 = 132, a = A0 + (A1 - A0) * v, seg = 44;
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r * 1.13} fill="url(#bz291)" /><circle r={r * 1.06} fill="#05070c" /><circle r={r * 1.02} fill="url(#df291)" />
      {Array.from({length: seg}, (_, i) => { const q = i / seg, on = q <= v, cc = q > red ? RD : c; return <path key={i} d={arc(r * 0.9, A0 + (A1 - A0) * q + 0.6, A0 + (A1 - A0) * ((i + 1) / seg) - 0.9)} stroke={cc} strokeWidth={r * 0.085} fill="none" opacity={on ? 0.95 : 0.14} />; })}
      {Array.from({length: n * 5 + 1}, (_, i) => { const q = i / (n * 5), big = i % 5 === 0, [x0, y0] = pol(r * 0.8, A0 + (A1 - A0) * q), [x1, y1] = pol(r * (big ? 0.67 : 0.74), A0 + (A1 - A0) * q); return <path key={i} d={`M${x0} ${y0}L${x1} ${y1}`} stroke={q > red ? RD : '#e9f2f7'} strokeWidth={big ? r * 0.026 : r * 0.011} opacity={big ? 0.95 : 0.55} />; })}
      {children}
      <g transform={`rotate(${a})`}><path d={`M${-r * 0.075} 0L0 ${-r * 0.8}L${r * 0.075} 0Z`} fill={c} opacity={0.22} /><path d={`M${-r * 0.024} ${r * 0.16}L${-r * 0.009} ${-r * 0.79}H${r * 0.009}L${r * 0.024} ${r * 0.16}Z`} fill="#ff6a3c" /></g>
      <circle r={r * 0.12} fill="#1b222c" stroke="#465364" strokeWidth={r * 0.016} /><circle r={r * 0.045} fill="#5d6c7f" />
      <path d={arc(r * 0.99, -70, 24)} stroke="#fff" strokeWidth={r * 0.02} fill="none" opacity={0.2} strokeLinecap="round" />
    </g>
  );
};
const Bar: React.FC<{x: number; y: number; v: number; c: string; icon: React.ReactNode}> = ({x, y, v, c, icon}) => <g transform={`translate(${x} ${y})`}><g transform="translate(0 34)">{icon}</g>{Array.from({length: 10}, (_, i) => <rect key={i} x={-26 - i * 1.2} y={-14 - i * 23} width={52 + i * 2.4} height={16} rx={5} fill={i < 2 ? RD : c} opacity={i / 10 < v ? 0.95 : 0.13} />)}</g>;
const rnd = mulberry32(291);
const DUST = Array.from({length: 40}, () => ({x: rnd() * W, y: rnd() * H, r: 1 + rnd() * 2, p: rnd()}));

export const F291CabGauges: React.FC = () => {
  const t = useT();
  const rpm = 0.56 + 0.2 * wave(t, 1) + 0.09 * wave(t, 2, 0.15) + 0.006 * wave(t, 31), spd = 0.44 + 0.16 * wave(t, 1, -0.1) + 0.05 * wave(t, 3, 0.4), blink = wave(t, 6) > 0 ? 1 : 0.1;
  const scr = (t * 4) % 1;
  return (
    <AbsoluteFill style={{background: '#04060a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="b291" cx=".5" cy=".5" r=".75"><stop offset="0" stopColor="#1a2430" /><stop offset="1" stopColor="#04060a" /></radialGradient>
          <linearGradient id="bz291" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8a98aa" /><stop offset=".45" stopColor="#28303b" /><stop offset="1" stopColor="#56626f" /></linearGradient>
          <radialGradient id="df291" cy=".4"><stop offset="0" stopColor="#1c2632" /><stop offset=".75" stopColor="#0c1118" /><stop offset="1" stopColor="#05070c" /></radialGradient>
          <linearGradient id="p291" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#232c37" /><stop offset=".08" stopColor="#141a22" /><stop offset="1" stopColor="#080b10" /></linearGradient>
          <radialGradient id="go291"><stop offset="0" stopColor={OR} stopOpacity=".34" /><stop offset="1" stopColor={OR} stopOpacity="0" /></radialGradient><radialGradient id="gc291"><stop offset="0" stopColor={CY} stopOpacity=".28" /><stop offset="1" stopColor={CY} stopOpacity="0" /></radialGradient>
          <clipPath id="s291"><rect x={786} y={300} width={348} height={404} rx={26} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#b291)" />
        {/* cermin: ladang malam jauh */}
        <path d="M0 0H1920V160C1500 90 420 90 0 160Z" fill="#0b1626" />{Array.from({length: 26}, (_, i) => <circle key={i} cx={(i * 223) % 1920} cy={16 + ((i * 41) % 76)} r={1.8} fill="#bcd3ee" opacity={0.4 + 0.3 * wave(t, 2, i * 0.13)} />)}
        <path d="M-20 170C420 96 1500 96 1940 170V1100H-20Z" fill="url(#p291)" /><path d="M-20 170C420 96 1500 96 1940 170" stroke="#4a586a" strokeWidth={5} fill="none" /><path d="M-20 200C420 126 1500 126 1940 200" stroke="#0a0e14" strokeWidth={16} fill="none" />
        <circle cx={440} cy={510} r={560} fill="url(#go291)" /><circle cx={1480} cy={510} r={560} fill="url(#gc291)" />
        <Gauge x={440} y={510} r={290} v={rpm} c={OR} n={8}><g transform="translate(0 128)" opacity={0.95}><g transform={`rotate(${t * 360 * 4})`}>{Array.from({length: 8}, (_, i) => <path key={i} d="M-6 -36L-4 -48H4L6 -36Z" fill={OR} transform={`rotate(${i * 45})`} />)}<circle r={36} fill={OR} /><circle r={17} fill="#0c1118" /></g></g></Gauge>
        <Gauge x={1480} y={510} r={290} v={spd} c={CY} n={6} red={1.1}><g transform="translate(0 132) scale(.62)" fill={CY}><path d="M-70 14V-30H-20L-8 -76H48V-8H70V18H-70Z" /><circle cx={34} cy={22} r={42} fill="#0c1118" stroke={CY} strokeWidth={13} /><circle cx={-48} cy={40} r={25} fill="#0c1118" stroke={CY} strokeWidth={11} /></g></Gauge>
        {/* skrin laluan: perspektif baris ladang */}
        <rect x={770} y={284} width={380} height={436} rx={38} fill="url(#bz291)" /><rect x={780} y={294} width={360} height={416} rx={31} fill="#04070b" />
        <g clipPath="url(#s291)"><rect x={786} y={300} width={348} height={404} fill="#08202a" /><rect x={786} y={300} width={348} height={130} fill="#0c2f3d" />
          {Array.from({length: 13}, (_, i) => <path key={i} d={`M${960 + (i - 6) * 9} 430L${960 + (i - 6) * 120} 720`} stroke={Math.abs(i - 6) < 1 ? GR : '#2b8f8a'} strokeWidth={Math.abs(i - 6) < 1 ? 7 : 4} opacity={0.85} />)}
          {Array.from({length: 7}, (_, i) => { const q = ((i + scr) / 7) ** 2.1; return <path key={i} d={`M786 ${430 + q * 280}H1134`} stroke="#2b8f8a" strokeWidth={1.5 + 4 * q} opacity={0.6 * q + 0.1} />; })}
          <path d="M786 430C850 400 900 418 960 412S1080 396 1134 420" stroke={CY} strokeWidth={4} fill="none" opacity={0.7} />
          <g transform={`translate(${960 + wave(t, 2) * 9} 618) rotate(${wave(t, 2, 0.12) * 5})`}><path d="M0 -58L44 40L0 16L-44 40Z" fill={OR} stroke="#fff3df" strokeWidth={5} strokeLinejoin="round" /></g>
          <g transform="translate(960 352)">{[-3, -2, -1, 0, 1, 2, 3].map((i) => <rect key={i} x={i * 34 - 12} y={-9} width={24} height={18} rx={5} fill={i === 0 ? GR : OR} opacity={Math.abs(i - Math.round(wave(t, 2) * 1.6)) < 0.5 ? 1 : 0.16} />)}</g>
          <path d="M786 300H1134L900 704H786Z" fill="#fff" opacity={0.035} /></g>
        {/* bar */}
        <Bar x={98} y={620} v={0.62 + 0.1 * wave(t, 1, 0.3)} c={GR} icon={<path d="M0 -14C12 2 16 10 16 18A16 16 0 0 1 -16 18C-16 10 -12 2 0 -14Z" fill={GR} />} /><Bar x={1822} y={620} v={0.5 + 0.12 * wave(t, 1, 0.6)} c={CY} icon={<g stroke={CY} strokeWidth={7} strokeLinecap="round"><path d="M0 -12V18" /><circle cy={24} r={9} fill={CY} /><path d="M12 -8h10M12 4h10" /></g>} />
        {/* lampu penunjuk */}
        <path d="M620 176L560 208L620 240V222H664V194H620Z" fill={GR} opacity={blink} /><path d="M1300 176L1360 208L1300 240V222H1256V194H1300Z" fill={GR} opacity={0.12} />
        {[[760, OR, 1], [840, RD, 0.12], [920, CY, 1], [1000, GR, 1], [1080, OR, 0.12], [1160, CY, 0.12]].map(([x, c, o], i) => <g key={i} transform={`translate(${x} 212)`} opacity={Number(o) === 1 ? 0.8 + 0.2 * wave(t, 2, i * 0.2) : 0.14}>{i % 3 === 0 ? <><path d="M-18 -16C8 -16 8 16 -18 16Z" fill={String(c)} /><path d="M2 -14H24M2 -5H24M2 4H24M2 13H24" stroke={String(c)} strokeWidth={5} /></> : i % 3 === 1 ? <><circle r={17} fill="none" stroke={String(c)} strokeWidth={5} /><path d="M0 -9V3M0 8V10" stroke={String(c)} strokeWidth={6} strokeLinecap="round" /></> : <path d="M-20 14V-8H-8L-2 -16H12V-8H20V14Z" fill={String(c)} />}</g>)}
        {/* suis bawah + stereng siluet */}
        {[0, 1, 2, 3, 4, 5].map((i) => <g key={i} transform={`translate(${770 + i * 76} 820)`}><rect x={-30} y={-24} width={60} height={62} rx={11} fill="#0a0e14" stroke="#33404f" strokeWidth={4} /><rect x={-21} y={-16 + (i % 2) * 6} width={42} height={40} rx={7} fill="#1c2531" /><rect x={-11} y={-8 + (i % 2) * 6} width={22} height={6} rx={3} fill={[OR, CY, GR][i % 3]} opacity={i % 2 ? 0.95 : 0.25} /></g>)}
        <g transform={`translate(960 1440) rotate(${wave(t, 1) * 10 + wave(t, 2, 0.2) * 3})`}><circle r={560} fill="none" stroke="#020305" strokeWidth={66} /><circle r={560} fill="none" stroke="#1d2530" strokeWidth={50} /><path d={arc(578, -46, 46)} stroke="#6a7b8f" strokeWidth={6} fill="none" opacity={0.6} strokeLinecap="round" /><path d={arc(560, -20, 20)} stroke="#2c3745" strokeWidth={50} fill="none" />{[-20, -13, -6, 0, 6, 13, 20].map((a) => { const [x0, y0] = pol(538, a), [x1, y1] = pol(582, a); return <path key={a} d={`M${x0} ${y0}L${x1} ${y1}`} stroke="#141a22" strokeWidth={5} />; })}<path d="M-40 -540L-90 -100H90L40 -540Z" fill="#0d1219" stroke="#2c3745" strokeWidth={5} /></g>
        {DUST.map((d, i) => <circle key={i} cx={d.x + wave(t, 1, d.p) * 20} cy={d.y + wave(t, 1, d.p * 3) * 20} r={d.r} fill="#ffd9a8" opacity={0.14 + 0.12 * wave(t, 2, d.p * 7)} />)}
      </svg>
    </AbsoluteFill>
  );
};
