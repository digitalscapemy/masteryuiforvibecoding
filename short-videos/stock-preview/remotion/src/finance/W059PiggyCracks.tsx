import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** Tabung babi seramik: retakan menjalar dan serpihan terangkat, kemudian dicantum dengan emas kintsugi yang berkilau lalu pudar. */
const CX = 1230, CY = 560, r = mulberry32(159);
const CR = ['M-40 -262L-20 -190L-66 -120L-22 -60L-70 10L-34 76', 'M-66 -120L-150 -96L-214 -130L-300 -84', 'M-22 -60L70 -46L128 -96L210 -70L286 -112', 'M-70 10L-160 34L-206 96L-290 110', 'M70 -46L96 30L176 70L214 150', 'M-34 76L20 140L-6 206L40 262', 'M96 30L20 140', 'M-160 34L-150 -96'];
const SH = [{d: 'M-66 -120L-22 -60L-70 10L-160 34L-150 -96Z', x: -46, y: -36, a: -13}, {d: 'M-22 -60L70 -46L96 30L20 140L-34 76L-70 10Z', x: 26, y: 48, a: 9}, {d: 'M70 -46L128 -96L210 -70L240 20L176 70L96 30Z', x: 52, y: -34, a: 15}];
const ez = (u: number) => { const v = Math.max(0, Math.min(1, u)); return v * v * (3 - 2 * v); };
const DU = Array.from({length: 26}, () => ({a: r() * TAU, v: 200 + r() * 260, s: 3 + r() * 7}));
export const W059PiggyCracks: React.FC = () => {
  const t = useT(), c = ez((t - 0.05) / 0.3), op = ez((t - 0.32) / 0.07) - ez((t - 0.5) / 0.1), au = ez((t - 0.52) / 0.14), fade = 1 - ez((t - 0.86) / 0.13), sh = pulse(t, 0.33, 0.02) * wave(t, 70) * 7, br = 1 + 0.006 * wave(t, 2);
  return (
    <AbsoluteFill style={{background: 'linear-gradient(120deg, #efe3da 0%, #e2cfc4 60%, #cbb1a6 100%)'}}>
      <svg width={W} height={H}>
        <defs>
          <radialGradient id="w59p" cx=".36" cy=".26" r=".85"><stop offset="0" stopColor="#ffe9ea" /><stop offset=".3" stopColor="#f9b7bf" /><stop offset=".72" stopColor="#e5808f" /><stop offset="1" stopColor="#a8475a" /></radialGradient>
          <radialGradient id="w59i"><stop offset="0" stopColor="#3a1420" /><stop offset="1" stopColor="#6b2a3a" /></radialGradient>
          <linearGradient id="w59g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff2b0" /><stop offset=".5" stopColor="#e0a42e" /><stop offset="1" stopColor="#a8700f" /></linearGradient>
          <radialGradient id="w59s"><stop offset="0" stopColor="#5a3a34" stopOpacity=".6" /><stop offset="1" stopColor="#5a3a34" stopOpacity="0" /></radialGradient>
          <linearGradient id="w59w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b98a66" /><stop offset=".2" stopColor="#a5764f" /><stop offset="1" stopColor="#7d5433" /></linearGradient>
          <clipPath id="w59b"><ellipse rx={360} ry={266} /></clipPath>
        </defs>
        <path d="M0 0H760L420 860H0Z" fill="#fff" opacity={0.25} /><path d="M860 0H1010L680 860H520Z" fill="#fff" opacity={0.2} />
        <rect y={876} width={W} height={54} fill="url(#w59w)" /><rect y={930} width={W} height={150} fill="#c4a698" /><path d="M0 930H1920v26q-960 22 -1920 0Z" fill="#8f6e60" opacity={0.4} />
        <ellipse cx={CX} cy={884} rx={430} ry={30} fill="url(#w59s)" />
        <g transform={`translate(${CX + sh} ${CY}) scale(${br} ${2 - br})`}>
          <path d="M340 -40C420 -60 440 -130 396 -138C356 -144 350 -84 396 -78C440 -74 470 -110 462 -150" fill="none" stroke="#d96f80" strokeWidth={22} strokeLinecap="round" />
          {[-190, 170].map((x) => <path key={x} d={`M${x - 58} 180L${x - 44} 316a10 10 0 0 0 10 8h72a10 10 0 0 0 10 -8L${x + 62} 180Z`} fill="#c25c6e" />)}
          <path d="M-190 -196C-250 -300 -232 -344 -190 -346C-130 -330 -96 -280 -90 -226Z" fill="#d96f80" /><path d="M-184 -226C-214 -290 -208 -312 -188 -316C-156 -304 -132 -274 -126 -240Z" fill="#a8475a" />
          <ellipse rx={360} ry={266} fill="url(#w59p)" />
          {[-250, 110].map((x) => <path key={x} d={`M${x - 62} 170L${x - 50} 322a10 10 0 0 0 10 8h80a10 10 0 0 0 10 -8L${x + 62} 170Z`} fill="url(#w59p)" />)}
          <path d="M-300 -160C-376 -256 -376 -312 -334 -322C-270 -318 -216 -262 -196 -204Z" fill="url(#w59p)" /><path d="M-300 -196C-342 -258 -342 -290 -322 -296C-280 -288 -246 -250 -232 -212Z" fill="#c25c6e" />
          <ellipse cx={-352} cy={-6} rx={72} ry={88} fill="#c25c6e" /><ellipse cx={-364} cy={-8} rx={66} ry={82} fill="url(#w59p)" /><ellipse cx={-382} cy={-30} rx={12} ry={19} fill="#7d2f40" /><ellipse cx={-382} cy={22} rx={12} ry={19} fill="#7d2f40" />
          <circle cx={-262} cy={-92} r={22} fill="#3a1420" /><circle cx={-270} cy={-101} r={8} fill="#fff" /><circle cx={-216} cy={36} r={42} fill="#ff97a5" opacity={0.55} />
          <rect x={-76} y={-262} width={164} height={20} rx={10} fill="#5a1f2e" transform="rotate(1)" />
          <path d="M-150 -196Q-60 -240 60 -236" stroke="#fff" strokeWidth={24} strokeLinecap="round" fill="none" opacity={0.65} /><path d="M110 -226q26 6 44 16" stroke="#fff" strokeWidth={20} strokeLinecap="round" fill="none" opacity={0.6} />
          <g clipPath="url(#w59b)">
            {CR.map((d, i) => { const k = ez((c * 1.7 - i * 0.1) / 0.8) * 100 * (fade > 0 ? 1 : 0); return k > 0.5 && <g key={i} fill="none" strokeLinejoin="round" strokeLinecap="round" opacity={fade}><path d={d} pathLength={100} stroke="#ffd9de" strokeWidth={5} strokeDasharray={`${k} 200`} transform="translate(3 5)" /><path d={d} pathLength={100} stroke="#5a1f2e" strokeWidth={8 + 3 * c} strokeDasharray={`${k} 200`} />{au > 0 && <><path d={d} pathLength={100} stroke="url(#w59g)" strokeWidth={15} strokeDasharray={`${100 * ez(au * 1.6 - i * 0.08)} 200`} /><path d={d} pathLength={100} stroke="#fffbe0" strokeWidth={4} strokeDasharray={`${100 * ez(au * 1.6 - i * 0.08)} 200`} transform="translate(-2 -3)" opacity={0.8} /><path d={d} pathLength={100} stroke="#fff" strokeWidth={17} strokeDasharray="9 200" strokeDashoffset={10 - 130 * ez((t - 0.66 - i * 0.012) / 0.16)} opacity={0.9} /></>}</g>; })}
          </g>
          {op > 0.001 && SH.map((s, i) => { const k = op * (1 + 0.04 * wave(t, 8, i / 3)); return <g key={i}><path d={s.d} fill="url(#w59i)" /><g transform={`translate(${s.x * k + 12 * k} ${s.y * k + 20 * k}) rotate(${s.a * k})`}><path d={s.d} fill="#3a1420" opacity={0.3} /></g><g transform={`translate(${s.x * k} ${s.y * k}) rotate(${s.a * k})`}><path d={s.d} transform="translate(5 8)" fill="#fbe6e2" /><path d={s.d} fill={['#f4a3ae', '#ee929f', '#e78493'][i]} stroke="#fff0f0" strokeWidth={4} strokeLinejoin="round" /></g></g>; })}
        </g>
        {t > 0.32 && t < 0.52 && DU.map((d, i) => { const u = (t - 0.32) / 0.2; return <path key={i} transform={`translate(${CX + Math.cos(d.a) * d.v * u} ${CY + Math.sin(d.a) * d.v * 0.8 * u + 260 * u * u}) rotate(${u * 500 + i * 40}) scale(${(d.s / 6) * (1 - u)})`} d="M-9 5L-3 -8L9 -3L5 8Z" fill={i % 2 ? '#f4a3ae' : '#fff0f0'} />; })}
        {Array.from({length: 12}, (_, i) => { const k = pulse(t, 0.62 + i * 0.017, 0.022), a = i * 2.4, d = 120 + (i * 53) % 210; return <path key={i} transform={`translate(${CX + d * Math.cos(a)} ${CY + d * 0.7 * Math.sin(a)}) scale(${k * 1.7}) rotate(${k * 60})`} d="M0 -26L6 -6L26 0L6 6L0 26L-6 6L-26 0L-6 -6Z" fill="#fff6c4" />; })}
      </svg>
    </AbsoluteFill>
  );
};
