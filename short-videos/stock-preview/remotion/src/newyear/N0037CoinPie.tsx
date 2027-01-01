import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, useT, wave} from '../lib';
import {Svg, hold, mod, sm} from './kit0104';
/** Pai bulat isometrik: satu hirisan keluar mendedahkan syiling emas polos. */
const A0 = 0.5, A1 = 1.25, K = 0.56, RX = 470;
const P = (a: number, r: number, z: number) => `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r * K - z).toFixed(1)}`;
const arc = (a: number, b: number, r: number, z: number, n = 60) => Array.from({length: n + 1}, (_, i) => P(a + ((b - a) * i) / n, r, z)).join('L');
export const N0037CoinPie: React.FC = () => {
  const t = useT(), o = 40 + 150 * hold(mod(t + 0.5), 0.08, 0.3, 0.72, 0.94), am = (A0 + A1) / 2, dx = Math.cos(am) * o, dy = Math.sin(am) * o * K, h = 150;
  const cutF = (a: number, s: number, key: string) => <g key={key}><path d={`M0 ${-h}L${P(a, RX, h)}L${P(a, RX, 0)}L0 0Z`} fill={s ? '#f2c879' : '#e0ae5c'} /><path d={`M0 ${-h * 0.72}L${P(a, RX * 0.95, h * 0.72)}L${P(a, RX * 0.95, h * 0.24)}L0 ${-h * 0.24}Z`} fill={s ? '#fbe3a8' : '#edc77f'} />{Array.from({length: 11}, (_, i) => <circle key={i} cx={Math.cos(a) * (40 + i * 38)} cy={Math.sin(a) * (40 + i * 38) * K - h * (0.35 + ((i * 7) % 5) * 0.07)} r={5 + (i % 3) * 2} fill="#d29a46" />)}</g>;
  const top = (a: number, b: number) => <><path d={`M0 ${-h}L${arc(a, b, RX, h)}Z`} fill="#d98f35" /><path d={`M0 ${-h - 7}L${arc(a, b, RX - 26, h + 7)}Z`} fill="#f0b652" />{Array.from({length: 24}, (_, i) => { const q = a + ((b - a) * (i + 0.5)) / 24; return [0.42, 0.68, 0.9].map((r, j) => <ellipse key={`${i}${j}`} cx={Math.cos(q + j * 0.04) * (RX - 30) * r} cy={Math.sin(q + j * 0.04) * (RX - 30) * r * K - h - 9} rx={14} ry={8} fill={(i + j) % 2 ? '#fff0c9' : '#a85f18'} opacity={0.85} transform={`rotate(${q * 57} ${Math.cos(q + j * 0.04) * (RX - 30) * r} ${Math.sin(q + j * 0.04) * (RX - 30) * r * K - h - 9})`} />); })}</>;
  return (
    <AbsoluteFill style={{background: '#1e78b8'}}>
      <Svg>
        {Array.from({length: 32}, (_, i) => Array.from({length: 32}, (_, j) => { const x = (i - j) * 120 + 960, y = (i + j) * 67 - 900; return x > -130 && x < 2050 && y > -80 && y < 1150 ? <g key={`${i}-${j}`} transform={`translate(${x} ${y})`}><path d="M0 -64L114 0L0 64L-114 0Z" fill={(i + j) % 2 ? '#2a8aca' : '#f3f8fa'} /><path d="M0 -34L60 0L0 34L-60 0Z" fill={(i + j) % 2 ? '#1e78b8' : '#8cc4e4'} /><path d="M0 -14L25 0L0 14L-25 0Z" fill="#f4c542" /></g> : null; }))}
        <ellipse cx={980} cy={700} rx={700} ry={392} fill="#0a3558" opacity={0.4} /><ellipse cx={960} cy={664} rx={690} ry={386} fill="#d5dfe5" /><ellipse cx={960} cy={650} rx={690} ry={386} fill="#fff" /><ellipse cx={960} cy={650} rx={650} ry={360} fill="none" stroke="#1e78b8" strokeWidth={12} /><ellipse cx={960} cy={654} rx={560} ry={312} fill="#e5ecef" />
        <g transform="translate(960 656)">
          <path d={`M${arc(A1, A0 + TAU, RX, 0)}L${arc(A0 + TAU, A1, RX, h)}Z`} fill="#c47c28" />{Array.from({length: 46}, (_, i) => { const q = A1 + ((A0 + TAU - A1) * i) / 45; return Math.sin(q) > -0.1 && <path key={i} d={`M${P(q, RX, 8)}L${P(q, RX, h - 14)}`} stroke="#9a5a14" strokeWidth={7} opacity={0.55} />; })}
          {cutF(A1, 0, 'a')}{cutF(A0, 1, 'b')}{top(A1, A0 + TAU)}
          <g transform={`translate(${dx} ${dy - 10 * wave(t, 1)})`}><path d={`M0 30L${arc(A0, A1, RX, -30)}Z`} fill="#0a3558" opacity={0.2} /><path d={`M${arc(A0, A1, RX, 0)}L${arc(A1, A0, RX, h)}Z`} fill="#c47c28" />{cutF(A1, 1, 'c')}{top(A0, A1)}</g>
          <g transform={`translate(${dx * 0.36 + 20} ${dy * 0.36 - 62 - 190 * sm(70, 190, o)}) rotate(${-14 + 8 * wave(t, 1)})`}><ellipse rx={74} ry={66} cx={8} cy={8} fill="#a86e0c" /><ellipse rx={74} ry={66} fill="#f4bd2e" /><ellipse rx={56} ry={49} fill="none" stroke="#fff1a8" strokeWidth={7} /><path d="M0 -36L10 -10L38 -8L16 9L24 34L0 19L-24 34L-16 9L-38 -8L-10 -10Z" fill="#fff1a8" />{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d="M0 -92L0 -122" stroke="#fff3b8" strokeWidth={9} strokeLinecap="round" transform={`rotate(${i * 45 + t * 45})`} opacity={sm(90, 185, o)} />)}</g>
        </g>
      </Svg>
    </AbsoluteFill>
  );
};
