// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';


const r = mulberry32(282), DS = Array.from({length: 420}, () => [r() * W, r() * H, r() * 2.4 + 0.6, r()]), SM = Array.from({length: 16}, () => [r() * W, r() * H, 200 + r() * 380, r()]);
const hat = (x0, y0, w, h, n, s) => { const q = mulberry32(s); return Array.from({length: n}, () => { const x = x0 + q() * w, y = y0 + q() * h; return `M${x.toFixed(0)} ${y.toFixed(0)}l${(14 + q() * 20).toFixed(0)} ${(-18 - q() * 18).toFixed(0)}`; }).join(''); };
const H1 = hat(-52, -40, 90, 80, 46, 3), H2 = hat(-70, -66, 120, 90, 60, 7), SUN = hat(-70, -50, 120, 120, 60, 11);
/** Robot kecil menerbangkan layang-layang di bukit, lukisan kapur pada papan hijau. */
export const Z0282KiteRider: React.FC = () => {
  const t = useT();
  const bo = Math.floor(t * 60) % 3, kx = 1330 + 130 * wave(t, 1) + 26 * wave(t, 3, 0.2), ky = 300 + 70 * wave(t, 2, 0.1), ka = 16 * wave(t, 2, 0.3) + 20, hx = 560 + 6 * wave(t, 2), hy = 640 + 9 * wave(t, 3), ta = Array.from({length: 26}, (_, i) => { const u = i / 25; return [kx + Math.sin((ka * Math.PI) / 180) * -96 - u * 250 + 26 * u * Math.sin(TAU * (t * 5 - u * 1.3)), ky + 100 + u * 150 + 46 * u * Math.sin(TAU * (t * 5 - u * 1.3) + 1)]; }), sm = (kx - hx) * 0.5;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><filter id="ch" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.055" numOctaves="2" seed={4 + bo} /><feDisplacementMap in="SourceGraphic" scale="6" /></filter><radialGradient id="sm"><stop offset="0" stopColor="#fff" stopOpacity="0.07" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient></defs>
<rect width={W} height={H} fill="#24493c" />{SM.map(([x, y, q], i) => <ellipse key={i} cx={x} cy={y} rx={q * 1.6} ry={q * 0.6} fill="url(#sm)" />)}<rect x={10} y={10} width={1900} height={1060} fill="none" stroke="#a87445" strokeWidth={26} />
<g fill="none" stroke="#f7f4e8" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" filter="url(#ch)">
<path d="M40 900Q380 720 760 850T1380 900T1890 850" /><path d="M60 940Q400 770 760 890T1380 940T1880 890" stroke="#8fd6a0" strokeWidth={5} opacity={0.8} />{Array.from({length: 24}, (_, i) => { const x = 80 + i * 76, y = 960 + ((i * 37) % 60) - 30 * Math.sin(x / 300); return <path key={i} d={`M${x} ${y}l-7 -24M${x + 10} ${y}l${3 + 3 * wave(t, 4, i * 0.1)} -30M${x + 20} ${y}l13 -22`} stroke="#8fd6a0" strokeWidth={5} />; })}
<g transform="translate(240 230)"><circle r={74} stroke="#ffe27a" /><path d={SUN} stroke="#ffe27a" strokeWidth={5} opacity={0.6} transform="scale(0.8)" />{Array.from({length: 12}, (_, i) => <path key={i} d={`M0 -100V${-136 - 12 * wave(t, 3, i * 0.5)}`} stroke="#ffe27a" transform={`rotate(${i * 30 + t * 30})`} />)}</g>
{[[760, 190, 1, 0], [1660, 170, 0.85, 0.5]].map(([x, y, s, p], i) => <g key={i} transform={`translate(${x + 46 * wave(t, 1, p)} ${y}) scale(${s})`}><path d="M-110 34Q-150 -10 -92 -24Q-80 -78 -14 -62Q36 -98 76 -40Q140 -40 118 34Z" /><path d="M-70 14h60M-20 -14h70" strokeWidth={4} opacity={0.6} /></g>)}
<path d={`M1520 872V780M1480 872h90M1484 780h76l-38 -60ZM1500 872v-44h26v44`} /><path d={`M1740 860V770M1740 770Q1690 750 1710 700Q1740 650 1776 700Q1800 750 1740 770`} stroke="#8fd6a0" />
<path d={`M${hx + 112} ${hy - 66}Q${hx + 112 + sm * 0.9} ${hy - 20} ${kx} ${ky + 20}`} strokeWidth={4} /><path d={'M' + ta.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L')} stroke="#ff9db0" />{[5, 10, 15, 20, 25].map((k, i) => <path key={k} d={`M${ta[k][0]} ${ta[k][1]}l-24 -15v30ZM${ta[k][0]} ${ta[k][1]}l24 -15v30Z`} stroke={['#ffe27a', '#8fd0ff', '#ff9db0'][i % 3]} strokeWidth={5} />)}
<g transform={`translate(${kx} ${ky}) rotate(${ka})`}><path d="M0 -130L96 -16L0 120L-96 -16Z" stroke="#8fd0ff" fill="#24493c" /><path d="M0 -130V120M-96 -16H96" stroke="#8fd0ff" /><g transform="translate(-36 -46) scale(0.62)"><path d={H1} stroke="#ff9db0" strokeWidth={8} /></g><g transform="translate(46 46) scale(0.52)"><path d={H1} stroke="#ffe27a" strokeWidth={9} /></g></g>
<g transform={`translate(${hx} ${hy})`}><path d={`M-34 96V${170 - 9 * wave(t, 3)}M34 96V${170 - 9 * wave(t, 3)}M-62 ${176 - 9 * wave(t, 3)}h44M12 ${176 - 9 * wave(t, 3)}h44`} /><path d="M-70 -10Q-78 96 -60 98H60Q78 96 70 -10Z" fill="#24493c" /><g transform="translate(0 44) scale(0.95 0.8)"><path d={H1} stroke="#8fd0ff" strokeWidth={5} opacity={0.75} /></g><path d="M-26 30l16 20l14 -26l20 30" stroke="#ffe27a" /><path d="M-70 20Q-110 40 -100 84" /><path d="M70 16Q106 0 112 -66" /><circle cx={112} cy={-74} r={13} fill="#24493c" /><path d="M-90 -40Q-96 -150 0 -152Q96 -150 90 -40Q84 -14 0 -14Q-84 -14 -90 -40Z" fill="#24493c" /><path d={H2} stroke="#f7f4e8" strokeWidth={4} opacity={0.25} transform="translate(4 -76) scale(0.8)" />{[-32, 40].map((x) => pulse(t, 0.4, 0.012) > 0.5 ? <path key={x} d={`M${x - 16} -88h32`} stroke="#ffe27a" /> : <g key={x}><circle cx={x} cy={-90} r={21} /><path d={`M${x + 6} -96l4 -4`} stroke="#ffe27a" strokeWidth={13} /></g>)}<path d="M-16 -46Q6 -30 30 -48" stroke="#ff9db0" /><path d={`M0 -152Q-6 -180 ${14 + 8 * wave(t, 4)} -200`} /><circle cx={16 + 8 * wave(t, 4)} cy={-212} r={11} stroke="#ffe27a" /></g></g>
{DS.map(([x, y, q, o], i) => <circle key={i} cx={x} cy={y} r={q} fill="#f7f4e8" opacity={o * 0.28} />)}
    </svg></AbsoluteFill>
  );
};
