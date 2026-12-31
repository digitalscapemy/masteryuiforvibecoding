import React from 'react';
import {f1, H, Lg, mulberry32, Rg, Svg, times, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Potongan kertas merah: dua kambing berhadapan di bawah pokok, dalam kalungan kelopak yang kembang kuncup. Separuh dilukis, separuh dicermin. */
const RED = '#c51f26';
const Goat: React.FC<{t: number}> = ({t}) => {
  const n = 2.4 * wave(t, 2);
  return (
    <g>
      <path d="M-176 168L-170 96C-176 60 -170 20 -130 6C-90 -10 -30 -2 6 -10C22 -40 26 -70 44 -92L70 -84C74 -52 74 -10 60 26C52 54 40 66 34 88L36 168H16L10 104L2 100L-2 168H-22L-24 96C-60 104 -96 100 -120 92L-134 128L-134 168H-154L-158 126L-162 168Z" fill={RED} />
      <path d="M-172 40C-198 26 -204 4 -196 -16C-186 -2 -172 8 -156 14Z" fill={RED} />
      <g transform={`translate(56 -78) rotate(${f1(n)})`}>
        <path d="M-18 6C-20 -26 -4 -46 20 -48C40 -48 62 -30 78 -12C84 -4 78 8 66 8C52 12 38 14 28 26C14 34 -10 30 -18 6Z" fill={RED} />
        <path d="M2 -42C-16 -78 -58 -96 -92 -70C-62 -72 -36 -58 -14 -28Z" fill={RED} /><path d="M20 -48C10 -92 -24 -118 -64 -114C-30 -100 -10 -78 2 -42Z" fill={RED} />
        <path d="M-8 -20C-30 -22 -44 -10 -48 4C-32 6 -16 2 -6 -6Z" fill={RED} /><path d="M50 12C50 30 56 44 66 56C68 38 66 22 62 8Z" fill={RED} />
        <circle cx={26} cy={-22} r={5} fill="#fbf1e2" /><path d="M-26 -58l9 8M-46 -70l7 10M-66 -76l4 9M-4 -78l-6 8M-24 -98l-4 9" stroke="#fbf1e2" strokeWidth={4} strokeLinecap="round" />
      </g>
      {/* tebukan hiasan pada badan */}
      <g fill="#fbf1e2">
        {times(3, (i) => <g key={i} transform={`translate(${-124 + i * 48} 44)`}>{times(6, (k) => <path key={k} transform={`rotate(${k * 60})`} d="M0 -4C6 -9 5 -17 0 -21C-5 -17 -6 -9 0 -4Z" />)}</g>)}
        {times(7, (i) => <path key={i} d={`M${-150 + i * 26} 84q8 -10 18 -2q-10 2 -18 2z`} />)}
        <path d="M34 -30q10 -14 24 -10q-8 12 -24 10zM30 -6q12 -12 28 -6q-12 10 -28 6zM22 18q12 -10 26 -4q-12 10 -26 4z" />
        <path d="M-146 110v30l5 0v-30zM-12 116v30l5 0v-30zM22 116v30l5 0v-30z" />
      </g>
    </g>
  );
};
const Half: React.FC<{t: number}> = ({t}) => (
  <g>
    <g transform="translate(-150 78) scale(0.82)"><Goat t={t} /></g>
    <path d="M-330 214C-240 196 -120 206 0 206V236C-120 240 -230 236 -330 214Z" fill={RED} />
    {times(6, (i) => <path key={i} transform={`translate(${-262 + i * 44} 212) rotate(${f1(-16 + i * 5 + 5 * wave(t, 2, i * 0.13))})`} d="M-5 0C-10 -20 -2 -34 0 -46C4 -34 10 -20 5 0Z" fill={RED} />)}
    <path d="M-10 210C-12 130 -12 40 -7 -180H0V210Z" fill={RED} />
    {[[-40, -30, 1], [-96, -10, 1.1], [-150, 6, 1.1], [-206, 30, 1], [-86, 34, 0.9]].map(([a, dy, s], i) => (
      <g key={i} transform={`translate(-4 ${-168 + (i % 5) * 6}) rotate(${f1(a * 0.55 + 14 + 2.5 * wave(t, 1, i * 0.17))}) scale(${s * 0.84})`}><path d={`M0 0C-30 -50 -26 -110 0 ${-168 + dy * 0.2}C26 -110 30 -50 0 0Z`} fill={RED} /><path d="M0 -20V-138" stroke="#fbf1e2" strokeWidth={4} />{times(5, (k) => <path key={k} d={`M0 ${-36 - k * 20}l-11 -12M0 ${-36 - k * 20}l11 -12`} stroke="#fbf1e2" strokeWidth={3.4} strokeLinecap="round" />)}</g>
    ))}
  </g>
);
export const K408JianzhiGoats: React.FC = () => {
  const t = useT(), r = mulberry32(2), N = 20;
  const art = (
    <g>
      <g transform={`rotate(${f1((t * 360) / N)})`}>
        {times(N, (i) => { const k = 1 + 0.14 * wave(t, 2, (i % 2) * 0.5), q = 0.5 + 0.5 * wave(t, 2, (i % 2) * 0.5); return <g key={i} transform={`rotate(${(i * 360) / N}) translate(0 -352) scale(${f1(k * 100) / 100} ${f1(k * 100) / 100})`}><path d="M-52 16C-66 -34 -28 -62 0 -104C28 -62 66 -34 52 16Z" fill={RED} /><path d={`M0 -76C${f1(-8 - q * 12)} -48 -20 -30 0 -8C20 -30 ${f1(8 + q * 12)} -48 0 -76Z`} fill="#fbf1e2" /><circle cx={-32} cy={-14} r={6} fill="#fbf1e2" /><circle cx={32} cy={-14} r={6} fill="#fbf1e2" /></g>; })}
      </g>
      <circle r={352} fill="none" stroke={RED} strokeWidth={26} /><circle r={352} fill="none" stroke="#fbf1e2" strokeWidth={6} strokeDasharray={`${f1((2 * Math.PI * 352) / 80)} ${f1((2 * Math.PI * 352) / 80)}`} strokeDashoffset={f1(-t * 4 * (2 * Math.PI * 352) / 40)} />
      <Half t={t} /><g transform="scale(-1 1)"><Half t={t} /></g>
    </g>
  );
  return (
    <Svg bg="#fbf1e2">
      <defs><Lg id="pp" x2={1} s={[[0, '#fffaf0'], [1, '#f1e0c4']]} /><Rg id="sd" s={[[0, '#6b2a12', 0.22], [0.8, '#6b2a12', 0.12], [1, '#6b2a12', 0]]} /></defs>
      <rect width={W} height={H} fill="url(#pp)" />
      <path d={times(240, () => { const x = r() * W, y = r() * H, a = r() * 6.3; return `M${f1(x)} ${f1(y)}l${f1(20 * Math.cos(a))} ${f1(20 * Math.sin(a))}`; }).join('')} stroke="#d9c19a" strokeOpacity={0.5} strokeWidth={1.4} />
      <ellipse cx={636} cy={566} rx={500} ry={490} fill="url(#sd)" />
      <g transform="translate(620 540) scale(1.06)">{art}</g>
      <g transform="translate(1810 960)" fill={RED}><path d="M-46 -46h92v92h-92z" /><path d="M0 -30C14 -14 30 -14 30 0C30 14 14 14 0 30C-14 14 -30 14 -30 0C-30 -14 -14 -14 0 -30Z" fill="#fbf1e2" /></g>
      <Vig c="#7a4a1e" o={0.2} />
    </Svg>
  );
};
