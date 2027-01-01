import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** bagpipe mengembang dan meniup not: beg kembang kuncup, not naik. */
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
const Sh: React.FC<{x: number; y: number; rx: number; ry: number; o?: number; c?: string}> = ({x, y, rx, ry, o = 0.35, c = '#000'}) => {
  const id = 'sh' + Math.round(x * 7 + y * 13 + rx);
  return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.55" stopColor={c} stopOpacity={o * 0.5} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} /></>;
};
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

export const N0895BreathingBagpipe: React.FC = () => {
  const t = useT();
const br = 0.5 + 0.5 * wave(t, 2), bx = 1 + 0.085 * br, TT = ['#b3232f', '#1f4a3a', '#16305a', '#e0b83a'];
  return (
    <AbsoluteFill style={{background: '#c9d3dd'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="s" s="#aebfd0 #e3e2dd #f3e3cf" /><pattern id="p" width={130} height={130} patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><rect width={130} height={130} fill={TT[0]} /><path d="M0 0H50V130H0ZM0 0V50H130V0Z" fill={TT[1]} opacity={0.75} /><path d="M62 0H74V130H62ZM0 62H130V74H0Z" fill={TT[2]} /><path d="M88 0H93V130H88ZM0 88H130V93H0Z" fill={TT[3]} /><path d="M106 0H109V130H106ZM0 106H130V109H0Z" fill="#fff" /></pattern><LG id="k" s="#4b4a52 #15141a:0.5 #33323a" /><RG id="l" s="#fff@0.45 #fff@0" /></defs>
<rect {...R(W, H)} fill="url(#s)" /><path d="M0 620L220 430L390 540L640 330L860 520L1080 420L1340 560L1600 380L1920 570V900H0Z" fill="#8f8fb0" /><path d="M640 330L720 400L660 410L620 390L560 400ZM1600 380L1670 430L1610 440L1560 420Z" fill="#fff" /><path d="M0 720C300 600 600 690 900 640S1500 600 1920 690V1080H0Z" fill="#7a6a94" /><path d="M0 820C400 740 800 820 1200 770S1700 760 1920 800V1080H0Z" fill="#5f7a52" />
{rep(120, (i) => { const x = (i * 149) % 1920, y = 800 + (i * 67) % 250; return <path key={i} d={`M${x} ${y}q${4 + 5 * wave(t, 2, x / 1900)} -24 ${2 + 9 * wave(t, 2, x / 1900)} -44`} stroke={i % 3 ? '#a06ab0' : '#c98fd0'} strokeWidth={9} strokeLinecap="round" fill="none" />; })}
{[[190, 1010, 1.15, 0], [330, 1040, 0.85, 0.3], [1800, 1020, 1.05, 0.6]].map(([x, y, s, p], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${4 * wave(t, 1, p)})`}><path d="M0 60C4 -20 -6 -90 0 -170" stroke="#4f7a4a" strokeWidth={13} fill="none" /><path d="M0 -10C-40 -40 -90 -30 -110 -60L-84 -64L-96 -90C-60 -84 -20 -60 0 -20ZM0 -40C40 -70 84 -60 104 -92L80 -94L90 -120C56 -112 20 -90 0 -50Z" fill="#5f8f58" /><path d="M-38 -176C-50 -220 50 -220 38 -176C34 -146 -34 -146 -38 -176Z" fill="#4f7a4a" />{rep(5, (q) => <path key={q} d={`M${-30 + q * 15} -182l6 -12l6 12`} stroke="#8fb385" strokeWidth={4} fill="none" />)}{rep(11, (q) => <path key={q} d={`M${(q - 5) * 5} -206Q${(q - 5) * 11} -240 ${(q - 5) * 13} -268`} stroke={q % 2 ? '#a04fc0' : '#c77ae0'} strokeWidth={9} strokeLinecap="round" />)}</g>)}
<Sh x={860} y={1000} rx={470} ry={44} o={0.5} c="#1f2a18" />
<g transform="translate(860 760)">
{[[-150, -70, -430, -560, 0], [-80, -110, -270, -640, 0.2], [0, -130, -110, -660, 0.4]].map(([x0, y0, x1, y1, p], i) => { const w = 7 * wave(t, 2, p) + br * 9, a = (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI + 90, l = Math.hypot(x1 - x0, y1 - y0); return <g key={i} transform={`translate(${x0} ${y0 - br * 12}) rotate(${a + w * 0.3})`}><rect x={-15} y={-l} width={30} height={l} rx={11} fill="url(#k)" />{[0.24, 0.46, 0.68, 0.9].map((q) => <rect key={q} x={-20} y={-l * q} width={40} height={19} rx={5} fill="#f2ead6" stroke="#b9a87a" strokeWidth={3} />)}<path d={`M-23 ${-l}H23L29 ${-l - 30}H-29Z`} fill="#f2ead6" stroke="#b9a87a" strokeWidth={3} /></g>; })}
<path d="M-430 -520C-360 -420 -250 -450 -110 -640" stroke="#b3232f" strokeWidth={9} fill="none" /><path d={`M-292 ${-420 + 8 * br}v60M-276 ${-420 + 8 * br}v64`} stroke="#e0b83a" strokeWidth={8} strokeLinecap="round" />
<g transform={`scale(${bx} ${1 + 0.13 * br}) translate(0 ${-br * 6})`}><path d="M-340 40C-360 -110 -190 -180 20 -170C200 -160 350 -110 360 10C366 140 200 220 -20 216C-210 212 -326 150 -340 40Z" fill="url(#p)" stroke="#3a0f18" strokeWidth={7} /><path d="M-340 40C-210 84 210 74 360 10" stroke="#3a0f18" strokeWidth={5} fill="none" opacity={0.6} /><ellipse cx={-90} cy={-80} rx={170} ry={56} fill="url(#l)" transform="rotate(-12 -90 -80)" /><path d="M-300 120Q-10 250 300 110" stroke="#e0b83a" strokeWidth={13} fill="none" strokeDasharray="3 15" strokeLinecap="round" /></g>
<g transform={`translate(330 -70) rotate(${5 * wave(t, 2, 0.1)})`}><path d="M0 0C60 -40 110 -110 130 -210L158 -202C146 -90 90 0 20 40Z" fill="url(#k)" /><path d="M120 -214H170L164 -240H130Z" fill="#f2ead6" /></g><g transform={`translate(300 100) rotate(${4 * wave(t, 4)})`}><path d="M-10 -20C80 10 170 90 210 190L172 212C130 120 60 50 -30 20Z" fill="url(#k)" />{rep(6, (i) => <ellipse key={i} cx={40 + i * 25} cy={34 + i * 25} rx={7} ry={5} fill="#f2ead6" />)}<path d="M166 196L228 172L246 222L190 244Z" fill="#f2ead6" stroke="#b9a87a" strokeWidth={3} /></g></g>
{rep(9, (i) => { const k = md(t * 2 + i / 9), x = 1130 + k * 560 + (i % 3) * 30, y = 900 - k * 600 + 50 * Math.sin(TAU * (k + i * 0.3)); return <g key={i} transform={`translate(${x} ${y}) rotate(${16 * wave(t, 2, i * 0.2)}) scale(${0.5 + k * 0.9})`} fill={['#b3232f', '#16305a', '#7a3f94', '#1f4a3a'][i % 4]} opacity={Math.sin(Math.PI * k)}><ellipse rx={25} ry={18} transform="rotate(-20)" />{i % 2 ? <path d="M17 -8V-112H26C30 -84 62 -76 56 -34C50 -58 34 -64 26 -66V-6Z" /> : <><path d="M17 -8V-112L104 -130V-26H95V-98L26 -84V-6Z" /><ellipse cx={80} cy={-22} rx={25} ry={18} transform="rotate(-20 80 -22)" /></>}</g>; })}
      </svg>
    </AbsoluteFill>
  );
};
