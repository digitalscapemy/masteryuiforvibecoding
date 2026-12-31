import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Enjin wap ladang antik, gaya ukiran buku lama (sepia, arsiran): roda tenaga, rod omboh, governor dan asap. */
const K = '#3a2616', P = '#f1e2c3', M = '#c9a878';
const rnd = mulberry32(262);
const PUFF = Array.from({length: 22}, (_, i) => ({p: i / 22, dx: rnd() - 0.5, r: 0.8 + rnd() * 0.5, a: rnd() * 6}));
const SPECK = Array.from({length: 170}, () => ({x: rnd() * W, y: rnd() * H, r: 0.8 + rnd() * 2.2, o: rnd() * 0.25}));
const hatch = (x: number, y: number, w: number, h: number, n: number, seed: number, dir = 1) => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => { const yy = y + (i / n) * h; const a = r() * w * 0.12, b = w * (0.55 + r() * 0.42); return dir > 0 ? `M${x + a} ${yy}H${x + b}` : `M${x + w - a} ${yy}H${x + w - b}`; }).join(''); };
const curl = (r: number, s: number) => { let d = ''; for (let i = 0; i < 9; i++) { const a = s + (i / 9) * TAU, b = s + ((i + 1) / 9) * TAU, q = r * 0.42; d += `${i ? '' : `M${Math.cos(a) * r} ${Math.sin(a) * r}`}A${q} ${q} 0 0 1 ${Math.cos(b) * r} ${Math.sin(b) * r}`; } return d + 'Z'; };

export const F262SteamEngine: React.FC = () => {
  const t = useT();
  const a = t * TAU * 6, FX = 1010, FY = 470, cr = 62;
  const cx = FX + Math.cos(a) * cr, cy = FY + Math.sin(a) * cr, rod = 330, px = cx - Math.sqrt(rod * rod - (cy - 470) ** 2);
  const shake = Math.sin(a) * 1.6;
  const Wheel: React.FC<{x: number; y: number; r: number; n: number; rot: number; th: number; lug?: boolean}> = ({x, y, r, n, rot, th, lug}) => (
    <g transform={`translate(${x} ${y})`}><circle r={r} fill="none" stroke={K} strokeWidth={th + 8} /><circle r={r} fill="none" stroke={M} strokeWidth={th} /><circle r={r + th * 0.22} fill="none" stroke={P} strokeWidth={th * 0.24} />
      <g transform={`rotate(${rot})`}>{lug && Array.from({length: n * 2}, (_, i) => <path key={i} d={`M-7 ${-r - th / 2}h16l8 ${th}h-16Z`} fill={K} transform={`rotate(${(i * 180) / n})`} />)}
        {Array.from({length: n}, (_, i) => <g key={i} transform={`rotate(${(i * 360) / n})`}><path d={`M-5 ${-r * 0.16}L-4 ${-r + th / 2}H4L5 ${-r * 0.16}Z`} fill={M} stroke={K} strokeWidth={3.5} /></g>)}</g>
      <circle r={r * 0.17} fill={M} stroke={K} strokeWidth={5} /><circle r={r * 0.07} fill={K} /></g>
  );
  return (
    <AbsoluteFill style={{background: P}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="v262" cx=".5" cy=".45" r=".75"><stop offset=".45" stopColor="#f6ead0" /><stop offset="1" stopColor="#d7b987" /></radialGradient>
          <linearGradient id="b262" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#efd9ae" /><stop offset=".3" stopColor="#c49a62" /><stop offset="1" stopColor="#6e4a2b" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#v262)" />
        {SPECK.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#7a5730" opacity={s.o} />)}
        {/* latar arsiran bukit + pagar */}
        <path d="M60 830C300 740 560 780 800 800C1100 740 1500 720 1860 800" stroke={K} strokeWidth={3} fill="none" opacity={0.6} />
        <path d={Array.from({length: 60}, (_, i) => `M${80 + i * 30} ${820 - 40 * Math.sin(i / 7) + 12}l${16} ${30}`).join('')} stroke={K} strokeWidth={2} opacity={0.35} />
        <path d={`M60 918H1860`} stroke={K} strokeWidth={5} /><path d={hatch(60, 926, 1800, 70, 13, 1) + hatch(60, 930, 1800, 66, 13, 2, -1)} stroke={K} strokeWidth={2.4} opacity={0.6} />
        {Array.from({length: 46}, (_, i) => { const x = 70 + i * 40, s = wave(t, 2, i * 0.06) * 5; return <path key={i} d={`M${x} 918q-3 -16 ${-10 + s} -26M${x + 4} 918q0 -20 ${s} -34M${x + 8} 918q4 -14 ${12 + s} -22`} stroke={K} strokeWidth={2.6} fill="none" />; })}
        {/* asap */}
        {PUFF.map((p, i) => { const q = (t * 2 + p.p) % 1, x = 596 + q * q * 560 + p.dx * 90 * q + wave(t, 1, p.p) * 10 * q, y = 176 - q * 170 - Math.sin(q * 3) * 30, r = (16 + q * 96) * p.r, o = Math.min(1, q * 7) * (1 - q) ** 0.8; return <g key={i} transform={`translate(${x} ${y})`} opacity={o}><path d={curl(r, p.a)} fill="#efe0c2" stroke={K} strokeWidth={3.2} /><path d={`M${-r * 0.5} ${r * 0.3}A${r * 0.6} ${r * 0.6} 0 0 0 ${r * 0.5} ${r * 0.35}M${-r * 0.2} ${r * 0.62}A${r * 0.6} ${r * 0.6} 0 0 0 ${r * 0.55} ${r * 0.5}`} stroke={K} strokeWidth={2.4} fill="none" opacity={0.7} /></g>; })}
        <g transform={`translate(0 ${shake * 0.6})`}>
          {/* cerobong */}
          <path d="M566 470L572 250H620L626 470Z" fill="url(#b262)" stroke={K} strokeWidth={6} /><path d="M548 254C540 200 556 180 540 158H652C636 180 652 200 644 254Z" fill={M} stroke={K} strokeWidth={6} /><path d={hatch(574, 290, 48, 170, 20, 3, -1)} stroke={K} strokeWidth={3} /><path d="M552 176H640M550 236H642" stroke={K} strokeWidth={4} />
          {/* dandang */}
          <path d="M520 430H1210V640H520Z" fill="url(#b262)" stroke={K} strokeWidth={7} /><path d="M520 426C486 440 486 630 520 644Z" fill={M} stroke={K} strokeWidth={6} />
          <path d={hatch(530, 566, 670, 70, 9, 4) + hatch(530, 570, 670, 66, 9, 5, -1)} stroke={K} strokeWidth={3} opacity={0.8} /><path d={hatch(540, 444, 640, 40, 4, 6)} stroke={P} strokeWidth={4} opacity={0.8} />
          {[640, 790, 940, 1090].map((x) => <g key={x}><path d={`M${x} 430V640`} stroke={K} strokeWidth={13} /><path d={`M${x} 432V638`} stroke={M} strokeWidth={6} /></g>)}
          {Array.from({length: 26}, (_, i) => <circle key={i} cx={534 + i * 26} cy={438} r={3.4} fill={K} />)}
          {/* peti api + tempat pemandu */}
          <path d="M1190 380H1330V720H1190Z" fill="url(#b262)" stroke={K} strokeWidth={7} /><path d={hatch(1200, 560, 120, 150, 18, 7, -1)} stroke={K} strokeWidth={3} /><rect x={1224} y={600} width={78} height={58} fill={K} stroke={M} strokeWidth={5} /><path d={`M1236 652q8 ${-26 + wave(t, 5) * 6} 14 -4q8 ${-34 + wave(t, 7) * 6} 16 0q6 ${-22 + wave(t, 6, 0.3) * 6} 14 4Z`} fill={P} />
          <path d="M1330 700H1500V728H1330Z" fill={M} stroke={K} strokeWidth={6} /><path d="M1480 700V520M1400 700V560" stroke={K} strokeWidth={9} /><path d="M1376 560H1496" stroke={K} strokeWidth={10} />
          <path d="M1150 176H1540L1560 206H1130Z" fill={M} stroke={K} strokeWidth={6} /><path d={Array.from({length: 26}, (_, i) => `M${1146 + i * 16} 180v24`).join('')} stroke={K} strokeWidth={2.4} /><path d="M1170 206V384M1500 206V520" stroke={K} strokeWidth={9} />
          {/* stereng */}
          <g transform={`translate(1390 480) rotate(-24)`}><ellipse rx={18} ry={62} fill="none" stroke={K} strokeWidth={8} /><path d="M-90 0H0M0 -60V60" stroke={K} strokeWidth={7} /></g>
          {/* silinder */}
          <path d="M560 440H720V500H560Z" fill="none" /><rect x={540} y={420} width={150} height={100} rx={8} fill={M} stroke={K} strokeWidth={6} /><path d={hatch(548, 480, 134, 36, 7, 9, -1)} stroke={K} strokeWidth={3} /><path d="M548 432H680" stroke={P} strokeWidth={6} />
          {[552, 678].map((x) => <path key={x} d={`M${x} 416V524`} stroke={K} strokeWidth={9} />)}
          {/* injap wap */}
          <g transform="translate(860 430)"><path d="M-40 0V-34C-40 -78 40 -78 40 -34V0Z" fill="url(#b262)" stroke={K} strokeWidth={6} /><path d="M0 -66V-150" stroke={K} strokeWidth={7} />{[0, 0.5].map((k) => { const c = Math.cos(a * 1 + k * TAU), s = 34 + 3 * wave(t, 2); return <g key={k}><path d={`M0 -148L${c * s} -108L0 -84`} stroke={K} strokeWidth={5} fill="none" /><circle cx={c * s} cy={-106} r={13} fill={M} stroke={K} strokeWidth={5} /></g>; })}<circle cy={-152} r={7} fill={K} /></g>
          {/* rod omboh */}
          <path d={`M680 470H${px}`} stroke={K} strokeWidth={17} /><path d={`M680 467H${px}`} stroke={P} strokeWidth={5} /><path d="M700 442H900M700 498H900" stroke={K} strokeWidth={7} />
          <rect x={px - 24} y={448} width={48} height={44} fill={M} stroke={K} strokeWidth={5} />
        </g>
        <Wheel x={FX} y={FY} r={196} n={8} rot={(a * 180) / Math.PI} th={26} />
        <path d={`M${px} 470L${cx} ${cy}`} stroke={K} strokeWidth={22} strokeLinecap="round" /><path d={`M${px} 470L${cx} ${cy}`} stroke={M} strokeWidth={11} strokeLinecap="round" /><path d={`M${FX} ${FY}L${cx} ${cy}`} stroke={K} strokeWidth={28} strokeLinecap="round" /><circle cx={cx} cy={cy} r={15} fill={P} stroke={K} strokeWidth={6} /><circle cx={FX} cy={FY} r={18} fill={M} stroke={K} strokeWidth={6} />
        <path d="M600 640V760M560 760H650" stroke={K} strokeWidth={16} />
        <Wheel x={600} y={790} r={108} n={10} rot={0} th={24} /><Wheel x={1260} y={730} r={164} n={12} rot={0} th={44} lug />
        <rect x={30} y={30} width={W - 60} height={H - 60} fill="none" stroke={K} strokeWidth={5} /><rect x={44} y={44} width={W - 88} height={H - 88} fill="none" stroke={K} strokeWidth={2} />
      </svg>
    </AbsoluteFill>
  );
};
