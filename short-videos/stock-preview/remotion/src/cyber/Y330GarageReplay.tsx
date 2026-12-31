import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

/** Poster vintage: pintu garaj dibuka oleh rakaman isyarat yang dimainkan semula dari kotak perakam di pagar. */
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const INK = '#17363a', TEAL = '#2b8a86', ORG = '#ee7b38', CREAM = '#fbeac8', RED = '#cf3527';

export const Y330GarageReplay: React.FC = () => {
  const t = useT(), open = ss(0.2, 0.46, t) - ss(0.7, 0.94, t), rattle = (pulse(t, 0.33, 0.1) + pulse(t, 0.82, 0.1)) * wave(t, 30) * 2, DH = 380 * (1 - open), lamp = ss(0.24, 0.3, t) * (1 - ss(0.9, 0.96, t));
  const play = pulse(t, 0.17, 0.12);
  return (
    <AbsoluteFill style={{background: ORG}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="h" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="6" cy="6" r="2.7" fill={INK} /></pattern><pattern id="h2" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="7" cy="7" r="3" fill="#ffd08a" /></pattern><clipPath id="dr"><rect x={640} y={470} width={620} height={400} /></clipPath><linearGradient id="lb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe9a8" stopOpacity="0.85" /><stop offset="1" stopColor="#ffe9a8" stopOpacity="0" /></linearGradient></defs>
        <rect width={W} height={H} fill="#f29a4e" /><circle cx={950} cy={560} r={620} fill="#f7b565" /><circle cx={950} cy={560} r={470} fill="#fbcf83" /><rect width={W} height={360} fill="url(#h2)" opacity={0.35} />
        {[[250, 170, 1, 0], [1500, 120, 1.2, 0.4]].map(([x, y, s, p], i) => <g key={i} transform={`translate(${x + 40 * wave(t, 1, p)} ${y}) scale(${s})`} fill={CREAM}><rect x={-140} y={0} width={280} height={34} rx={17} /><rect x={-80} y={-28} width={170} height={36} rx={18} /></g>)}
        {/* pokok sipres */}
        {[[90, 1.1], [200, 0.85], [1790, 1.15], [1690, 0.8]].map(([x, s], i) => <g key={i} transform={`translate(${x} 880) scale(${s}) rotate(${1.3 * wave(t, 2, i * 0.2)})`}><path d="M-8 0V-60H8V0Z" fill={INK} /><path d="M0 -430C60 -320 84 -160 56 -50Q0 -30 -56 -50C-84 -160 -60 -320 0 -430Z" fill={TEAL} /><path d="M0 -430C60 -320 84 -160 56 -50Q28 -40 6 -38C30 -160 30 -310 0 -430Z" fill={INK} opacity={0.6} /></g>)}
        {/* rumah */}
        <path d="M430 880V400H1500V880Z" fill={CREAM} /><path d="M1340 880V400H1500V880Z" fill="url(#h)" opacity={0.4} /><path d="M360 420L960 170L1570 420L1546 456L960 214L384 456Z" fill={RED} stroke={INK} strokeWidth={8} strokeLinejoin="round" /><path d="M430 440L960 218L1500 440V470H430Z" fill={CREAM} /><circle cx={960} cy={340} r={46} fill={lamp > 0.5 ? '#ffe28a' : TEAL} stroke={INK} strokeWidth={8} /><path d="M960 294V386M914 340H1006" stroke={INK} strokeWidth={6} />
        {[450, 1310].map((x) => <g key={x}><rect x={x + (x < 900 ? 18 : 0)} y={520} width={140} height={170} fill={TEAL} stroke={INK} strokeWidth={8} /><path d={`M${x + (x < 900 ? 88 : 70)} 520V690M${x + (x < 900 ? 18 : 0)} 605h140`} stroke={CREAM} strokeWidth={8} /><path d={`M${x + (x < 900 ? 30 : 12)} 590l50 -58h28l-68 80Z`} fill="#bfe6da" opacity={0.7} /></g>)}
        {/* dalam garaj */}
        <rect x={612} y={446} width={676} height={434} fill={INK} /><rect x={640} y={470} width={620} height={410} fill="#24555a" />
        <g clipPath="url(#dr)"><path d="M950 470L560 880H1340Z" fill="url(#lb)" opacity={lamp * 0.9} /><rect x={930} y={470} width={40} height={16} fill="#fff4c9" opacity={0.3 + 0.7 * lamp} />
          <path d="M660 640H790V654H660ZM1120 610H1240V624H1120Z" fill={ORG} /><path d="M676 640v-50h30v50zM716 640v-34h44v34zM1140 610v-44h36v44zM1190 610v-30h30v30z" fill={CREAM} />
          {/* kereta hadapan */}
          <path d="M760 868V772C760 744 780 730 806 726L846 640Q856 622 880 620H1020Q1044 622 1054 640L1094 726C1120 730 1140 744 1140 772V868Z" fill={RED} stroke={INK} strokeWidth={8} /><path d="M838 724L868 652Q872 644 886 644H1014Q1028 644 1032 652L1062 724Z" fill="#bfe6da" stroke={INK} strokeWidth={7} /><path d="M862 722l34 -76h34l-34 76Z" fill="#fff" opacity={0.6} /><rect x={862} y={772} width={176} height={42} rx={14} fill={INK} />{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={876 + i * 26} y={780} width={14} height={26} fill={CREAM} />)}{[808, 1092].map((x) => <g key={x}><circle cx={x} cy={792} r={29} fill={lamp > 0.5 ? '#fff3b8' : CREAM} stroke={INK} strokeWidth={7} /></g>)}<rect x={750} y={834} width={400} height={24} rx={12} fill={CREAM} stroke={INK} strokeWidth={6} />
        </g>
        {/* pintu bergulung */}
        <g clipPath="url(#dr)" transform={`translate(${rattle} 0)`}>{Array.from({length: 5}, (_, i) => { const y = 470 + DH - 400 + i * 80 + 20 * (1 - open); return <g key={i}><rect x={640} y={y} width={620} height={76} fill={i % 2 ? '#3c9c97' : TEAL} stroke={INK} strokeWidth={6} />{[0, 1, 2, 3].map((k) => <rect key={k} x={664 + k * 148} y={y + 16} width={126} height={44} fill={i === 1 ? '#bfe6da' : 'none'} stroke={INK} strokeWidth={5} />)}</g>; })}</g>
        {/* tanah + laluan */}
        <path d="M0 880H1920V1080H0Z" fill={TEAL} /><path d="M640 880H1260L1420 1080H480Z" fill={CREAM} /><path d="M640 880H1260L1290 918H610Z" fill="url(#h)" opacity={0.45} /><path d="M950 890V1080" stroke={ORG} strokeWidth={9} strokeDasharray="34 24" /><path d="M0 880H1920" stroke={INK} strokeWidth={9} />
        {Array.from({length: 12}, (_, i) => <path key={i} d={`M${i * 36 + 20} 930q8 -40 0 -62M${i * 36 + 1480} 930q8 -40 0 -62`} stroke={INK} strokeWidth={6} strokeLinecap="round" opacity={0.35} />)}
        {/* kotak perakam: gelendong pita */}
        <g transform="translate(250 760)"><path d="M-20 190V80M20 190V80" stroke={INK} strokeWidth={14} /><rect x={-150} y={-96} width={300} height={186} rx={18} fill={INK} /><rect x={-138} y={-84} width={276} height={162} rx={12} fill={ORG} />{[-70, 70].map((x) => <g key={x} transform={`translate(${x} -22) rotate(${t * 360 * 6})`}><circle r={48} fill={CREAM} stroke={INK} strokeWidth={7} />{[0, 120, 240].map((a) => <circle key={a} cx={28 * Math.cos((a * Math.PI) / 180)} cy={28 * Math.sin((a * Math.PI) / 180)} r={11} fill={INK} />)}<circle r={9} fill={RED} /></g>)}<path d="M-70 26H70" stroke={INK} strokeWidth={5} /><rect x={-104} y={40} width={208} height={26} rx={6} fill={INK} /><path d={`M-98 53${Array.from({length: 20}, (_, i) => `L${-98 + (i + 1) * 9.8} ${53 + 10 * wave(t, 8, i * 0.23) * (0.25 + 0.75 * play)}`).join('')}`} stroke="#ffe28a" strokeWidth={4} fill="none" /><path d="M116 -96V-190" stroke={INK} strokeWidth={9} /><circle cx={116} cy={-198} r={14} fill={RED} stroke={INK} strokeWidth={6} /></g>
        {/* isyarat ke rumah */}
        {[0, 1, 2, 3, 4].map((i) => { const k = (t * 5 + i / 5) % 1, o = Math.min(1, pulse(t, 0.2, 0.13) * 1.5 + pulse(t, 0.72, 0.1) * 1.5), r = 50 + k * 330; return <path key={i} d={`M${366 + Math.cos(-0.75) * r} ${562 + Math.sin(-0.75) * r}A${r} ${r} 0 0 1 ${366 + Math.cos(0.35) * r} ${562 + Math.sin(0.35) * r}`} stroke={i % 2 ? RED : INK} strokeWidth={14 * (1 - k * 0.5)} fill="none" strokeLinecap="round" opacity={o * Math.sin(Math.PI * k)} />; })}
        <path d="M30 30H1890V1050H30Z" fill="none" stroke={CREAM} strokeWidth={14} /><path d="M52 52H1868V1028H52Z" fill="none" stroke={CREAM} strokeWidth={3} />
      </svg>
    </AbsoluteFill>
  );
};
