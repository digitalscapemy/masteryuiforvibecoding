import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {fr, G, lerp, seq, Sv} from './P0601StartCorral';

const r = mulberry32(371), DT = seq(60, () => [r() * W, r() * 520, 12 + r() * 46, r(), Math.floor(r() * 4)]);
const pos = (u: number) => ({x: lerp(-260, 2180, u), y: 860 - 4 * 620 * u * (1 - u), a: u * 360 * 2.5 - 40});
/** Baton estafet berpusing di udara: dedahan strobo sepanjang lengkung. */
export const P0663BatonFlip: React.FC = () => {
  const t = useT();
  const Baton = ({u, o, lit: on}: {u: number; o: number; lit: boolean}) => { const p = pos(u); return <g transform={`translate(${p.x} ${p.y}) rotate(${p.a})`} opacity={o}>
    {on ? <><path d="M-176 -36H160A15 36 0 0 1 160 36H-176A15 36 0 0 1 -176 -36Z" fill="url(#bt)" />{[-120, 92].map((x) => <path key={x} d={`M${x} -36h34a15 36 0 0 1 0 72h-34a15 36 0 0 0 0 -72Z`} fill="url(#bw)" />)}<path d="M-170 -20H158" stroke="#fff" strokeWidth={8} opacity={0.65} strokeLinecap="round" /><ellipse cx={160} rx={15} ry={36} fill="#ffb9b0" /><ellipse cx={161} rx={10} ry={26} fill="#5d0a12" /></> : <><path d="M-176 -36H160A15 36 0 0 1 160 36H-176A15 36 0 0 1 -176 -36Z" fill="#ff5b4f" />{[-120, 92].map((x) => <path key={x} d={`M${x} -36h34a15 36 0 0 1 0 72h-34a15 36 0 0 0 0 -72Z`} fill="#fff" />)}</>}</g>; };
  const head = fr(t * 2 + 0.3) * 1.35, sm = Math.min(head, 1);
  return (
    <Sv>
      <defs><G id="b" s={[[0, '#10131f'], [0.55, '#2b3350'], [0.66, '#7a3430'], [1, '#34120f']]} /><G id="bt" s={[[0, '#ff8a7a'], [0.35, '#e8242a'], [1, '#7d0d16']]} /><G id="bw" s={[[0, '#ffffff'], [0.5, '#eef0f4'], [1, '#9aa1b0']]} /><G id="v" r a={[0.5, 0.45, 0.75]} s={[[0.35, '#06070d', 0], [1, '#06070d', 0.7]]} /></defs>
      <rect width={W} height={H} fill="url(#b)" />
      {DT.map(([x, y, s, p, c], i) => <circle key={i} cx={x} cy={y} r={s} fill={['#fff3d0', '#8fb6ff', '#ffc88a', '#ffffff'][c]} opacity={0.07 + 0.05 * wave(t, 1 + (i % 3), p)} />)}
      {seq(9, (i) => <path key={i} d={`M${960 + (i - 4) * 90} 700L${960 + (i - 4) * 420} 1080`} stroke="#fff" strokeWidth={6} opacity={0.2} />)}
      <path d={'M' + seq(60, (i) => { const p = pos(i / 59); return `${p.x.toFixed(1)} ${p.y.toFixed(1)}`; }).join('L')} stroke="#fff" strokeWidth={3} strokeDasharray="3 17" strokeLinecap="round" opacity={0.45} fill="none" />
      {seq(17, (i) => { const u = (i + 0.5) / 17, age = head - u, flash = age >= 0 && age < 0.06 ? 1 : 0, o = age < 0 ? 0 : Math.max(0, 0.75 * (1 - age / 0.62)); return o > 0.01 ? <g key={i}><Baton u={u} o={o * 0.62 + flash * 0.3} lit={false} /></g> : null; })}
      {head <= 1.02 && <><ellipse cx={pos(sm).x} cy={1000} rx={lerp(190, 90, 1 - Math.abs(2 * sm - 1))} ry={17} fill="#000" opacity={0.4} /><Baton u={sm} o={1} lit /></>}
      {seq(14, (i) => { const q = pos(sm), a = (i / 14) * TAU + head * 9, R = 205 + 40 * Math.sin(i * 2.1); return head <= 1 ? <path key={i} d={`M${q.x + Math.cos(a) * R} ${q.y + Math.sin(a) * R}A${R} ${R} 0 0 0 ${q.x + Math.cos(a - 0.22) * R} ${q.y + Math.sin(a - 0.22) * R}`} stroke="#ffd9cf" strokeWidth={4} fill="none" opacity={0.35} strokeLinecap="round" /> : null; })}
      <rect width={W} height={H} fill="url(#v)" />
    </Sv>
  );
};
