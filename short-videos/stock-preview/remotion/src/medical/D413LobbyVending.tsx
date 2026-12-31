import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

/** Mesin minuman panas di lobi hospital: cawan jatuh, air mengalir dan penuh, pintu kecil tutup. Grafik rata tebal. */
const S = (a: number, b: number, t: number) => { const u = Math.min(1, Math.max(0, (t - a) / (b - a))); return u * u * (3 - 2 * u); };
const N = '#1f2a4d', Y = '#ffc52e', G = '#dfe3ea';
export const D413LobbyVending: React.FC = () => {
  const t = (useT() + 0.44) % 1, drop = S(0.06, 0.13, t), sq = pulse(t, 0.135, 0.012) * 0.12, pour = S(0.19, 0.22, t) * (1 - S(0.6, 0.63, t)), lvl = S(0.2, 0.62, t), shut = S(0.86, 0.92, t) * (1 - S(0.975, 0.999, t)) , cupOn = t > 0.05 && t < 0.945, st = S(0.4, 0.6, t) * (1 - S(0.82, 0.9, t)), sel = Math.floor(t * 12) % 6;
  return (
    <AbsoluteFill style={{background: Y}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><clipPath id="nk"><rect x={468} y={556} width={324} height={286} rx={20} /></clipPath><clipPath id="cup"><path d="M-62 -128H62L46 0H-46Z" /></clipPath></defs>
      <path d="M0 0H1180L900 1080H0Z" fill="#ffd35c" />
      <rect y={930} width={W} height={150} fill={N} /><rect y={930} width={W} height={16} fill="#fff" />
      {/* bayang tebal */}
      <path d="M940 160L1120 340V930H940Z" fill="#e8a414" />
      <rect x={320} y={130} width={620} height={810} rx={34} fill={N} /><rect x={344} y={154} width={572} height={762} rx={20} fill="#fff" /><rect x={820} y={154} width={96} height={762} fill={G} /><path d="M896 154H896Q916 154 916 174V896Q916 916 896 916H870V154Z" fill="#c3cad8" />
      <rect x={344} y={154} width={572} height={120} rx={20} fill={N} /><rect x={344} y={240} width={572} height={40} fill={N} />
      <g transform="translate(424 212)"><rect x={-44} y={-44} width={88} height={88} rx={18} fill="#14a06f" /><path d="M-10 -28H10V-10H28V10H10V28H-10V10H-28V-10H-10Z" fill="#fff" /></g>
      {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={530 + i * 58} cy={212} r={13 + 5 * pulse(t * 3 % 1, i / 6, 0.12)} fill={i % 2 ? Y : '#ff6f4e'} opacity={0.35 + 0.65 * pulse(t * 3 % 1, i / 6, 0.15)} />)}
      {/* butang ikon */}
      {[0, 1, 2, 3, 4, 5].map((i) => { const x = 440 + (i % 3) * 142, y = 350 + Math.floor(i / 3) * 112, on = i === 1 && t > 0.02 && t < 0.9; return <g key={i} transform={`translate(${x} ${y}) scale(${i === 1 ? 1 - 0.1 * pulse(t, 0.03, 0.014) : 1})`}><rect x={-66} y={-44} width={132} height={94} rx={20} fill="#c3cad8" /><rect x={-66} y={-48} width={132} height={90} rx={20} fill={on ? '#14a06f' : i % 2 ? '#eef1f6' : '#eef1f6'} stroke={N} strokeWidth={7} />
        <g fill="none" stroke={on ? '#fff' : N} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round">{i % 3 === 2 ? <path d="M-2 -26C-24 0 -20 20 0 20C20 20 24 0 2 -26" /> : <><path d="M-28 -8H18V4C18 20 8 24 -5 24C-18 24 -28 18 -28 4Z" /><path d="M18 -4C34 -6 34 14 16 12" /></>}{i % 3 !== 2 && <path d={i % 3 ? 'M-14 -20V-30M2 -20V-30' : 'M-6 -20V-30'} />}</g>{sel === i && !on && <circle cx={48} cy={-32} r={7} fill="#ff6f4e" />}</g>; })}
      {/* ruang cawan */}
      <rect x={456} y={544} width={348} height={310} rx={28} fill={N} /><g clipPath="url(#nk)"><rect x={468} y={556} width={324} height={286} fill="#3a4a7d" /><rect x={468} y={556} width={324} height={60} fill="#2b3862" /><path d="M560 600H700L760 842H500Z" fill="#5468a6" opacity={0.6 + 0.12 * wave(t, 3)} />
        <rect x={596} y={556} width={68} height={46} rx={8} fill={G} /><rect x={612} y={596} width={36} height={18} rx={5} fill="#9aa5bd" />
        <rect x={468} y={806} width={324} height={40} fill={G} />{Array.from({length: 11}, (_, i) => <rect key={i} x={482 + i * 28} y={814} width={16} height={8} rx={4} fill="#7f8bab" />)}
        {pour > 0.01 && <g><path d={`M${630 - 9 * pour} 612L${630 - 7 * pour + wave(t, 14) * 1.5} ${796 - lvl * 88}H${630 + 7 * pour + wave(t, 11) * 1.5}L${630 + 9 * pour} 612Z`} fill="#8a4a24" /></g>}
        {cupOn && <g transform={`translate(630 ${806 - (1 - drop) * 300}) scale(${1 + sq} ${1 - sq})`}><path d="M-62 -128H62L46 0H-46Z" fill="#fff" /><g clipPath="url(#cup)"><path d={`M-80 ${-12 - lvl * 96}Q-40 ${-12 - lvl * 96 + wave(t, 9) * 5 * pour} 0 ${-12 - lvl * 96}T80 ${-12 - lvl * 96}V10H-80Z`} fill="#c98a54" opacity={0.55} /><path d="M20 -130H70V4H34Z" fill="#c3cad8" opacity={0.7} /></g><path d="M-55 -84H55L50 -36H-50Z" fill="#ff6f4e" /><path transform="translate(0 -58)" d="M0 17C-26 -4 -14 -24 0 -10C14 -24 26 -4 0 17Z" fill="#fff" /><rect x={-68} y={-136} width={136} height={14} rx={7} fill={G} /></g>}
        {[0, 1, 2].map((i) => { const u = (t * 6 + i / 3) % 1; return <path key={i} d={`M${590 + i * 40} ${664 - u * 50}q-14 -14 0 -28t0 -28`} stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" opacity={st * 0.8 * Math.sin(Math.PI * u)} />; })}
        <rect x={468} y={842 - shut * 286} width={324} height={290} fill="#eef1f6" /><rect x={580} y={858 - shut * 286} width={100} height={18} rx={9} fill={N} opacity={shut} />
      </g>
      <rect x={830} y={340} width={56} height={90} rx={12} fill={N} /><rect x={840} y={352} width={36} height={30} rx={5} fill="#14a06f" opacity={0.5 + 0.5 * wave(t, 6)} /><rect x={846} y={398} width={24} height={8} rx={4} fill="#fff" /><rect x={836} y={470} width={44} height={10} rx={5} fill={N} />
      <rect x={380} y={940} width={70} height={26} rx={6} fill="#141c36" /><rect x={810} y={940} width={70} height={26} rx={6} fill="#141c36" />
      {/* meja bulat & pasu */}
      <g transform="translate(1100 940)"><path d="M-10 0H10V-196H-10Z" fill="#fff" /><rect x={-60} y={-8} width={120} height={16} rx={8} fill="#fff" /><rect x={-150} y={-214} width={300} height={24} rx={12} fill="#fff" /><rect x={-150} y={-202} width={300} height={12} rx={6} fill={G} />
        <path d="M-34 -270H34L24 -214H-24Z" fill="#ff6f4e" />{[-46, -20, 8, 34].map((a, i) => <path key={i} transform={`translate(0 -268) rotate(${a + wave(t, 2, i * 0.2) * 4})`} d="M0 0C-26 -30 -22 -84 0 -110C22 -84 26 -30 0 0Z" fill={i % 2 ? '#14a06f' : '#0f7f59'} />)}</g>
      <g transform="translate(170 940)"><rect x={-90} y={-150} width={180} height={150} rx={24} fill="#ff6f4e" /><rect x={-90} y={-150} width={180} height={52} rx={24} fill="#ff8d70" /><rect x={-104} y={-260} width={36} height={260} rx={18} fill="#e2532f" /></g>
    </svg></AbsoluteFill>
  );
};
