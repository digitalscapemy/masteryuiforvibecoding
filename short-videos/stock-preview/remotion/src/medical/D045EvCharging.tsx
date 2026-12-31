import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const seg = (t: number, a: number, b: number) => { const k = Math.min(1, Math.max(0, (t - a) / (b - a))); return k * k * (3 - 2 * k); };
/** Naik a..b, tahan, turun c..d. */
const win = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
/** Palang tumpul: pusat x,y, separuh lebar r, separuh tebal w. */
const plus = (x: number, y: number, r: number, w = r * 0.36) => `M${x - w} ${y - r}h${2 * w}v${r - w}h${r - w}v${2 * w}h${w - r}v${r - w}h${-2 * w}v${w - r}h${w - r}v${-2 * w}h${r - w}z`;
const P = (pts: [number, number][]) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + 'Z';

/** Ambulans elektrik mengecas: tenaga mengalir melalui kabel, bar bateri penuh kemudian mula semula. */
export const D045EvCharging: React.FC = () => {
  const t = useT(), CB = 'M560 470C470 480 440 700 520 760C600 820 700 800 740 690', p = mod(t * 2 + 0.6), fade = 1 - seg(p, 0.9, 1);
  const hexa = (x: number, y: number, r: number) => P(N(6).map((i) => [x + r * Math.cos((i / 6) * TAU), y + r * Math.sin((i / 6) * TAU)]));
  return (
    <Sv bg="#eef6ee">
      <defs><G id="bg" v s="0 #f9fdf8, .7 #dcefdc, 1 #bcdcc4" /><G id="fl" v s="0 #cfe6d3, 1 #9cc7ab" /><G id="bd" v s="0 #ffffff, .55 #eef4f3, 1 #bccfce" /><G id="gs" d="0 0 1 1" s="0 #31505a, .5 #132830, 1 #2a4650" /><G id="st" s="0 #22363d, .3 #3c5861, 1 #1a2b31" /><R id="lm" s="0 #c9ff7a .8, 1 #9be23c 0" /><R id="sh" s="0 #23483a .5, 1 #23483a 0" /><G id="ref" v s="0 #fff .35, 1 #fff 0" /></defs>
      <rect width={W} height={H} fill="url(#bg)" />{N(60).map((i) => { const x = (i % 12) * 176 + (Math.floor(i / 12) % 2) * 88 - 40, y = Math.floor(i / 12) * 152 + 20; return <path key={i} d={hexa(x, y, 92)} fill="#7fc98a" fillOpacity={0.05 + 0.13 * pulse(mod(t * 2), mod(x / 1700 + y / 1600), 0.13)} stroke="#8fcf9b" strokeOpacity={0.35} strokeWidth={2} />; })}
      <rect y={860} width={W} height={220} fill="url(#fl)" /><path d="M560 1080L660 880H1780L1900 1080Z" fill="none" stroke="#fff" strokeWidth={9} /><ellipse cx={1210} cy={904} rx={640} ry={42} fill="url(#sh)" /><ellipse cx={430} cy={890} rx={210} ry={24} fill="url(#sh)" />
      <g><rect x={300} y={200} width={260} height={690} rx={34} fill="url(#st)" /><rect x={300} y={200} width={26} height={690} rx={13} fill="#a8f04a" opacity={0.5 + 0.4 * wave(t, 2)} /><rect x={346} y={244} width={184} height={250} rx={18} fill="#0b1a1f" /><path d="M444 268L396 372H434L416 466L482 350H442L462 268Z" fill="#a8f04a" opacity={0.75 + 0.25 * wave(t, 4)} /><path d={plus(438, 580, 40)} fill="#fff" />{N(5).map((i) => <rect key={i} x={360 + i * 32} y={680} width={22} height={52} rx={6} fill={mix('#31474e', '#a8f04a', win(p, 0.06 + i * 0.16, 0.12 + i * 0.16, 0.9, 1))} />)}<rect x={350} y={770} width={176} height={9} rx={4} fill="#4d6a73" /><rect x={350} y={796} width={176} height={9} rx={4} fill="#4d6a73" /><rect x={534} y={440} width={42} height={64} rx={12} fill="#0b1a1f" /></g>
      <g transform="translate(1210 890)">
        <path d="M-510 -100V-360Q-506 -432 -434 -438H140Q220 -434 280 -380L400 -258L516 -214Q556 -194 560 -140V-94Q558 -66 526 -64H-476Q-508 -68 -510 -100Z" fill="url(#bd)" /><path d="M-510 -156H558V-94Q558 -66 526 -64H-476Q-508 -68 -510 -100Z" fill="#a9c1bf" /><path d="M-510 -196H556L559 -168H-510Z" fill="#7ed321" /><path d="M-510 -168H559V-154H-510Z" fill="#1d7f63" />
        <path d="M150 -400Q206 -396 252 -352L350 -254Q346 -240 326 -240H150Q134 -240 134 -256V-386Q134 -400 150 -400Z" fill="url(#gs)" /><rect x={-460} y={-398} width={250} height={130} rx={22} fill="url(#gs)" /><path d="M-440 -386H-370L-430 -284H-446ZM156 -386H200L160 -300Z" fill="#fff" opacity={0.16} /><path d="M112 -430V-76M-170 -430V-76" stroke="#a9c1bf" strokeWidth={5} /><path d={plus(-30, -316, 66)} fill="#1d9a76" /><rect x={140} y={-222} width={52} height={11} rx={5} fill="#7b9896" /><rect x={-150} y={-222} width={52} height={11} rx={5} fill="#7b9896" />
        <path d="M430 -214Q500 -200 524 -176L440 -184Q424 -198 430 -214Z" fill="#eaffd0" /><path d="M430 -214Q500 -200 524 -176" stroke="#a8f04a" strokeWidth={7} fill="none" /><rect x={-514} y={-330} width={14} height={110} rx={6} fill="#ff6a4d" />
        <rect x={120} y={-468} width={112} height={32} rx={14} fill={mix('#3b8bd8', '#d2efff', 0.5 + 0.5 * wave(t, 5))} /><rect x={-440} y={-464} width={84} height={28} rx={12} fill={mix('#d2efff', '#3b8bd8', 0.5 + 0.5 * wave(t, 5))} />
        <g><rect x={-330} y={-138} width={620} height={54} rx={14} fill="#15282d" />{N(14).map((i) => <rect key={i} x={-318 + i * 43} y={-128} width={35} height={34} rx={6} fill={mix('#2c444a', i < 3 ? '#e6ff5c' : '#7ed321', win(p, 0.05 + i * 0.056, 0.1 + i * 0.056, 0.9, 1))} />)}</g>
        {[-350, 370].map((x) => <g key={x} transform={`translate(${x} -66)`}><path d="M-104 0A104 104 0 0 1 104 0Z" fill="#101c20" /><circle r={82} fill="#1a282d" /><circle r={56} fill="#dbe8e6" /><circle r={48} fill="#3b545a" />{N(5).map((i) => <path key={i} transform={`rotate(${i * 72})`} d="M-9 -8L-20 -50A54 54 0 0 1 20 -50L9 -8Z" fill="#dbe8e6" />)}<circle r={13} fill="#7ed321" /></g>)}
        <circle cx={-470} cy={-200} r={26} fill="#22363d" /><circle cx={-470} cy={-200} r={90} fill="url(#lm)" opacity={0.6 + 0.35 * wave(t, 4)} />
      </g>
      <path d={CB} stroke="#0b1a1f" strokeWidth={24} fill="none" strokeLinecap="round" /><path d={CB} stroke="#38545d" strokeWidth={8} fill="none" strokeLinecap="round" transform="translate(-4 -4)" /><path d={CB} pathLength={100} stroke="#c9ff7a" strokeWidth={11} strokeLinecap="round" strokeDasharray="3 9.5" strokeDashoffset={-t * 12.5 * 12} fill="none" opacity={0.95 * (0.4 + 0.6 * fade)} /><rect x={720} y={656} width={50} height={64} rx={13} fill="#22363d" />
      {[0, 1, 2, 3].map((i) => { const q = mod(i / 4 + t * 2); return <g key={i} transform={`translate(${1010 + i * 120 + 14 * wave(t, 2, i / 4)} ${400 - q * 210}) scale(${0.5 + 0.35 * Math.sin(Math.PI * q)})`} opacity={Math.sin(Math.PI * q)}><path d="M8 -46L-30 14H-4L-14 56L30 -10H4Z" fill="#7ed321" /></g>; })}
    </Sv>
  );
};
