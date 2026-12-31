import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Makmal uji langgar: tabung khinzir atas kereta sorong melanggar halangan, beg udara mengembang melindunginya. */
const S = (x: number) => 1 / (1 + Math.exp(-x));
const ez = (x: number) => { const c = Math.min(1, Math.max(0, x)); return c * c * (3 - 2 * c); };
const YL = '#ffcb1f', BK = '#22222a', PK = '#ff8fab', PD = '#e0607f';
const Mark: React.FC<{r: number}> = ({r}) => <g><circle r={r} fill={BK} /><path d={`M0 0V${-r}A${r} ${r} 0 0 1 ${r} 0ZM0 0V${r}A${r} ${r} 0 0 1 ${-r} 0Z`} fill={YL} /><circle r={r} fill="none" stroke={BK} strokeWidth={r * 0.16} /></g>;
export const W427CrashTestPiggy: React.FC = () => {
  const t = (useT() + 0.33) % 1, HIT = 0.4, u = Math.min(1, t / HIT), run = t < HIT ? u * u * u : 1, back = ez((t - 0.78) / 0.21), wall = 1380;
  const post = Math.max(0, t - HIT), rec = t > HIT ? 60 * (1 - Math.exp(-post * 22)) : 0, x = -260 + (wall - 330 + 260) * run - rec - (wall - 330 + 260 - 60) * back;
  const bag = t > HIT - 0.008 ? (1 - Math.exp(-(post + 0.008) * 70)) * (1 - 0.62 * ez((t - 0.52) / 0.2)) * (1 - ez((t - 0.76) / 0.05)) : 0, lean = t > HIT ? Math.exp(-post * 7) * Math.sin(Math.min(1, post * 16) * 1.57) * 13 * Math.cos(post * 26) : -4 * u * (t < HIT ? 1 : 0) * 0;
  const crush = t > HIT ? (1 - Math.exp(-post * 60)) * (1 - ez((t - 0.8) / 0.12)) : 0, shake = t > HIT ? Math.exp(-post * 24) * Math.sin(post * 400) * 10 : 0, fl = Math.exp(-(((t - HIT - 0.006) / 0.012) ** 2));
  const wh = (x / 46) * 57.3;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><pattern id="hz" width="96" height="96" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width={96} height={96} fill={YL} /><rect width={48} height={96} fill={BK} /></pattern><clipPath id="wl"><rect x={wall} y={380} width={200} height={520} rx={8} /></clipPath></defs>
      <g transform={`translate(${shake} ${shake * 0.4})`}>
        <rect x={-30} y={-30} width={W + 60} height={H + 60} fill="#e9eef2" />{Array.from({length: 13}, (_, i) => <path key={i} d={`M${i * 160} 0V860`} stroke="#d3dce3" strokeWidth={4} />)}{[140, 380, 620].map((y) => <path key={y} d={`M-30 ${y}H1950`} stroke="#d3dce3" strokeWidth={4} />)}
        <g transform="translate(200 120)"><rect width={420} height={230} rx={14} fill="#fff" stroke={BK} strokeWidth={7} /><path d="M40 190V40M40 190H380" stroke={BK} strokeWidth={6} fill="none" /><path d={`M46 176C120 172 150 168 168 160L190 54L214 150L236 120L258 160L380 166`} stroke="#ff5a4c" strokeWidth={7} fill="none" strokeLinejoin="round" strokeDasharray="640" strokeDashoffset={640 - 640 * Math.min(1, t / 0.8) + 0} opacity={1 - back} /></g>
        {[[760, 0], [980, 0.5]].map(([lx, p], i) => <g key={i} transform={`translate(${lx} 0)`}><path d="M0 0V70" stroke={BK} strokeWidth={8} /><path d="M-70 110L-40 64H40L70 110Z" fill={BK} /><path d="M-66 110H66L190 860H-190Z" fill="#fff" opacity={0.35 + 0.05 * wave(t, 2, p)} /></g>)}
        <rect x={-30} y={860} width={W + 60} height={250} fill="#b9c5cf" /><rect x={-30} y={860} width={W + 60} height={14} fill="#8f9dab" /><rect x={-30} y={930} width={wall + 30} height={26} fill={BK} /><path d={`M-30 943H${wall}`} stroke={YL} strokeWidth={5} strokeDasharray="46 26" />{Array.from({length: 9}, (_, i) => <Mk key={i} x={80 + i * 150} />)}
        {/* dinding */}
        <ellipse cx={wall + 120} cy={936} rx={190} ry={20} fill="#6e7d8b" opacity={0.6} /><path d={`M${wall + 200} 420L${wall + 330} 900H${wall + 200}Z`} fill="#8f9dab" /><path d={`M${wall + 200} 420L${wall + 330} 900`} stroke={BK} strokeWidth={14} /><rect x={wall} y={380} width={200} height={540} fill="url(#hz)" clipPath="url(#wl)" /><rect x={wall} y={380} width={200} height={540} rx={8} fill="none" stroke={BK} strokeWidth={9} />
        {/* kereta */}
        <g transform={`translate(${x} 0)`}><ellipse cx={10} cy={944} rx={300} ry={16} fill="#6e7d8b" opacity={0.6} />
          <path d={`M-280 840H${210}L${276 - 46 * crush} 800V876H-280Z`} fill="#4d6fd0" stroke={BK} strokeWidth={8} strokeLinejoin="round" /><path d={`M${230 - 10 * crush} 820L${246 - 22 * crush} ${842 + 6 * crush}L${240 - 30 * crush} 866`} stroke={BK} strokeWidth={6} fill="none" opacity={crush} /><rect x={-280} y={852} width={480} height={18} fill="#35509f" /><rect x={-292} y={650} width={34} height={196} rx={10} fill="#4d6fd0" stroke={BK} strokeWidth={8} /><g transform="translate(-80 858)"><Mark r={24} /></g>
          <path d={`M${150} 840V700L${128} 676`} stroke={BK} strokeWidth={17} fill="none" strokeLinecap="round" /><path d={`M${150} 840V700L${128} 676`} stroke="#9fb3ee" strokeWidth={6} fill="none" strokeLinecap="round" />
          {[-190, 140].map((wx) => <g key={wx} transform={`translate(${wx} 896) rotate(${wh})`}><circle r={44} fill={BK} /><circle r={22} fill="#dfe6ee" />{[0, 90].map((a) => <path key={a} transform={`rotate(${a})`} d="M-20 0H20" stroke={BK} strokeWidth={6} />)}</g>)}
          {/* beg udara */}
          {bag > 0.02 && <g transform={`translate(128 690) scale(${bag})`}><path d="M10 30C-60 60 -150 20 -164 -60C-176 -150 -100 -214 -10 -200C60 -190 80 -120 70 -50C64 0 44 24 10 30Z" fill="#fff" stroke={BK} strokeWidth={8 / Math.max(0.3, bag)} /><path d="M-120 -40C-130 -110 -80 -160 -30 -160M-60 10C-30 20 10 10 30 -20" stroke="#c9d3dc" strokeWidth={12} fill="none" strokeLinecap="round" /></g>}
          {/* khinzir */}
          <g transform={`translate(-110 730) rotate(${lean} 0 110)`}><path d="M-150 -10C-196 -20 -190 -70 -160 -60C-140 -50 -160 -30 -176 -44" stroke={PD} strokeWidth={11} fill="none" strokeLinecap="round" />{[-86, -44, 40, 82].map((lx, i) => <path key={i} d={`M${lx - 22} 60V110H${lx + 22}V60Z`} fill={i % 2 ? PK : PD} stroke={BK} strokeWidth={7} strokeLinejoin="round" />)}
            <path d="M-150 0C-150 -90 -80 -134 10 -130C70 -130 116 -104 132 -60L164 -48V20L130 34C106 76 60 94 0 94C-90 94 -150 60 -150 0Z" fill={PK} stroke={BK} strokeWidth={8} strokeLinejoin="round" /><path d="M-140 24C-110 70 -60 84 0 84C60 84 100 66 124 30C60 56 -60 62 -140 24Z" fill={PD} opacity={0.7} /><path d="M66 -116L82 -168L118 -92Z" fill={PD} stroke={BK} strokeWidth={7} strokeLinejoin="round" /><ellipse cx={160} cy={-14} rx={17} ry={34} fill={PD} stroke={BK} strokeWidth={7} /><circle cx={160} cy={-24} r={5} fill={BK} /><circle cx={160} cy={-4} r={5} fill={BK} />
            {t > HIT && t < 0.5 ? <path d="M88 -58l20 12l-20 10" stroke={BK} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : <circle cx={98} cy={-46} r={10 * (t > 0.6 && t < 0.62 ? 0.2 : 1)} fill={BK} />}<path d="M-40 -124H20" stroke={BK} strokeWidth={13} strokeLinecap="round" /><g transform="translate(-30 -20)"><Mark r={36} /></g><path d="M-118 -80C-96 -104 -70 -112 -52 -114" stroke="#fff" strokeWidth={12} strokeLinecap="round" fill="none" opacity={0.75} /><path d="M-150 30L40 -128" stroke={BK} strokeWidth={15} opacity={0.0} /></g>
          <path d="M-270 680C-190 640 -140 690 -120 820" stroke={BK} strokeWidth={13} fill="none" strokeLinecap="round" /></g>
        {fl > 0.02 && <g transform={`translate(${wall - 6} 800) scale(${0.6 + fl * 0.6})`} opacity={fl}>{Array.from({length: 11}, (_, i) => <path key={i} transform={`rotate(${-160 + i * 32 - 90})`} d="M-14 -60L0 -190L14 -60Z" fill={i % 2 ? '#fff' : '#ff5a4c'} />)}</g>}
        {t > HIT && t < 0.62 && Array.from({length: 12}, (_, i) => { const q = post / 0.2, a = -2.9 + (i / 11) * 2.2, v = 260 + (i % 4) * 90; return <rect key={i} x={-9} y={-9} width={18} height={14} fill={[YL, '#4d6fd0', BK][i % 3]} transform={`translate(${wall - 20 + Math.cos(a) * v * q} ${810 + Math.sin(a) * v * q + 400 * q * q}) rotate(${q * 500 + i * 40})`} opacity={Math.max(0, 1 - q)} />; })}
      </g><path d="" strokeWidth={S(0) * TAU} />
    </svg></AbsoluteFill>
  );
};
const Mk: React.FC<{x: number}> = ({x}) => <g transform={`translate(${x} 1010)`}><Mark r={20} /></g>;
