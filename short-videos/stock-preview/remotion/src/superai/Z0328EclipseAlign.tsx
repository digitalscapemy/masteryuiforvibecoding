// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';



/** Cakera planet menjajar lalu gerhana dengan sinar, geometri bauhaus. */
export const Z0328EclipseAlign: React.FC = () => {
  const t = useT();
  const k = (1 + Math.cos(TAU * t)) / 2, e = k * k * (3 - 2 * k), al = pulse(t, 0, 0.17), X = (d) => 960 + d * (1 - e);
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<rect width={W} height={H} fill="#f3e7cf" /><path d="M0 0H480V540H0ZM1440 540H1920V1080H1440Z" fill="#e9d8b6" /><path d="M0 1080V700A380 380 0 0 1 380 1080Z" fill="#161616" /><path d="M1920 0V380A380 380 0 0 1 1540 0Z" fill="#ee6a24" /><path d="M1920 0V190A190 190 0 0 1 1730 0Z" fill="#161616" /><path d="M0 1080V890A190 190 0 0 1 190 1080Z" fill="#ee6a24" />
<g transform={`translate(960 540) rotate(${t * 30})`}>{Array.from({length: 24}, (_, i) => <path key={i} d={`M-9 -${330}L0 -${350 + (i % 2 ? 60 : 130) * (0.35 + 0.65 * al) + 12 * wave(t, 2, i / 2 % 1)}L9 -330Z`} fill={i % 2 ? '#161616' : '#ee6a24'} transform={`rotate(${i * 15})`} />)}</g>
<g fill="none" stroke="#161616"><path d="M0 540H1920" strokeWidth={4} />{[420, 610, 800].map((q, i) => <circle key={q} cx={960} cy={540} r={q} strokeWidth={3} strokeDasharray={i === 1 ? '2 14' : undefined} strokeLinecap="round" opacity={0.55} />)}</g>
<circle cx={960} cy={540} r={306} fill="#ee6a24" /><path d="M960 234A306 306 0 0 1 960 846Z" fill="#f59a3c" /><circle cx={960} cy={540} r={306} fill="none" stroke="#161616" strokeWidth={0} />
<g transform={`translate(${X(-640)} 540)`}><circle r={206} fill="#161616" /><path d="M0 -206A206 206 0 0 1 0 206Z" fill="#2c2a28" /><circle r={206} fill="none" stroke="#f3e7cf" strokeWidth={6} /></g><g transform={`translate(${X(560)} 540) rotate(${-t * 360})`}><circle r={128} fill="#f3e7cf" /><path d="M-128 0A128 128 0 0 1 128 0Z" fill="#c9421a" /><circle r={128} fill="none" stroke="#161616" strokeWidth={6} /></g><g transform={`translate(${X(-230)} 540) rotate(${t * 360})`}><circle r={66} fill="#ee6a24" /><path d="M0 -66A66 66 0 0 1 0 66Z" fill="#161616" /></g><g transform={`translate(${X(800)} 540)`}><circle r={30} fill="#161616" /></g><circle cx={960} cy={540} r={15} fill="#f3e7cf" opacity={e} />
{[0, 1, 2, 3].map((i) => { const a = TAU * (t * (i % 2 ? -1 : 1) + i * 0.27), q = [420, 610, 800, 610][i]; return <circle key={i} cx={960 + Math.cos(a) * q} cy={540 + Math.sin(a) * q} r={[17, 24, 14, 12][i]} fill={i % 2 ? '#ee6a24' : '#161616'} stroke="#f3e7cf" strokeWidth={5} />; })}
<g fill="#161616">{Array.from({length: 25}, (_, i) => <circle key={i} cx={1560 + (i % 5) * 40} cy={840 + Math.floor(i / 5) * 40} r={4 + 9 * pulse((t * 2) % 1, ((i % 5) + Math.floor(i / 5)) / 10, 0.3)} />)}{Array.from({length: 5}, (_, i) => <rect key={i} x={170} y={150 + i * 34} width={110 + 90 * (0.5 + 0.5 * wave(t, 2, i * 0.16))} height={13} fill={i % 2 ? '#ee6a24' : '#161616'} />)}</g>
    </svg></AbsoluteFill>
  );
};
