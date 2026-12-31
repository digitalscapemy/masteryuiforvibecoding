import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const L = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
/** Palang tumpul: pusat x,y, separuh lebar r, separuh tebal w. */
const plus = (x: number, y: number, r: number, w = r * 0.36) => `M${x - w} ${y - r}h${2 * w}v${r - w}h${r - w}v${2 * w}h${w - r}v${r - w}h${-2 * w}v${w - r}h${w - r}v${-2 * w}h${r - w}z`;

/** Kapal hospital putih di laut malam; rumah api menyapu cahaya, tingkap menyala terpantul. */
const ST = L(110, 6, (r) => [r() * W, r() * 480, 0.7 + r() * 1.7, r()]);
const GL = L(120, 9, (r) => [r() * W, Math.pow(r(), 1.5), r(), 1 + Math.floor(r() * 3)]);
export const D034HospitalShip: React.FC = () => {
  const t = useT(), a = TAU * t * 2, bx = 210, by = 404, c = Math.cos(a), s = Math.sin(a), bob = 5 * wave(t, 2), rl = 0.9 * wave(t, 2, 0.2), hor = 640;
  const beam = (q: number) => { const cc = Math.cos(a + q), ss = Math.sin(a + q), w = 40 + 130 * Math.abs(ss) + 60, ln = 2100 * cc; return <path d={`M${bx} ${by - 7}L${bx + ln} ${by - w - 20}V${by + w - 20}L${bx} ${by + 7}Z`} fill={cc > 0 ? 'url(#br)' : 'url(#bl)'} opacity={Math.pow(Math.abs(cc), 0.6) * 0.85} />; };
  const win0 = (x0: number, x1: number, y: number, g: number, r0: number) => N(Math.floor((x1 - x0) / g)).map((i) => <circle key={`${y}${i}`} cx={x0 + i * g + g / 2} cy={y} r={r0} fill={(i * 7 + y) % 5 === 0 ? '#5c7f94' : '#ffd98a'} />);
  return (
    <Sv bg="#061a2c">
      <defs><G id="sky" v s="0 #04101f, .7 #0f3a54, 1 #2b6a7c" /><G id="se" v s="0 #1c5566, .3 #0d3347, 1 #03101c" /><G id="br" s="0 #fff3c0 .9, .4 #ffe9a0 .3, 1 #ffe9a0 0" /><G id="bl" s="0 #ffe9a0 0, .6 #ffe9a0 .3, 1 #fff3c0 .9" /><R id="lp" s="0 #fffbe6, .2 #ffeeb0 .7, 1 #ffe08a 0" /><G id="hl" v s="0 #ffffff, .7 #d5e6ea, 1 #9fbcc6" /><G id="dk" v s="0 #fbffff, 1 #c3d9df" /><G id="tw" s="0 #f7f2e6, .5 #fff, 1 #a9b4b8" /></defs>
      <rect width={W} height={hor} fill="url(#sky)" />{ST.map((q, i) => <circle key={i} cx={q[0]} cy={q[1]} r={q[2]} fill="#e6fbff" opacity={0.5 + 0.4 * wave(t, 2, q[3])} />)}
      <path d={`M1200 ${hor}L1400 575L1520 600L1680 548L1920 610V${hor}Z`} fill="#0c2f45" />{beam(s > 0 ? Math.PI : 0)}
      <rect y={hor} width={W} height={H - hor} fill="url(#se)" />
      <g transform={`translate(1130 ${hor + 72 + bob}) rotate(${rl})`}>
        <path d="M-520 -96H560L480 34Q470 52 440 52H-450Q-486 50 -496 20Z" fill="url(#hl)" /><path d="M-512 -40H526L516 -18H-506Z" fill="#1fa07a" /><path d="M-488 34H480Q470 52 440 52H-450Q-476 50 -488 34Z" fill="#7a2f2a" />{win0(-470, 430, -66, 44, 8)}
        <path d="M-440 -96V-170H330L390 -96Z" fill="url(#dk)" /><path d="M-400 -170V-236H250L296 -170Z" fill="url(#dk)" /><path d="M-60 -236V-296H190L226 -236Z" fill="url(#dk)" /><path d="M-440 -170H332M-400 -236H252" stroke="#8fb0bb" strokeWidth={5} />
        {N(15).map((i) => <rect key={i} x={-420 + i * 48} y={-150} width={30} height={26} rx={4} fill={i % 6 === 2 ? '#5c7f94' : '#ffd98a'} />)}{N(12).map((i) => <rect key={i} x={-380 + i * 50} y={-218} width={30} height={26} rx={4} fill={i % 5 === 1 ? '#5c7f94' : '#ffe6ac'} />)}<path d="M-40 -282H176L198 -254H-40Z" fill="#17405a" />
        <path d="M-300 -236L-284 -334H-186L-170 -236Z" fill="#1fa07a" /><path d="M-288 -310H-182L-179 -290H-291Z" fill="#fff" /><path d={plus(-235, -262, 21)} fill="#fff" />{[0, 1, 2, 3].map((i) => { const p = mod(i / 4 + t * 2); return <circle key={i} cx={-236 - p * 210} cy={-346 - p * 90} r={14 + p * 46} fill="#b9d3da" opacity={0.3 * Math.sin(Math.PI * p)} />; })}
        <path d="M80 -296V-420M80 -380L-20 -300M80 -400H130M56 -360H104" stroke="#d5e6ea" strokeWidth={6} fill="none" /><circle cx={80} cy={-424} r={8} fill="#ff6a5a" opacity={0.4 + 0.6 * pulse(mod(t * 5), 0.5, 0.2)} /><circle cx={80} cy={-424} r={44} fill="#ff6a5a" opacity={0.35 * pulse(mod(t * 5), 0.5, 0.2)} />
        <path d={plus(440, -132, 0.1)} /><path d="M400 -96V-122M440 -96V-122M480 -96V-122M520 -96V-122M390 -122H540" stroke="#d5e6ea" strokeWidth={4} />
        {[-120, 40, 200].map((x) => <g key={x} transform={`translate(${x} -180)`}><path d="M-44 0Q-40 22 -20 24H24Q42 22 46 0Z" fill="#f08a3c" /><path d="M-30 0V-22M30 0V-22" stroke="#8fb0bb" strokeWidth={4} /></g>)}
      </g>
      {GL.map((q, i) => { const y = hor + 8 + q[1] * 420, k = (y - hor) / 420, w = 26 + 150 * k, x = q[0] + 30 * wave(t, 1, q[2]), warm = Math.abs(x - 1130) < 520 && y < 960 && y > hor + 100; return <path key={i} d={`M${x - w} ${y}q${w} ${-3 - 8 * k} ${2 * w} 0q${-w} ${3 + 8 * k} ${-2 * w} 0z`} fill={warm ? '#ffd98a' : '#8fd4dc'} opacity={(warm ? 0.5 : 0.2) * (0.55 + 0.45 * wave(t, q[3], q[2] * 3))} />; })}
      <path d={'M0 742' + N(49).map((i) => `L${i * 40} ${742 + 7 * Math.sin(TAU * (i / 8 + 2 * t))}`).join('') + 'V1080H0Z'} fill="#0a2a3d" opacity={0.55} />
      <path d="M-20 780Q60 690 150 676H280Q360 690 430 780Q300 800 220 796Q80 800 -20 780Z" fill="#07131f" /><path d="M20 760Q90 700 160 690H270L250 720Q120 730 60 772Z" fill="#1a3144" />
      <path d="M160 690L178 440H242L260 690Z" fill="url(#tw)" /><path d="M172 520H248L252 580H168ZM164 640H256L260 690H160Z" fill="#d8543f" /><rect x={164} y={426} width={92} height={15} rx={4} fill="#1b2c3a" /><rect x={184} y={382} width={52} height={46} fill="#ffe9a8" /><path d="M192 382V428M210 382V428M228 382V428" stroke="#1b2c3a" strokeWidth={4} /><path d="M176 384Q210 336 244 384Z" fill="#d8543f" /><rect x={203} y={600} width={14} height={26} fill="#ffd98a" />
      <circle cx={bx} cy={by} r={130 + 130 * Math.max(0, s)} fill="url(#lp)" opacity={0.55 + 0.4 * Math.max(0, s)} />{beam(s > 0 ? 0 : Math.PI)}
      {c > 2 && <path d="M0 0" />}
    </Sv>
  );
};
