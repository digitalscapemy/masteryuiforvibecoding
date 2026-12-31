import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kertas putih bertingkat: traktor biru dengan peniup salji membersih laluan ladang; salji melengkung keluar dari corong, salji turun. */
const SH = 'rgba(70,100,150,.22)';
const rnd = mulberry32(286);
const FL = Array.from({length: 110}, () => ({x: rnd(), p: rnd(), k: 1 + Math.floor(rnd() * 2), r: 3 + rnd() * 8, w: 20 + rnd() * 50}));
const JET = Array.from({length: 190}, () => ({p: rnd(), o: rnd() - 0.5, k: 6 + Math.floor(rnd() * 5), r: 5 + rnd() * 17, v: rnd()}));
const L = 1600;
const Lay: React.FC<{t: number; n: number; c: string; d: string; children?: React.ReactNode; o?: number}> = ({t, n, c, d, children}) => { const x = ((t * n) % 1) * L; return <>{[-1, 0, 1].map((k) => <g key={k} transform={`translate(${k * L + x} 0)`}><path d={d} fill={SH} transform="translate(0 -12)" /><path d={d} fill={c} />{children}</g>)}</>; };
const pine = (x: number, y: number, s: number, c: string, c2: string, k = 0) => <g key={`${x}${k}`} transform={`translate(${x} ${y}) scale(${s})`}><rect x={-7} y={-26} width={14} height={30} fill="#9db0cf" />{[0, 1, 2].map((i) => <g key={i}><path d={`M${-62 + i * 13} ${-20 - i * 48}L0 ${-112 - i * 48}L${62 - i * 13} ${-20 - i * 48}Z`} fill={SH} transform="translate(6 7)" /><path d={`M${-62 + i * 13} ${-20 - i * 48}L0 ${-112 - i * 48}L${62 - i * 13} ${-20 - i * 48}Z`} fill={i % 2 ? c2 : c} /></g>)}</g>;

export const F286Snowblower: React.FC = () => {
  const t = useT();
  const jy = wave(t, 11) * 1.8, rot = -t * 360 * 6;
  const wh = (x: number, y: number, r: number, n: number) => <g transform={`translate(${x} ${y})`}><circle r={r + 5} fill={SH} cx={6} cy={8} /><circle r={r} fill="#2b3a5e" /><g transform={`rotate(${rot})`}>{Array.from({length: n}, (_, i) => <path key={i} d={`M-7 ${-r - 7}H7L10 ${-r + 12}H-10Z`} fill="#2b3a5e" transform={`rotate(${(i * 360) / n})`} />)}<circle r={r * 0.58} fill="#f7f9fd" />{[0, 60, 120, 180, 240, 300].map((a) => <circle key={a} cy={-r * 0.38} r={r * 0.09} fill="#b9c8e0" transform={`rotate(${a})`} />)}<circle r={r * 0.2} fill="#e2463f" /></g></g>;
  const CX = 560, CY = 470; // mulut corong
  return (
    <AbsoluteFill style={{background: '#dbe7f6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="k286" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a9c4e6" /><stop offset="1" stopColor="#eef4fb" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#k286)" />
        <circle cx={1480} cy={210} r={104} fill={SH} transform="translate(8 10)" /><circle cx={1480} cy={210} r={104} fill="#fff8ea" /><circle cx={1480} cy={210} r={76} fill="#fffdf6" />
        <Lay t={t} n={1} c="#c5d7ee" d="M0 600C160 520 300 440 470 430C640 430 740 560 900 560C1080 560 1200 460 1340 470C1450 480 1540 560 1600 600V1100H0Z" />
        <Lay t={t} n={1} c="#d9e5f4" d="M0 690C200 640 420 610 640 640C860 670 1000 700 1200 670C1380 640 1500 660 1600 690V1100H0Z">
          {[60, 150, 250, 1010, 1100, 1190, 1290, 1400, 1500].map((x, i) => pine(x, 690 - (i % 3) * 14, 0.62 + (i % 3) * 0.14, '#b4c9e6', '#c9d9ee', i))}
          {/* bangsal merah bersalji */}
          <g transform="translate(640 650)"><path d="M-110 20V-70L0 -140L110 -70V20Z" fill={SH} transform="translate(10 10)" /><path d="M-110 20V-70L0 -140L110 -70V20Z" fill="#e2463f" /><path d="M-138 -58L0 -152L138 -58L124 -34L0 -118L-124 -34Z" fill={SH} transform="translate(3 9)" /><path d="M-138 -58L0 -152L138 -58L124 -34L0 -118L-124 -34Z" fill="#fff" /><rect x={-36} y={-48} width={72} height={68} fill="#fff" /><rect x={-28} y={-40} width={56} height={60} fill="#c23430" /><path d="M-28 -40L28 20M28 -40L-28 20" stroke="#fff" strokeWidth={8} /><rect x={150} y={-150} width={64} height={170} fill="#9fb8dc" /><path d="M144 -146C146 -190 218 -190 220 -146Z" fill="#fff" /></g>
        </Lay>
        <Lay t={t} n={2} c="#ebf1f9" d="M0 790C180 750 360 742 560 768C800 800 1000 740 1220 760C1400 770 1500 790 1600 790V1100H0Z">
          {[120, 430, 900, 1330].map((x, i) => pine(x, 790 - (i % 2) * 14, 1.05 + (i % 2) * 0.25, '#7fa0cf', '#9ab6dc', i))}
          {Array.from({length: 11}, (_, i) => <g key={i} transform={`translate(${520 + i * 34} 776)`}><path d="M-5 0V-54L0 -62L5 -54V0Z" fill="#8d6a4e" /><path d="M-8 -52Q0 -70 8 -52Z" fill="#fff" /></g>)}<path d="M516 752H868M516 736H868" stroke="#8d6a4e" strokeWidth={6} />
        </Lay>
        {/* laluan yang dibersihkan (kanan) + timbunan salji di hadapan peniup (kiri) */}
        <path d="M0 884C300 876 700 884 1000 890C1400 896 1700 888 1920 892V1090H0Z" fill="#c8d6e9" />
        {Array.from({length: 16}, (_, i) => { const x = 660 + (((i * 100 + t * 8 * 100) % 1600)); return x < W + 60 && <path key={i} d={`M${x} 930q26 -7 52 0M${x + 40} 1010q30 -8 60 0`} stroke="#aebfd9" strokeWidth={7} fill="none" strokeLinecap="round" opacity={Math.min(1, (x - 660) / 120)} />; })}
        {/* pancutan salji: dari corong melengkung ke kiri atas lalu jatuh */}
        {JET.map((j, i) => { const q = (t * j.k + j.p) % 1, vx = -430 - j.v * 190, x = CX + vx * q * 1.05, y = CY + (-560 - j.o * 170) * q + 860 * q * q + j.o * 30, r = j.r * (0.5 + q * 1.3) * Math.min(1, q * 10) * Math.min(1, (1 - q) * 5); return y < 900 && <g key={i}><circle cx={x + 5} cy={y + 7} r={r} fill={SH} /><circle cx={x} cy={y} r={r} fill={i % 4 ? '#ffffff' : '#e3ecf8'} /></g>; })}
        {/* traktor menghadap ke kiri */}
        <g transform={`translate(0 ${jy})`}>
          <g transform="translate(9 12)" fill={SH}><path d="M820 760V610L870 590H1040V430H1290L1330 760Z" /><rect x={470} y={690} width={210} height={210} /></g>
          <path d="M650 800H1200V830H650Z" fill="#2b3a5e" />
          <path d="M800 770V630C800 606 820 596 850 594L1050 584V770Z" fill="#2f6fc4" /><path d="M800 640C802 610 822 600 850 598L1050 588V616L830 628Z" fill="#6ea2e4" />{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={850 + i * 32} y={654} width={15} height={64} rx={7} fill="#1f4d8e" />)}<circle cx={812} cy={668} r={17} fill="#fff3c4" />
          <path d="M930 590V470" stroke="#2b3a5e" strokeWidth={17} /><path d="M930 474C930 460 918 456 908 456" stroke="#2b3a5e" strokeWidth={14} fill="none" />
          <path d="M1040 770V430L1070 400H1290L1320 640V770Z" fill="#2f6fc4" /><path d="M1062 610L1076 430H1168V610ZM1186 610V430H1272L1296 610Z" fill="#d5ecfa" /><path d="M1084 590L1096 446H1120L1108 590Z" fill="#fff" opacity={0.8} />
          <path d="M1026 408C1030 372 1310 368 1320 408Z" fill="#fff" /><path d="M1026 408H1320V422H1026Z" fill="#e2463f" /><rect x={1060} y={350} width={38} height={22} rx={8} fill={wave(t, 9) > 0 ? '#ffb13d' : '#d9822a'} />
          <path d="M1120 800C1120 660 1390 640 1410 790L1376 800C1350 700 1180 700 1160 800Z" fill="#e2463f" />
          {/* peniup */}
          <path d="M660 760H820V790H660ZM660 836H800V856H660Z" fill="#2b3a5e" />
          <path d="M452 690H690V900H452C486 830 486 760 452 690Z" fill="#e2463f" /><path d="M452 690H690V712H462Z" fill="#ff8577" /><path d="M446 902H694V914H446Z" fill="#2b3a5e" />
          <clipPath id="c286"><path d="M470 726H664V882H474C492 830 490 780 470 726Z" /></clipPath><g clipPath="url(#c286)"><rect x={460} y={716} width={220} height={176} fill="#8c2430" />{Array.from({length: 8}, (_, i) => { const x = 440 + i * 36 + ((t * 24) % 1) * 36; return <path key={i} d={`M${x} 890C${x + 40} 850 ${x - 10} 770 ${x + 34} 716`} stroke="#ffd0c8" strokeWidth={13} fill="none" />; })}<path d="M460 804H680" stroke="#2b3a5e" strokeWidth={15} /></g>
          <path d="M578 692C582 600 610 560 600 500C596 470 560 452 528 462L540 500C560 498 566 512 562 530C550 580 530 610 526 692Z" fill={SH} transform="translate(8 9)" /><path d="M626 692C630 600 640 560 624 490C612 444 560 430 520 452L536 498C560 490 572 504 570 530C564 590 552 620 550 692Z" fill="#ff6a5e" /><path d="M614 688C618 600 626 560 612 498C604 468 574 454 548 458" stroke="#ffb3aa" strokeWidth={8} fill="none" strokeLinecap="round" />
        </g>
        {wh(886, 836, 72, 14)}{wh(1262, 782, 126, 18)}
        {/* timbunan depan kiri */}
        <path d="M-10 830C120 800 280 806 380 836C440 856 470 890 486 924C500 960 560 990 640 1000V1090H-10Z" fill={SH} transform="translate(8 -8)" /><path d="M-10 836C120 806 280 812 380 842C440 862 462 896 478 930C500 968 560 996 700 1004V1090H-10Z" fill="#fff" />
        {Array.from({length: 11}, (_, i) => { const q = (t * 8 + i / 11) % 1, a = Math.PI * q; return <circle key={i} cx={430 - Math.cos(a) * 60} cy={880 - Math.sin(a) * 62} r={20 * Math.sin(a)} fill={i % 2 ? '#fff' : '#e3ecf8'} />; })}
        <Lay t={t} n={4} c="#ffffff" d="M0 1040C120 1010 280 1012 420 1036C580 1060 760 1010 940 1022C1120 1036 1300 1010 1420 1026C1500 1036 1560 1040 1600 1040V1100H0Z" />
        {FL.map((f, i) => { const q = (t * f.k + f.p) % 1, x = ((f.x + t) % 1) * (W + 100) - 50 + wave(t, 2, f.p) * f.w, y = q * (H + 60) - 30; return <g key={i}><circle cx={x + 3} cy={y + 5} r={f.r} fill={SH} /><circle cx={x} cy={y} r={f.r} fill="#fff" opacity={Math.min(1, x / 40 + 1)} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
