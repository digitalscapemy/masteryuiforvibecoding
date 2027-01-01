import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Poster vaudeville: kaki ayam Cochin berbulu menari tap dance di bawah lampu pentas. */
const FR = R(5, 90, (r) => [r(), r(), r()]);
export const G0096CochinFeet: React.FC = () => {
  const t = useT(), K = '#241012', RD = '#c92f2a', YL = '#f6b92f', CR = '#fbeccb';
  const tap = (o: number) => { const u = (t * 8 + o) % 1, up = u < 0.55 ? Math.sin((u / 0.55) * Math.PI) : 0; return {up, hit: u > 0.55 ? 1 - (u - 0.55) / 0.45 : 0}; };
  const A = tap(0), B = tap(0.5), bob = (A.up + B.up) * -8, sd = wave(t, 2) * 60;
  const leg = (x: number, p: {up: number; hit: number}, s: number) => { const ky = 560 + bob, fy = 900 - p.up * 110, fx = x + s * p.up * 40, ro = p.up * -26 * s; return <g key={x}><ellipse cx={x + 10} cy={928} rx={150 - p.up * 40} ry={17} fill={K} opacity={0.35} /><path d={tube([960 + (x - 960) * 0.55, 420 + bob, x - 10 * s, ky, fx, fy - 60], [110, 64, 30])} fill={YL} stroke={K} strokeWidth={7} />
    <g transform={`translate(${fx} ${fy}) rotate(${ro})`}><path d="M0 -60V-10" stroke={K} strokeWidth={40} /><path d="M0 -60V-10" stroke="#f29a2e" strokeWidth={26} />{[-70, 6, 90].map((a, i) => <path key={a} d={tube([0, -16, a * 0.6, -6, a, 14], [20, 19, 9])} fill="#f29a2e" stroke={K} strokeWidth={6} />)}{[-70, 6, 90].map((a) => <path key={a} d={`M${a - 4} 8l14 14l-18 4z`} fill={K} />)}</g>
    {FR.slice(s > 0 ? 0 : 45, s > 0 ? 45 : 90).map(([a, b, q], i) => { const v = a, X = 960 + (x - 960) * (0.55 + 0.45 * v) + (fx - x) * v + (b - 0.5) * (230 - v * 40), Y = 440 + bob + v * (fy - 480 - bob), sw = wave(t, 8, a * 0.3) * 16 + p.up * 24, l = 90 + q * 60; return <path key={i} transform={`translate(${X} ${Y}) rotate(${(b - 0.5) * 90 + sw * s})`} d={`M0 0C-26 ${l * 0.3} -20 ${l * 0.8} 0 ${l}C20 ${l * 0.8} 26 ${l * 0.3} 0 0Z`} fill={['#f6b92f', '#e99a1f', '#ffd262'][i % 3]} stroke={K} strokeWidth={4} />; })}
    {p.hit > 0 && [-1, 1].map((d) => [0, 1, 2].map((i) => <path key={d + '' + i} d={`M${x + d * (150 + (1 - p.hit) * 60)} ${900 - i * 26}l${d * (34 + i * 6)} ${-8 - i * 16}`} stroke={RD} strokeWidth={13 * p.hit} strokeLinecap="round" />))}</g>; };
  return (
    <AbsoluteFill style={{background: CR}}><Svg>
      {Array.from({length: 20}, (_, i) => <path key={i} transform={`translate(960 920) rotate(${i * 18 + t * 36})`} d="M0 0L-170 -1400H170Z" fill={i % 2 ? RD : CR} opacity={i % 2 ? 0.9 : 1} />)}<circle cx={960} cy={920} r={560} fill={YL} opacity={0.5} /><path d="M700 -20H1220L1560 940H360Z" fill="#fff8dc" opacity={0.5} />
      <path d="M0 860H1920V1080H0Z" fill="#8a4a24" /><path d="M0 860H1920V878H0Z" fill="#e2a25a" />{Array.from({length: 17}, (_, i) => <path key={i} d={`M${960 + (i - 8) * 110} 878L${960 + (i - 8) * 190} 1080`} stroke="#5a2a14" strokeWidth={6} />)}<ellipse cx={960 + sd} cy={930} rx={470} ry={60} fill="#ffdf9a" opacity={0.55} />
      <g transform={`translate(${sd} 0)`}>{leg(790, B, -1)}{leg(1120, A, 1)}<path d={sm([560, -60, 600, 200, 700, 400 + bob, 830, 480 + bob, 960, 440 + bob, 1100, 490 + bob, 1230, 400 + bob, 1330, 200, 1360, -60])} fill={YL} stroke={K} strokeWidth={8} />{R(8, 60, (r, i) => { const x = 620 + r() * 680, y = -20 + r() * 400; return <path key={i} d={`M${x - 26} ${y + bob}q26 40 52 0`} stroke={i % 2 ? '#d98a14' : '#ffe08a'} strokeWidth={8} fill="none" strokeLinecap="round" />; })}{Array.from({length: 11}, (_, i) => <path key={i} transform={`translate(${670 + i * 58} ${400 + bob + Math.sin((i / 10) * Math.PI) * 54}) rotate(${(5 - i) * 7 + wave(t, 8, i * 0.06) * 8})`} d="M0 -50C-34 -10 -26 70 0 92C26 70 34 -10 0 -50Z" fill={i % 2 ? '#e99a1f' : '#ffd262'} stroke={K} strokeWidth={5} />)}</g>
      {Array.from({length: 13}, (_, i) => { const on = (i + Math.floor(t * 20)) % 2; return <g key={i} transform={`translate(${60 + i * 150} 1040)`}><path d="M-52 40A52 52 0 0 1 52 40Z" fill={K} /><circle cy={6} r={21} fill={on ? '#fff6c4' : '#f6b92f'} stroke={K} strokeWidth={5} /></g>; })}
      {[-1, 1].map((s) => <g key={s} transform={s > 0 ? `translate(1920 0) scale(-1 1)` : ''}><path d={`M0 0H${250}C${230 + wave(t, 1) * 8} 300 180 560 ${60} 860H0Z`} fill="#8f1a1f" stroke={K} strokeWidth={8} /><path d="M60 0C60 300 40 560 20 800M130 0C130 280 100 500 50 740M200 0C190 260 160 460 90 680" stroke="#5f0d14" strokeWidth={13} fill="none" /><path d="M0 620Q90 640 130 560" stroke={YL} strokeWidth={17} fill="none" /></g>)}
      <path d={'M0 0H1920V60' + Array.from({length: 12}, (_, i) => `q-80 90 -160 0`).join('') + 'Z'} fill={RD} stroke={K} strokeWidth={8} /><path d={'M1920 60' + Array.from({length: 12}, () => `q-80 90 -160 0`).join('')} stroke={YL} strokeWidth={10} fill="none" transform="translate(0 14)" />
    </Svg></AbsoluteFill>
  );
};
