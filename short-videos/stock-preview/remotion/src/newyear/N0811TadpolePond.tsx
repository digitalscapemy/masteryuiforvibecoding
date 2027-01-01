import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** berudu membesar jadi katak atas batu: berudu berenang, katak menyedut nafas. */
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const RG: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number; u?: boolean}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5, u}) => {
  const l = stp(s);
  return <radialGradient id={id} cx={cx} cy={cy} r={r} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</radialGradient>;
};
const md = (a: number, b = 1) => ((a % b) + b) % b;
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };
const PB = rnd(12, 120, 5);

export const N0811TadpolePond: React.FC = () => {
  const t = useT();
const tad = (i: number) => { const a = TAU * (t * (i % 2 ? 1 : -1) * (1 + (i % 2)) + i * 0.137), r1 = 200 + (i * 73) % 330, cx = 620 + (i * 211) % 620, cy = 330 + (i * 97) % 460, x = cx + Math.cos(a) * r1 * 0.9, y = cy + Math.sin(a) * r1 * 0.46, dir = i % 2 ? 1 : -1, h = Math.atan2(Math.cos(a) * 0.46 * dir, -Math.sin(a) * 0.9 * dir), s = 0.7 + (i % 4) * 0.2, leg = i % 4 > 1; const T = rep(12, (q) => { const u = q / 11; return [-26 - u * 92, 15 * u * Math.sin(TAU * (t * 12 - u * 0.9 + i * 0.2))]; }), up = T.map((p, q) => `${p[0].toFixed(1)} ${(p[1] - 11 * (1 - q / 11)).toFixed(1)}`), lo = [...T].reverse().map((p, q) => `${p[0].toFixed(1)} ${(p[1] + 11 * (q / 11)).toFixed(1)}`); return <g key={i}><g transform={`translate(${x + 24} ${y + 40}) rotate(${(h * 180) / Math.PI}) scale(${s})`} opacity={0.25}><ellipse rx={34} ry={25} fill="#0b3a38" /></g><g transform={`translate(${x} ${y}) rotate(${(h * 180) / Math.PI}) scale(${s})`}><path d={`M${up.join('L')}L${lo.join('L')}Z`} fill="#5b6b2c" opacity={0.9} />{leg && [-1, 1].map((q) => <path key={q} d={`M-22 ${q * 15}l-20 ${q * (15 + 6 * wave(t, 12, q * 0.2))}l-15 ${-q * 5}`} stroke="#3f4f20" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />)}<path d="M36 0C36 18 16 27 -4 26C-26 25 -38 12 -38 0S-26 -25 -4 -26C16 -27 36 -18 36 0Z" fill="#3f4f20" /><ellipse cx={-6} cy={-5} rx={18} ry={11} fill="#7a8f3f" opacity={0.6} />{[-1, 1].map((q) => <g key={q}><circle cx={18} cy={q * 13} r={6} fill="#e9d27a" /><circle cx={19} cy={q * 13} r={3.4} fill="#10170a" /></g>)}</g></g>; };
const br = 0.5 + 0.5 * wave(t, 3);
  return (
    <AbsoluteFill style={{background: '#2f8f86'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><RG id="w" s="#8fe0c8 #3fa694:0.45 #17665f" cx={700} cy={430} r={1250} u /><RG id="s" s="#b9b6a2 #7d7d6c:0.7 #55564a" cx={0.4} cy={0.3} r={0.8} /><RG id="f" s="#a9d65a #6fa83a:0.6 #3f7a2a" cx={0.4} cy={0.35} r={0.8} /></defs><rect {...R(W, H)} fill="url(#w)" />
{PB.map((s, i) => <ellipse key={i} cx={s[0] * W} cy={s[1] * H} rx={18 + s[2] * 46} ry={13 + s[3] * 28} fill={['#c9c29a', '#8fa48a', '#6f8a78', '#e0d6ae'][i % 4]} opacity={0.3} transform={`rotate(${s[4] * 180} ${s[0] * W} ${s[1] * H})`} />)}
<g fill="none" stroke="#e9fff2" opacity={0.28}>{rep(15, (i) => { const P = rep(67, (q) => `${q * 30 - 30} ${(i * 80 + 34 * Math.sin(TAU * (q / 28 + t + i * 0.19)) + 22 * Math.sin(TAU * (q / 17 - t * 2 + i * 0.3))).toFixed(1)}`); return <path key={i} d={`M${P.join('L')}`} strokeWidth={6} strokeLinejoin="round" />; })}</g>
{rep(13, (i) => tad(i))}
{rep(5, (i) => { const k = md(t + i / 5), x = 380 + (i * 307) % 860, y = 260 + (i * 173) % 560; return <g key={i} fill="none" stroke="#f2fff8">{[0, 1].map((q) => <circle key={q} cx={x} cy={y} r={(20 + k * 170) * (1 - q * 0.4)} strokeWidth={5 * (1 - k) + 1} opacity={0.7 * (1 - k)} />)}</g>; })}
<g transform="translate(1500 640)"><ellipse cx={20} cy={40} rx={330} ry={250} fill="#0b3a38" opacity={0.4} /><path d="M-310 20C-320 -130 -180 -230 -10 -236C170 -240 310 -140 314 10C316 150 170 226 0 230C-170 232 -304 160 -310 20Z" fill="url(#s)" /><path d="M-210 -90C-120 -190 60 -200 170 -150C100 -110 -60 -120 -210 -90Z" fill="#7fae54" opacity={0.9} /><path d="M120 120C200 90 250 40 290 50C280 120 200 180 120 190Z" fill="#6f9f48" opacity={0.9} /><path d="M-310 20C-304 160 -170 232 0 230C170 226 316 150 314 10" stroke="#dffff2" strokeWidth={9} fill="none" opacity={0.5} strokeDasharray="120 30 60 20" strokeDashoffset={-230 * md(t)} />
<g transform="rotate(-24) translate(0 -10)"><ellipse cx={10} cy={26} rx={150} ry={128} fill="#2f3528" opacity={0.35} />{[-1, 1].map((q) => <g key={q} transform={`scale(${q} 1)`}><path d="M64 40C130 30 166 80 128 128C110 150 70 140 52 110Z" fill="#5f9a34" /><path d="M120 120C150 130 176 120 196 130M120 120C146 146 168 148 180 164M118 122C130 150 140 164 140 184" stroke="#5f9a34" strokeWidth={13} strokeLinecap="round" fill="none" /><path d="M70 -46C116 -50 138 -30 142 2M142 2l26 -10M142 2l22 12M142 2l6 24" stroke="#5f9a34" strokeWidth={17} strokeLinecap="round" fill="none" /></g>)}
<path d={`M0 -118C52 -118 82 -84 ${84 + br * 6} -30C${96 + br * 10} 40 62 118 0 120C-62 118 ${-96 - br * 10} 40 ${-84 - br * 6} -30C-82 -84 -52 -118 0 -118Z`} fill="url(#f)" /><path d="M-52 -40C-60 20 -44 80 -24 108M52 -40C60 20 44 80 24 108" stroke="#e6f2a0" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.7} />{[[-20, 0, 15], [26, 20, 12], [-6, 50, 13], [14, -24, 10], [-32, 34, 9]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.8} fill="#3f7a2a" opacity={0.65} />)}{[-1, 1].map((q) => <g key={q} transform={`translate(${q * 48} -86)`}><circle r={25} fill="#7fb845" /><circle r={17} fill="#f2d24a" /><ellipse rx={13} ry={6} fill="#14180c" /><circle cx={-5} cy={-6} r={4} fill="#fff" /></g>)}<path d="M-26 -108Q0 -96 26 -108" stroke="#3f6a24" strokeWidth={5} fill="none" strokeLinecap="round" /></g></g>
      </svg>
    </AbsoluteFill>
  );
};
