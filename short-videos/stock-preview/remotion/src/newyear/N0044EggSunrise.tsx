import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useT, wave} from '../lib';
import {Svg, mix, sm} from './kit0104';
/** Kolaj kertas: telur mata sebagai matahari atas bukit bakon dan pokok brokoli. */
const hx = (a: string, b: string, k: number) => `rgb(${[1, 3, 5].map((i) => Math.round(mix(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), k))).join()})`;
const hill = (y: number, a: number, l: number, p: number) => Array.from({length: 49}, (_, i) => `${i ? 'L' : 'M'}${i * 40} ${(y + a * Math.sin(i * 40 / l + p) + a * 0.3 * Math.sin(i * 40 / l * 2.7 + p)).toFixed(1)}`).join('');
export const N0044EggSunrise: React.FC = () => {
  const t = useT(), k = 0.5 + 0.5 * wave(t, 1, 0.25), y = mix(1010, 400, sm(0, 1, k));
  return (
    <AbsoluteFill style={{background: hx('#5a4a8c', '#8fd8e8', k)}}>
      <Svg>
        {[1, 2, 3, 4].map((i) => <circle key={i} cx={960} cy={y} r={200 + i * 170 + 10 * wave(t, 2, i * 0.2)} fill={hx('#ff8f6b', '#fff3c4', k)} opacity={0.2} />)}
        {[[260, 210, 1], [1600, 170, 1.2], [1330, 330, 0.7], [520, 380, 0.6]].map(([x, cy, s], i) => <g key={i} transform={`translate(${x + 46 * wave(t, 1, i * 0.27)} ${cy}) scale(${s})`}><path d="M-130 40C-180 30 -170 -40 -110 -34C-100 -90 -20 -100 0 -50C40 -96 120 -60 110 -14C170 -20 172 44 120 42Z" fill="#3a2a4a" opacity={0.16} transform="translate(9 14)" /><path d="M-130 40C-180 30 -170 -40 -110 -34C-100 -90 -20 -100 0 -50C40 -96 120 -60 110 -14C170 -20 172 44 120 42Z" fill="#fffdf6" /><circle cx={-20} cy={-4} r={30} fill="#ffc93c" /></g>)}
        <g transform={`translate(960 ${y}) rotate(${wave(t, 1) * 5})`}><path d="M-250 30C-310 -60 -230 -190 -110 -190C-40 -270 120 -240 160 -160C270 -150 320 -20 240 60C260 170 120 240 20 196C-90 262 -260 190 -250 30Z" fill="#3a2a4a" opacity={0.2} transform="translate(12 20)" /><path d="M-250 30C-310 -60 -230 -190 -110 -190C-40 -270 120 -240 160 -160C270 -150 320 -20 240 60C260 170 120 240 20 196C-90 262 -260 190 -250 30Z" fill="#fffdf6" /><path d="M-214 24C-250 -40 -190 -150 -96 -154" stroke="#e8e2d2" strokeWidth={9} fill="none" strokeLinecap="round" /><circle r={124} cx={6} cy={10} fill="#e58a12" opacity={0.5} /><circle r={122} fill="#ffb61e" /><circle r={94} cx={-8} cy={-10} fill="#ffcb45" /><path d="M-74 -28A80 80 0 0 1 -22 -76" stroke="#fff6cf" strokeWidth={17} strokeLinecap="round" fill="none" /></g>
        {[0, 1, 2].map((h) => { const yb = 650 + h * 125, L = ['#f0a08c', '#d8584c', '#a8312f'], off = [0.4, 2.6, 4.9][h], W1 = ['#ffdcc9', '#f7b9a2', '#ee9c86'][h]; return <g key={h}>
          <path d={`${hill(yb, 62, 250, off)}L1920 1100L0 1100Z`} fill="#3a1a2a" opacity={0.22} transform="translate(0 -13)" />{[0, 1, 2, 3, 4, 5, 6].map((j) => <path key={j} d={`${hill(yb + j * 36 + 5 * wave(t, 1, j * 0.15 + h * 0.3), 62 - j * 2, 250, off)}L1920 1100L0 1100Z`} fill={j % 2 ? W1 : L[h]} />)}
          {(h < 2 ? [[170, 0.8], [330, 1.05], [1530, 1], [1720, 0.75]] : []).map(([x, s], i) => { const X = x + h * 90, Y = yb + 62 * Math.sin(X / 250 + off) + 18.6 * Math.sin((X / 250) * 2.7 + off) + 30; return <g key={i} transform={`translate(${X} ${Y}) scale(${s}) rotate(${wave(t, 1, i * 0.2 + h * 0.3) * 3})`}><path d="M-22 10L-16 -66L-50 -104L-30 -112L0 -84L32 -112L52 -102L20 -62L24 10Z" fill="#a8cf6a" />{[[-56, -130, 46], [56, -130, 46], [0, -170, 58], [-24, -118, 40], [28, -118, 40]].map(([a, b, r], j) => <circle key={j} cx={a} cy={b} r={r} fill={['#3f8f45', '#3a8540', '#52a854', '#469a4a', '#62b85e'][j]} />)}</g>; })}
        </g>; })}
        {Array.from({length: 7}, (_, i) => <g key={i} transform={`translate(${150 + i * 272} ${1010 + 12 * Math.sin(i * 2)}) rotate(${wave(t, 1, i * 0.14) * 6})`}><circle r={52} fill="#7a1a1a" opacity={0.3} cx={6} cy={9} /><circle r={52} fill="#e23a2e" /><circle r={42} fill="#f2665a" />{[0, 1, 2, 3, 4].map((j) => <ellipse key={j} cx={24 * Math.cos(j * 1.257)} cy={24 * Math.sin(j * 1.257)} rx={13} ry={9} fill="#ffc27a" transform={`rotate(${j * 72} ${24 * Math.cos(j * 1.257)} ${24 * Math.sin(j * 1.257)})`} />)}</g>)}
      </Svg>
    </AbsoluteFill>
  );
};
