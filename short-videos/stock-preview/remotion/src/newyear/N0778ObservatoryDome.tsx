import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
const md = (v: number, m = 1) => ((v % m) + m) % m;
const r = mulberry32(778); const ST = Array.from({length: 90}, () => [r() * W, r() * 720, 2 + r() * 5, r()]);
/** Kubah balai cerap membuka celah ke arah tahi bintang, gaya cetakan kayu. */
export const N0778ObservatoryDome: React.FC = () => {
  const t = useT();
  const rot = wave(t, 1) * 130, sl = 42 + 38 * ss(-0.6, 0.6, wave(t, 1, 0.25)), cx = 560, cy = 660;
  const arcs = Array.from({length: 13}, (_, i) => { const a = ((i - 6) * 15 + md(rot / 15) * 15) * Math.PI / 180; return Math.abs(a) < 1.55 ? `M${cx} ${cy - 300}Q${cx + Math.sin(a) * 300 * 1.08} ${cy - 250} ${cx + Math.sin(a) * 300} ${cy}` : ''; }).join('');
  const sx = Math.sin(0.55 + 0.25 * wave(t, 1)) * 300;
  return (
    <AbsoluteFill style={{background: '#12234a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<rect width={W} height={H} fill="#12234a" />{Array.from({length: 26}, (_, i) => <path key={i} d={`M-20 ${i * 30 + 14}${Array.from({length: 17}, (_, k) => `Q${k * 120 + 40} ${i * 30 + 14 + 9 * wave(t, 1, i * 0.13 + k * 0.5)} ${k * 120 + 100} ${i * 30 + 14}`).join('')}`} stroke="#1f3a72" strokeWidth={6 + (i % 3) * 2} fill="none" />)}
{ST.map(([x, y, R, p], i) => <path key={i} d={`M${x} ${y - R * 2}L${x + R * 0.5} ${y - R * 0.5}L${x + R * 2} ${y}L${x + R * 0.5} ${y + R * 0.5}L${x} ${y + R * 2}L${x - R * 0.5} ${y + R * 0.5}L${x - R * 2} ${y}L${x - R * 0.5} ${y - R * 0.5}Z`} fill="#ffd76a" opacity={0.65 + 0.35 * wave(t, 2, p)} />)}
<g transform="translate(1560 250)"><circle r={124} fill="#ffd76a" />{Array.from({length: 11}, (_, i) => <path key={i} d={`M${-Math.sqrt(124 ** 2 - (i * 20 - 100) ** 2) + 6} ${i * 20 - 100}H${-10 - i * 6 + wave(t, 1, i * 0.1) * 6}`} stroke="#e8a63c" strokeWidth={6} />)}</g>
{[0, 1, 2, 3, 4].map((i) => { const u = md(t + i * 0.2), q = cl(u / 0.3), x = 900 + i * 210 - q * 620, y = 60 + i * 34 + q * 330, o = Math.sin(Math.PI * q); return <g key={i} opacity={o}><path d={`M${x} ${y}L${x + 260} ${y - 150}L${x + 244} ${y - 124}Z`} fill="#fff3c9" /><path d={`M${x + 6} ${y + 10}l150 -72`} stroke="#ffd76a" strokeWidth={5} /><circle cx={x} cy={y} r={11} fill="#fff" /></g>; })}
<path d="M0 860Q200 760 420 790T800 830T1250 930T1920 880V1080H0Z" fill="#0a1530" />{Array.from({length: 60}, (_, i) => { const x = i * 34, y = 850 + 60 * Math.sin(i * 0.11 + 2.4) + (i > 30 ? 60 : 20); return <path key={i} d={`M${x} ${y + 40}q16 40 4 90M${x + 14} ${y + 110}q14 30 2 70`} stroke="#2a4a8a" strokeWidth={5} fill="none" />; })}
<g><path d={`M${cx - 270} ${cy + 20}H${cx + 270}V${cy + 190}H${cx - 270}Z`} fill="#f3e6c4" />{Array.from({length: 18}, (_, i) => <path key={i} d={`M${cx - 262 + i * 15} ${cy + 24}v${160 - i * 7}`} stroke="#0a1530" strokeWidth={7 - i * 0.3} />)}<path d={`M${cx + 90} ${cy + 190}V${cy + 90}q36 -40 72 0V${cy + 190}Z`} fill="#0a1530" /><rect x={cx - 316} y={cy - 6} width={632} height={34} fill="#ffd76a" stroke="#0a1530" strokeWidth={8} />
<path d={`M${cx - 300} ${cy}A300 300 0 0 1 ${cx + 300} ${cy}Z`} fill="#f3e6c4" stroke="#0a1530" strokeWidth={10} /><path d={arcs} stroke="#0a1530" strokeWidth={6} fill="none" /><clipPath id="d"><path d={`M${cx - 300} ${cy}A300 300 0 0 1 ${cx + 300} ${cy}Z`} /></clipPath><g clipPath="url(#d)">{Array.from({length: 16}, (_, i) => <path key={i} d={`M${cx - 300} ${cy - 10 - i * 19}H${cx - 130 - i * 8 + (i % 2) * 20}`} stroke="#0a1530" strokeWidth={9 - i * 0.35} />)}
<path d={`M${cx + sx * 0.32 - sl} ${cy - 320}Q${cx + sx - sl} ${cy - 200} ${cx + sx - sl * 0.9} ${cy - 40}H${cx + sx + sl * 0.7}Q${cx + sx + sl} ${cy - 200} ${cx + sx * 0.32 + sl} ${cy - 320}Z`} fill="#0a1530" stroke="#ffd76a" strokeWidth={9} /></g><g transform={`translate(${cx + sx * 0.8} ${cy - 130}) rotate(${38 + 6 * wave(t, 1)})`}><path d="M-26 60H26V-130H-26Z" fill="#ffd76a" stroke="#0a1530" strokeWidth={8} /><path d="M-38 -130H38V-236H-38Z" fill="#f3e6c4" stroke="#0a1530" strokeWidth={8} /><path d="M-38 -206H38M-26 -60H26M-26 0H26" stroke="#0a1530" strokeWidth={7} /></g></g>
{[90, 170, 900, 985, 1080, 1760, 1850].map((x, i) => <path key={i} d={`M${x} ${[790, 800, 850, 870, 890, 890, 880][i] - 130}l${16} 50h-9l22 46h-12l26 60h-86l26 -60h-12l22 -46h-9Z`} fill="#0a1530" stroke="#2a4a8a" strokeWidth={4} transform={`rotate(${wave(t, 2, i * 0.2) * 1.2} ${x} 900)`} />)}
      </svg>
    </AbsoluteFill>
  );
};
