import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Set penjana kecemasan: bekalan utama terputus, enjin hidup, lampu mint menyala berturutan, kemudian kembali normal. */
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const G = 880;
export const Y361BackupGenerator: React.FC = () => {
  const t = useT(), cut = ss(0.1, 0.13, t) * (1 - ss(0.86, 0.94, t)), run = ss(0.2, 0.3, t) * (1 - ss(0.82, 0.92, t)), sh = run * wave(t, 36) * 2.4, main = 1 - cut;
  const lamp = (i: number) => Math.max(main, ss(0.28 + i * 0.045, 0.31 + i * 0.045, t));
  const spin = 7200 * ss(0.2, 0.92, t);
  return (
    <AbsoluteFill style={{background: '#14233f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1c3157" /><stop offset="1" stopColor="#294878" /></linearGradient><linearGradient id="cn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d6ffee" stopOpacity="0.55" /><stop offset="1" stopColor="#7df0c4" stopOpacity="0" /></linearGradient><linearGradient id="mt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#58e0b0" /><stop offset="1" stopColor="#1f9c7c" /></linearGradient><linearGradient id="am" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd36b" /><stop offset="1" stopColor="#f0982a" /></linearGradient><radialGradient id="rd"><stop offset="0" stopColor="#ff4d4d" stopOpacity="0.75" /><stop offset="1" stopColor="#ff4d4d" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#w)" />{Array.from({length: 12}, (_, i) => <path key={i} d={`M${i * 170} 0V${G}`} stroke="#16284a" strokeWidth={5} opacity={0.6} />)}<path d={`M0 ${G - 180}H1920`} stroke="#ffc34a" strokeWidth={26} /><path d={`M0 ${G - 180}H1920`} stroke="#14233f" strokeWidth={26} strokeDasharray="42 42" />
        <rect y={G} width={W} height={200} fill="#101c33" /><path d={`M0 ${G + 3}H1920`} stroke="#5b86c4" strokeWidth={6} />
        {/* lampu siling */}
        <path d="M0 96H1920" stroke="#0e1a30" strokeWidth={14} />{Array.from({length: 6}, (_, i) => { const x = 170 + i * 316, o = lamp(i), fl = o > 0.05 && o < 0.95 ? (wave(t, 90) > 0 ? 1 : 0.2) : 1; return <g key={i}><path d={`M${x - 70} 168L${x - 230} ${G}H${x + 230}L${x + 70} 168Z`} fill="url(#cn)" opacity={o * fl * 0.6} /><path d={`M${x} 96V128`} stroke="#0e1a30" strokeWidth={8} /><path d={`M${x - 46} 128H${x + 46}L${x + 84} 168H${x - 84}Z`} fill="#0e1a30" /><rect x={x - 72} y={164} width={144} height={15} rx={7} fill={o > 0.4 ? '#eafff6' : '#3a5480'} opacity={fl} /></g>; })}
        {/* panel suis pindah automatik di kiri */}
        <g><rect x={110} y={400} width={250} height={G - 400} rx={14} fill="#c9d6ea" /><rect x={300} y={400} width={60} height={G - 400} rx={14} fill="#97a9c6" /><rect x={138} y={430} width={150} height={96} rx={10} fill="#14233f" /><path d={`M150 480${Array.from({length: 13}, (_, i) => `L${150 + (i + 1) * 9.6} ${480 + 26 * wave(t, 6, i * 0.16) * Math.max(main, run)}`).join('')}`} stroke={cut > 0.5 ? '#ffc34a' : '#58e0b0'} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <g transform="translate(213 610)"><rect x={-70} y={-58} width={140} height={150} rx={12} fill="#97a9c6" /><g transform={`rotate(${-34 + 68 * ss(0.16, 0.2, t) - 68 * ss(0.9, 0.95, t)} 0 60)`}><rect x={-12} y={-64} width={24} height={120} rx={12} fill="#ff6a4d" /><circle cy={-60} r={22} fill="#ff8a6e" /></g><rect x={-34} y={48} width={68} height={26} rx={8} fill="#14233f" /></g><circle cx={164} cy={760} r={17} fill={main > 0.5 ? '#58e0b0' : '#40557c'} /><circle cx={262} cy={760} r={17} fill={run > 0.5 ? '#ffc34a' : '#40557c'} />{cut * (1 - run) > 0.1 && <circle cx={213} cy={480} r={260} fill="url(#rd)" opacity={cut * (1 - run) * (0.6 + 0.4 * wave(t, 16))} />}<path d="M150 812H276M150 838H240" stroke="#97a9c6" strokeWidth={11} strokeLinecap="round" /></g>
        {/* kabel lantai */}
        {[['M360 830H470Q500 830 500 850V866H640', run, '#ffc34a'], ['M1700 700H1790Q1820 700 1820 670V96', run, '#ffc34a'], ['M213 400V96', main, '#58e0b0']].map(([d, a, c], i) => <g key={i} fill="none" strokeLinejoin="round"><path d={d as string} stroke="#0a1426" strokeWidth={26} /><path d={d as string} stroke={c as string} strokeWidth={10} strokeDasharray="30 30" strokeDashoffset={(i === 0 ? 1 : -1) * t * 60 * 12} opacity={0.15 + 0.85 * +a} /></g>)}
        {/* penjana */}
        <g transform={`translate(${sh} ${-Math.abs(sh) * 0.7})`}>
          <path d={`M610 ${G - 48}H1730V${G - 8}H610Z`} fill="#0a1426" /><path d={`M610 ${G - 48}H1730V${G - 38}H610Z`} fill="#40557c" />{[680, 1160, 1650].map((x) => <rect key={x} x={x - 34} y={G - 10} width={68} height={14} rx={6} fill="#ff6a4d" />)}
          {/* radiator + kipas */}
          <rect x={640} y={430} width={170} height={402} rx={16} fill="url(#am)" /><circle cx={725} cy={620} r={74} fill="#14233f" /><g transform={`translate(725 620) rotate(${spin})`}>{[0, 60, 120, 180, 240, 300].map((a) => <path key={a} d="M0 0C24 -16 34 -44 16 -66C-6 -60 -14 -26 0 0Z" fill="#c9d6ea" transform={`rotate(${a})`} />)}<circle r={14} fill="#ff6a4d" /></g>{[30, 54, 74].map((r) => <circle key={r} cx={725} cy={620} r={r} fill="none" stroke="#fff" strokeWidth={4} opacity={0.6} />)}{Array.from({length: 6}, (_, i) => <path key={i} d={`M662 ${726 + i * 16}H788M662 ${450 + i * 14}H788`} stroke="#c06c12" strokeWidth={6} strokeLinecap="round" />)}
          {/* enjin */}
          <path d="M810 540H1190V832H810Z" fill="#40618f" /><path d="M810 540H1190V572H810Z" fill="#6f95c8" />{[0, 1, 2, 3].map((i) => { const y = 484 + 7 * run * wave(t, 24, [0, 0.5, 0.25, 0.75][i]); return <g key={i}><rect x={832 + i * 90} y={y} width={70} height={80} rx={10} fill="#c9d6ea" /><rect x={832 + i * 90} y={y} width={70} height={18} rx={8} fill="#fff" /><path d={`M${842 + i * 90} ${y + 34}h50M${842 + i * 90} ${y + 50}h50`} stroke="#97a9c6" strokeWidth={6} /></g>; })}{[0, 1, 2, 3].map((i) => <circle key={i} cx={867 + i * 90} cy={640} r={26} fill="#2c4a78" stroke="#6f95c8" strokeWidth={6} />)}<g transform={`translate(860 756) rotate(${spin * 0.5})`}><circle r={46} fill="#14233f" /><circle r={34} fill="#6f95c8" />{[0, 90, 180, 270].map((a) => <rect key={a} x={-5} y={-34} width={10} height={24} fill="#14233f" transform={`rotate(${a})`} />)}</g><g transform={`translate(980 772) rotate(${-spin * 0.8})`}><circle r={29} fill="#14233f" /><circle r={18} fill="#ffc34a" /><path d="M0 0V-18" stroke="#14233f" strokeWidth={6} /></g><path d={`M860 710L980 743M860 802L980 801`} stroke="#0a1426" strokeWidth={9} />
          {/* ekzos */}
          <path d="M1130 490V360Q1130 320 1170 320H1240V250" fill="none" stroke="#97a9c6" strokeWidth={38} strokeLinejoin="round" /><rect x={1150} y={292} width={120} height={56} rx={24} fill="#c9d6ea" /><g transform={`rotate(${-34 * run - 5 * run * wave(t, 20)} 1222 246)`}><rect x={1216} y={234} width={52} height={12} rx={5} fill="#6f95c8" /></g>
          {/* alternator */}
          <rect x={1190} y={570} width={56} height={240} fill="#c9d6ea" /><path d="M1246 540H1640Q1700 540 1700 600V772Q1700 832 1640 832H1246Z" fill="url(#mt)" /><path d="M1246 560H1640Q1680 560 1684 596" stroke="#c4ffe8" strokeWidth={11} fill="none" strokeLinecap="round" />{Array.from({length: 8}, (_, i) => <rect key={i} x={1286 + i * 36} y={740} width={18} height={66} rx={9} fill="#14705a" />)}<rect x={1300} y={590} width={270} height={112} rx={14} fill="#14233f" />{[0, 1, 2].map((i) => <g key={i} transform={`translate(${1350 + i * 84} 646)`}><circle r={33} fill="#eafff6" /><path d="M0 0V-23" stroke="#ff6a4d" strokeWidth={6} strokeLinecap="round" transform={`rotate(${-70 + 118 * run + 6 * run * wave(t, 12, i * 0.3)})`} /><circle r={5} fill="#14233f" /></g>)}<circle cx={1628} cy={646} r={18} fill={run > 0.5 ? '#ffe28a' : '#14705a'} />
        </g>
        {/* asap */}
        {Array.from({length: 9}, (_, i) => { const k = (t * 6 + i / 9) % 1; return <circle key={i} cx={1240 + k * 120 + 20 * Math.sin(i * 2 + k * 5)} cy={236 - k * 210} r={(18 + k * 54) * Math.min(1, k * 6)} fill="#9fb4d6" opacity={run * (1 - k) * 0.5} />; })}
        <rect width={W} height={H} fill="#050a18" opacity={0.42 * cut * (1 - lamp(3))} />
      </svg>
    </AbsoluteFill>
  );
};
