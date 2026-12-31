import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Kereta api wap lama merentas gurun batu, poster perjalanan retro. */
const Loop: React.FC<{L: number; k: number; t: number; children: React.ReactNode}> = ({L, k, t, children}) => { const x = ((k * t) % 1) * L; return <>{Array.from({length: Math.ceil(W / L) + 1}, (_, i) => <g key={i} transform={`translate(${W - (i + 1) * L + x} 0)`}>{children}</g>)}</>; };
const Wheel: React.FC<{x: number; y: number; r: number; a: number; n?: number}> = ({x, y, r, a, n = 12}) => (
  <g transform={`translate(${x} ${y})`}><circle r={r} fill="#2a1820" /><circle r={r - 7} fill="none" stroke="#c9a35a" strokeWidth={5} /><g transform={`rotate(${a})`}>{Array.from({length: n}, (_, i) => <path key={i} transform={`rotate(${(i * 360) / n})`} d={`M0 0V${-r + 10}`} stroke="#b33c2e" strokeWidth={r > 50 ? 8 : 5} />)}<path d={`M${-r * 0.5} ${r * 0.62}A${r * 0.8} ${r * 0.8} 0 0 0 ${r * 0.5} ${r * 0.62}Z`} fill="#b33c2e" /></g><circle r={r * 0.2} fill="#c9a35a" /></g>
);
const Coach: React.FC<{x: number; t: number; a: number; i: number}> = ({x, t, a, i}) => {
  const b = Math.abs(wave(t, 10, i * 0.13)) * -3;
  return (
    <g transform={`translate(${x} 0)`}><path d="M-46 806H10" stroke="#2a1820" strokeWidth={12} />
      <g transform={`translate(0 ${b})`}><rect x={0} y={796} width={470} height={18} fill="#2a1820" /><rect x={8} y={640} width={454} height={160} fill="#8f2f2c" /><rect x={8} y={756} width={454} height={12} fill="#e0b65f" /><path d="M-10 640Q0 598 60 594H410Q470 598 480 640Z" fill="#3a2430" /><path d="M6 626Q30 606 70 604H400" stroke="#e58b55" strokeWidth={6} fill="none" />
        {[0, 1, 2, 3, 4].map((k) => <g key={k}><path d={`M${36 + k * 84} 742V682Q${66 + k * 84} 650 ${96 + k * 84} 682V742Z`} fill="#ffdf94" stroke="#e0b65f" strokeWidth={6} /><path d={`M${36 + k * 84} 700Q${50 + k * 84} 690 ${54 + k * 84} 664M${96 + k * 84} 700Q${82 + k * 84} 690 ${78 + k * 84} 664`} stroke="#c55a3c" strokeWidth={8} fill="none" /></g>)}</g>
      {[70, 134, 336, 400].map((w) => <Wheel key={w} x={w} y={836} r={30} a={a * 2} n={8} />)}</g>
  );
};
export const M312HejazTrain: React.FC = () => {
  const t = useT(), a = 360 * 5 * t, th = (a * Math.PI) / 180, px = 34 * Math.sin(th), py = -34 * Math.cos(th), b = Math.abs(wave(t, 10)) * -2.5;
  return (
    <AbsoluteFill style={{background: '#f3d49a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1f6f78" /><stop offset="0.35" stopColor="#7fae9a" /><stop offset="0.65" stopColor="#f6d795" /><stop offset="0.8" stopColor="#f0a55c" /></linearGradient><linearGradient id="bo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#59404a" /><stop offset="0.3" stopColor="#3a2430" /><stop offset="1" stopColor="#1e1118" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#s)" />
        {[330, 250, 178].map((r, i) => <circle key={r} cx={1480} cy={520} r={r + wave(t, 1, i * 0.1) * 5} fill={['#f8dfa4', '#fbe9bd', '#fff6dc'][i]} opacity={[0.45, 0.6, 1][i]} />)}
        <Loop L={1920} k={1} t={t}><g fill="#d9825a"><path d="M0 720V640H90L120 520L160 505H330L352 560L420 580L450 720ZM560 720L600 610L640 600L650 470L690 455H800L826 480L836 610L900 640L930 720ZM1120 720L1150 560L1190 545H1420L1450 600L1540 620L1570 720ZM1680 720L1700 640H1800L1830 660L1920 640V720Z" /><path d="M0 700H1920V800H0Z" /></g><g fill="#b9603f"><path d="M250 505H330L352 560L420 580L450 720H300ZM760 455H800L826 480L836 610L900 640L930 720H790ZM1350 545H1420L1450 600L1540 620L1570 720H1390Z" /></g><g stroke="#f0a56e" strokeWidth={5} fill="none"><path d="M130 550H350M120 590H410M655 500H830M645 560H834M1145 590H1445M1130 640H1550" /></g></Loop>
        <Loop L={1280} k={3} t={t}><path d="M0 770Q160 700 340 760T700 750T1010 740T1280 770V900H0Z" fill="#a64b36" /><path d="M0 770Q160 700 340 760T700 750T1010 740T1280 770" stroke="#ec9a62" strokeWidth={5} fill="none" />
          {[180, 620, 1060].map((x, i) => <g key={x} transform={`translate(${x} ${760 - (i % 2) * 14}) scale(${0.8 + i * 0.12})`} fill="#5b2a30"><path d="M-7 0Q-2 -90 6 -150H16Q8 -80 9 0Z" />{[-170, -140, -110, -70, -40, -10, 20].map((q) => <path key={q} transform={`translate(10 -150) rotate(${q})`} d="M0 0Q50 -22 100 12Q50 0 0 10Z" />)}</g>)}</Loop>
        {/* asap */}
        {[0, 1].map((q) => Array.from({length: 16}, (_, i) => { const u = (i / 16 + t * 2) % 1, x = 1488 - u * 1560, y = 520 - 190 * Math.sqrt(u) - 40 * u + wave(u, 2, i * 0.4) * 12, s = (22 + u * 100) * Math.min(1, u * 14) * Math.min(1, (1 - u) * 3.4); return <g key={`${q}${i}`} fill={q ? '#fff3d8' : '#e6b98a'} transform={q ? undefined : 'translate(6 12)'}><circle cx={x} cy={y} r={s} /><circle cx={x - s * 0.7} cy={y + s * 0.34} r={s * 0.72} /><circle cx={x + s * 0.3} cy={y - s * 0.4} r={s * 0.6} /></g>; }))}
        {/* landasan */}
        <path d={`M0 884H${W}V1080H0Z`} fill="#6e2f2f" /><path d="M0 884H1920L1920 910H0Z" fill="#8f4236" />
        <Loop L={64} k={22} t={t}><rect x={8} y={880} width={38} height={18} fill="#2a1820" /></Loop><rect y={866} width={W} height={12} fill="#e0b65f" /><rect y={876} width={W} height={5} fill="#5b2a30" />
        {/* kereta */}
        <g transform="translate(0 0)"><Coach x={-250} t={t} a={a} i={2} /><Coach x={262} t={t} a={a} i={1} />
          {/* tender */}
          <path d="M728 806H790" stroke="#2a1820" strokeWidth={12} /><g transform={`translate(0 ${b})`}><rect x={776} y={694} width={196} height={118} fill="#8f2f2c" /><rect x={776} y={776} width={196} height={10} fill="#e0b65f" /><path d="M780 694Q810 654 850 668Q880 640 920 664Q950 656 968 694Z" fill="#1e1118" /></g><Wheel x={822} y={836} r={30} a={a * 2} n={8} /><Wheel x={926} y={836} r={30} a={a * 2} n={8} />
          {/* lokomotif */}
          <g transform={`translate(0 ${b})`}><rect x={980} y={786} width={640} height={26} fill="#8f2f2c" />
            <path d="M990 790V600H1150V790Z" fill="#8f2f2c" /><path d="M970 604Q1070 566 1176 604V588Q1070 546 970 588Z" fill="#2a1820" /><rect x={1016} y={634} width={50} height={64} rx={6} fill="#ffdf94" stroke="#e0b65f" strokeWidth={6} /><rect x={1084} y={634} width={44} height={64} rx={6} fill="#ffdf94" stroke="#e0b65f" strokeWidth={6} />
            <rect x={1150} y={644} width={400} height={132} rx={14} fill="url(#bo)" /><path d="M1160 664H1540" stroke="#a88a94" strokeWidth={7} opacity={0.6} />{[1210, 1310, 1410].map((x) => <rect key={x} x={x} y={642} width={12} height={136} fill="#e0b65f" />)}
            <path d="M1240 644V616Q1264 584 1288 616V644Z" fill="#e0b65f" /><path d="M1350 644V624Q1368 604 1386 624V644Z" fill="#e0b65f" />
            <path d="M1464 646L1470 566L1450 530H1526L1506 566L1512 646Z" fill="#2a1820" /><rect x={1444} y={522} width={88} height={13} rx={5} fill="#e0b65f" />
            <circle cx={1558} cy={710} r={66} fill="#2a1820" /><circle cx={1558} cy={710} r={50} fill="#4a333d" stroke="#e0b65f" strokeWidth={6} />{Array.from({length: 8}, (_, i) => <path key={i} transform={`translate(1558 710) rotate(${i * 45})`} d="M0 -44L8 -16L0 0L-8 -16Z" fill="#e0b65f" />)}
            <path d="M1540 640h44v-44h-44Z" fill="#2a1820" /><circle cx={1586} cy={618} r={17} fill="#fff6cf" /><path d="M1590 602L1920 540V760L1590 634Z" fill="#fff6cf" opacity={0.24 + 0.05 * wave(t, 5)} />
            <path d="M1600 812L1690 868H1580Z" fill="#8f2f2c" stroke="#e0b65f" strokeWidth={5} /><path d="M1612 820L1640 862M1604 818L1606 864" stroke="#e0b65f" strokeWidth={4} /></g>
          <rect x={1490} y={776} width={92} height={50} rx={8} fill="#2a1820" stroke="#e0b65f" strokeWidth={4} />
          {[1090, 1230, 1370].map((x) => <Wheel key={x} x={x} y={806} r={62} a={a} />)}<Wheel x={1500} y={838} r={29} a={a * 2} n={8} /><Wheel x={1572} y={838} r={29} a={a * 2} n={8} />
          <path d={`M${1090 + px} ${806 + py}H${1370 + px}`} stroke="#e8d6b0" strokeWidth={15} strokeLinecap="round" /><path d={`M${1230 + px} ${806 + py}L${1496 + px} 800`} stroke="#c9a35a" strokeWidth={11} strokeLinecap="round" />{[1090, 1230, 1370].map((x) => <circle key={x} cx={x + px} cy={806 + py} r={10} fill="#2a1820" />)}
          {[0, 1, 2, 3].map((i) => { const u = (i / 4 + t * 5) % 1; return <circle key={i} cx={1590 + u * 40 - u * u * 200} cy={840 + 10 * u} r={10 + u * 34} fill="#fff3d8" opacity={(1 - u) * 0.55} />; })}</g>
        <Loop L={960} k={8} t={t}><path d="M0 990Q120 940 260 985T560 980T800 960T960 990V1080H0Z" fill="#3f1b27" />{[120, 430, 700].map((x) => <path key={x} d={`M${x} 985l-16 -46l14 30l2 -54l10 52l18 -34l-10 54Z`} fill="#3f1b27" />)}</Loop>
      </svg>
    </AbsoluteFill>
  );
};
