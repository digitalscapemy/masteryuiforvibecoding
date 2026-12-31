import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Permaidani gulung terhampar di lantai kedai kemudian tergulung semula; jejari gulungan mengikut baki panjang. */
const L = 1360, WD = 560, sm = (v: number) => v * v * v * (v * (v * 6 - 15) + 10);
const SX = -0.42, SY = 0.6; // paksi lebar permaidani pada skrin
const X0 = 330, Y0 = 640;
const p2 = (u: number, v: number) => `${(X0 + u + v * SX).toFixed(1)} ${(Y0 + v * SY).toFixed(1)}`;
const Rug: React.FC = () => { // corak dalam koordinat (0..L, 0..WD)
  const med = (x: number, s: number, a: string, b: string, c: string) => <g key={x} transform={`translate(${x} ${WD / 2}) scale(${s})`}><path d="M-170 0L-120 -40L-120 -90L-60 -90L0 -140L60 -90L120 -90L120 -40L170 0L120 40V90H60L0 140L-60 90H-120V40Z" fill={a} stroke="#f3dfb5" strokeWidth={7} /><path d="M-104 0L-70 -34V-60H-34L0 -88L34 -60H70V-34L104 0L70 34V60H34L0 88L-34 60H-70V34Z" fill={b} stroke="#f3dfb5" strokeWidth={5} /><path d="M0 -48L48 0L0 48L-48 0Z" fill={c} /><path d="M0 -24L24 0L0 24L-24 0Z" fill="#f3dfb5" /></g>;
  return <g><rect width={L} height={WD} fill="#8f1d22" /><rect x={20} y={20} width={L - 40} height={WD - 40} fill="#17315c" /><rect x={86} y={86} width={L - 172} height={WD - 172} fill="#a8262a" stroke="#f3dfb5" strokeWidth={6} /><rect x={28} y={28} width={L - 56} height={WD - 56} fill="none" stroke="#d9a441" strokeWidth={5} />
    {Array.from({length: 25}, (_, i) => [54, WD - 54].map((y) => <g key={`${i}${y}`} transform={`translate(${54 + i * 52.2} ${y})`}><path d="M0 -21L21 0L0 21L-21 0Z" fill={i % 2 ? '#d9a441' : '#f3dfb5'} /><path d="M0 -10L10 0L0 10L-10 0Z" fill="#8f1d22" /></g>))}{Array.from({length: 8}, (_, i) => [54, L - 54].map((x) => <g key={`${i}${x}`} transform={`translate(${x} ${106 + i * 50})`}><path d="M0 -21L21 0L0 21L-21 0Z" fill={i % 2 ? '#d9a441' : '#f3dfb5'} /><path d="M0 -10L10 0L0 10L-10 0Z" fill="#8f1d22" /></g>))}
    {[300, 680, 1060].map((x, i) => med(x, 1.02, i % 2 ? '#17315c' : '#d9a441', i % 2 ? '#d9a441' : '#17315c', '#8f1d22'))}
    {[130, 490, 870, 1230].flatMap((x) => [150, WD - 150, WD / 2].map((y) => <g key={`${x}${y}`} transform={`translate(${x} ${y})`}><path d="M0 -40C-14 -28 -14 -12 0 0C14 -12 14 -28 0 -40ZM0 40C-14 28 -14 12 0 0C14 12 14 28 0 40ZM-40 0C-28 -14 -12 -14 0 0C-12 14 -28 14 -40 0ZM40 0C28 -14 12 -14 0 0C12 14 28 14 40 0Z" fill="#f3dfb5" /><circle r={8} fill="#17315c" /></g>))}
    {Array.from({length: 70}, (_, i) => <path key={i} d={`M0 ${i * 8 + 4}H${L}`} stroke="#000" strokeOpacity={0.09} strokeWidth={2.4} />)}</g>;
};
const STACK = [['#a8262a', '#d9a441'], ['#17315c', '#f3dfb5'], ['#5b7d4a', '#f3dfb5'], ['#c9762c', '#5b1a1c'], ['#6b2a56', '#d9a441'], ['#1f6f73', '#f3dfb5']];

export const M195CarpetUnroll: React.FC = () => {
  const t = useT(), o = 0.1 + 0.88 * sm(0.5 + 0.5 * Math.cos(TAU * t)), u = L * o, rest = L - u, r = Math.sqrt(24 * 24 + (rest * 17) / Math.PI), roll = -(u / 58) * 57.3;
  const m = `matrix(1 0 ${SX} ${SY} ${X0} ${Y0})`, ex = X0 + u, c = (v: number) => [ex + v * SX, Y0 + v * SY - r];
  const [ax, ay] = c(0), [bx, by] = c(WD);
  return (
    <AbsoluteFill style={{background: '#e9cfa3'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="wl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f6e4c2" /><stop offset="1" stopColor="#dcb57c" /></linearGradient>
          <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b98a58" /><stop offset="1" stopColor="#8a5c34" /></linearGradient>
          <linearGradient id="cy" gradientUnits="userSpaceOnUse" x1={ax} y1={ay - r} x2={ax + r * 0.5} y2={ay + r}><stop offset="0" stopColor="#fff" stopOpacity="0.28" /><stop offset="0.4" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#1a0505" stopOpacity="0.6" /></linearGradient>
          <clipPath id="lay"><path d={`M${p2(0, 0)}L${p2(u, 0)}L${p2(u, WD)}L${p2(0, WD)}Z`} /></clipPath>
        </defs>
        <rect width={W} height={600} fill="url(#wl)" /><rect y={590} width={W} height={490} fill="url(#fl)" /><path d={`M0 590H${W}`} stroke="#5f3a1c" strokeWidth={6} />{Array.from({length: 17}, (_, i) => <path key={i} d={`M${-200 + i * 160} 593L${-560 + i * 205} 1080`} stroke="#5f3a1c" strokeOpacity={0.35} strokeWidth={4} />)}
        {/* gulungan berdiri + timbunan lipat */}
        {[[1540, 0, 400], [1636, 1, 350], [1732, 3, 430], [1828, 4, 370]].map(([x, k, h], i) => <g key={i}><rect x={x - 44} y={590 - h + 14} width={88} height={h} rx={10} fill="#3a1c0c" opacity={0.25} transform="translate(14 6)" /><rect x={x - 44} y={596 - h} width={88} height={h} rx={12} fill={STACK[k][0]} />{Array.from({length: Math.floor(h / 48)}, (_, q) => <path key={q} d={`M${x - 44} ${620 - h + q * 48}l22 14l22 -14l22 14l22 -14v12l-22 14l-22 -14l-22 14l-22 -14Z`} fill={STACK[k][1]} />)}<rect x={x + 14} y={596 - h} width={30} height={h} rx={8} fill="#1a0505" opacity={0.25} /><ellipse cx={x} cy={598 - h} rx={44} ry={13} fill="#f3dfb5" /><path d={`M${x - 26} ${598 - h}a26 8 0 1 1 40 5a18 5 0 1 1 -24 -5`} stroke={STACK[k][0]} strokeWidth={5} fill="none" /></g>)}
        {STACK.map((s, i) => <g key={i} transform={`translate(${70 + (i % 2) * 14} ${556 - i * 38})`}><rect width={330 - (i % 3) * 16} height={36} rx={17} fill={s[0]} stroke="#3a1c0c" strokeOpacity={0.3} strokeWidth={2.5} />{Array.from({length: 9}, (_, k) => <path key={k} d={`M${26 + k * 31} 18l10 -10l10 10l-10 10Z`} fill={s[1]} />)}<path d={`M${312 - (i % 3) * 16} 3v30`} stroke="#fff3d6" strokeWidth={5} strokeDasharray="3 4" /></g>)}
        {/* bayang + hamparan */}
        <path d={`M${p2(0, 0)}L${p2(u, 0)}L${p2(u, WD)}L${p2(0, WD)}Z`} fill="#2a1206" opacity={0.4} transform="translate(-8 15)" />
        <g clipPath="url(#lay)"><g transform={m}><Rug /></g></g>
        <path d={Array.from({length: 38}, (_, i) => { const v = 8 + (i / 37) * (WD - 16); return `M${p2(0, v)}l${-24 - (i % 3) * 4} ${4 + (i % 2) * 5}`; }).join('')} stroke="#f7ead0" strokeWidth={5} strokeLinecap="round" />
        {/* gulungan */}
        <path d={`M${ax - r * 0.4} ${ay + r}L${bx - r * 0.4} ${by + r}L${bx + r * 1.5} ${by + r + 14}L${ax + r * 1.7} ${ay + r}Z`} fill="#2a1206" opacity={0.42} />
        <g><path d={`M${ax - r} ${ay}A${r} ${r} 0 0 1 ${ax + r} ${ay}L${bx + r} ${by}A${r} ${r} 0 0 1 ${bx - r} ${by}Z`} fill="#7d1a1e" /><path d={`M${ax + r * 0.72} ${ay + r * 0.7}L${bx + r * 0.72} ${by + r * 0.7}L${bx + r} ${by}L${ax + r} ${ay}Z`} fill="#7d1a1e" />
          {/* belakang permaidani: corak pudar bergerak mengelilingi gulungan */}
          {Array.from({length: 12}, (_, i) => { const a = ((i / 12) * 360 + roll) * (Math.PI / 180), n = Math.cos(a - 2.2); if (n < -0.05) return null; const dx = Math.cos(a) * r, dy = Math.sin(a) * r; return <path key={i} d={`M${ax + dx} ${ay + dy}L${bx + dx} ${by + dy}`} stroke={i % 3 ? '#c98d78' : '#e8c48c'} strokeWidth={Math.max(1, 9 * n)} strokeDasharray={i % 3 ? '26 14' : '60 10'} opacity={0.75} />; })}
          <path d={`M${ax - r} ${ay}A${r} ${r} 0 0 1 ${ax + r} ${ay}L${bx + r} ${by}L${bx} ${by + r}L${bx - r} ${by}Z`} fill="url(#cy)" />
          <circle cx={bx} cy={by} r={r} fill="#f0d8ab" stroke="#5e1216" strokeWidth={6} /><g transform={`translate(${bx} ${by}) rotate(${roll})`}><path d={Array.from({length: 121}, (_, i) => { const p = i / 120, n = Math.max(1.4, (r - 10) / 17), a = p * n * TAU, q = 8 + (r - 12) * p; return `${i ? 'L' : 'M'}${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q).toFixed(1)}`; }).join('')} stroke="#a8262a" strokeWidth={9} fill="none" /><path d={Array.from({length: 121}, (_, i) => { const p = i / 120, n = Math.max(1.4, (r - 10) / 17), a = p * n * TAU, q = 11 + (r - 12) * p; return `${i ? 'L' : 'M'}${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q).toFixed(1)}`; }).join('')} stroke="#17315c" strokeWidth={2.5} fill="none" /></g>
        </g>
        {Array.from({length: 14}, (_, i) => { const p = (t * 2 + i / 14) % 1; return <circle key={i} cx={ex - 200 + ((i * 97) % 380)} cy={Y0 + 120 - p * 260 + ((i * 53) % 120)} r={3 + (i % 3) * 2} fill="#fff3d6" opacity={0.4 * Math.sin(Math.PI * p) * Math.abs(wave(t, 1))} />; })}
      </svg>
    </AbsoluteFill>
  );
};
