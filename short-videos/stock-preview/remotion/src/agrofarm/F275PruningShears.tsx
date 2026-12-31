import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Grafik gaya Swiss: secateurs merah membuka dan memotong; setiap potongan menggugurkan ranting berdaun dari dahan yang bergerak. */
const N = 3, PER = 640;
const ss = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * (3 - 2 * v); };
const Sprig: React.FC<{k: number}> = ({k}) => { // tangkai menegak ke atas dari (0,0)
  const L = ['#0f6b52', '#1b8a66', '#0b4f45'];
  return <g><path d="M0 0C6 -80 -8 -170 4 -300" stroke="#0b4f45" strokeWidth={15} fill="none" strokeLinecap="round" />{[-70, -130, -190, -245].map((y, i) => <g key={i}>{[-1, 1].map((s) => <path key={s} transform={`translate(0 ${y}) scale(${s} 1) rotate(-24)`} d="M4 0C34 -46 96 -50 132 -14C98 22 40 30 4 0Z" fill={L[(i + k + (s > 0 ? 1 : 0)) % 3]} />)}{[-1, 1].map((s) => <path key={`v${s}`} transform={`translate(0 ${y}) scale(${s} 1) rotate(-24)`} d="M10 0Q66 -14 120 -13" stroke="#f6e8d8" strokeWidth={3.4} fill="none" opacity={0.6} />)}</g>)}<path d="M4 -300C-30 -340 -14 -396 6 -420C28 -392 40 -340 4 -300Z" fill="#1b8a66" /></g>;
};

export const F275PruningShears: React.FC = () => {
  const t = useT(), T = t * N + 0.3, f = T % 1, n = Math.floor(T);
  // potong pada f = 0.5
  const open = f < 0.42 ? 1 : f < 0.5 ? 1 - ss((f - 0.42) / 0.08) : f < 0.6 ? 0 : ss((f - 0.6) / 0.18), ang = open * 21;
  const slide = (f < 0.6 ? 0 : ss((f - 0.6) / 0.36)), fall = f > 0.5 ? (f - 0.5) * 2 : 0;
  const X = 860, Y = 610;
  return (
    <AbsoluteFill style={{background: '#ffb59a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="b275" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fffdf7" /><stop offset=".55" stopColor="#c6d2d6" /><stop offset="1" stopColor="#8ea1a8" /></linearGradient></defs>
        <rect width={W} height={H} fill="#ffc3a8" /><rect width={960} height={H} fill="#ffd3bb" /><circle cx={620} cy={470} r={400} fill="#fff1e4" /><rect x={0} y={960} width={W} height={120} fill="#d9382f" />
        <rect x={1480} y={960} width={440} height={120} fill="#0b4f45" />
        {/* dahan mendatar bergerak ke kiri satu jarak setiap potongan */}
        <g transform={`translate(${-slide * PER} 0)`}>
          <path d={`M-900 742C-700 726 -500 756 -300 742S100 726 340 742S740 756 980 742S1380 726 1620 742S2020 756 2260 742S2660 726 2900 742`} stroke="#0b4f45" strokeWidth={34} fill="none" strokeLinecap="round" opacity={0} />
          {[-2, -1, 0, 1, 2, 3].map((i) => { const k = i + n, x = X + i * PER, cut = i < 0 || (i === 0 && f > 0.5); return <g key={k} transform={`translate(${x} 0)`}>
            <path d={`M-${PER / 2 + 2} 742C-${PER / 4} ${724} ${PER / 4} ${760} ${PER / 2 + 2} 742`} stroke="#0b4f45" strokeWidth={34} fill="none" /><path d={`M-${PER / 2} 734C-${PER / 4} ${716} ${PER / 4} ${752} ${PER / 2} 734`} stroke="#1b8a66" strokeWidth={7} fill="none" />
            <path d="M0 746C4 700 -2 670 0 622" stroke="#0b4f45" strokeWidth={17} /><path d={`M${PER * 0.27} 748c10 34 40 50 70 48c-4 -36 -30 -56 -70 -48Z`} fill="#0f6b52" />
            {cut && <ellipse cy={620} rx={10} ry={5} fill="#f6e8d8" />}
            {!cut && <g transform={`translate(0 626) rotate(${wave(t, 3, k / 3) * 2.4})`}><Sprig k={0} /></g>}
          </g>; })}
          {f > 0.5 && <g transform={`translate(${X + fall * 150} ${610 + fall * 60 + fall * fall * 900}) rotate(${fall * 130})`}><Sprig k={0} /></g>}
        </g>
        {/* serpihan potongan */}
        {f > 0.5 && f < 0.75 && Array.from({length: 9}, (_, i) => { const q = (f - 0.5) / 0.25, a = (i / 9) * TAU; return <path key={i} d={`M${X + Math.cos(a) * (30 + q * 130)} ${Y + Math.sin(a) * (30 + q * 130)}L${X + Math.cos(a) * (50 + q * 160)} ${Y + Math.sin(a) * (50 + q * 160)}`} stroke="#d9382f" strokeWidth={9 * (1 - q)} strokeLinecap="round" />; })}
        {/* secateurs: paksi di kanan ranting, bilah menghala ke kiri */}
        <g transform="translate(1105 610)">
          {/* pemegang bawah + bilah atas (satu logam) */}
          <g transform={`rotate(${ang * 0.62})`}>
            <path d="M-20 -26C-90 -74 -200 -84 -306 -30C-240 -20 -150 6 -30 26Z" fill="url(#b275)" /><path d="M-290 -31C-210 -14 -130 8 -34 22" stroke="#fff" strokeWidth={7} fill="none" />
            <path d="M10 -26C80 -20 140 20 230 70C340 130 440 150 560 150C590 150 596 190 562 196C420 214 300 196 190 130C110 84 40 50 -14 26Z" fill="#b5241f" /><path d="M120 34C220 90 340 156 540 170" stroke="#ff8d7c" strokeWidth={9} fill="none" strokeLinecap="round" />
          </g>
          <g transform={`rotate(${-ang * 0.62})`}>
            <path d="M-16 30C-70 78 -170 78 -262 34C-250 12 -226 8 -206 18C-140 34 -70 16 -22 -22Z" fill="#33474f" /><path d="M-240 30C-170 56 -90 46 -40 14" stroke="#7d949c" strokeWidth={6} fill="none" />
            <path d="M8 28C80 20 140 -18 230 -66C340 -122 440 -140 560 -138C592 -138 598 -180 562 -186C420 -204 300 -186 190 -124C110 -80 40 -50 -18 -24Z" fill="#e8463a" /><path d="M120 -46C220 -100 340 -160 540 -164" stroke="#ffb3a4" strokeWidth={9} fill="none" strokeLinecap="round" />
          </g>
          {/* spring */}
          <path d={(() => { const a = (ang * 0.62 * Math.PI) / 180, y = 34 + 170 * Math.sin(a) + 24, x = 158; let d = `M${x} ${-y}`; for (let i = 1; i <= 9; i++) d += `L${x + (i % 2 ? 20 : -20)} ${-y + ((2 * y) * i) / 10}`; return d + `L${x} ${y}`; })()} stroke="#33474f" strokeWidth={9} fill="none" strokeLinejoin="round" strokeLinecap="round" />
          <circle r={43} fill="#33474f" /><circle r={29} fill="url(#b275)" /><path d="M-15 -9L15 9" stroke="#33474f" strokeWidth={8} strokeLinecap="round" transform={`rotate(${ang * 0.62})`} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
