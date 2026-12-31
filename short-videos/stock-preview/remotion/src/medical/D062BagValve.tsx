import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const seg = (t: number, a: number, b: number) => { const k = Math.min(1, Math.max(0, (t - a) / (b - a))); return k * k * (3 - 2 * k); };
/** Palang tumpul: pusat x,y, separuh lebar r, separuh tebal w. */
const plus = (x: number, y: number, r: number, w = r * 0.36) => `M${x - w} ${y - r}h${2 * w}v${r - w}h${r - w}v${2 * w}h${w - r}v${r - w}h${-2 * w}v${w - r}h${w - r}v${-2 * w}h${r - w}z`;

/** Beg pam nafas manual gaya geometri: badan mampat oleh dua plat, udara keluar dari injap sebagai bulatan. */
export const D062BagValve: React.FC = () => {
  const t = useT(), p = mod(t * 4), k = p < 0.4 ? seg(p, 0.04, 0.4) : 1 - seg(p, 0.42, 0.95), h = 250 - 120 * k, cx = 930, cy = 600;
  const bagP = `M${cx - 330} ${cy - 60}Q${cx - 250} ${cy - h} ${cx - 60} ${cy - h}H${cx + 80}Q${cx + 270} ${cy - h} ${cx + 340} ${cy - 54}V${cy + 54}Q${cx + 270} ${cy + h} ${cx + 80} ${cy + h}H${cx - 60}Q${cx - 250} ${cy + h} ${cx - 330} ${cy + 60}Z`;
  return (
    <Sv bg="#5b4bd6">
      <defs><clipPath id="bc"><path d={bagP} /></clipPath></defs>
      <rect width={W} height={H} fill="#5b4bd6" /><path d="M0 0H1920V1080L1100 0Z" fill="#6c5ce7" /><circle cx={1640} cy={210} r={150} fill="#8f7ff5" /><circle cx={1640} cy={210} r={84} fill="#ffcf4d" transform={`translate(${8 * wave(t, 2)} ${8 * wave(t, 2, 0.25)})`} />{N(5).map((j) => N(5).map((i) => <circle key={`${i}${j}`} cx={110 + i * 44} cy={110 + j * 44} r={7} fill="#a99bff" opacity={0.35 + 0.65 * pulse(mod(t * 2), (i + j) / 9, 0.14)} />))}
      <rect y={930} width={W} height={150} fill="#3b2fa3" /><ellipse cx={cx} cy={934} rx={470} ry={20} fill="#2a2080" />
      <path d={`M${cx - 420} ${cy}H-60`} stroke="#8f7ff5" strokeWidth={44} /><path d={`M${cx - 420} ${cy}H-60`} stroke="#c9c0ff" strokeWidth={12} strokeDasharray="30 40" strokeDashoffset={-t * 70 * 16} />
      <path d={`M${cx - 520} ${cy}Q${cx - 560} ${cy + 100} ${cx - 540} ${cy + 190 + 26 * k}H${cx - 400}Q${cx - 380} ${cy + 100} ${cx - 420} ${cy}Z`} fill="#ff8fa3" /><path d={`M${cx - 470} ${cy + 30}V${cy + 170}`} stroke="#fff" strokeWidth={9} opacity={0.5} />
      <rect x={cx - 440} y={cy - 74} width={120} height={148} rx={22} fill="#ffcf4d" /><rect x={cx - 440} y={cy} width={120} height={74} rx={22} fill="#eda92b" />
      <path d={bagP} fill="#3fd0e8" /><g clipPath="url(#bc)"><rect x={cx - 340} y={cy} width={700} height={280} fill="#1fa6c9" />{N(7).map((i) => <path key={i} d={`M${cx - 250 + i * 84} ${cy - 270}Q${cx - 274 + i * 92 - (i - 3) * 6 * k} ${cy} ${cx - 250 + i * 84} ${cy + 270}`} stroke="#fff" strokeWidth={10} opacity={0.3} fill="none" />)}<path d={`M${cx - 270} ${cy - h * 0.55}Q${cx} ${cy - h * 0.9} ${cx + 230} ${cy - h * 0.6}`} stroke="#fff" strokeWidth={22} fill="none" opacity={0.7} strokeLinecap="round" /></g>
      {[-1, 1].map((s) => <g key={s} transform={`translate(${cx + 10} ${cy + s * (h + 13)})`}><rect x={-120} y={-14} width={240} height={28} rx={14} fill="#ff6b81" /><rect x={-20} y={s > 0 ? 10 : -90} width={40} height={80} rx={12} fill="#ff8fa3" /></g>)}
      <rect x={cx + 330} y={cy - 70} width={84} height={140} rx={16} fill="#ffcf4d" /><rect x={cx + 330} y={cy} width={84} height={70} rx={16} fill="#eda92b" /><path d={`M${cx + 414} ${cy - 54}H${cx + 520}L${cx + 580} ${cy - 150}V${cy + 150}L${cx + 520} ${cy + 54}H${cx + 414}Z`} fill="#fff" /><path d={`M${cx + 414} ${cy}H${cx + 580}V${cy + 150}L${cx + 520} ${cy + 54}H${cx + 414}Z`} fill="#d5cfff" /><rect x={cx + 574} y={cy - 172} width={40} height={344} rx={20} fill="#ff6b81" />
      {N(16).map((i) => { const q = mod(i * 0.0618 * 0 + ((i * 0.13) % 0.32) + t * 4 - 0.12), a = ((i * 37) % 60) - 30, d = q * (260 + ((i * 53) % 120)); return <circle key={i} cx={cx + 640 + d * Math.cos((a * Math.PI) / 180)} cy={cy + ((i * 71) % 220) - 110 + d * Math.sin((a * Math.PI) / 180)} r={(10 + (i % 4) * 6) * Math.sin(Math.PI * Math.min(1, q * 1.15))} fill={['#fff', '#3fd0e8', '#ffcf4d', '#ff8fa3'][i % 4]} opacity={0.9} />; })}
      <path d={plus(cx + 10, cy, 52)} fill="#fff" />
    </Sv>
  );
};
