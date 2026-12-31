import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Scratchboard: landak ternak di hadapan bulan, ombak bergerak melalui ratusan duri berjalur, kepala mengunyah ubi. */
const r = mulberry32(731);
const BX = 1240, BY = 720;
/** punggung: u 0 (tengkuk, kiri) → 1 (ekor, kanan); v 0 (atas) → 1 (rusuk) */
const Q = Array.from({length: 430}, () => ({u: r(), v: r(), j: r() - 0.5, l: r(), w: r(), ph: r() * 0.06})).map((q) => {
  const a = Math.PI * (1.06 + q.u * 0.98), k = 1 - q.v * 0.62;
  return {...q, x: BX + Math.cos(a) * 330 * k + 20 * q.v, y: BY + Math.sin(a) * 205 * k + q.v * 60, base: -128 + q.u * 118 + q.j * 20 + q.v * 26, len: (150 + 190 * Math.sin(Math.PI * Math.min(1, 0.16 + q.u * 0.9))) * (0.75 + q.l * 0.4) * (1 - q.v * 0.3)};
}).sort((a, b) => b.v * -1 + a.v || a.y - b.y);
const taper = (l: number, w: number, a: number, b: number) => { const h = (s: number) => w * Math.min(1, s * 6 + 0.45) * (1 - s) ** 0.6; return `M${l * a} ${-h(a)}L${l * (a + b) / 2} ${-h((a + b) / 2)}L${l * b} ${-h(b)}L${l * b} ${h(b)}L${l * (a + b) / 2} ${h((a + b) / 2)}L${l * a} ${h(a)}Z`; };
const FUR = Array.from({length: 330}, () => ({a: r() * TAU, q: Math.sqrt(r()), l: 14 + r() * 20, c: r()}));
const BELLY = Array.from({length: 260}, () => ({x: r(), y: r(), l: 18 + r() * 26, c: r()}));
const GRASS = Array.from({length: 150}, (_, i) => ({x: (i + r()) * (W / 150), h: 50 + r() * 150, l: r() * 50 - 25, w: 3 + r() * 5, c: r(), ph: r() * 0.15}));
const STAR = Array.from({length: 120}, () => ({x: r() * W, y: r() * 720, s: 1.5 + r() * 3.4, k: 1 + Math.floor(r() * 3), ph: r()}));
const MX = 1330, MY = 440, MR = 370;

export const F073PorcupineQuills: React.FC = () => {
  const t = useT(), breathe = wave(t, 3) * 5, chew = wave(t, 14), nod = wave(t, 2, 0.1) * 3.4, blink = Math.max(0, wave(t, 2, 0.3)) ** 50, nose = wave(t, 10, 0.2) * 3;
  const crest = [...Array(26)].map((_, i) => i / 25);
  return (
    <AbsoluteFill style={{background: '#0c0d14'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="mg" cx="0.42" cy="0.4" r="0.66"><stop offset="0" stopColor="#ffd98a" /><stop offset="0.6" stopColor="#f5a53c" /><stop offset="1" stopColor="#d8661f" /></radialGradient>
          <radialGradient id="ha" gradientUnits="userSpaceOnUse" cx={MX} cy={MY} r="900"><stop offset="0.38" stopColor="#f08a35" stopOpacity="0.42" /><stop offset="1" stopColor="#f08a35" stopOpacity="0" /></radialGradient>
          <clipPath id="mc"><circle cx={MX} cy={MY} r={MR} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="#0c0d14" /><rect width={W} height={H} fill="url(#ha)" />
        {STAR.map((s, i) => { const o = 0.35 + 0.6 * Math.max(0, wave(t, s.k, s.ph)); return <path key={i} d={`M${s.x - s.s * 2.4} ${s.y}H${s.x + s.s * 2.4}M${s.x} ${s.y - s.s * 2.4}V${s.y + s.s * 2.4}`} stroke="#f3ead6" strokeWidth={s.s * 0.6} strokeLinecap="round" opacity={o} />; })}
        <circle cx={MX} cy={MY} r={MR} fill="url(#mg)" />
        <g clipPath="url(#mc)">{Array.from({length: 38}, (_, i) => { const y = MY - MR + i * 20; return <path key={i} d={`M${MX - MR} ${y}` + Array.from({length: 10}, (_, j) => `Q${MX - MR + j * 74 + 37} ${y + (j % 2 ? 9 : -9) * wave(t, 1, i / 38)} ${MX - MR + (j + 1) * 74} ${y}`).join('')} stroke="#a8430f" strokeWidth={1.6 + 3.4 * (i / 38)} fill="none" opacity={0.42} />; })}
          {[[-120, -150, 62], [90, -210, 40], [170, -60, 74], [-230, 20, 46]].map(([x, y, q], i) => <ellipse key={i} cx={MX + x} cy={MY + y} rx={q} ry={q * 0.86} fill="#c9651f" opacity={0.36} />)}</g>
        {/* bukit bergaris ukir */}
        {[0, 1].map((k) => <g key={k}><path d={k ? `M0 900Q420 800 900 880T${W} 850V${H}H0Z` : `M0 850Q360 730 760 830T1400 800T${W} 760V${H}H0Z`} fill={k ? '#0a0b11' : '#141621'} />{Array.from({length: 9}, (_, i) => <path key={i} transform={`translate(0 ${10 + i * (12 + i * 1.4)})`} d={k ? `M0 900Q420 800 900 880T${W} 850` : `M0 850Q360 730 760 830T1400 800T${W} 760`} fill="none" stroke={k ? '#f3ead6' : '#8d8fa6'} strokeWidth={2} strokeDasharray={`${50 + i * 17} ${16 + i * 9} ${14 + i * 4} ${20 + i * 7}`} strokeDashoffset={i * 71} opacity={0.4 - i * 0.035} />)}</g>)}
        <ellipse cx={1180} cy={968} rx={470} ry={30} fill="#000" opacity={0.7} />
        {/* kaki */}
        {[[1080, 0], [1400, 0], [1010, 1], [1330, 1]].map(([x, n], i) => <g key={i}><path d={`M${x - 40} 860Q${x - 36} 930 ${x - 62} 962H${x + 34}Q${x + 44} 910 ${x + 46} 850Z`} fill={n ? '#1b1a20' : '#0e0e13'} stroke="#f3ead6" strokeWidth={n ? 3 : 1.6} strokeOpacity={n ? 0.8 : 0.4} />{[0, 1, 2, 3].map((j) => <path key={j} d={`M${x - 56 + j * 20} 960q-14 2 -18 11`} stroke="#f3ead6" strokeWidth={5} strokeLinecap="round" opacity={n ? 0.95 : 0.4} />)}</g>)}
        <g transform={`translate(0 ${-breathe * 0.6})`}>
          <path d={`M910 760C930 560 1090 505 1250 510C1440 515 1575 610 1580 740C1584 850 1500 905 1360 915C1200 925 1000 925 940 860Z`} fill="#121218" />
          {BELLY.map((b, i) => { const x = 960 + b.x * 560, y = 770 + b.y * 128 - Math.abs(b.x - 0.5) * 60; return <path key={i} d={`M${x} ${y}q${b.l * 0.6} ${b.l * 0.24 + breathe * 0.4} ${b.l} ${b.l * 0.6}`} stroke={b.c > 0.82 ? '#f5a53c' : '#f3ead6'} strokeWidth={2.4} fill="none" strokeLinecap="round" opacity={0.25 + b.c * 0.5} />; })}
          {Q.map((q, i) => {
            const ripple = wave(t, 2, -q.u * 0.95 + q.ph), a = q.base + ripple * 15 * (0.5 + 0.5 * (1 - q.v)) + wave(t, 12, q.w) * 0.9, l = q.len * (1 + ripple * 0.05), w = 6.4 + q.w * 3.6;
            return <g key={i} transform={`translate(${q.x.toFixed(1)} ${q.y.toFixed(1)}) rotate(${a.toFixed(2)})`}><path d={taper(l, w, 0, 1)} fill={q.l > 0.86 ? '#ffd08a' : '#f6eeda'} stroke="#0c0d14" strokeWidth={1.3} /><path d={taper(l, w, 0.2, 0.36)} fill="#17151b" /><path d={taper(l, w, 0.56, 0.72)} fill="#17151b" /></g>;
          })}
        </g>
        {/* kepala */}
        <g transform={`translate(${nod * 1.5} ${-breathe * 0.4}) rotate(${nod} 960 760)`}>
          <path d="M1000 640C930 606 850 640 806 706C770 744 716 764 700 800C690 836 722 862 770 866C850 884 960 900 1020 850C1066 800 1060 680 1000 640Z" fill="#1a191f" stroke="#f3ead6" strokeWidth={3} strokeOpacity={0.55} />
          <path transform={`translate(0 ${3 + chew * 6})`} d="M742 852C780 884 850 896 900 880L880 850Z" fill="#141318" stroke="#f3ead6" strokeWidth={2.5} strokeOpacity={0.6} />
          {FUR.map((f, i) => { const x = 900 + Math.cos(f.a) * 128 * f.q, y = 762 + Math.sin(f.a) * 92 * f.q + (900 - Math.min(900, 900 + Math.cos(f.a) * 128 * f.q)) * 0.32; return <path key={i} d={`M${x} ${y}q${f.l * 0.5} ${-f.l * 0.32} ${f.l} ${-f.l * 0.1}`} stroke={f.c > 0.86 ? '#f5a53c' : '#f3ead6'} strokeWidth={2.2} fill="none" strokeLinecap="round" opacity={0.25 + f.c * 0.55} />; })}
          {/* jambul lembut */}
          {crest.map((u) => { const a = -100 + u * 62 + wave(t, 2, 0.12 - u * 0.2) * 9; return <path key={u} transform={`translate(${900 + u * 130} ${664 - Math.sin(u * Math.PI) * 26}) rotate(${a})`} d={`M0 0Q${90 + u * 30} -12 ${170 + u * 60} 22`} stroke={Math.round(u * 25) % 3 ? '#f6eeda' : '#b9b2a4'} strokeWidth={4.4} fill="none" strokeLinecap="round" />; })}
          <g transform={`rotate(${wave(t, 3, 0.4) * 6} 958 712)`}><path d="M930 716C918 676 944 650 976 660C1004 674 1000 716 974 738Z" fill="#2a2024" stroke="#f3ead6" strokeWidth={3.4} /><path d="M946 712C940 690 954 674 972 680" stroke="#f5a53c" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.8} /></g>
          <ellipse cx={858} cy={738} rx={21} ry={21 * (1 - blink * 0.92)} fill="#060608" stroke="#f3ead6" strokeWidth={4} /><circle cx={851} cy={730} r={7 * (1 - blink)} fill="#fff" /><circle cx={866} cy={746} r={4 * (1 - blink)} fill="#f5a53c" />
          <path d={`M694 ${806 + nose}C688 ${780 + nose} 712 764 736 772C748 784 744 810 726 822C710 828 698 822 694 ${806 + nose}Z`} fill="#3a2a2c" stroke="#f3ead6" strokeWidth={3} /><path d={`M706 ${800 + nose}q8 -8 16 0`} stroke="#0c0d14" strokeWidth={6} fill="none" strokeLinecap="round" />
          <path d="M728 824Q748 850 800 850" stroke="#f3ead6" strokeWidth={3} fill="none" opacity={0.8} />
          {Array.from({length: 9}, (_, i) => <path key={i} d={`M${752 + (i % 3) * 14} ${806 + Math.floor(i / 3) * 12}Q${690 - i * 3} ${780 + i * 14 + wave(t, 5, i * 0.13) * 9} ${618 + (i % 3) * 12} ${770 + i * 20 + wave(t, 5, i * 0.13) * 15}`} stroke="#f6eeda" strokeWidth={2.6} fill="none" strokeLinecap="round" />)}
        </g>
        {/* ubi kayu yang dikunyah */}
        <g transform={`translate(700 906) rotate(${-16 + chew * 2.2})`}><path d="M-150 26C-120 -16 -30 -34 60 -26C92 -20 96 18 66 26C-20 42 -100 48 -150 26Z" fill="#7a4522" stroke="#f3ead6" strokeWidth={3} /><ellipse cx={68} cy={0} rx={17} ry={25} fill="#fff4dc" stroke="#f5a53c" strokeWidth={4} />{Array.from({length: 11}, (_, i) => <path key={i} d={`M${-118 + i * 15} ${-4 + (i % 3) * 10}q12 -7 24 0`} stroke="#f3c08a" strokeWidth={2.4} fill="none" strokeLinecap="round" />)}</g>
        {/* rumput ukir hadapan */}
        {GRASS.map((g, i) => { const s = g.l + wave(t, 2, -g.x / 1100 + g.ph) * 22, h = g.x > 560 && g.x < 1560 ? g.h * 0.5 : g.h; return <path key={i} d={`M${g.x - g.w} 1090Q${g.x} ${1070 - h * 0.5} ${g.x + s} ${1060 - h}Q${g.x + g.w} ${1070 - h * 0.5} ${g.x + g.w} 1090Z`} fill={g.c > 0.85 ? '#f5a53c' : g.c > 0.4 ? '#efe6d0' : '#6f7086'} />; })}
      </svg>
    </AbsoluteFill>
  );
};
