import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Kapur di papan hitam: keratan lombong bawah tanah; kipas pengudaraan, aliran udara, troli arang dan lampu amaran. */
const CK = '#eef1ec', YE = '#ffd54a', RE = '#ff7d6b', BG = '#23282b';
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const SM = (() => { const r = mulberry32(5); return Array.from({length: 26}, () => [r() * W, r() * H, 120 + r() * 300, 20 + r() * 60, r() * 50 - 25]); })();
const HT = (() => { const r = mulberry32(23); let d = ''; for (let i = 0; i < 560; i++) { const x = r() * W, y = 370 + r() * 700; const inT = (y > 505 && y < 655 && x > 300) || (y > 795 && y < 960 && x > 300) || (x > 285 && x < 445); if (!inT) d += `M${x.toFixed(0)} ${y.toFixed(0)}l${(8 + r() * 16).toFixed(0)} ${(-8 - r() * 14).toFixed(0)}`; } return d; })();
const RK = (() => { const r = mulberry32(8); return Array.from({length: 24}, () => { const x = 480 + r() * 1400, y = [700, 740, 1005, 1035, 430, 455][Math.floor(r() * 6)], s = 9 + r() * 15; return `M${x} ${y}l${s} ${-s * 0.6}l${s} ${s * 0.4}l${-s * 0.3} ${s}l${-s * 1.3} ${s * 0.1}Z`; }).join(''); })();
const wob = (x0: number, x1: number, y: number, s: number) => { const r = mulberry32(s); let d = `M${x0} ${y}`; for (let x = x0; x < x1; x += 60) d += `Q${x + 30} ${(y + (r() - 0.5) * 22).toFixed(1)} ${Math.min(x1, x + 60)} ${(y + (r() - 0.5) * 9).toFixed(1)}`; return d; };
const AIR = ['M365 330V560Q365 582 390 582H1900', 'M345 330V860Q345 882 372 882H1900', 'M385 330V540Q385 556 404 556H1900', 'M365 330V840Q365 856 390 856H1900'];
const Cart: React.FC<{x: number; y: number; s: number; t: number; dir: number}> = ({x, y, s, t, dir}) => <g transform={`translate(${x} ${y}) scale(${dir * s} ${s})`} fill="none" stroke={CK} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round"><path d="M-58 -26L-70 -84H70L58 -26Z" fill={BG} /><path d="M-62 -66H62M-30 -82V-28M0 -82V-28M30 -82V-28" strokeWidth={3} opacity={0.7} /><path d="M-60 -86Q-46 -112 -30 -98Q-16 -126 4 -106Q22 -122 34 -98Q52 -108 62 -86" stroke={YE} fill={YE} fillOpacity={0.25} />{[-34, 34].map((q) => <g key={q} transform={`translate(${q} -14) rotate(${t})`}><circle r={15} fill={BG} /><path d="M-10 0H10M0 -10V10" strokeWidth={4} /></g>)}</g>;
export const Y393MineVentilation: React.FC = () => {
  const t = useT(), v = (x: number) => x < 0.3 ? x : x < 0.42 ? 0.3 + (x - 0.3) - ((x - 0.3) ** 2) / 0.24 : x < 0.6 ? 0.36 : x < 0.72 ? 0.36 + ((x - 0.6) ** 2) / 0.24 : 0.42 + (x - 0.72), fan = (v(t) / v(1)) * 360 * 8, al = ss(0.36, 0.44, t) * (1 - ss(0.64, 0.74, t)), air = 1 - al * 0.85, fl = al * (0.6 + 0.4 * wave(t, 10));
  return (
    <AbsoluteFill style={{background: BG}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="gb"><stop offset="0" stopColor="#dfe6e2" stopOpacity="0.09" /><stop offset="1" stopColor="#dfe6e2" stopOpacity="0" /></radialGradient><radialGradient id="rg"><stop offset="0" stopColor={RE} stopOpacity="0.5" /><stop offset="1" stopColor={RE} stopOpacity="0" /></radialGradient><radialGradient id="yg"><stop offset="0" stopColor={YE} stopOpacity="0.4" /><stop offset="1" stopColor={YE} stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill={BG} />{SM.map(([x, y, a, b, r], i) => <ellipse key={i} cx={x} cy={y} rx={a} ry={b} fill="url(#gb)" transform={`rotate(${r} ${x} ${y})`} />)}
        <path d={HT} stroke={CK} strokeWidth={3} opacity={0.23} strokeLinecap="round" /><path d={RK} stroke={CK} strokeWidth={3} fill="none" opacity={0.45} />
        {/* terowong */}
        <g fill="none" stroke={CK} strokeWidth={7} strokeLinecap="round"><path d={`${wob(0, 285, 366, 1)}M285 366V990Q285 1002 300 1002H1920`} /><path d={wob(445, 1920, 366, 2)} /><path d="M445 366V500" /><path d={wob(445, 1920, 504, 3)} /><path d={wob(445, 1920, 660, 4)} /><path d="M445 660V792" /><path d={wob(445, 1920, 792, 5)} /></g>
        {/* rel + tiang kayu */}
        {[652, 960].map((y, k) => <g key={y} stroke={CK} strokeWidth={5} fill="none"><path d={`M${k ? 300 : 450} ${y}H1920`} />{Array.from({length: 34}, (_, i) => <path key={i} d={`M${470 + i * 44} ${y + 3}v11`} strokeWidth={8} opacity={0.6} />)}</g>)}
        {[640, 980, 1320, 1660].map((x, i) => <g key={x} stroke={YE} strokeWidth={6} fill="none" opacity={0.85}><path d={`M${x} 648V516H${x + 120}V648M${x + 8} 540L${x + 30} 518M${x + 112} 540L${x + 90} 518`} /><path d={`M${x + 90} 956V806H${x + 210}V956M${x + 98} 830L${x + 120} 808M${x + 202} 830L${x + 180} 808`} /><g transform={`translate(${x + 60} 520) rotate(${7 * wave(t, 2, i * 0.2)})`}><circle cy={26} r={64} fill="url(#yg)" stroke="none" opacity={1 - al} /><path d="M0 0V16M-12 28L-8 16H8L12 28Z" strokeWidth={4} fill={al > 0.5 ? RE : YE} stroke={al > 0.5 ? RE : YE} /></g></g>)}
        {/* aliran udara */}
        {AIR.map((d, i) => <path key={i} d={d} fill="none" stroke={al > 0.6 ? RE : '#bfe3ee'} strokeWidth={5} strokeDasharray="44 66" strokeDashoffset={-((v(t) / v(1)) * 110 * 16) - i * 31} opacity={0.15 + 0.7 * air} strokeLinecap="round" />)}
        {/* troli */}
        <Cart x={420 + ((t + 0.1) % 1) * 1700} y={652} s={0.86} t={t * 360 * 5} dir={1} /><Cart x={420 + ((t + 0.6) % 1) * 1700} y={652} s={0.86} t={t * 360 * 5} dir={1} /><Cart x={2060 - ((t + 0.35) % 1) * 1700} y={960} s={1} t={t * 360 * 5} dir={-1} /><Cart x={2060 - ((t + 0.85) % 1) * 1700} y={960} s={1} t={t * 360 * 5} dir={-1} />
        {/* lif */}
        <path d="M325 300V990M405 300V990" stroke={CK} strokeWidth={3} opacity={0.5} strokeDasharray="10 9" />{(() => { const y = 640 - 225 * wave(t, 1, 0.25); return <g fill={BG} stroke={CK} strokeWidth={6}><path d={`M365 300V${y - 50}`} /><path d={`M322 ${y + 50}V${y - 30}L365 ${y - 56}L408 ${y - 30}V${y + 50}Z`} /><path d={`M322 ${y - 26}L408 ${y + 48}M408 ${y - 26}L322 ${y + 48}`} strokeWidth={3} opacity={0.6} /></g>; })()}
        {/* menara + rumah kipas di permukaan */}
        <g fill="none" stroke={CK} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round"><path d="M285 364L340 180H390L445 364M302 306H428M320 246H410M302 306L410 246M428 306L320 246" /><g transform={`translate(365 160) rotate(${360 * wave(t, 1, 0.25)})`}><circle r={40} fill={BG} /><path d="M-36 0H36M0 -36V36" strokeWidth={4} /></g>
          <path d="M560 364V236H770V364" fill={BG} /><path d="M446 330H560M446 296H520L560 262" /><path d="M770 268L850 224V364H770" /></g><circle cx={665} cy={300} r={57} fill={BG} stroke={CK} strokeWidth={6} /><g transform={`translate(665 300) rotate(${fan})`}>{[0, 72, 144, 216, 288].map((a) => <path key={a} d="M0 0C-22 -16 -20 -44 4 -50C14 -34 12 -14 0 0Z" fill={al > 0.5 ? RE : CK} fillOpacity={0.55} stroke={al > 0.5 ? RE : CK} strokeWidth={4} transform={`rotate(${a})`} />)}<circle r={8} fill={CK} /></g>
        {[0, 1, 2].map((i) => { const k = (t * 5 + i / 3) % 1; return <path key={i} d={`M${870 + k * 150} ${250 + i * 34}q18 -14 36 0t36 0`} fill="none" stroke="#bfe3ee" strokeWidth={5} opacity={Math.sin(Math.PI * k) * air} strokeLinecap="round" />; })}
        {/* lampu amaran */}
        <circle cx={665} cy={206} r={130} fill="url(#rg)" opacity={fl} /><path d="M640 234V212A25 25 0 0 1 690 212V234Z" fill={al > 0.3 ? RE : BG} stroke={al > 0.3 ? RE : CK} strokeWidth={6} />{al > 0.05 && [0, 45, -45].map((a) => <path key={a} d="M0 -46V-72" stroke={RE} strokeWidth={7} strokeLinecap="round" transform={`translate(665 216) rotate(${a})`} opacity={fl} />)}{[840, 1180, 1520].map((x, i) => <g key={x}><circle cx={x} cy={818} r={80} fill="url(#rg)" opacity={al * (0.5 + 0.5 * wave(t, 10, i / 3))} /><circle cx={x} cy={812} r={13} fill={al > 0.3 ? RE : BG} stroke={al > 0.3 ? RE : CK} strokeWidth={5} /></g>)}
        {/* gas */}
        {Array.from({length: 9}, (_, i) => { const k = (t * 3 + i / 9) % 1; return <circle key={i} cx={1130 + i * 88 + 22 * Math.sin(k * 6.283)} cy={940 - k * 120} r={9 + (i % 4) * 5} fill="none" stroke={RE} strokeWidth={4} strokeDasharray="7 6" opacity={al * Math.sin(Math.PI * k)} />; })}
      </svg>
      <div style={{position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(35,40,43,0.75) 1px, transparent 1.4px)', backgroundSize: '5px 5px'}} />
    </AbsoluteFill>
  );
};
