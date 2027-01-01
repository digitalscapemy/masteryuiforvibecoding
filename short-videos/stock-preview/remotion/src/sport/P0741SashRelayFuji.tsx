import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {fr, G, lerp, seq, sm, Sv} from './P0601StartCorral';

const N = '#1b2f5b', r = mulberry32(901), GN = seq(260, () => [r() * W, r() * H, 60 + r() * 160, r()]);
/** Selempang estafet merah berkibar di depan gunung bersalji; cetakan kayu Jepun. */
export const P0741SashRelayFuji: React.FC = () => {
  const t = useT(), SN = 46;
  // selempang: jalur kain panjang berombak dari kiri bawah ke kanan atas
  const c0 = (u: number): [number, number] => [lerp(-80, 2010, u), 690 - 150 * u + 92 * Math.sin(TAU * (u * 1.5 - t)) * (0.45 + 0.6 * u) + 26 * Math.sin(TAU * (u * 3 - 2 * t))], wd = (u: number) => 74 + 24 * Math.sin(TAU * (u * 1.5 - t) + 1.3), top = seq(SN + 1, (i) => { const [x, y] = c0(i / SN); return [x, y - wd(i / SN)]; }), bot = seq(SN + 1, (i) => { const [x, y] = c0(i / SN); return [x - 26, y + wd(i / SN)]; }), ins = (k: number) => seq(SN + 1, (i) => [lerp(top[i][0], bot[i][0], k), lerp(top[i][1], bot[i][1], k)]);
  const cl = (x: number, y: number, s: number, f: string) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-340 0H300Q340 0 340 -20T300 -40H210Q240 -80 180 -80H40Q20 -120 -50 -120T-130 -80H-220Q-262 -80 -250 -40H-340Q-380 -40 -380 -20T-340 0Z" fill={f} stroke={N} strokeWidth={5 / s} strokeLinejoin="round" /><path d="M-280 -18H240M-180 -58H110M-80 -98H-20" stroke={N} strokeWidth={4 / s} strokeLinecap="round" opacity={0.6} /></g>;
  const pine = (x: number, y: number, s: number, p: number) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-16 10C0 -70 -40 -120 4 -200C20 -240 -6 -280 14 -330L28 -326C18 -280 44 -240 30 -196C4 -120 30 -60 20 10Z" fill="#6b4a3a" stroke={N} strokeWidth={5} />{[[-90, -170, 1], [96, -220, 1], [-60, -290, 0.85], [30, -360, 0.9], [-110, -90, 0.7]].map(([a, b, q], i) => <g key={i} transform={`translate(${a} ${b + 3 * wave(t, 2, p + i * 0.2)}) scale(${q})`}><path d="M-110 12Q-116 -18 -76 -20Q-60 -52 -18 -42Q16 -66 46 -38Q92 -40 104 -6Q116 16 84 20H-84Z" fill="#2f6a55" stroke={N} strokeWidth={5} />{seq(9, (k) => <path key={k} d={`M${-84 + k * 21} 12l${-5 + k} -24`} stroke="#8fbf9a" strokeWidth={4} strokeLinecap="round" />)}</g>)}</g>;
  return (
    <Sv>
      <defs><G id="s" s={[[0, '#1f4f8f'], [0.24, '#6fa3c4'], [0.52, '#f1e6c9'], [1, '#f6d3a4']]} /><G id="m" s={[[0, '#33578f'], [0.55, '#5f86ad'], [1, '#a5b9b4']]} /><G id="r" s={[[0, '#d8392c'], [1, '#b0241f']]} /><G id="w" s={[[0, '#2f6a9f'], [1, '#1b3f78']]} /></defs>
      <rect width={W} height={H} fill="url(#s)" />
      <path d="M560 800C760 720 940 480 1070 300C1100 262 1120 258 1150 262L1180 272L1216 262C1250 258 1270 276 1300 316C1440 510 1640 720 1900 800Z" fill="url(#m)" stroke={N} strokeWidth={6} strokeLinejoin="round" />
      <path d="M1070 300C1100 262 1120 258 1150 262L1180 272L1216 262C1250 258 1270 276 1300 316L1392 440L1350 420L1330 486L1290 410L1262 500L1226 420L1190 530L1160 424L1120 492L1096 410L1050 470L1040 404L976 440Z" fill="#fbf4e2" stroke={N} strokeWidth={5} strokeLinejoin="round" />{seq(16, (i) => <path key={i} d={`M${1170 + (i - 7.5) * 22} ${540 + Math.abs(i - 7.5) * 7}Q${1170 + (i - 7.5) * 40} ${640} ${1170 + (i - 7.5) * 66} 760`} stroke={N} strokeWidth={3} fill="none" opacity={0.45} strokeDasharray={`${40 + i * 5} 14`} />)}
      {cl(480 + 40 * wave(t, 1), 250, 0.95, '#fbf4e2')}{cl(1560 + 46 * wave(t, 1, 0.4), 620, 0.9, '#f4e6c4')}{cl(900 - 50 * wave(t, 1, 0.2), 740, 1.1, '#fbf4e2')}{cl(1700 - 30 * wave(t, 1, 0.7), 160, 0.6, '#fbf4e2')}
      <rect y={800} width={W} height={290} fill="url(#w)" />{seq(7, (j) => <path key={j} d={`M${-240 + fr((j % 2 ? 1 : -1) * t * 2) * 120} ${826 + j * 38}${seq(20, () => `q30 ${-13 - j * 2} 60 0t60 0`).join('')}`} stroke={j % 2 ? '#8fc0d6' : '#d6e8e4'} strokeWidth={4 + j * 0.8} fill="none" />)}
      {pine(150, 900, 1.45, 0)}{pine(1800, 880, 1.1, 0.4)}<path d={sm([[-40, 890], [180, 850], [420, 900], [560, 960], [480, 1100]]) + 'H-40Z'} fill="#4f7f5a" stroke={N} strokeWidth={6} /><path d={sm([[1980, 850], [1740, 850], [1560, 920], [1500, 1000], [1560, 1100]]) + 'H1980Z'} fill="#4f7f5a" stroke={N} strokeWidth={6} />
      {/* selempang */}
      <path d={sm([...top, ...[...bot].reverse()].map(([x, y]) => [x + 10, y + 26]), true)} fill={N} opacity={0.24} /><path d={sm(top) + 'L' + sm([...bot].reverse()).slice(1) + 'Z'} fill="url(#r)" stroke={N} strokeWidth={7} strokeLinejoin="round" />
      <path d={sm(ins(0.16))} stroke="#fbf4e2" strokeWidth={9} fill="none" /><path d={sm(ins(0.84))} stroke="#fbf4e2" strokeWidth={9} fill="none" />
      {seq(11, (i) => { const k = Math.round(((i + 0.5) / 11) * SN), a = ins(0.5)[k], b = ins(0.5)[Math.min(SN, k + 1)], an = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI; return <g key={i} transform={`translate(${a[0]} ${a[1]}) rotate(${an})`}>{i % 2 ? <g fill="#fbf4e2">{seq(5, (q) => <path key={q} d="M0 -8C-15 -22 -12 -40 -4 -41L0 -35L4 -41C12 -40 15 -22 0 -8Z" transform={`rotate(${q * 72})`} />)}<circle r={6} fill="#f2b53a" /></g> : <path d="M-44 14Q-22 -18 0 4T44 -8M-38 30Q-18 2 4 22T42 12" stroke="#fbf4e2" strokeWidth={7} fill="none" strokeLinecap="round" />}</g>; })}
      {seq(SN - 2, (i) => { const u = i / SN, sh = Math.cos(TAU * (u * 1.5 - t)); return sh > 0.2 && i % 2 ? <path key={i} d={`M${ins(0.22)[i + 1][0]} ${ins(0.22)[i + 1][1]}L${ins(0.5 + 0.25 * sh)[i + 1][0]} ${ins(0.5 + 0.25 * sh)[i + 1][1]}`} stroke={N} strokeWidth={3.5} opacity={0.3} /> : null; })}
      {seq(18, (i) => { const u = fr(t + i * 0.618), x = 2000 - u * 2200, y = 80 + fr(i * 0.377) * 820 + 50 * Math.sin(TAU * (u * 2 + i * 0.3)); return <g key={i} transform={`translate(${x} ${y}) rotate(${u * 720 + i * 50})`}><path d="M0 12C-16 2 -12 -14 -4 -15L0 -10L4 -15C12 -14 16 2 0 12Z" fill="#f3b5b0" stroke={N} strokeWidth={2.5} /></g>; })}
      {GN.map(([x, y, l, p], i) => <path key={i} d={`M${x} ${y}h${l}`} stroke={p > 0.5 ? '#fff' : N} strokeWidth={1.4} opacity={0.1} />)}
      <rect x={18} y={18} width={W - 36} height={H - 36} fill="none" stroke="#fbf4e2" strokeWidth={24} /><rect x={32} y={32} width={W - 64} height={H - 64} fill="none" stroke={N} strokeWidth={4} />
    </Sv>
  );
};
