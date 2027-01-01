import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

/** botol susu dan roti di tangga pintu pagi: kucing mengibas ekor, cahaya merayap. */
const rgb = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b), z = Math.max(0, Math.min(1, k)); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * z).toString(16).padStart(2, '0')).join(''); };
const lit = (c: string, k: number) => (k > 0 ? mix(c, '#ffffff', k) : mix(c, '#000000', -k));
const md = (a: number, b = 1) => ((a % b) + b) % b;
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

export const N0845MilkDoorstep: React.FC = () => {
  const t = useT();
const tail = (k: number) => 30 * wave(t, 2, k), bl = pulse(t, 0.3, 0.025) + pulse(t, 0.72, 0.025), ear = 9 * pulse(t, 0.5, 0.04);
const cb = (d: string, c: string, k: number, x = 9, y = 12) => <g key={k}><path d={d} fill="#5b2a1c" opacity={0.32} transform={`translate(${x} ${y})`} /><path d={d} fill={lit(c, -0.24)} transform="translate(3 4)" /><path d={d} fill={c} /></g>;
const cor = (x: number, y: number, w: number, n: number, k: number) => <path key={k} d={rep(n, (i) => `M${x + (i + 0.5) * w / n} ${y}v36`).join('')} stroke="#a8764a" strokeWidth={4} opacity={0.5} />;
  return (
    <AbsoluteFill style={{background: '#e9dcc4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<rect {...R(W, H)} fill="#b5503a" />{rep(13, (r) => rep(12, (i) => { const x = i * 176 - (r % 2) * 88, y = r * 66 - 10; return <rect key={r + '-' + i} x={x} y={y} width={166} height={57} fill={['#c25c44', '#b8543c', '#cc6a50', '#ae4a34'][(r * 5 + i * 3) % 4]} />; }))}
{cb('M700 60H1220V800H700Z', '#f2e6cf', 1, 14, 16)}{cb('M748 110H1172V800H748Z', '#3f6b6a', 2, 6, 8)}{cb('M800 160H1120V380H800Z', '#f2d28a', 3, 5, 6)}<path d="M960 160V380M800 270H1120" stroke="#3f6b6a" strokeWidth={15} /><path d="M810 170H900L820 260H810Z" fill="#fff" opacity={0.4 + 0.15 * wave(t, 1)} />{cb('M800 450H940V730H800ZM980 450H1120V730H980Z', '#4f807e', 4, 5, 6)}<circle cx={1140} cy={600} r={19} fill="#e8b04a" /><path d="M900 410H1020V430H900Z" fill="#e8b04a" />
<g transform={`translate(960 250) rotate(${2 * wave(t, 1)})`}>{rep(16, (i) => <circle key={i} cx={Math.cos(i * 0.3927) * 76} cy={Math.sin(i * 0.3927) * 76} r={25} fill={i % 2 ? '#5f8f5a' : '#7aa86a'} />)}<circle cy={76} r={13} fill="#d2382c" /><circle cx={-24} cy={70} r={11} fill="#d2382c" /><path d="M0 84L-34 124L-9 116L0 140L9 116L34 124Z" fill="#d2382c" /></g>
{cb('M420 800H1500V866H420Z', '#d9b98a', 5)}{cor(420, 815, 1080, 60, 50)}{cb('M300 866H1620V950H300Z', '#c9a572', 6)}{cor(300, 890, 1320, 74, 51)}{cb('M-20 950H1940V1100H-20Z', '#b58f5f', 7)}{cor(-20, 980, 1960, 110, 52)}
{[240, 1690].map((x, i) => <g key={i}>{cb(`M${x - 86} 760H${x + 86}L${x + 66} 950H${x - 66}Z`, '#e9c48f', 20 + i)}<g transform={`translate(${x} 765) rotate(${2.5 * wave(t, 2, i * 0.3)})`}>{rep(7, (q) => <g key={q} transform={`rotate(${-54 + q * 18})`}><path d={`M-6 0V-${170 + (q % 3) * 46}H6V0Z`} fill="#5f8f5a" /><circle cy={-180 - (q % 3) * 46} r={33} fill={['#fff3e0', '#f2b04a', '#e8806a'][(q + i) % 3]} /><circle cy={-180 - (q % 3) * 46} r={12} fill="#8a5a3c" /></g>)}</g></g>)}
{[610, 712].map((x, i) => <g key={i} transform={`translate(${x} 800)`}>{cb('M-40 0V-150C-40 -180 -22 -186 -22 -214V-244H22V-214C22 -186 40 -180 40 -150V0Z', '#fffaf0', 30 + i, 7, 8)}<path d="M-40 0V-120H40V0Z" fill="#fff" /><path d="M-27 -262H27V-236H-27Z" fill={i ? '#3f6b6a' : '#d2382c'} /><path d="M-26 -20V-140" stroke="#dfe8e6" strokeWidth={9} strokeLinecap="round" />{rep(3, (q) => <circle key={q} cx={10 + (q % 2) * 12} cy={-40 - q * 34} r={3.5} fill="#bfd6d6" opacity={0.5 + 0.5 * wave(t, 2, q * 0.3)} />)}</g>)}
<g transform="translate(850 800)">{cb('M-62 -56H74L60 0H-50Z', '#a8703f', 40, 7, 8)}{rep(5, (i) => <path key={i} d={`M${-50 + i * 26} -52L${-42 + i * 23} -4`} stroke="#7a4a26" strokeWidth={5} />)}<g>{[-40, 8, 50].map((x, i) => <g key={i} transform={`translate(${x} -56) rotate(${-26 + i * 24})`}><path d="M-21 20V-100C-21 -130 21 -130 21 -100V20Z" fill={['#d9934a', '#c97f3a', '#e0a45c'][i]} /><path d="M-13 -86L13 -98M-13 -54L13 -66M-13 -22L13 -34" stroke="#f6d9a6" strokeWidth={9} strokeLinecap="round" /></g>)}</g>{[0, 1, 2].map((i) => { const k = md(t * 2 + i / 3); return <path key={i} d={`M${-30 + i * 36} ${-190 - k * 90}q14 -17 0 -34t0 -34`} stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.6 * Math.sin(Math.PI * k)} />; })}</g>
<g transform="translate(1290 800)"><path d={`M96 -20C170 -10 ${190 + tail(0) * 0.5} ${-60} ${170 + tail(0.05)} ${-130}C${166 + tail(0.08)} ${-160} ${190 + tail(0.1)} ${-180} ${204 + tail(0.1)} ${-160}`} stroke="#5b2a1c" strokeWidth={34} fill="none" strokeLinecap="round" opacity={0.3} transform="translate(8 11)" /><path d={`M96 -20C170 -10 ${190 + tail(0) * 0.5} ${-60} ${170 + tail(0.05)} ${-130}C${166 + tail(0.08)} ${-160} ${190 + tail(0.1)} ${-180} ${204 + tail(0.1)} ${-160}`} stroke="#4a4038" strokeWidth={34} fill="none" strokeLinecap="round" />{cb('M-84 0C-104 -110 -60 -190 0 -190C70 -190 120 -110 110 0Z', '#4a4038', 41)}{cb(`M-96 -196L-${104 + ear} -310L-50 -270H10L66 -310L58 -196C54 -140 -92 -140 -96 -196Z`, '#5b5046', 42, 5, 7)}<path d="M-88 -290L-84 -250L-62 -266ZM50 -290L46 -250L24 -266Z" fill="#e8a08a" /><g transform={`translate(-19 -212) scale(1 ${1 - 0.92 * Math.min(1, bl)})`}><ellipse cx={-34} rx={14} ry={17} fill="#f2d28a" /><ellipse cx={34} rx={14} ry={17} fill="#f2d28a" /><ellipse cx={-36} rx={5.5} ry={14} fill="#1f1a16" /><ellipse cx={32} rx={5.5} ry={14} fill="#1f1a16" /></g><path d="M-27 -188H-11L-19 -178ZM-19 -178C-22 -164 -36 -164 -40 -170M-19 -178C-16 -164 -2 -164 2 -170" fill="#e8a08a" stroke="#1f1a16" strokeWidth={4} strokeLinecap="round" /><path d="M-62 -182L-112 -190M-62 -174L-110 -168M24 -182L74 -190M24 -174L72 -168" stroke="#f2e6cf" strokeWidth={3.5} /><path d="M-60 0C-66 -50 -50 -120 -14 -124C20 -120 40 -50 34 0Z" fill="#f2e6cf" /><path d="M-52 -2A26 20 0 0 1 0 -2ZM-2 -2A26 20 0 0 1 50 -2Z" fill="#fffaf0" /></g>
      </svg>
    </AbsoluteFill>
  );
};
