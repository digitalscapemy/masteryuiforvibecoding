import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Dari atas: kapal terbang dwisayap kuning melintasi petak ladang perca fabrik yang mengalir ke bawah, dengan bayang dan jalur semburan halus. */
const GX = 320, GY = 270, NC = 7, NR = 8, PER = GY * NR; // 8 baris = satu loop
const rnd = mulberry32(288);
type K = {c: string; c2: string; k: number; a: number};
const PALS = [['#7fae4a', '#5f9440'], ['#e9c45a', '#d3a63a'], ['#a9c86a', '#8bb04f'], ['#c98f5a', '#a9713f'], ['#4f8f5a', '#3b7549'], ['#e8dba8', '#cfbf83'], ['#9a6bb0', '#7f5297'], ['#d9704f', '#bd5638']];
const CELL: K[][] = Array.from({length: NR}, () => Array.from({length: NC}, () => { const p = PALS[Math.floor(rnd() ** 1.25 * PALS.length)]; return {c: p[0], c2: p[1], k: Math.floor(rnd() * 6), a: rnd() > 0.5 ? 0 : 90}; }));
const Patch: React.FC<{k: K; id: number}> = React.memo(({k, id}) => {
  const w = GX - 14, h = GY - 14, r = mulberry32(id * 31 + 7);
  return (
    <g>
      <rect x={7} y={7} width={w} height={h} rx={10} fill={k.c} />
      {k.k === 0 && Array.from({length: 12}, (_, i) => <path key={i} d={`M${20 + i * 25.5} 18V${h}`} stroke={k.c2} strokeWidth={10} strokeLinecap="round" />)}
      {k.k === 1 && Array.from({length: 10}, (_, i) => <path key={i} d={`M18 ${24 + i * 25}H${w - 4}`} stroke={k.c2} strokeWidth={9} strokeDasharray="22 9" strokeLinecap="round" />)}
      {k.k === 2 && Array.from({length: 35}, (_, i) => <g key={i}><circle cx={36 + (i % 7) * 41 + 4} cy={38 + Math.floor(i / 7) * 48 + 6} r={16} fill="#2f4a2a" opacity={0.3} /><circle cx={36 + (i % 7) * 41} cy={38 + Math.floor(i / 7) * 48} r={16} fill={k.c2} /><circle cx={32 + (i % 7) * 41} cy={34 + Math.floor(i / 7) * 48} r={6} fill="#fff" opacity={0.2} /></g>)}
      {k.k === 3 && Array.from({length: 7}, (_, i) => <path key={i} d={`M12 ${30 + i * 36}Q${w * 0.25} ${10 + i * 36} ${w * 0.5} ${30 + i * 36}T${w + 2} ${30 + i * 36}`} stroke={k.c2} strokeWidth={11} fill="none" />)}
      {k.k === 4 && <><ellipse cx={w / 2 + 7} cy={h / 2 + 7} rx={w * 0.42} ry={h * 0.42} fill={k.c2} />{[0.3, 0.2, 0.1].map((q) => <ellipse key={q} cx={w / 2 + 7} cy={h / 2 + 7} rx={w * q} ry={h * q} fill="none" stroke={k.c} strokeWidth={9} />)}</>}
      {k.k === 5 && Array.from({length: 15}, (_, i) => <path key={i} d={`M${-120 + i * 36} ${h}L${i * 36} 14`} stroke={k.c2} strokeWidth={9} clipPath="url(#p288)" />)}
      {Array.from({length: 12}, (_, i) => <circle key={`d${i}`} cx={20 + r() * (w - 20)} cy={20 + r() * (h - 20)} r={2.4} fill="#fff" opacity={0.3} />)}
      <rect x={15} y={15} width={w - 16} height={h - 16} rx={7} fill="none" stroke="#fff8e4" strokeWidth={4} strokeDasharray="15 9" opacity={0.85} />
    </g>
  );
});
const SPR = Array.from({length: 150}, () => ({p: rnd(), x: rnd() - 0.5, r: 5 + rnd() * 13, k: 3 + Math.floor(rnd() * 3)}));

export const F288CropDuster: React.FC = () => {
  const t = useT(), dy = t * PER;
  const bank = wave(t, 1) * 13 + wave(t, 2, 0.2) * 3, px = 640 + wave(t, 1, -0.2) * 70, py = 520 + wave(t, 2) * 14, sc = 1 + 0.03 * wave(t, 2, 0.3);
  const wing = (y: number, w: number, d: number, c: string, c2: string) => <g><path d={`M${-w} ${y - d * 0.36}C${-w - 24} ${y - d * 0.2} ${-w - 24} ${y + d * 0.4} ${-w} ${y + d * 0.5}H${w}C${w + 24} ${y + d * 0.4} ${w + 24} ${y - d * 0.2} ${w} ${y - d * 0.36}Q0 ${y - d * 0.62} ${-w} ${y - d * 0.36}Z`} fill={c} /><path d={`M${-w - 10} ${y + d * 0.16}H${w + 10}V${y + d * 0.5}H${-w}Z`} fill={c2} opacity={0.55} />{Array.from({length: 15}, (_, i) => <path key={i} d={`M${-w + 16 + (i * (2 * w - 32)) / 14} ${y - d * 0.42}V${y + d * 0.46}`} stroke={c2} strokeWidth={3} opacity={0.7} />)}{[-1, 1].map((s) => <path key={s} d={`M${s * (w - 74)} ${y - d * 0.4}L${s * (w - 34)} ${y - d * 0.38}V${y + d * 0.5}H${s * (w - 74)}Z`} fill="#d9402f" />)}</g>;
  const Plane: React.FC<{sh?: boolean}> = ({sh}) => sh ? <g fill="#1d2f1a"><rect x={-300} y={-70} width={600} height={104} rx={40} /><path d="M-34 -150H34L14 230H-14Z" /><rect x={-104} y={190} width={208} height={48} rx={22} /></g> : (
    <g>
      <g transform="translate(9 26)">{wing(-10, 262, 92, '#c98f14', '#9a6a0a')}</g>
      <path d="M-104 196C-120 200 -120 236 -100 240H100C120 236 120 200 104 196Q0 178 -104 196Z" fill="#f2b431" /><path d="M-100 222H100V240H-100Z" fill="#d9402f" />
      <path d="M-36 -128C-40 -40 -26 120 -11 232H11C26 120 40 -40 36 -128Z" fill="#ffc83d" /><path d="M8 -128C14 -20 12 120 4 232H11C26 120 40 -40 36 -128Z" fill="#c98f14" opacity={0.7} /><path d="M-6 150H6L4 250H-4Z" fill="#d9402f" />
      <path d="M-40 -132C-42 -170 42 -170 40 -132L36 -96H-36Z" fill="#3a4350" /><path d="M-28 -140C-26 -158 0 -160 6 -158" stroke="#8d9bad" strokeWidth={6} fill="none" strokeLinecap="round" />
      {[-190, -100, 100, 190].map((x) => <path key={x} d={`M${x} -46L${x + 9} 26`} stroke="#5a3a1a" strokeWidth={8} strokeLinecap="round" />)}
      {wing(-46, 292, 96, '#ffd257', '#e0a21e')}
      <ellipse cy={44} rx={23} ry={32} fill="#3a2a1a" /><ellipse cy={36} rx={17} ry={12} fill="#a8d8f0" opacity={0.85} />
      <circle cy={-168} r={92} fill="#fff" opacity={0.16} /><g transform={`translate(0 -168) rotate(${t * 360 * 37})`}><ellipse rx={92} ry={8} fill="#5a3a1a" opacity={0.5} /></g><circle cy={-168} r={14} fill="#d9402f" />
    </g>
  );
  return (
    <AbsoluteFill style={{background: '#6b8f4a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><clipPath id="p288"><rect x={7} y={7} width={GX - 14} height={GY - 14} rx={10} /></clipPath><radialGradient id="s288"><stop offset="0" stopColor="#fff" stopOpacity=".55" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
          <linearGradient id="v288" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff3c9" stopOpacity=".26" /><stop offset=".5" stopColor="#fff3c9" stopOpacity="0" /><stop offset="1" stopColor="#1f3320" stopOpacity=".34" /></linearGradient></defs>
        <g transform="rotate(-9 960 540) translate(-90 -60)">
          <rect x={-200} y={-200} width={2600} height={1700} fill="#f1e6c4" />
          {Array.from({length: NR * 2 + 3}, (_, n) => { const r = n - 3, y = (r - NR) * GY + dy, R = ((r % NR) + NR) % NR; return y < 1340 && y > -430 && <g key={r}>{Array.from({length: NC}, (_, c) => <g key={c} transform={`translate(${c * GX - 40} ${y})`}><Patch k={CELL[R][c]} id={R * 10 + c} /></g>)}</g>; })}
          {/* sungai/jalan fabrik biru melintang dua kali setiap loop */}
          {[-1, 0, 1].map((k) => <g key={k} transform={`translate(0 ${dy + k * PER})`}><path d="M-100 560C300 500 600 660 1000 600S1700 520 2300 610" stroke="#fff8e4" strokeWidth={66} fill="none" /><path d="M-100 560C300 500 600 660 1000 600S1700 520 2300 610" stroke="#5fb0cf" strokeWidth={50} fill="none" /><path d="M-100 560C300 500 600 660 1000 600S1700 520 2300 610" stroke="#c9ecf5" strokeWidth={4} fill="none" strokeDasharray="16 10" /></g>)}
        </g>
        <rect width={W} height={H} fill="url(#v288)" />
        <g transform={`translate(${px + 200} ${py + 230}) rotate(${wave(t, 1, 0.05) * 5 - 9}) scale(.8)`} opacity={0.3}><Plane sh /></g>
        {/* semburan halus di belakang kedua sayap */}
        {SPR.map((s, i) => { const q = (t * s.k + s.p) % 1; return <circle key={i} cx={px + s.x * 560 * (1 + q * 0.3) - q * 130} cy={py + 40 + q * 640} r={s.r * (1 + q * 2.6)} fill="url(#s288)" opacity={Math.min(1, q * 8) * (1 - q) * 0.9} />; })}
        <g transform={`translate(${px} ${py}) rotate(${-9 + wave(t, 1, 0.05) * 5}) scale(${sc * Math.cos((bank * Math.PI) / 180)} ${sc}) skewY(${bank * 0.16})`}><Plane /></g>
        {[0, 1, 2].map((i) => { const y = ((i / 3 + t) % 1) * (H + 700) - 350; return <g key={i} transform={`translate(${[1500, 220, 1760][i]} ${y})`} opacity={0.55}>{[[-90, 0, 90], [0, -20, 120], [100, 6, 84]].map(([x, yy, r], k) => <circle key={k} cx={x} cy={yy} r={r} fill="url(#s288)" />)}</g>; })}
      </svg>
    </AbsoluteFill>
  );
};
