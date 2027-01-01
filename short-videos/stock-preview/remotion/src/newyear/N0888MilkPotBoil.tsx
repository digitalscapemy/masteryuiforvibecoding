import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** periuk tanah Sri Lanka melimpah susu: susu berbuih melimpah, api. */
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const RG: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number; u?: boolean}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5, u}) => {
  const l = stp(s);
  return <radialGradient id={id} cx={cx} cy={cy} r={r} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</radialGradient>;
};
const md = (a: number, b = 1) => ((a % b) + b) % b;
const Gw: React.FC<{x: number; y: number; r: number; c: string; o?: number}> = ({x, y, r, c, o = 0.6}) => {
  const id = "g" + React.useId().replace(/\W/g, "");
  return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.4" stopColor={c} stopOpacity={o * 0.35} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><circle cx={x} cy={y} r={r} fill={`url(#${id})`} /></>;
};
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

export const N0888MilkPotBoil: React.FC = () => {
  const t = useT();
const wob = (p: number) => 5 * wave(t, 3, p);
  return (
    <AbsoluteFill style={{background: '#7a2f1c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><RG id="p" s="#d9744a #a8452a:0.5 #5e2114" cx={0.36} cy={0.3} r={0.85} /><LG id="m" s="#ffffff #efe7da" /><RG id="g" s="#ffb04a@0.6 #ff7a1a@0.2:0.5 #ff7a1a@0" /></defs>
<rect {...R(W, H)} fill="#8a3a22" />{rep(9 * 15, (i) => { const x = (i % 15) * 140 - 20, y = Math.floor(i / 15) * 126; return <g key={i} transform={`translate(${x} ${y})`} opacity={0.35}><path d="M0 0m-44 0a44 44 0 1 0 88 0a44 44 0 1 0 -88 0" fill="none" stroke="#e9b06a" strokeWidth={4} /><path d="M0 -36C14 -14 14 14 0 36C-14 14 -14 -14 0 -36ZM-36 0C-14 -14 14 -14 36 0C14 14 -14 14 -36 0Z" fill="#e9b06a" /><circle r={7} fill="#8a3a22" /></g>; })}
{[[-10, 0], [1930, 1]].map(([x, k]) => <g key={k} transform={`translate(${x} 1090) scale(${k ? -1 : 1} 1)`}>{[-70, -48, -26, -6].map((r, i) => <g key={i} transform={`rotate(${r + 2 * wave(t, 1, i * 0.15 + k * 0.3)})`}><path d="M0 0C140 -90 420 -80 560 0C420 60 140 70 0 0Z" fill={i % 2 ? '#2f7a4a' : '#1f5f3a'} stroke="#f2d9a2" strokeWidth={5} /><path d="M0 0C180 -14 400 -14 560 0" stroke="#f2d9a2" strokeWidth={5} fill="none" />{rep(9, (q) => <path key={q} d={`M${90 + q * 48} -4l34 ${-42 + q * 3}M${90 + q * 48} 4l34 ${34 - q * 3}`} stroke="#f2d9a2" strokeWidth={3} />)}</g>)}</g>)}
<path d="M0 940C400 910 900 960 1920 926V1080H0Z" fill="#3f1a10" /><path d="M0 940C400 910 900 960 1920 926" stroke="#e9b06a" strokeWidth={6} fill="none" />
<circle cx={760} cy={840} r={560} fill="url(#g)" opacity={0.85 + 0.15 * wave(t, 5)} />{[[520, 850], [760, 870], [1000, 850]].map(([x, y], i) => <path key={i} d={`M${x - 74} ${y + 70}L${x - 60} ${y - 30}C${x - 40} ${y - 54} ${x + 40} ${y - 54} ${x + 60} ${y - 30}L${x + 74} ${y + 70}Z`} fill="#6b3018" stroke="#e9b06a" strokeWidth={5} />)}
<g stroke="#3f1a10" strokeWidth={4}>{[[560, 960, -7], [960, 950, 9], [760, 980, 2], [650, 990, 14]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><rect x={-190} y={-20} width={380} height={40} rx={18} fill="#8a5a34" /><ellipse cx={186} rx={13} ry={20} fill="#d9a86a" /><path d="M-150 -6H120M-130 7H90" stroke="#5b3318" /></g>)}</g>
{rep(13, (i) => { const x = 520 + i * 40, h = (110 + (i * 37) % 90) * (1 + 0.16 * wave(t, 6, i * 0.19) + 0.1 * wave(t, 9, i * 0.33)), s = 12 * wave(t, 5, i * 0.27); return <g key={i}><path d={`M${x} 950C${x - 50} 900 ${x - 20 + s} ${900 - h * 0.5} ${x + s} ${930 - h}C${x + 24 + s} ${900 - h * 0.5} ${x + 50} 900 ${x} 950Z`} fill={i % 2 ? '#ff7a1a' : '#ff9a2a'} /><path d={`M${x} 946C${x - 22} 916 ${x - 8 + s * 0.6} ${906 - h * 0.3} ${x + s * 0.6} ${930 - h * 0.58}C${x + 12} ${906 - h * 0.3} ${x + 22} 916 ${x} 946Z`} fill="#ffe27a" /></g>; })}
<path d="M540 420H980C1060 470 1110 560 1100 660C1080 790 920 840 760 840S440 790 420 660C410 560 460 470 540 420Z" fill="url(#p)" stroke="#f2d9a2" strokeWidth={6} /><g stroke="#f2d9a2" fill="none" strokeWidth={5}><path d="M436 560C600 596 920 596 1084 560M424 690C600 730 920 730 1096 690" />{rep(17, (i) => <path key={i} d={`M${456 + i * 38} ${640 + 20 * Math.sin((i / 16) * Math.PI)}l19 -26l19 26l-19 26z`} />)}</g><path d="M500 380H1020C1040 400 1020 430 1000 440H520C500 430 480 400 500 380Z" fill="#b9532f" stroke="#f2d9a2" strokeWidth={6} />
{[[500, 0, 250], [1010, 0.3, 310], [620, 0.5, 190], [900, 0.7, 210], [770, 0.15, 260]].map(([x, p, l], i) => { const k = 0.72 + 0.28 * wave(t, 1, p); return <g key={i}><path d={`M${x - 44} 380C${x - 54} 450 ${x - 30 + wob(p)} ${420 + l * k * 0.6} ${x - 20} ${410 + l * k}a22 24 0 0 0 44 0C${x + 34} ${420 + l * k * 0.6} ${x + 54} 450 ${x + 44} 380Z`} fill="url(#m)" stroke="#d9c9b0" strokeWidth={4} /></g>; })}
<path d={`M490 390C470 340 520 320 550 ${334 + wob(0)}C560 280 640 270 670 ${310 + wob(0.2)}C690 250 800 240 830 ${300 + wob(0.4)}C860 264 950 270 966 ${326 + wob(0.6)}C1010 316 1050 346 1030 390Z`} fill="url(#m)" stroke="#d9c9b0" strokeWidth={4} />{rep(20, (i) => { const k = md(t * 3 + i * 0.37), x = 530 + (i * 97) % 470; return <circle key={i} cx={x} cy={376 - k * 90 - (i % 3) * 10} r={(9 + (i % 4) * 6) * Math.sin(Math.PI * k)} fill="#fff" stroke="#d9c9b0" strokeWidth={3} />; })}
{rep(6, (i) => { const k = md(t + i / 6), x = 560 + i * 80; return <path key={i} d={`M${x} ${270 - k * 210}C${x + 50 * wave(t, 1, i * 0.2)} ${220 - k * 210} ${x - 50} ${170 - k * 210} ${x + 26 * wave(t, 1, i * 0.31)} ${100 - k * 210}`} stroke="#ffe9cf" strokeWidth={24} fill="none" strokeLinecap="round" opacity={0.24 * Math.sin(Math.PI * k)} />; })}
<g transform="translate(1480 860)"><Gw x={0} y={-330} r={300} c="#ffc45a" o={0.5 + 0.06 * wave(t, 5)} /><path d="M-130 70H130L100 30H-100ZM-22 30L-16 -250H16L22 30Z" fill="#d9a441" stroke="#5e3a10" strokeWidth={5} />{[-60, -130, -200].map((y) => <ellipse key={y} cy={y} rx={42} ry={13} fill="#f0c463" stroke="#5e3a10" strokeWidth={4} />)}<path d="M-120 -250C-90 -200 90 -200 120 -250Z" fill="#d9a441" stroke="#5e3a10" strokeWidth={5} /><ellipse cy={-250} rx={120} ry={20} fill="#8a5a1a" stroke="#5e3a10" strokeWidth={4} />{[-90, -45, 0, 45, 90].map((x, i) => <path key={i} d="M0 0C-17 -18 -9 -42 0 -66C9 -42 17 -18 0 0Z" transform={`translate(${x} ${-252 + 8 * Math.cos(x / 60)}) scale(1 ${1 + 0.14 * wave(t, 6, i * 0.23)})`} fill="#ffb52e" />)}<path d="M0 -270V-340M-14 -340H14L0 -372Z" stroke="#5e3a10" strokeWidth={5} fill="#f0c463" /></g>
      </svg>
    </AbsoluteFill>
  );
};
