import React from 'react';
import {f1, H, Lg, mix, mulberry32, Rg, sm, Svg, times, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Papercut Masuleh: tingkat rumah kuning, bumbung setiap tingkat menjadi jalan tingkat atas; kabus kertas naik turun, tingkap menyala bergilir. */
const R0 = (() => { const r = mulberry32(17); return times(6, (k) => { const o: {x: number; w: number; h: number; c: number; n: number}[] = []; let x = -40 + r() * 30; while (x < W) { const w = 190 + r() * 150; o.push({x, w, h: 118 + r() * 34, c: r(), n: 2 + Math.floor(r() * 2)}); x += w + (r() > 0.78 ? 60 : 4); } return o; }); })();
export const K457MasulehTerraces: React.FC = () => {
  const t = useT();
  const BY = [430, 560, 694, 834, 980, 1136];
  const fog = (y: number, k: number, o: number) => { const dy = 26 * wave(t, 1, k * 0.23), dx = (k % 2 ? 1 : -1) * 240 * ((t * 1) % 1); const d = `M-300 ${f1(y + dy)}` + times(12, (i) => `q60 ${-46 - (i % 3) * 16} 120 -6q50 -30 120 6`).join('') + `V${f1(y + dy + 70)}` + times(12, (i) => `q-60 ${26 + (i % 2) * 12} -120 4q-60 18 -120 -4`).join('') + 'Z'; return <g opacity={o} transform={`translate(${f1(dx)} 0)`}><path d={d} transform="translate(0 10)" fill="#1d3a34" opacity={0.22} /><path d={d} fill="#fbf7ea" /></g>; };
  return (
    <Svg bg="#dfe9d8">
      <defs><Lg id="sk" s={[[0, '#c9dfd6'], [1, '#f4efd6']]} /><Rg id="wn" s={[[0, '#fff4c0'], [1, '#ffc94f']]} /></defs>
      <rect width={W} height={H} fill="url(#sk)" />
      {[['#a9c7b4', 230, 0], ['#7fa892', 290, 1], ['#56856f', 350, 2]].map(([c, y, k]) => <g key={k as number}>{[1, 0].map((s) => <path key={s} transform={s ? 'translate(0 9)' : ''} opacity={s ? 0.2 : 1} fill={s ? '#12302a' : (c as string)} d={`M0 ${H}V${y}` + times(40, (i) => { const x = i * 50, b = (y as number) + 50 * Math.sin(i / (4 + (k as number)) + (k as number) * 2) - ((k as number) === 0 ? 40 : 0), h = 50 + ((i * 37 + (k as number) * 11) % 38); return `L${x} ${f1(b)}L${x + 7} ${f1(b - h * 0.42)}L${x + 2} ${f1(b - h * 0.42)}L${x + 25} ${f1(b - h)}L${x + 48} ${f1(b - h * 0.42)}L${x + 43} ${f1(b - h * 0.42)}`; }).join('') + `L${W} ${H}Z`} />)}</g>)}
      {fog(330, 0, 0.8)}
      {R0.map((row, k) => (
        <g key={k}>
          <g transform="translate(0 -12)" opacity={0.28}>{row.map((q, i) => <rect key={i} x={f1(q.x - 6)} y={f1(BY[k] - q.h - 6)} width={f1(q.w + 12)} height={q.h + 30} fill="#1b2c1e" />)}</g>
          {row.map((q, i) => {
            const c = mix(['#e9b949', '#f2cf74', '#e0a53c', '#f6dc96'][Math.floor(q.c * 4)], '#fdf0c8', 0.24 - k * 0.04), y = BY[k] - q.h, sp = q.w / q.n;
            return (
              <g key={i} transform={`translate(${f1(q.x)} ${f1(y)})`}><rect width={f1(q.w)} height={f1(q.h + 40)} fill={c} /><rect width={f1(q.w * 0.06)} height={f1(q.h + 40)} fill="#fff8dc" opacity={0.5} /><rect x={-9} y={-15} width={f1(q.w + 18)} height={17} fill="#7a5a3a" /><rect x={-9} y={-15} width={f1(q.w + 18)} height={5} fill="#b9905c" />
                {times(q.n, (m) => { const on = sm(0.5 + 1.6 * wave(t, 1, (k * 0.13 + i * 0.37 + m * 0.21))), X = sp * (m + 0.5), dr = m === 0 && i % 3 === 0; return dr ? <g key={m} transform={`translate(${f1(X)} 34)`}><rect x={-24} width={48} height={100} fill="#4f7a5c" /><path d="M0 0V100" stroke="#2f4f3a" strokeWidth={4} /><path d="M-24 0Q0 -24 24 0Z" fill="#7a5a3a" /></g> : <g key={m} transform={`translate(${f1(X)} 34)`}><rect x={-36} y={-6} width={72} height={64} fill="#6b4a2e" /><rect x={-30} width={60} height={52} fill="#3f352c" /><rect x={-30} width={60} height={52} fill="url(#wn)" opacity={f1(on * 100) / 100} /><path d="M0 0V52M-30 26H30M-15 0V52M15 0V52" stroke="#6b4a2e" strokeWidth={4} /><rect x={-40} y={58} width={80} height={9} fill="#8a6238" />{times(5, (z) => <circle key={z} cx={-28 + z * 14} cy={f1(53 + 1.5 * wave(t, 2, z * 0.2 + i * 0.1))} r={9} fill={(z + i) % 2 ? '#d9463c' : '#4f8a4a'} />)}</g>; })}
                <path d={times(Math.floor(q.w / 26), (z) => `M${10 + z * 26} -15v-12`).join('') + `M4 -27H${f1(q.w - 4)}`} stroke="#5a4630" strokeWidth={3.4} fill="none" />
              </g>
            );
          })}
          {k < 5 && k % 2 === 1 && fog(BY[k] - 6, k, 0.86)}
        </g>
      ))}
      <Vig c="#1b2c1e" o={0.34} />
    </Svg>
  );
};
