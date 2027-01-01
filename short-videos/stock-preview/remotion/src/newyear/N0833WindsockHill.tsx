import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** kon angin berjalur di bukit berumput: kon beralun penuh, rumput bergelombang. */
const md = (a: number, b = 1) => ((a % b) + b) % b;
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const ST = rep(7, (i) => i);

export const N0833WindsockHill: React.FC = () => {
  const t = useT();
const st = Math.floor(md(t) * 60), j = (a: number, s: number) => (((Math.sin((a + 1) * 127.1 + ((st % 3) + 1) * 311.7) * 43758.5) % 1)) * s;
const cr = (d: string, c: string, w: number, k: number, o = 0.85) => <path key={k} d={d} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={o} transform={`translate(${j(k, 3)} ${j(k + 50, 3)})`} />;
const hat = (x0: number, x1: number, y0: (x: number) => number, y1: (x: number) => number, sp: number) => { let d = '', f = 0; for (let x = x0; x < x1; x += sp) { d += `${d ? 'L' : 'M'}${x} ${f ? y1(x) : y0(x)}L${x + sp * 0.5} ${f ? y0(x + sp * 0.5) : y1(x + sp * 0.5)}`; f = 1 - f; } return d; };
const hill = (x: number) => 760 - 170 * Math.exp(-(((x - 560) / 420) ** 2)) - 60 * Math.exp(-(((x - 1500) / 360) ** 2)), SX = (u: number, v: number) => { const a = -0.06 + 0.2 * Math.sin(TAU * (t * 2 - u * 0.7)) * u, r = 92 - u * 50; return [604 + u * 690 + 16 * Math.sin(TAU * t * 2) * u, 262 + u * 60 + 620 * a * u * 0.5 + v * r + 20 * Math.sin(TAU * (t * 3 - u * 1.3)) * u]; };
  return (
    <AbsoluteFill style={{background: '#f6efdc'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<rect {...R(W, H)} fill="#f6efdc" />{rep(24, (i) => <path key={i} d={`M0 ${i * 45 + 9}H1920`} stroke="#e6dcc0" strokeWidth={2} opacity={0.55} />)}
{rep(9, (i) => cr(hat(-20, 1960, () => 30 + i * 62, () => 96 + i * 62, 34), i % 2 ? '#8fd3de' : '#a6dfe6', 15, i, 0.5))}
{[0, 1, 2].map((i) => { const x = Math.round(md(i / 3 + t) * 240) * 10 - 240, y = 130 + i * 130; return <g key={i} transform={`translate(${x} ${y})`}><path d="M-120 40C-170 10 -130 -50 -80 -36C-66 -90 20 -90 30 -40C80 -70 140 -20 110 30C60 56 -80 56 -120 40Z" fill="#fffaf0" />{cr('M-120 40C-170 10 -130 -50 -80 -36C-66 -90 20 -90 30 -40C80 -70 140 -20 110 30', '#8fb3c9', 9, 20 + i)}{cr('M-90 20l40 -36M-50 24l56 -50M0 26l50 -44M50 22l34 -30', '#cfe3ea', 13, 30 + i)}</g>; })}
<g transform="translate(1610 210)"><circle r={88} fill="#ffd24a" />{cr('M-70 -30L30 -74M-82 10L70 -50M-70 44L84 -14M-30 76L80 26', '#f2a93a', 15, 41)}{rep(11, (i) => cr(`M${Math.cos(i * 0.571) * 112} ${Math.sin(i * 0.571) * 112}L${Math.cos(i * 0.571) * (146 + (i % 2) * 20)} ${Math.sin(i * 0.571) * (146 + (i % 2) * 20)}`, '#f2a93a', 15, 42 + i))}</g>
<path d={`M0 1080V${hill(0)}` + rep(49, (i) => `L${i * 40} ${hill(i * 40)}`).join('') + 'V1080Z'} fill="#a9d17a" />{cr(hat(-10, 1940, hill, (x) => hill(x) + 130, 22), '#6fae52', 13, 60, 0.75)}{cr(hat(-10, 1940, (x) => hill(x) + 120, (x) => hill(x) + 260, 26), '#8cc262', 17, 61, 0.7)}{cr(hat(-10, 1940, (x) => hill(x) + 230, () => 1100, 30), '#5b9a48', 17, 62, 0.7)}
{cr('M604 640L604 200', '#7a4a2a', 24, 70, 1)}{cr('M612 640L610 210', '#b57a48', 7, 71, 1)}<circle cx={604} cy={186} r={19} fill="#ffd24a" stroke="#c98a2a" strokeWidth={7} />
{ST.map((i) => { const a = i / 7, b = (i + 1) / 7, P = [SX(a, -1), SX((a + b) / 2, -1), SX(b, -1), SX(b, 1), SX((a + b) / 2, 1), SX(a, 1)], c = i % 2 ? '#fffaf0' : '#e8453c'; return <g key={i}><path d={'M' + P.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z'} fill={c} />{cr(rep(5, (q) => { const u = a + (q + 0.5) / 35, A = SX(u, -0.9), B = SX(u + 0.03, 0.9); return `M${A[0].toFixed(1)} ${A[1].toFixed(1)}L${B[0].toFixed(1)} ${B[1].toFixed(1)}`; }).join(''), i % 2 ? '#e6dcc8' : '#b82a26', 9, 80 + i, 0.55)}{cr(`M${P.slice(0, 3).map((p) => p.join(' ')).join('L')}M${P.slice(3).map((p) => p.join(' ')).join('L')}`, '#7a2320', 8, 90 + i)}</g>; })}
{(() => { const e = SX(0, 0), f = SX(1, 0); return <><ellipse cx={e[0]} cy={e[1]} rx={26} ry={93} fill="#8a211e" stroke="#7a2320" strokeWidth={9} /><ellipse cx={f[0]} cy={f[1]} rx={13} ry={42} fill="#fff3e0" stroke="#7a2320" strokeWidth={7} /></>; })()}
{rep(16, (i) => { const x = 60 + i * 122, y = hill(x) + 90 + (i * 71) % 190, l = 11 * wave(t, 2, i * 0.1); return <g key={i}>{cr(`M${x} ${y + 60}Q${x} ${y + 26} ${x + l} ${y}`, '#4f8a3c', 9, 100 + i)}<g transform={`translate(${x + l} ${y})`}>{rep(5, (q) => <circle key={q} cx={Math.cos(q * 1.257) * 15} cy={Math.sin(q * 1.257) * 15} r={11} fill={['#ff8a6a', '#fff', '#f29ac0', '#ffd24a'][i % 4]} />)}<circle r={9} fill={i % 4 === 3 ? '#e8603f' : '#f2b02e'} /></g></g>; })}
{[0, 1, 2].map((i) => { const k = md(t * 2 + i / 3), x = 900 + k * 900, y = 470 + i * 60; return <path key={i} d={`M${x - 130} ${y}C${x - 60} ${y - 24} ${x} ${y + 20} ${x + 60} ${y}C${x + 110} ${y - 20} ${x + 100} ${y - 56} ${x + 66} ${y - 42}`} stroke="#5fb3c9" strokeWidth={11} fill="none" strokeLinecap="round" opacity={0.7 * Math.sin(Math.PI * k)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
