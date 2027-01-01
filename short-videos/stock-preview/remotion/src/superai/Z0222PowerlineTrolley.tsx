// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';


const r = mulberry32(222), BL = Array.from({length: 46}, () => [r() * W, r() * 760, 90 + r() * 220, r()]), P0 = 1920;
const cab = (x, k) => { const u = (((x % P0) + P0) % P0) / P0; return 330 + k * 86 + 4 * 150 * u * (1 - u) * (1 - k * 0.1); };
/** Robot berjalan atas kabel voltan tinggi pada lembah senja, lukisan cat air. */
export const Z0222PowerlineTrolley: React.FC = () => {
  const t = useT();
  const sc = t * P0, line = (k) => 'M' + Array.from({length: 49}, (_, i) => { const x = i * 40; return `${x} ${cab(x + sc, k).toFixed(1)}`; }).join('L'), rx = 1120, y1 = cab(rx - 88 + sc, 1), y2 = cab(rx + 88 + sc, 1), an = (Math.atan2(y2 - y1, 176) * 180) / Math.PI, ry = (y1 + y2) / 2;
  const hill = (b, a, n, s, ph) => 'M0 1080' + Array.from({length: 65}, (_, i) => { const x = i * 30, q = (x + sc * s) / P0 * TAU; return `L${x} ${(b + a * Math.sin(q * n + ph) + a * 0.45 * Math.sin(q * n * 2 + ph * 2.3) + a * 0.18 * Math.sin(q * n * 5 + ph)).toFixed(1)}`; }).join('') + 'V1080Z';
  const ins = (x, k) => <g key={k} transform={`translate(${x} ${330 + k * 86 - 76})`}><path d="M0 0V76" stroke="#4a3a66" strokeWidth={5} />{[0, 1, 2, 3].map((j) => <ellipse key={j} cy={14 + j * 15} rx={17} ry={6} fill="#6d5a8f" />)}</g>;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fa6da" /><stop offset="0.38" stopColor="#f2b8b4" /><stop offset="0.68" stopColor="#ffdcb0" /><stop offset="1" stopColor="#fdeccb" /></linearGradient><radialGradient id="w1"><stop offset="0" stopColor="#fff" stopOpacity="0.4" /><stop offset="0.75" stopColor="#fff" stopOpacity="0.22" /><stop offset="0.93" stopColor="#fff" stopOpacity="0.34" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient><radialGradient id="w2"><stop offset="0" stopColor="#d97f9f" stopOpacity="0.2" /><stop offset="0.9" stopColor="#8b73c4" stopOpacity="0.26" /><stop offset="1" stopColor="#8b73c4" stopOpacity="0" /></radialGradient><radialGradient id="su"><stop offset="0" stopColor="#fff6dc" /><stop offset="0.5" stopColor="#ffd59a" stopOpacity="0.85" /><stop offset="1" stopColor="#ffd59a" stopOpacity="0" /></radialGradient>{['#b7a3d6', '#8f7cbd', '#6a5b9c', '#44406f'].map((c, i) => <linearGradient key={i} id={`h${i}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c} stopOpacity="0.95" /><stop offset="0.5" stopColor={c} stopOpacity="0.55" /><stop offset="1" stopColor={c} stopOpacity="0.9" /></linearGradient>)}</defs>
<rect width={W} height={H} fill="url(#sk)" />{BL.map(([x, y, q, o], i) => <ellipse key={i} cx={x + 20 * wave(t, 1, o)} cy={y} rx={q * 1.7} ry={q * 0.6} fill={`url(#${o > 0.45 ? 'w1' : 'w2'})`} />)}<circle cx={430} cy={610} r={170} fill="url(#su)" />
<path d={hill(690, 60, 2, 1, 0.4)} fill="url(#h0)" /><path d={hill(770, 54, 3, 1, 2)} fill="url(#h1)" /><path d={hill(850, 46, 3, 1, 4.4)} fill="url(#h2)" />
{[0, 1].map((i) => { const x = i * P0 - sc; return <g key={i} transform={`translate(${x} 0)`}><g stroke="#4a3a66" strokeWidth={9} fill="none"><path d="M0 110L-96 1080M0 110L96 1080" /><path d="M-230 254H230L120 226H-120ZM-190 340H190" strokeWidth={7} />{Array.from({length: 7}, (_, j) => { const a = 250 + j * 110, b = a + 110, wa = (a - 110) * 0.099, wb = (b - 110) * 0.099; return <path key={j} d={`M${-wa} ${a}L${wb} ${b}M${wa} ${a}L${-wb} ${b}`} strokeWidth={4} />; })}</g>{[0, 1].map((k) => ins(0, k))}</g>; })}
{[0, 1, 2].map((k) => <path key={k} d={line(k)} stroke="#4a3a66" strokeWidth={k === 1 ? 8 : 5} fill="none" opacity={k === 1 ? 1 : 0.7} />)}
<g transform={`translate(${rx} ${ry}) rotate(${an + 2.4 * wave(t, 3)})`}><path d="M-88 -30V74M88 -30V74" stroke="#3b3760" strokeWidth={16} /><path d="M-118 70H118Q132 70 130 92L118 158Q112 176 92 176H-92Q-112 176 -118 158L-130 92Q-132 70 -118 70Z" fill="#e77f6b" opacity={0.95} /><path d="M-118 70H118Q132 70 130 92L126 112Q0 86 -126 112L-130 92Q-132 70 -118 70Z" fill="#ffd0ac" opacity={0.85} /><path d="M-60 118H20V150H-60Z" fill="#8a4a68" opacity={0.5} /><circle cx={78} cy={130} r={24} fill="#3b3760" /><circle cx={78} cy={130} r={12} fill="#bff2ff" /><path d="M0 176V214" stroke="#3b3760" strokeWidth={11} /><path d={`M-30 214H30L22 250H-22Z`} fill="#3b3760" />{[-88, 88].map((x) => <g key={x} transform={`translate(${x} -30) rotate(${t * 360 * 9})`}><circle r={32} fill="#3b3760" /><circle r={19} fill="#a79bd0" /><path d="M-19 0H19M0 -19V19" stroke="#3b3760" strokeWidth={6} /></g>)}</g>
<path d={`M${rx} ${ry + 250}L${rx - 150} 1080H${rx + 190}Z`} fill="#dff6ff" opacity={0.1 + 0.07 * wave(t, 4)} />
<path d={hill(960, 40, 4, 1, 1)} fill="url(#h3)" />{Array.from({length: 34}, (_, i) => { const x = ((i * 240 * 8 / 32 - sc * 1) % P0 + P0) % P0 + (i >= 32 ? P0 : 0) - 20, h = 60 + ((i * 53) % 70), q = (x + sc) / P0 * TAU, y = 966 + 40 * Math.sin(q * 4 + 1); return i < 32 && <path key={i} d={`M${x} ${y - h}L${x - h * 0.26} ${y + 20}H${x + h * 0.26}Z`} fill="#35325c" opacity={0.75} />; })}
    </svg></AbsoluteFill>
  );
};
