import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {fr, G, mix, pl, seq, sm, Sv} from './P0601StartCorral';

const r = mulberry32(121), ASH = seq(90, () => ({x: r(), y: r(), s: 1.5 + r() * 4, k: 1 + Math.floor(r() * 2), e: r() > 0.5})), ROCK = seq(70, () => { const y = 830 + r() * 250; return {x: r() * W, y, s: 10 + ((y - 800) / 280) * 46 * (0.5 + r()), a: seq(6, () => 0.7 + r() * 0.5)}; }).sort((a, b) => a.y - b.y);
const LAVA = [[[1290, 330], [1262, 400], [1300, 470], [1250, 560], [1216, 640], [1130, 700], [1090, 790]], [[1350, 330], [1390, 420], [1370, 500], [1440, 580], [1490, 680], [1470, 760]], [[1318, 332], [1330, 420], [1322, 500]]];
const TR = [[520, 1100], [700, 1000], [470, 930], [760, 868], [640, 800], [860, 750], [800, 690], [980, 620], [1010, 540], [1110, 450], [1160, 372]];
/** Denai batu hitam menuju kawah gunung berapi dengan lava berdenyut. */
export const P0627VolcanoUltra: React.FC = () => {
  const t = useT(), g = 0.8 + 0.2 * wave(t, 2);
  return (
    <Sv>
      <defs><G id="s" s={[[0, '#150b1c'], [0.45, '#4a1630'], [0.75, '#b5382c']]} /><G id="m" a={[0, 0, 1, 1]} s={[[0, '#56283a'], [0.45, '#2b1522'], [1, '#120a12']]} /><G id="gl" r s={[[0, '#ffcf70', 0.95], [0.25, '#ff6a2c', 0.6], [1, '#ff3a1c', 0]]} /><G id="pf" r s={[[0, '#6a3446', 0.85], [0.7, '#3f1f31', 0.55], [1, '#3f1f31', 0]]} /></defs>
      <rect width={W} height={H} fill="url(#s)" />
      {seq(50, (i) => <circle key={i} cx={(i * 373) % 1100} cy={(i * 139) % 420} r={1 + (i % 3) * 0.6} fill="#ffdcc4" opacity={0.3 + 0.25 * wave(t, 2, i * 0.17)} />)}
      <circle cx={1320} cy={330} r={520} fill="url(#gl)" opacity={0.55 * g} />
      {/* asap */}
      {seq(16, (i) => { const u = fr(t + i / 16), x = 1320 + 340 * u ** 1.3 + 46 * Math.sin(TAU * (u * 1.5 + i * 0.37)), y = 320 - 360 * u; return <circle key={i} cx={x} cy={y} r={50 + 190 * u} fill="url(#pf)" opacity={Math.min(1, u * 7) * (1 - u) ** 0.7} />; })}
      <path d={sm([[-60, 800], [180, 700], [420, 740], [700, 650], [900, 720], [1900, 690], [1980, 660]]) + 'V1100H-60Z'} fill="#3a1728" />
      <path d="M560 1080C760 900 920 760 1030 590C1100 480 1160 380 1230 322L1262 334L1300 318L1350 330L1392 314L1420 328C1490 420 1540 540 1640 650C1740 760 1860 860 1960 920V1100H540Z" fill="url(#m)" />
      <path d="M1230 322L1262 334L1300 318L1350 330L1392 314L1420 328Q1330 362 1230 322Z" fill="#ffb14a" opacity={g} />
      {seq(12, (i) => <path key={i} d={sm([[1240 + i * 16, 350], [1180 + i * 30, 500], [1060 + i * 56, 720], [900 + i * 90, 1000]])} stroke={i % 2 ? '#6f3546' : '#0b060c'} strokeWidth={5} fill="none" opacity={0.3} />)}
      {LAVA.map((l, i) => <g key={i} fill="none" strokeLinecap="round"><path d={sm(l)} stroke="#ff4a1f" strokeWidth={38} opacity={0.16 * g} /><path d={sm(l)} stroke="#e2391a" strokeWidth={17} /><path d={sm(l)} stroke="#ff8d2e" strokeWidth={10} /><path d={sm(l)} stroke="#ffe79a" strokeWidth={5} strokeDasharray="30 46" strokeDashoffset={-76 * (4 + i) * t} /></g>)}
      {/* percik */}
      {seq(26, (i) => { const u = fr(t * 3 + i * 0.381), a = -Math.PI / 2 + (fr(i * 0.618) - 0.5) * 1.3, v = 190 + 130 * fr(i * 0.37); return <circle key={i} cx={1320 + Math.cos(a) * v * u} cy={325 + Math.sin(a) * v * u + 210 * u * u} r={4.5 * (1 - u)} fill={i % 2 ? '#ffd26b' : '#ff7c33'} />; })}
      <path d={sm([[-60, 950], [200, 880], [520, 900], [860, 850], [1180, 880], [1500, 830], [1980, 880]]) + 'V1100H-60Z'} fill="#1a0e17" />
      {/* denai + penanda */}
      <path d={sm(TR)} stroke="#8a4a4a" strokeWidth={9} fill="none" opacity={0.65} /><path d={sm(TR)} stroke="#ffd9b0" strokeWidth={4} strokeDasharray="16 16" strokeDashoffset={-32 * 8 * t} fill="none" opacity={0.85} />
      {ROCK.map((k, i) => <g key={i}><path d={pl(k.a.map((q, j) => [k.x + Math.cos((j / 6) * TAU) * k.s * q, k.y + Math.sin((j / 6) * TAU) * k.s * q * 0.62]))} fill="#0c060b" /><path d={pl([[k.x - k.s * 0.5, k.y - k.s * 0.1], [k.x + k.s * 0.1, k.y - k.s * 0.52], [k.x + k.s * 0.75, k.y - k.s * 0.25], [k.x + k.s * 0.2, k.y - k.s * 0.14]])} fill={mix('#5b2833', '#c4533a', (k.x / W) * 0.6)} opacity={0.55 + 0.2 * g} /></g>)}
      {TR.slice(1).map(([x, y], i) => { const s = Math.max(0.2, 1.3 - i * 0.115), d = i % 2 ? -1 : 1, w = 13 * s * wave(t, 3, i * 0.13), X = x + d * 24 * s; return <g key={i}><circle cx={X} cy={y - 88 * s} r={46 * s} fill="url(#gl)" opacity={0.4} /><path d={`M${X} ${y}v${-104 * s}`} stroke="#e8c5a8" strokeWidth={5 * s} /><path d={`M${X} ${y - 104 * s}Q${X + 30 * s} ${y - 110 * s + w} ${X + 62 * s} ${y - 86 * s + w}L${X} ${y - 64 * s}Z`} fill="#ffc23e" /></g>; })}
      {ASH.map((a, i) => { const u = fr(a.y - t * a.k); return <circle key={i} cx={a.x * W + 40 * Math.sin(TAU * (u * 2 + a.x))} cy={u * 1140 - 30} r={a.s} fill={a.e ? '#ff9a4a' : '#8d6470'} opacity={Math.sin(Math.PI * u) * 0.75} />; })}
    </Sv>
  );
};
