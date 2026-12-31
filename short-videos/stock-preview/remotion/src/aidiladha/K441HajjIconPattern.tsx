import React from 'react';
import {f1, H, Lg, Rg, Svg, times, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Corak ikon garis bekal haji hanyut dalam orbit perlahan; cakera tengah kosong untuk teks. */
const A = '#0e8f8a', B = '#f0a63a';
const IC: React.ReactNode[] = [
  <g key="case"><path d="M-46 -26H46Q54 -26 54 -18V38Q54 46 46 46H-46Q-54 46 -54 38V-18Q-54 -26 -46 -26ZM-18 -26V-40Q-18 -48 -10 -48H10Q18 -48 18 -40V-26M-30 -26V46M30 -26V46" /><path d="M-38 46V54M38 46V54" /><path d="M-12 10H12" stroke={B} /></g>,
  <g key="sandal"><path d="M-30 48C-46 48 -46 10 -42 -14C-38 -44 -10 -44 -8 -14C-6 10 -12 48 -30 48ZM30 48C46 48 46 10 42 -14C38 -44 10 -44 8 -14C6 10 12 48 30 48Z" /><path d="M-41 -4C-34 -20 -18 -20 -8 -4M41 -4C34 -20 18 -20 8 -4M-26 -28V-16M26 -28V-16" stroke={B} /></g>,
  <g key="bottle"><path d="M-12 -54H12V-42H-12ZM-12 -42C-14 -30 -26 -26 -26 -10V42Q-26 52 -16 52H16Q26 52 26 42V-10C26 -26 14 -30 12 -42" /><path d="M-26 8Q-13 0 0 8T26 8M-14 24h.1M10 32h.1M-2 18h.1" stroke={B} /></g>,
  <g key="umbrella"><path d="M-56 4C-54 -34 -28 -50 0 -50S54 -34 56 4Q42 -8 28 4Q14 -8 0 4Q-14 -8 -28 4Q-42 -8 -56 4ZM0 -50V-60M0 4V40Q0 54 -12 54T-22 42" /><path d="M-28 4C-26 -26 -12 -44 0 -50C12 -44 26 -26 28 4" stroke={B} /></g>,
  <g key="tent"><path d="M0 -46L58 44H-58ZM0 -46V-58M0 44L-18 44L0 -4L18 44Z" /><path d="M0 -58L22 -52L0 -46" stroke={B} /><path d="M-66 44H66" /></g>,
  <g key="towel"><path d="M-46 -34H36Q50 -34 50 -20T36 -6H-46ZM-46 -6H36Q50 -6 50 8T36 22H-46ZM-46 22H36Q50 22 50 36T36 50H-46Z" /><path d="M-30 -34V-6M-22 -34V-6M-30 22V50M-22 22V50" stroke={B} /></g>,
  <g key="compass"><circle r={48} /><path d="M0 -40V-32M0 40V32M-40 0H-32M40 0H32" /><path d="M20 -20L8 8L-20 20L-8 -8Z" stroke={B} /></g>,
  <g key="hat"><path d="M-60 20C-40 34 40 34 60 20C44 6 32 6 28 6C28 -30 14 -40 0 -40S-28 -30 -28 6C-32 6 -44 6 -60 20Z" /><path d="M-28 2Q0 14 28 2" stroke={B} /></g>,
  <g key="bag"><path d="M-40 -20H40L46 46Q46 52 40 52H-40Q-46 52 -46 46ZM-22 -20C-22 -56 22 -56 22 -20" /><path d="M-16 14L0 -2L16 14L0 30Z" stroke={B} /></g>,
];
const SX = 220, SY = 190;
export const K441HajjIconPattern: React.FC = () => {
  const t = useT();
  return (
    <Svg bg="#e9f6f3">
      <defs><Lg id="bg" x2={1} s={[[0, '#f8fdfb'], [1, '#cfe9e4']]} /><Rg id="ds" s={[[0, '#ffffff'], [0.82, '#ffffff'], [1, '#f3faf8']]} /><Rg id="sh" s={[[0.8, '#0a4a48', 0.28], [1, '#0a4a48', 0]]} /></defs>
      <rect width={W} height={H} fill="url(#bg)" />
      <g fill="none" stroke={A} strokeWidth={5.4} strokeLinecap="round" strokeLinejoin="round">
        {times(9 * 12, (n) => {
          const i = n % 12, j = Math.floor(n / 12), k = (i * 2 + j * 5) % 9, X = i * SX + (j % 2 ? SX / 2 : 0) - 200, Y = j * SY + 20;
          const dx = 34 * wave(t, 1, 0), dy = 34 * wave(t, 1, 0.25), s = 0.82 + 0.1 * Math.max(0, wave(t, 1, -(i * 0.09 + j * 0.12)));
          return <g key={n} transform={`translate(${f1(X + dx)} ${f1(Y + dy)}) rotate(${f1(-10 + 10 * wave(t, 1, -(i * 0.09 + j * 0.12)) + ((n * 7) % 5) * 5)}) scale(${f1(s * 100) / 100})`}>{IC[k]}</g>;
        })}
      </g>
      {times(9 * 12, (n) => { const i = n % 12, j = Math.floor(n / 12); return <circle key={n} cx={f1(i * SX - 90 + (j % 2 ? SX / 2 : 0) + 34 * wave(t, 1))} cy={f1(j * SY + 20 + 34 * wave(t, 1, 0.25))} r={f1(5 + 2.4 * wave(t, 2, i * 0.11 + j * 0.07))} fill={n % 2 ? B : A} />; })}
      <circle cx={960} cy={554} r={430} fill="url(#sh)" /><circle cx={960} cy={540} r={356} fill="url(#ds)" /><circle cx={960} cy={540} r={336} fill="none" stroke={A} strokeWidth={5} /><circle cx={960} cy={540} r={320} fill="none" stroke={B} strokeWidth={5} strokeDasharray={`2 ${(Math.PI * 640) / 90 - 2}`} strokeLinecap="round" strokeDashoffset={(-t * 6 * Math.PI * 640) / 90} />
      <Vig c="#0a4a48" o={0.2} />
    </Svg>
  );
};
