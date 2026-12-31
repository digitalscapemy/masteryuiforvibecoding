import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Linocut: zebra berjalur kod palang; jalur mengalir satu ulangan setiap loop, ekor, telinga dan surai bergerak. */
const INK = '#1a1512', CR = '#f6ead2', OR = '#e2702a', r0 = mulberry32(91);
const PER = 420, BAR = (() => { const o: [number, number][] = []; let x = 0; while (x < PER - 8) { const w = [7, 12, 20, 30][Math.floor(r0() * 4)], g = [8, 12, 18][Math.floor(r0() * 3)]; if (x + w > PER - 6) break; o.push([x, w]); x += w + g; } return o; })();
const BODY = 'M870 470C900 420 980 402 1080 408C1200 414 1330 398 1430 418C1510 432 1560 490 1558 566C1556 650 1510 700 1440 706C1330 716 1200 742 1090 726C980 716 900 690 872 610C858 560 856 506 870 470Z';
const NECK = 'M1000 440C930 420 852 350 796 262L716 316C726 420 790 560 886 640C940 640 1010 520 1000 440Z';
const HEAD = 'M808 262C780 214 720 206 680 236C628 280 566 350 536 396C520 424 536 452 566 456C600 460 640 440 676 418C724 400 776 372 800 330C816 304 818 282 808 262Z';
const GR = Array.from({length: 110}, (_, i) => ({x: (i / 110) * 1960 - 20, h: 30 + r0() * 86, l: (r0() - 0.5) * 40, p: r0()}));
export const Y492BarcodeZebra: React.FC = () => {
  const t = useT(), nod = 2.6 * wave(t, 1), off = PER * t;
  const bars = (x0: number, x1: number, y0: number, y1: number, sk: number) => { const o: React.ReactNode[] = []; for (let k = Math.floor(x0 / PER) - 2; k * PER < x1 + PER; k++) BAR.forEach(([x, w], i) => { const X = k * PER + x + off; if (X > x0 - 160 && X < x1 + 160) o.push(<path key={`${k}${i}`} d={`M${X} ${y0}L${X + sk} ${y1}H${X + sk + w}L${X + w} ${y0}Z`} />); }); return o; };
  const leg = (x: number, y: number, a: number, far: boolean) => <g transform={`translate(${x} ${y}) rotate(${a})`}><path d="M-46 -40C-50 60 -28 120 -24 190L-30 330H22L20 190C32 120 52 50 48 -40Z" fill={CR} stroke={INK} strokeWidth={9} strokeLinejoin="round" /><g fill={INK}>{[30, 66, 100, 134, 164, 194, 222, 250, 276].map((q, i) => <path key={q} d={`M${-34 + i * 1.4} ${q}Q-4 ${q + 10} ${34 - i * 1.6} ${q - 2}L${34 - i * 1.6} ${q + [12, 7, 16, 8, 12, 6, 14, 8, 10][i]}Q-4 ${q + 24} ${-34 + i * 1.4} ${q + [12, 7, 16, 8, 12, 6, 14, 8, 10][i]}Z`} />)}</g><path d="M-32 300H24L32 342H-42Z" fill={INK} />{far && <path d="M-46 -40C-50 60 -28 120 -24 190L-30 330H22L20 190C32 120 52 50 48 -40Z" fill={INK} opacity={0.28} />}</g>;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: OR}}>
      <defs><clipPath id="b"><path d={BODY} /></clipPath><clipPath id="n"><path d={NECK} /></clipPath><clipPath id="h"><path d={HEAD} /></clipPath></defs>
      <rect width={W} height={H} fill="#ee8a3a" /><circle cx={1250} cy={430} r={390} fill={CR} />{Array.from({length: 26}, (_, i) => { const y = 64 + i * 28, w = Math.sqrt(Math.max(0, 390 * 390 - (y - 430) ** 2)) - 26; return w > 20 && <path key={i} d={`M${1250 - w} ${y}H${1250 + w}`} stroke="#f4b45e" strokeWidth={4 + (i / 26) * 9} strokeDasharray={`${90 + (i * 53) % 120} ${14 + (i * 7) % 16}`} />; })}
      {Array.from({length: 11}, (_, i) => <path key={i} d={`M${-60 + ((i * 337) % 1900)} ${70 + i * 62}q90 -12 180 0`} stroke="#c9541a" strokeWidth={7} strokeLinecap="round" fill="none" opacity={0.75} transform={`translate(${24 * wave(t, 1, i * 0.13)} 0)`} />)}
      {/* bukit dan akasia */}
      <path d="M0 800C300 730 640 790 960 770S1600 730 1920 780V1080H0Z" fill="#b5461a" /><g transform={`translate(250 780)`}><path d="M-13 0C-6 -120 -30 -180 -80 -240M0 0C6 -130 20 -200 90 -256M-4 -120L20 -262" stroke={INK} strokeWidth={22} fill="none" strokeLinecap="round" /><g transform={`translate(${5 * wave(t, 1)} 0)`}><path d="M-250 -250C-230 -320 -130 -330 -90 -312C-40 -360 90 -354 120 -316C190 -336 270 -300 276 -250C180 -226 -150 -226 -250 -250Z" fill={INK} />{Array.from({length: 9}, (_, i) => <path key={i} d={`M${-200 + i * 50} ${-262 - (i % 3) * 14}q20 -16 40 0`} stroke="#ee8a3a" strokeWidth={5} fill="none" />)}</g></g>
      <path d="M0 880C400 840 900 900 1300 868S1760 850 1920 872V1080H0Z" fill={INK} />{Array.from({length: 7}, (_, i) => <path key={i} d={`M0 ${912 + i * 25}H1920`} stroke={OR} strokeWidth={6 - i * 0.5} strokeDasharray={`${70 + i * 34} ${40 + i * 13}`} strokeDashoffset={i * 61} opacity={0.75} />)}
      {/* kaki jauh, ekor */}
      {leg(1000, 620, 5, true)}{leg(1390, 610, -6, true)}{leg(936, 640, -3, false)}{leg(1470, 620, 4, false)}
      <g transform={`rotate(${12 * wave(t, 2)} 1544 480)`}><path d="M1534 466C1610 500 1632 590 1618 690" stroke={INK} strokeWidth={26} fill="none" strokeLinecap="round" /><path d="M1534 466C1610 500 1632 590 1618 690" stroke={CR} strokeWidth={11} strokeDasharray="13 12" fill="none" /><path d="M1600 672C1576 740 1586 800 1612 836C1650 800 1658 730 1638 676Z" fill={INK} /></g>
      {/* badan */}
      <path d={BODY} fill={CR} stroke={INK} strokeWidth={13} strokeLinejoin="round" /><g clipPath="url(#b)" fill={INK}>{bars(840, 1580, 390, 750, -26)}</g><path d={BODY} fill="none" stroke={INK} strokeWidth={13} strokeLinejoin="round" />
      <path d="M886 600C930 664 980 690 1040 700" stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" />
      <g transform={`rotate(${nod} 960 540)`}>
        {/* surai */}
        {Array.from({length: 17}, (_, i) => { const u = i / 16, x = 800 + 200 * u - 6, y = 262 + 178 * u ** 0.92, s = 9 * wave(t, 2, -u * 0.6); return <path key={i} d={`M${x - 20} ${y + 16}L${x + 34 + s} ${y - 66 - 14 * Math.sin(Math.PI * u)}L${x + 24} ${y + 24}Z`} fill={i % 2 ? CR : INK} stroke={INK} strokeWidth={6} strokeLinejoin="round" />; })}
        <path d={NECK} fill={CR} stroke={INK} strokeWidth={13} strokeLinejoin="round" /><g clipPath="url(#n)" fill={INK}><g transform="rotate(-38 860 450)">{bars(560, 1160, 180, 760, 0)}</g></g><path d={NECK} fill="none" stroke={INK} strokeWidth={13} strokeLinejoin="round" />
        {/* telinga */}
        {[[752, 216, -16, 0], [806, 236, 20, 0.3]].map(([x, y, a, p], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + 9 * Math.max(0, wave(t, 3, p)) ** 3})`}><path d="M-22 12C-34 -40 -14 -84 4 -94C26 -70 32 -20 22 14Z" fill={CR} stroke={INK} strokeWidth={10} strokeLinejoin="round" /><path d="M-6 0C-12 -34 -4 -56 4 -66C12 -44 12 -20 8 2Z" fill={INK} /></g>)}
        <path d={HEAD} fill={CR} stroke={INK} strokeWidth={13} strokeLinejoin="round" /><g clipPath="url(#h)" fill={INK}>{[[762, 210, 12], [736, 206, 20], [704, 214, 9], [680, 226, 17], [654, 244, 8], [634, 262, 14]].map(([x, y, w], i) => <path key={i} d={`M${x} ${y - 20}C${x + 10} ${y + 40} ${x + 6} ${y + 90} ${x + 26} ${y + 170 - i * 10}L${x + 26 + w} ${y + 168 - i * 10}C${x + 8 + w} ${y + 90} ${x + 12 + w} ${y + 40} ${x + w} ${y - 20}Z`} />)}<path d="M600 340C560 380 520 410 520 470L620 470C626 430 620 380 600 340Z" /></g>
        <path d="M694 300C708 284 736 284 748 300C736 316 708 318 694 300Z" fill={CR} stroke={INK} strokeWidth={7} /><circle cx={720} cy={300} r={11 * (Math.abs(((t * 2) % 1) - 0.62) < 0.02 ? 0.2 : 1)} fill={INK} /><ellipse cx={566} cy={406} rx={9} ry={6} fill={CR} transform="rotate(-40 566 406)" /><path d="M548 440C580 440 610 430 632 416" stroke={CR} strokeWidth={6} fill="none" strokeLinecap="round" /></g>
      {GR.map((g, i) => { const s = g.l + 9 * wave(t, 2, g.p); return <path key={i} d={`M${g.x - 7} 1084L${g.x + s} ${1040 - g.h}L${g.x + 9} 1084Z`} fill={i % 4 ? INK : OR} stroke={OR} strokeWidth={2} />; })}
    </svg>
  );
};
