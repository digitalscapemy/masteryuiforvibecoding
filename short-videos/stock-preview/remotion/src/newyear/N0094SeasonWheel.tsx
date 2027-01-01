import React from 'react';
import {AbsoluteFill} from 'remotion';
import {mulberry32, TAU, useT, wave} from '../lib';
import {Svg, mod} from './kit0104';
/** Roda empat musim: satu pokok setiap suku, roda berputar penuh mengelilingi planet kecil. */
const SE = [{s: '#fbd7e2', g: '#8fce7a', l: ['#ff9dbb', '#ffc4d6', '#f57ca2'], k: '#8a5f4a'}, {s: '#9fe0f2', g: '#4fae57', l: ['#2f8f4a', '#4bb05a', '#6cc96c'], k: '#7a5238'}, {s: '#ffdca0', g: '#c98a3a', l: ['#e2572f', '#f28a2e', '#f8b93c'], k: '#6a4330'}, {s: '#c9dcf0', g: '#f4f8fc', l: ['#ffffff', '#e2edf7', '#cfe0f0'], k: '#5d5560'}];
const r0 = mulberry32(94), LV = SE.map(() => Array.from({length: 74}, () => { const a = r0() * TAU, d = Math.sqrt(r0()); return {x: Math.cos(a) * d * 112, y: -196 + Math.sin(a) * d * 84, r: 15 + r0() * 17, c: Math.floor(r0() * 3), ph: r0()}; }));
export const N0094SeasonWheel: React.FC = () => {
  const t = useT(), R = 250, big = 520;
  const wedge = (r: number, i: number) => `M0 0L${r * Math.cos(-Math.PI * 0.75)} ${r * Math.sin(-Math.PI * 0.75)}A${r} ${r} 0 0 1 ${r * Math.cos(-Math.PI / 4)} ${r * Math.sin(-Math.PI / 4)}Z`;
  return (
    <AbsoluteFill style={{background: '#23324a'}}>
      <Svg>
        {Array.from({length: 110}, (_, i) => <circle key={i} cx={(i * 397) % 1920} cy={(i * i * 37 + i * 91) % 1080} r={2 + (i % 4)} fill="#f6e8cf" opacity={0.18 + 0.4 * Math.max(0, wave(t, 1 + (i % 2), i * 0.19))} />)}
        <circle cx={960} cy={540} r={big + 14} fill="#f6e8cf" /><g transform={`translate(960 540) rotate(${-t * 360})`}>
          {SE.map((s, i) => <g key={i} transform={`rotate(${i * 90})`}><path d={wedge(big, i)} fill={s.s} /></g>)}
          {SE.map((s, i) => <g key={i} transform={`rotate(${i * 90})`}>
            {i === 0 && [0, 1, 2].map((k) => <path key={k} d="M0 0Q12 -10 24 0Q12 10 0 0Z" fill="#ff9dbb" transform={`translate(${-150 + k * 130} ${-400 + 24 * wave(t, 3, k * 0.3)}) rotate(${t * 720 + k * 50})`} />)}{i === 1 && <><circle cx={-150} cy={-430} r={40} fill="#ffe06a" /><ellipse cx={130} cy={-440} rx={52} ry={17} fill="#fff" /><circle cx={118} cy={-452} r={22} fill="#fff" /></>}{i === 2 && [0, 1, 2, 3, 4].map((k) => { const q = mod(t * 3 + k / 5); return <path key={k} d="M0 0Q12 -14 28 0Q12 14 0 0Z" fill={s.l[k % 3]} transform={`translate(${-120 + k * 58 + 20 * Math.sin(q * 9)} ${-330 + q * 90}) rotate(${q * 400})`} opacity={Math.sin(q * Math.PI)} />; })}{i === 3 && Array.from({length: 14}, (_, k) => { const q = mod(t * 2 + k * 0.137); return <circle key={k} cx={-200 + k * 30} cy={-480 + q * 210 + Math.abs(k - 7) * 5} r={5} fill="#fff" opacity={Math.sin(q * Math.PI)} />; })}
            <path d={wedge(R, i)} fill={s.g} /><path d={wedge(R - 40, i)} fill={['#6a4b36', '#5f4330', '#6a4b36', '#7b6a66'][i]} /><path d={wedge(R - 105, i)} fill={['#85603f', '#775438', '#85603f', '#93827c'][i]} />{[-50, -18, 18, 48].map((x, k) => <circle key={k} cx={x * 2} cy={-172 + (k % 2) * 16} r={7} fill="#e9d3b0" opacity={0.7} />)}
            <g transform="translate(0 -244)"><g transform="translate(0 244)">
              <path d="M-15 -240C-9 -262 -11 -290 -16 -312L16 -312C11 -290 9 -262 17 -240Z" fill={s.k} /></g></g>
            <g transform={`translate(0 -152) rotate(${1.6 * wave(t, 2, i * 0.2)} 0 -140)`}><path d="M-9 -134C-5 -170 -30 -196 -54 -222M7 -134C6 -174 34 -200 58 -226M0 -134V-250M-22 -186L-70 -184M24 -190L74 -190" stroke={s.k} strokeWidth={11} fill="none" strokeLinecap="round" />
              {LV[i].filter((_, k) => i !== 3 || k % 3 === 0).map((l, k) => <circle key={k} cx={l.x} cy={l.y + 2 * wave(t, 3, l.ph)} r={i === 3 ? l.r * 0.52 : l.r} fill={s.l[l.c]} />)}</g>
            {[-52, -36, 34, 54].map((a, k) => <path key={k} d={i === 3 ? 'M-16 0Q0 -22 16 0Z' : 'M-9 2L-4 -22L0 -3L5 -26L9 2Z'} fill={i === 3 ? '#fff' : s.g} transform={`rotate(${a * 0.8}) translate(0 ${-R + 4})`} />)}
          </g>)}
          <circle r={58} fill="#f6c453" /><circle r={42} fill="#ffe29a" /><circle r={R} fill="none" stroke="#23324a" strokeWidth={0} />
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M0 0L${big * Math.cos(Math.PI / 4)} ${-big * Math.sin(Math.PI / 4)}`} stroke="#f6e8cf" strokeWidth={9} transform={`rotate(${i * 90})`} />)}<circle r={58} fill="#f6c453" /><circle r={42} fill="#ffe29a" />
        </g>
        <path d="M960 -4L994 50L960 34L926 50Z" fill="#f6c453" transform="translate(0 6)" />
      </Svg>
    </AbsoluteFill>
  );
};
