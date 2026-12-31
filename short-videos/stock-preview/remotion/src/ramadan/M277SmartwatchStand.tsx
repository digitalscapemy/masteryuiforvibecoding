import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Jam pintar atas dudukan: gelang puasa penuh perlahan sementara ikon mentari turun dan sabit naik di skrin. */
const X = 590, Y = 520;
const ss = (x: number) => { const c = Math.min(1, Math.max(0, x)); return c * c * (3 - 2 * c); };
const rn = mulberry32(13);
const BOK = Array.from({length: 24}, () => ({x: 200 + rn() * 1700, y: 60 + rn() * 640, r: 14 + rn() * 60, p: rn(), o: 0.05 + rn() * 0.12, c: rn() > 0.5}));

export const M277SmartwatchStand: React.FC = () => {
  const t = (useT() + 0.76) % 1;
  const pr = ss(t / 0.72) * (1 - ss((t - 0.86) / 0.14)), night = ss((t - 0.55) / 0.17) * (1 - ss((t - 0.86) / 0.13));
  const R1 = 176, C1 = TAU * R1, R2 = 142, C2 = TAU * R2, bars = 9;
  const mixc = (a: number[], b: number[]) => `rgb(${a.map((q, i) => Math.round(q + (b[i] - q) * night)).join()})`;
  const tip = {x: R1 * Math.sin(TAU * pr), y: -R1 * Math.cos(TAU * pr)}, done = ss((t - 0.7) / 0.05) * (1 - ss((t - 0.84) / 0.05));
  return (
    <AbsoluteFill style={{background: '#0d1316'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.32" cy="0.45" r="0.85"><stop offset="0" stopColor="#35525a" /><stop offset="0.5" stopColor="#1a282d" /><stop offset="1" stopColor="#0b1013" /></radialGradient>
          <linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2c3b40" /><stop offset="1" stopColor="#0a0e10" /></linearGradient>
          <linearGradient id="cs" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d9e2e6" /><stop offset="0.25" stopColor="#6b777d" /><stop offset="0.6" stopColor="#2c3438" /><stop offset="1" stopColor="#9aa7ad" /></linearGradient>
          <linearGradient id="bd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#10383c" /><stop offset="0.3" stopColor="#2f8a8a" /><stop offset="0.7" stopColor="#1f6467" /><stop offset="1" stopColor="#0a2629" /></linearGradient>
          <linearGradient id="r1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7ff5df" /><stop offset="1" stopColor="#17a6b8" /></linearGradient>
          <linearGradient id="gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.28" /><stop offset="0.4" stopColor="#fff" stopOpacity="0.04" /><stop offset="0.41" stopColor="#fff" stopOpacity="0" /></linearGradient>
          <radialGradient id="gw"><stop offset="0" stopColor="#4ff0dc" stopOpacity="0.5" /><stop offset="1" stopColor="#4ff0dc" stopOpacity="0" /></radialGradient>
          <linearGradient id="ph" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#1b2225" /><stop offset="0.4" stopColor="#74838a" /><stop offset="1" stopColor="#151a1c" /></linearGradient>
          <clipPath id="sc"><rect x={-228} y={-272} width={456} height={544} rx={104} /></clipPath><clipPath id="in"><circle r={118} /></clipPath>
        </defs>
        <rect width={W} height={860} fill="url(#bg)" />{BOK.map((b, i) => <circle key={i} cx={b.x + wave(t, 1, b.p) * 16} cy={b.y} r={b.r} fill={b.c ? '#ffc37a' : '#6fd8d0'} opacity={b.o * (0.8 + 0.2 * wave(t, 2, b.p))} />)}
        <path d="M0 846C600 832 1300 832 1920 846V1080H0Z" fill="url(#tb)" /><path d="M0 846C600 832 1300 832 1920 846" stroke="#7fa3a8" strokeWidth={3} fill="none" opacity={0.5} />
        <ellipse cx={X + 10} cy={930} rx={520} ry={70} fill="url(#gw)" opacity={0.45 + 0.35 * done} /><ellipse cx={X} cy={944} rx={300} ry={26} fill="#000" opacity={0.6} />
        {/* dudukan */}
        <path d={`M${X - 40} 700H${X + 40}L${X + 58} 930H${X - 58}Z`} fill="url(#ph)" /><ellipse cx={X} cy={930} rx={236} ry={36} fill="#12181a" /><ellipse cx={X} cy={920} rx={236} ry={36} fill="url(#ph)" /><ellipse cx={X} cy={918} rx={222} ry={31} fill="#222b2f" />
        <g transform={`translate(${X} ${Y - 40}) rotate(-7) scale(0.98)`}>
          {/* tali atas bawah */}
          <path d="M-176 -250C-170 -330 -150 -420 -120 -470C-60 -500 60 -500 120 -470C150 -420 170 -330 176 -250Z" fill="url(#bd)" /><path d="M-176 250C-170 330 -150 400 -124 436C-60 462 60 462 124 436C150 400 170 330 176 250Z" fill="url(#bd)" />
          {[-440, -400, -360].map((y) => <ellipse key={y} cy={y} rx={13} ry={8} fill="#072022" />)}{Array.from({length: 11}, (_, i) => <path key={i} d={`M${-120 + i * 24} ${330}l10 16l-10 16l-10 -16Z`} fill="#5fc0b8" opacity={0.45} />)}
          {/* badan */}
          <rect x={246} y={-104} width={26} height={86} rx={11} fill="url(#cs)" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M248 ${-94 + i * 9}H272`} stroke="#20282b" strokeWidth={2} />)}<rect x={248} y={40} width={12} height={110} rx={6} fill="url(#cs)" />
          <rect x={-256} y={-300} width={512} height={600} rx={132} fill="url(#cs)" /><rect x={-244} y={-288} width={488} height={576} rx={120} fill="#05080a" />
          <g clipPath="url(#sc)"><rect x={-240} y={-290} width={480} height={580} fill="#070d10" />
            <circle r={230} fill="url(#gw)" opacity={0.25 + 0.3 * done} />
            {/* baris status atas */}
            {Array.from({length: 5}, (_, i) => { const on = pr * 5 - i; return <g key={i} transform={`translate(${-104 + i * 52} -222)`}><circle r={13} fill="#1d2c30" /><circle r={13 * Math.min(1, Math.max(0, on))} fill={['#ff9f6b', '#ffd36b', '#7ff5df', '#5fb8ff', '#b79bff'][i]} /></g>; })}
            <g transform="translate(0 4)">
              <circle r={R1} fill="none" stroke="#14282c" strokeWidth={24} /><circle r={R1} fill="none" stroke="url(#r1)" strokeWidth={24} strokeLinecap="round" strokeDasharray={`${Math.max(0.1, C1 * pr)} ${C1}`} transform="rotate(-90)" /><circle cx={tip.x} cy={tip.y} r={9} fill="#f4fffb" />
              <circle r={R2} fill="none" stroke="#2a2016" strokeWidth={14} /><circle r={R2} fill="none" stroke="#ffb65a" strokeWidth={14} strokeLinecap="round" strokeDasharray={`${Math.max(0.1, C2 * pr * 0.8)} ${C2}`} transform="rotate(-90)" />
              <g clipPath="url(#in)"><rect x={-120} y={-120} width={240} height={240} fill={mixc([255, 168, 96], [22, 34, 82])} /><rect x={-120} y={-20} width={240} height={140} fill={mixc([255, 208, 130], [58, 52, 120])} opacity={0.8} />
                {Array.from({length: 9}, (_, i) => <circle key={i} cx={-90 + ((i * 53) % 184)} cy={-96 + ((i * 37) % 90)} r={2 + (i % 3)} fill="#fff" opacity={night * (0.6 + 0.4 * wave(t, 3, i * 0.2))} />)}
                <circle cx={0} cy={-26 + 130 * night} r={34} fill="#fff3c4" /><circle cx={0} cy={-26 + 130 * night} r={50} fill="#fff3c4" opacity={0.25} /><path transform={`translate(-4 ${-140 + 112 * night})`} d="M14 -38A40 40 0 1 0 14 38A32 32 0 1 1 14 -38Z" fill="#fff6d8" />
                <path d="M-120 120V52H-84V20L-76 6L-68 20V52H-34C-38 24 -12 16 0 -4C12 16 38 24 34 52H68V20L76 6L84 20V52H120V120Z" fill={mixc([140, 62, 58], [10, 16, 40])} /><path d="M-9 120V84A9 11 0 0 1 9 84V120Z" fill="#ffd98a" opacity={night} /></g>
            </g>
            {/* graf bar bawah */}
            {Array.from({length: bars}, (_, i) => { const h = 12 + 24 * Math.abs(wave(t, 2, i * 0.13)); return <rect key={i} x={-92 + i * 21} y={250 - h - 8} width={11} height={h} rx={5} fill={i / bars < pr ? '#7ff5df' : '#1d3a3e'} />; })}
          </g>
          <path d="M-228 -168A104 104 0 0 1 -124 -272H140L-228 160Z" fill="url(#gl)" /><rect x={-250} y={-294} width={500} height={588} rx={126} fill="none" stroke="#eef6f8" strokeWidth={2.4} opacity={0.5} />
        </g>
        {/* gelas air dan kurma di sisi */}
        <g transform="translate(1010 930)"><ellipse cy={6} rx={96} ry={14} fill="#000" opacity={0.5} /><path d="M-62 -210L-50 0H50L62 -210Z" fill="#bff0f0" opacity={0.14} /><path d={`M-58 -150Q0 ${-150 + wave(t, 2) * 6} 58 -150L50 -4H-50Z`} fill="#6fd8e0" opacity={0.35} /><path d="M-62 -210L-50 0H50L62 -210" fill="none" stroke="#d9ffff" strokeWidth={3} opacity={0.6} /><ellipse cy={-210} rx={62} ry={9} fill="none" stroke="#d9ffff" strokeWidth={3} opacity={0.7} /><path d="M-46 -190L-40 -20" stroke="#fff" strokeWidth={6} opacity={0.4} /></g>
        <g transform="translate(1180 948)"><ellipse cy={8} rx={110} ry={13} fill="#000" opacity={0.5} />{[[-52, -10, 8], [4, -8, -12], [56, -10, 14], [-22, -34, -6], [30, -34, 10]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}><ellipse rx={35} ry={18} fill="#47190b" /><path d="M-20 -6C-4 -14 14 -12 24 -4" stroke="#d98a52" strokeWidth={4} fill="none" strokeLinecap="round" /></g>)}</g>
      </svg>
    </AbsoluteFill>
  );
};
