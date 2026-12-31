import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Siluet senja: barisan pencawang elektrik menuju ufuk; denyut cahaya mengalir di kabel dan menjadi syiling di hadapan. */
const K = '#1a1233', r = mulberry32(25);
const PY = [{x: 1380, y: 1000, s: 1.5}, {x: 860, y: 850, s: 0.84}, {x: 590, y: 772, s: 0.5}, {x: 440, y: 730, s: 0.31}, {x: 350, y: 706, s: 0.2}], OFF = {x: 2560, y: 1330, s: 2.9};
const ARM = [[-150, -372], [150, -372], [-196, -474], [196, -474], [-130, -570], [130, -570]];
const GR = Array.from({length: 260}, () => { const x = r() * W; return {x, h: 26 + r() * 74, l: (r() - 0.5) * 30, p: r()}; }), BIRD = Array.from({length: 9}, (_, i) => ({u: 0.18 + i * 0.045 + (i > 4 ? 0.12 : 0), f: r() > 0.5 ? 1 : -1, p: r()}));
const Pylon: React.FC<{x: number; y: number; s: number; o: number}> = ({x, y, s, o}) => <g transform={`translate(${x} ${y}) scale(${s})`} stroke={K} strokeWidth={9} fill="none" strokeLinejoin="round" opacity={o}><path d="M-92 0L-34 -330L-22 -650L0 -700L22 -650L34 -330L92 0" strokeWidth={13} /><path d="M-92 0L50 -150M92 0L-50 -150M-66 -150H66M-66 -150L46 -250M66 -150L-46 -250M-48 -250H48M-48 -250L34 -340M48 -250L-34 -340M-32 -340L30 -430M32 -340L-30 -430M-30 -430L26 -530M30 -430L-26 -530M-26 -530L24 -640M26 -530L-24 -640" strokeWidth={6} />{[[-340, 150], [-440, 196], [-540, 130]].map(([yy, w]) => <g key={yy}><path d={`M-${w} ${yy}L-26 ${yy - 42}H26L${w} ${yy}ZM-26 ${yy}V${yy - 42}M26 ${yy}V${yy - 42}`} strokeWidth={8} fill={K} fillOpacity={0.25} />{[-1, 1].map((d) => <path key={d} d={`M${d * w} ${yy}v-32`} strokeWidth={11} strokeDasharray="6 4" />)}</g>)}</g>;

export const W176PylonPulse: React.FC = () => {
  const t = useT(), wire = (a: typeof OFF, b: typeof OFF, k: number, u: number) => { const p = [a.x + ARM[k][0] * a.s, a.y + ARM[k][1] * a.s], q = [b.x + ARM[k][0] * b.s, b.y + ARM[k][1] * b.s], sg = 130 * Math.max(a.s, b.s) * (1 + 0.02 * wave(t, 2, k * 0.1)); return [p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u + sg * 4 * u * (1 - u) * 0.6, a.s + (b.s - a.s) * u]; };
  const CH = [...PY].reverse().concat([OFF]); // jauh -> dekat
  return (
    <AbsoluteFill style={{background: '#f3885f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#33246b" /><stop offset=".35" stopColor="#8b3f86" /><stop offset=".62" stopColor="#f0705a" /><stop offset=".8" stopColor="#ffc46a" /></linearGradient><radialGradient id="su"><stop offset="0" stopColor="#fff3c9" /><stop offset=".36" stopColor="#ffdf8e" /><stop offset=".4" stopColor="#ffb765" stopOpacity=".55" /><stop offset="1" stopColor="#ff8a55" stopOpacity="0" /></radialGradient><radialGradient id="gw"><stop offset="0" stopColor="#fff0a8" /><stop offset=".3" stopColor="#ffd34a" stopOpacity=".6" /><stop offset="1" stopColor="#ffb02e" stopOpacity="0" /></radialGradient><linearGradient id="gd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff6c8" /><stop offset="1" stopColor="#f0a21c" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#sk)" /><circle cx={330} cy={680} r={430} fill="url(#su)" />
        {[[900, 170, 1.6, 0], [1500, 120, 1.2, 0.4], [300, 220, 1.2, 0.7], [1180, 330, 1.4, 0.2], [660, 420, 1, 0.55]].map(([x, y, s, p], i) => <path key={i} transform={`translate(${x + wave(t, 1, p) * 36} ${y}) scale(${s} 1)`} d="M-230 0C-120 -20 -40 -12 30 -20S200 -12 240 0C140 13 -120 15 -230 0Z" fill={i % 2 ? '#ffab84' : '#5a3488'} opacity={0.5} />)}
        <path d="M0 720C200 690 420 700 640 714S1300 680 1920 730V1080H0Z" fill="#a84a6b" opacity={0.75} /><path d="M0 760C300 740 600 770 900 800S1500 790 1920 840V1080H0Z" fill="#6b2f6b" />
        {[...PY].reverse().map((p, i) => <Pylon key={i} {...p} o={0.6 + i * 0.1} />)}
        {CH.slice(0, -1).map((a, i) => ARM.map((_, k) => <path key={`${i}${k}`} d={'M' + Array.from({length: 17}, (_, j) => wire(a, CH[i + 1], k, j / 16).slice(0, 2).map((v) => v.toFixed(1)).join(' ')).join('L')} stroke={K} strokeWidth={1.4 + a.s * 3} fill="none" opacity={0.6 + i * 0.09} />))}
        {/* burung atas kabel */}
        {BIRD.map((b, i) => { const p = wire(PY[1], PY[0], 3, b.u); return <g key={i} transform={`translate(${p[0]} ${p[1]}) scale(${b.f * 1.1} 1.1)`}><path d={`M-20 6C-14 -12 6 -18 12 -24C18 -34 32 -30 32 -20L42 -17L31 -12C30 0 14 4 4 3L-26 12Z`} fill={K} transform={`rotate(${Math.max(0, wave(t, 3, b.p)) * -12})`} /></g>; })}
        {/* denyut → syiling */}
        {ARM.map((_, k) => [0, 0.5].map((o) => { const v = (t * 2 + k * 0.17 + o) % 1, tot = v * (CH.length - 1) , i = Math.min(CH.length - 2, Math.floor(tot)), p = wire(CH[i], CH[i + 1], k, tot - i), s = p[2], fade = Math.min(1, v * 6), m = Math.min(1, Math.max(0, (s - 0.55) / 0.5)); return p[0] < W + 80 ? <g key={`${k}${o}`} transform={`translate(${p[0]} ${p[1]})`} opacity={fade}><circle r={16 + s * 58} fill="url(#gw)" />{m < 1 && <circle r={3 + s * 11} fill="#fffbe0" />}{m > 0 && <g transform={`scale(${m * s * (0.25 + 0.75 * Math.abs(Math.cos(t * 6.2832 * 4 + k)))} ${m * s})`}><circle r={25} fill="url(#gd)" stroke="#a8620c" strokeWidth={3} /><circle r={16} fill="none" stroke="#a8620c" strokeWidth={3} /></g>}</g> : null; }))}
        <path d="M0 930C400 880 900 930 1300 960S1750 960 1920 940V1080H0Z" fill={K} />{GR.map((g, i) => { const y = 945 + Math.sin(g.x / 330) * 14; return <path key={i} d={`M${g.x - 4} ${y + 20}Q${g.x + g.l * 0.3} ${y - g.h * 0.5} ${g.x + g.l + wave(t, 2, g.x / 1500 + g.p * 0.1) * 9} ${y - g.h}Q${g.x + g.l * 0.5 + 5} ${y - g.h * 0.4} ${g.x + 5} ${y + 20}Z`} fill={K} />; })}
      </svg>
    </AbsoluteFill>
  );
};
