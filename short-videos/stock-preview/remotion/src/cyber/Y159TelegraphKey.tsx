import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Ukiran garis: kunci telegraf lama mengetuk, percikan melompat, pita kertas keluar. */
const G = '#17392f', C = '#efe6c8', L = '#7fa58f';
const TAPS = [[0.03, 1], [0.1, 3], [0.22, 1], [0.29, 1], [0.38, 3], [0.53, 1], [0.6, 3], [0.72, 1], [0.79, 1], [0.86, 3]];
const press = (t: number) => Math.max(0, ...TAPS.map(([a, l]) => { const e = a + 0.022 * l, r = 0.009; return t < a - r || t > e + r ? 0 : Math.min(1, (t - a + r) / r, (e + r - t) / r); }));
const Cyl: React.FC<{x: number; y: number; rx: number; h: number; f?: string}> = ({x, y, rx, h, f = '#d8caa0'}) => <g stroke={G} strokeWidth={6}><path d={`M${x - rx} ${y}V${y - h}H${x + rx}V${y}A${rx} ${rx * 0.3} 0 0 1 ${x - rx} ${y}Z`} fill={f} />{Array.from({length: Math.floor(rx / 6)}, (_, i) => <path key={i} d={`M${x + rx - 6 - i * i * 0.75} ${y + 2}V${y - h + 4}`} strokeWidth={2.6 - i * 0.12} />)}<ellipse cx={x} cy={y - h} rx={rx} ry={rx * 0.3} fill="#f3ead0" /></g>;

export const Y159TelegraphKey: React.FC = () => {
  const t = useT();
  const p = press(t), a = 5 - p * 8.4;
  return (
    <AbsoluteFill style={{background: C}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="h1" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><path d="M0 5H10" stroke={G} strokeWidth="2.2" /></pattern><pattern id="h2" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-38)"><path d="M0 4H8" stroke={G} strokeWidth="2" /></pattern><radialGradient id="pg" cx=".6" cy=".45" r=".8"><stop offset="0" stopColor="#f7f0d8" /><stop offset="1" stopColor="#d3c498" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#pg)" />
        {/* latar: tingkap bulat kapal & laut */}
        <g transform="translate(1500 330)"><circle r={226} fill="#d8caa0" stroke={G} strokeWidth={9} /><clipPath id="pw"><circle r={176} /></clipPath><circle r={176} fill="#cfe0d2" stroke={G} strokeWidth={9} />
          <g clipPath="url(#pw)">{Array.from({length: 11}, (_, i) => <path key={i} d={'M' + Array.from({length: 31}, (_, k) => `${-190 + k * 13} ${(20 + i * 17 + Math.sin(TAU * (k / 10 + t * (i % 2 ? 1 : -1) + i * 0.2)) * (5 + i * 0.7)).toFixed(1)}`).join('L')} stroke={G} strokeWidth={2 + i * 0.35} fill="none" />)}{Array.from({length: 9}, (_, i) => <path key={i} d={`M-180 ${-150 + i * 16}H180`} stroke={G} strokeWidth={1.8} strokeDasharray={`${60 + i * 17} ${14 + i * 7}`} strokeDashoffset={-t * (74 + i * 24) * (1 + (i % 2))} opacity={0.6} />)}<g transform={`translate(${wave(t, 1) * 20} ${10 + wave(t, 2) * 4})`}><path d="M-60 6H56L40 30H-44Z" fill={G} /><path d="M-14 6V-60L40 0ZM-22 4V-46L-52 2Z" fill="#f3ead0" stroke={G} strokeWidth={4} /></g></g>
          {Array.from({length: 8}, (_, i) => <circle key={i} cx={Math.cos((i / 8) * TAU + 0.2) * 201} cy={Math.sin((i / 8) * TAU + 0.2) * 201} r={11} fill="#f3ead0" stroke={G} strokeWidth={5} />)}</g>
        {/* meja */}
        <path d="M0 830H1920V1080H0Z" fill="#b99f6b" /><path d="M0 830H1920" stroke={G} strokeWidth={9} />{Array.from({length: 22}, (_, i) => <path key={i} d={`M${(i * 257) % 1500} ${850 + (i * 41) % 220}q${120} ${i % 2 ? 12 : -12} ${260 + (i % 4) * 70} 0`} stroke={G} strokeWidth={2.6} fill="none" opacity={0.7} />)}
        <path d="M600 900H1640L1720 960H540Z" fill="url(#h1)" />
        {/* tapak kayu */}
        <path d="M600 800H1580V890H600Z" fill="#8f7440" stroke={G} strokeWidth={8} /><path d="M600 800L660 740H1640L1580 800Z" fill="#c9b076" stroke={G} strokeWidth={8} strokeLinejoin="round" /><path d="M1580 800L1640 740V824L1580 890Z" fill={G} />{Array.from({length: 12}, (_, i) => <path key={i} d={`M${630 + i * 76} ${816 + (i % 3) * 20}h${50 + (i % 3) * 16}`} stroke={G} strokeWidth={3} />)}
        {/* gegelung */}
        {[1320, 1480].map((x, i) => <g key={x}><Cyl x={x} y={766} rx={58} h={190} f="#a9b98a" />{Array.from({length: 12}, (_, k) => <path key={k} d={`M${x - 58} ${752 - k * 15}Q${x} ${784 - k * 15} ${x + 58} ${752 - k * 15}`} stroke={G} strokeWidth={5} fill="none" />)}<g opacity={p}>{[0, 1, 2].map((k) => <path key={k} d={`M${x - 76 - k * 16} ${700 - k * 14}q-20 -40 0 -80M${x + 76 + k * 16} ${700 - k * 14}q20 -40 0 -80`} stroke="#c06a2a" strokeWidth={6} fill="none" strokeLinecap="round" />)}</g><circle cx={x} cy={572} r={17} fill="#f3ead0" stroke={G} strokeWidth={5} />{i ? null : <path d="M1320 572C1360 500 1440 500 1480 572" stroke={G} strokeWidth={7} fill="none" />}</g>)}
        <path d="M1262 760C1200 790 1170 760 1110 770" stroke={G} strokeWidth={7} fill="none" />
        {/* kenalan + tuil */}
        <Cyl x={740} y={772} rx={36} h={42} /><Cyl x={1080} y={772} rx={30} h={128} /><path d="M1020 660H1140V640H1020Z" fill="#d8caa0" stroke={G} strokeWidth={6} />
        <g transform={`rotate(${a} 1080 640)`}>
          <path d="M620 610C700 606 760 624 860 624H1220V656H860C760 656 700 640 620 640Z" fill="#e3d5aa" stroke={G} strokeWidth={7} strokeLinejoin="round" /><path d="M700 634C770 646 820 648 870 648H1210" stroke={G} strokeWidth={9} strokeDasharray="9 6" fill="none" />
          <path d="M724 640H756V668H724Z" fill="#c98a3a" stroke={G} strokeWidth={5} /><path d="M1190 656V700" stroke={G} strokeWidth={13} />
          <ellipse cx={650} cy={604} rx={92} ry={24} fill="#2b4a3f" stroke={G} strokeWidth={6} /><path d="M610 584C612 540 688 540 690 584L684 604H616Z" fill="#2b4a3f" stroke={G} strokeWidth={6} /><ellipse cx={650} cy={550} rx={64} ry={20} fill="#5b8070" stroke={G} strokeWidth={6} /><path d="M604 548Q640 536 672 540" stroke="#e8f2e4" strokeWidth={5} fill="none" strokeLinecap="round" /><circle cx={1080} cy={640} r={26} fill="#f3ead0" stroke={G} strokeWidth={6} /><path d="M1064 640H1096" stroke={G} strokeWidth={6} />
        </g>
        {/* percikan */}
        <g opacity={p} transform="translate(740 706)">{Array.from({length: 12}, (_, i) => <path key={i} transform={`rotate(${i * 30 + (Math.floor(t * 100) % 3) * 8})`} d={`M26 0L${54 + (i % 3) * 22} -5L${50 + (i % 3) * 12} 5L${88 + (i % 2) * 46} 0`} stroke="#d9702a" strokeWidth={6} fill="none" strokeLinejoin="round" strokeLinecap="round" />)}<circle r={17} fill="#ffd27a" stroke="#d9702a" strokeWidth={6} /></g>
        {/* pita kertas */}
        <g><circle cx={330} cy={760} r={124} fill="#f7f0d8" stroke={G} strokeWidth={7} /><g transform={`rotate(${-t * 720} 330 760)`}>{[100, 80, 60].map((r) => <circle key={r} cx={330} cy={760} r={r} fill="none" stroke={G} strokeWidth={3} strokeDasharray={`${r * 1.1} ${r * 0.47}`} />)}<circle cx={330} cy={760} r={34} fill={L} stroke={G} strokeWidth={6} />{[0, 120, 240].map((q) => <path key={q} transform={`rotate(${q} 330 760)`} d="M330 754V730" stroke={G} strokeWidth={7} />)}</g>
          <path d="M330 884C420 890 470 930 440 980C410 1030 200 1000 -40 1030V1070C220 1046 470 1070 500 990C520 920 440 850 330 844Z" fill="#f7f0d8" stroke={G} strokeWidth={6} strokeLinejoin="round" />
          <path d="M344 864C440 872 500 930 472 986C446 1046 210 1020 -60 1050" fill="none" stroke={G} strokeWidth={12} strokeDasharray="12 22 46 22 12 22 12 44 46 22 46 22 12 60" strokeDashoffset={-t * 400} /></g>
        <rect x={26} y={26} width={W - 52} height={H - 52} fill="none" stroke={G} strokeWidth={6} /><rect x={42} y={42} width={W - 84} height={H - 84} fill="none" stroke={G} strokeWidth={2.5} />
      </svg>
    </AbsoluteFill>
  );
};
