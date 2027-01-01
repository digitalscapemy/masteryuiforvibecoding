import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {fr, G, pl, seq, sm, Sv} from './P0601StartCorral';

const r = mulberry32(17), ST = seq(140, () => [r() * W, r() * 560, 0.6 + r() * 1.9, r()]), SN = seq(110, () => ({x: r() * W, s: 1.5 + r() * 4, p: r(), k: 1 + Math.floor(r() * 2)}));
const px = (k: number) => 1050 + 330 * Math.sin(k * 3.6 + 0.5) * (0.25 + k), py = (k: number) => 610 + 470 * k ** 1.5;
/** Laluan salji kutub diterangi tanglung ais di bawah aurora. */
export const P0611PolarLanternTrack: React.FC = () => {
  const t = useT(), pw = (k: number) => 14 + 190 * k ** 1.5;
  return (
    <Sv>
      <defs>
        <G id="s" s={[[0, '#070d2b'], [0.6, '#1b3566'], [1, '#3f6f93']]} /><G id="n" s={[[0, '#6d9cc0'], [0.3, '#3f6a98'], [1, '#172c55']]} />
        <G id="a1" s={[[0, '#55ffc0', 0], [0.55, '#4dffb4', 0.5], [1, '#4dffb4', 0]]} /><G id="a2" s={[[0, '#a56bff', 0], [0.6, '#7a6bff', 0.45], [1, '#3ad0ff', 0]]} />
        <G id="gl" r s={[[0, '#ffd48a', 0.9], [0.3, '#ff9d3f', 0.4], [1, '#ff8a2b', 0]]} /><G id="ic" a={[0, 0, 1, 1]} s={[[0, '#fff2c8'], [0.5, '#ffb35a'], [1, '#c96a2f']]} />
      </defs>
      <rect width={W} height={640} fill="url(#s)" />
      {ST.map(([x, y, s, p], i) => <circle key={i} cx={x} cy={y} r={s} fill="#fff" opacity={0.35 + 0.35 * wave(t, 2, p)} />)}
      {[0, 1, 2].map((b) => seq(64, (i) => { const u = i / 64, x = u * 2080 - 80, y = 330 - b * 70 + 90 * Math.sin(TAU * (u * 1.3 - t + b * 0.3)) + 34 * Math.sin(TAU * (u * 3 + t + b * 0.2)), h = 230 + 90 * Math.sin(TAU * (u * 5 + 2 * t + b / 3)); return <path key={`${b}${i}`} d={`M${x} ${y - h}h33v${h * 1.25}h-33Z`} fill={b === 1 ? 'url(#a2)' : 'url(#a1)'} opacity={0.55 + 0.4 * Math.sin(TAU * (u * 2 - t + b * 0.4))} />; }))}
      <path d="M0 640L150 540L260 585L430 470L560 560L700 505L850 600L1010 560L1180 612L1390 480L1530 560L1690 500L1920 610V660H0Z" fill="#2b4a78" /><path d="M430 470L500 545L440 530L400 565L340 530ZM1390 480L1460 552L1400 535L1350 560L1310 535ZM1690 500L1760 545L1700 540L1650 555Z" fill="#a9cde6" />
      <rect y={612} width={W} height={468} fill="url(#n)" />
      {[[700, 40], [800, 70], [940, 110]].map(([y, a], i) => <path key={i} d={sm(seq(9, (k) => [k * 260 - 80, y + a * 0.4 * Math.sin(k * 1.4 + i * 2)])) + 'V1100H-80Z'} fill={['#31588a', '#274879', '#1d3867'][i]} opacity={0.6} />)}
      <path d={pl([...seq(30, (i) => { const k = i / 26; return [px(k) - pw(k), py(k)]; }), ...seq(30, (i) => { const k = (29 - i) / 26; return [px(k) + pw(k), py(k)]; })])} fill="#9fc6e2" opacity={0.5} />
      {[-0.55, -0.2, 0.2, 0.55].map((o) => <path key={o} d={pl(seq(30, (i) => { const k = i / 26; return [px(k) + o * pw(k), py(k)]; }), false)} stroke="#e7f5ff" strokeWidth={3} fill="none" opacity={0.35} strokeDasharray="18 14" />)}
      {seq(9, (i) => i).map((i) => { const k = 0.02 + (i / 8) ** 1.25 * 0.9, s = 0.16 + k * 1.05; return [-1, 1].map((d) => { const x = px(k) + d * (pw(k) + 24 * s + 12), y = py(k), f = 1 + 0.1 * wave(t, 3 + (i % 3), i * 0.37 + d * 0.2) + 0.05 * wave(t, 7, i * 0.2); return (
        <g key={`${i}${d}`} transform={`translate(${x} ${y}) scale(${s})`}>
          <ellipse cy={6} rx={170 * f} ry={52 * f} fill="url(#gl)" opacity={0.75} /><circle cy={-60} r={130 * f} fill="url(#gl)" opacity={0.55} />
          <path d="M-46 4L-38 -112Q0 -124 38 -112L46 4Q0 20 -46 4Z" fill="url(#ic)" /><path d="M-46 4L-38 -112L-20 -116L-24 11ZM46 4L38 -112L26 -115L30 10Z" fill="#fff" opacity={0.35} /><ellipse cy={-113} rx={38} ry={9} fill="#dff3ff" /><ellipse cy={-113} rx={25} ry={5} fill="#ffcf85" />
          <path d={`M-9 -30C-16 -52 ${6 * wave(t, 4, i * 0.3)} -62 ${3 * wave(t, 3, i * 0.3)} ${-88 * f}C12 -62 18 -46 9 -30Z`} fill="#fffbe6" />
        </g>); }); })}
      {SN.map((s, i) => { const y = fr(s.p + t * s.k) * 1120 - 20; return <circle key={i} cx={s.x + 40 * Math.sin(TAU * (t * s.k + s.p * 3))} cy={y} r={s.s} fill="#fff" opacity={0.55} />; })}
    </Sv>
  );
};
