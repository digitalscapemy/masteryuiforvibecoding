import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Keratan acuan pasir: loyang pijar dituang dari mangkuk pijar, rongga teko kopi terisi, menyejuk jadi loyang, kemudian kosong. */
const sm = (v: number) => { const x = Math.max(0, Math.min(1, v)); return x * x * (3 - 2 * x); };
const MX = 760, SP = 524; // pusat acuan, bibir corong
const POT = 'M-24 610C-24 640 -40 660 -62 690C-110 748 -128 800 -124 860C-120 910 -100 940 -92 962H92C100 940 120 910 124 860C128 800 110 748 62 690C40 660 24 640 24 610Z';
const SPOUT = 'M-92 740C-150 726 -190 690 -232 640L-250 652C-226 720 -190 790 -112 826Z', HAND = 'M78 716C190 676 236 756 214 842C200 892 160 912 112 906L114 878C150 880 178 866 186 832C200 772 164 728 92 750Z';
const SAND = (() => { const r = mulberry32(8); return Array.from({length: 520}, () => ({x: 330 + r() * 860, y: 520 + r() * 500, s: 1.2 + r() * 3.4, c: r()})); })();
const SPK = (() => { const r = mulberry32(18); return Array.from({length: 60}, () => ({p: r(), a: -Math.PI * (0.1 + r() * 0.8), d: 80 + r() * 330, s: 1.5 + r() * 3.4, k: 2 + Math.floor(r() * 3)})); })();

export const M196BrassCasting: React.FC = () => {
  const t0 = useT(), t = (t0 + 0.44) % 1;
  const pour = sm((t - 0.06) / 0.05) * (1 - sm((t - 0.56) / 0.04)), fill = sm((t - 0.1) / 0.46), hot = 1 - 0.86 * sm((t - 0.58) / 0.24), gone = 1 - sm((t - 0.9) / 0.09), tilt = 6 + 52 * sm((t - 0.0) / 0.09) * (1 - sm((t - 0.57) / 0.12));
  const lvl = 966 - fill * 420, mc = (k: number) => `hsl(${30 + k * 18} ${70 + k * 30}% ${38 + k * 30}%)`, gl = pour * 0.6 + fill * hot * gone * 0.7, fx = 0.94 + 0.06 * wave(t0, 7);
  const px = MX, py = 384, LY = 378 - (1 - (tilt - 6) / 52) * 215;
  return (
    <AbsoluteFill style={{background: '#0c0807'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" gradientUnits="userSpaceOnUse" cx={MX} cy={560} r={1150}><stop offset="0" stopColor="#7a3a12" stopOpacity={0.35 + 0.6 * gl} /><stop offset="0.45" stopColor="#3a1a0a" stopOpacity={0.35 + 0.35 * gl} /><stop offset="1" stopColor="#0c0807" stopOpacity="0" /></radialGradient>
          <radialGradient id="g"><stop offset="0" stopColor="#fff0a8" stopOpacity="0.9" /><stop offset="0.3" stopColor="#ffa52e" stopOpacity="0.45" /><stop offset="1" stopColor="#ff7a1a" stopOpacity="0" /></radialGradient>
          <linearGradient id="sd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a5a38" /><stop offset="1" stopColor="#4a2c1a" /></linearGradient>
          <linearGradient id="cr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#2a2325" /><stop offset="0.4" stopColor="#7d6a64" /><stop offset="1" stopColor="#1a1416" /></linearGradient>
          <linearGradient id="ir" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6d6666" /><stop offset="1" stopColor="#211c1d" /></linearGradient>
          <linearGradient id="ml" gradientUnits="userSpaceOnUse" x1={-250} y1="0" x2={230} y2="0"><stop offset="0" stopColor={mc(hot * 0.75)} /><stop offset="0.45" stopColor={mc(Math.min(1.1, hot * 1.05 + 0.12))} /><stop offset="1" stopColor={mc(hot * 0.7)} /></linearGradient>
          <clipPath id="cv"><path d={`${POT}${SPOUT}${HAND}M-13 540H13V620H-13Z`} transform={`translate(${MX} 0)`} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="#0f0a09" />{Array.from({length: 11}, (_, y) => Array.from({length: 13}, (_, x) => <rect key={`${x}_${y}`} x={x * 164 - (y % 2) * 82} y={y * 84} width={157} height={77} rx={4} fill={`rgb(${24 + ((x * 5 + y * 3) % 7)} ${17 + ((x + y * 2) % 4)} 16)`} />))}
        <rect width={W} height={H} fill="url(#bg)" /><rect y={1024} width={W} height={60} fill="#070404" />
        {/* hasil siap di rak kanan: siluet loyang */}
        <path d="M1330 850H1880V868H1330Z" fill="#2b1a10" /><path d="M1330 850H1880" stroke="#a8642c" strokeWidth={3} opacity={0.4 + 0.5 * gl} />{[[1430, 0.36], [1610, 0.46], [1780, 0.32]].map(([x, s], i) => <g key={i} transform={`translate(${x} ${850 - 962 * s}) scale(${s})`}><path d={`${POT}${SPOUT}${HAND}`} fill="#7a4e1c" /><path d="M-40 690C-90 760 -104 820 -96 900" stroke="#ffcf7a" strokeWidth={18} strokeLinecap="round" fill="none" opacity={0.35 + 0.6 * gl} /><path d="M-40 610C-40 560 -20 540 0 520C20 540 40 560 40 610Z" fill="#8f5f24" /><circle cy={508} r={15} fill="#a8742e" /></g>)}
        {/* rangka acuan + pasir */}
        <rect x={300} y={500} width={920} height={530} rx={8} fill="url(#ir)" stroke="#0a0606" strokeWidth={5} /><rect x={330} y={520} width={860} height={500} fill="url(#sd)" />
        {SAND.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill={s.c > 0.6 ? '#c08a5a' : s.c > 0.3 ? '#2f1a0e' : '#6d4326'} opacity={0.55} />)}
        <path d="M330 776H1190" stroke="#2a160b" strokeWidth={5} opacity={0.7} />{[[276, 740], [1200, 740]].map(([x, y]) => <g key={x}><rect x={x} y={y} width={44} height={70} rx={6} fill="url(#ir)" stroke="#0a0606" strokeWidth={3} /><circle cx={x + 22} cy={y + 35} r={9} fill="#0a0606" /></g>)}
        <path d={`M${MX - 78} 516L${MX - 14} 566V600H${MX + 14}V566L${MX + 78} 516Z`} fill="#1a0c06" />
        {/* haba meresap dalam pasir */}
        <ellipse cx={MX} cy={(lvl + 980) / 2} rx={330} ry={Math.max(20, (980 - lvl) * 0.75)} fill="url(#g)" opacity={0.75 * hot * fill * gone * fx} />
        <g transform={`translate(${MX} 0)`}><path d={`${POT}${SPOUT}${HAND}`} fill="#160a05" stroke="#c08a5a" strokeOpacity={0.4} strokeWidth={5} /><rect x={-13} y={560} width={26} height={60} fill="#160a05" /></g>
        <g clipPath="url(#cv)" opacity={gone}><g transform={`translate(${MX} 0)`}><path d={`M-270 ${lvl + wave(t0, 6) * 3 * pour}Q0 ${lvl - wave(t0, 6) * 5 * pour} 270 ${lvl + wave(t0, 6) * 3 * pour}V1000H-270Z`} fill="url(#ml)" /><path d={`M-270 ${lvl + 4}H270`} stroke="#fff6c8" strokeWidth={9} opacity={0.85 * hot} /><path d="M-56 706C-98 766 -108 826 -100 900" stroke="#fff3c4" strokeWidth={15} strokeLinecap="round" fill="none" opacity={fill > 0.6 ? 0.55 : 0} /><path d="M100 800C108 840 100 890 86 930" stroke="#fff3c4" strokeWidth={7} strokeLinecap="round" fill="none" opacity={fill > 0.6 ? 0.35 : 0} /></g></g>
        {pour > 0.01 && <g><path d={`M${MX - 10 * pour} 540L${MX - 6 * pour} ${lvl}H${MX + 6 * pour}L${MX + 10 * pour} 540Z`} fill="#ffe890" clipPath="url(#cv)" /></g>}
        {/* aliran */}
        <g opacity={pour > 0.02 ? 1 : 0}><circle cx={px} cy={530} r={190} fill="url(#g)" opacity={pour * fx} /><path d={`M${px - 19 * pour} ${py}C${px - 15 * pour + wave(t0, 8) * 2} 440 ${px - 10 * pour} 480 ${px - 12 * pour} 560H${px + 12 * pour}C${px + 10 * pour} 480 ${px + 15 * pour + wave(t0, 8) * 2} 440 ${px + 19 * pour} ${py}Z`} fill="#ffc84a" /><path d={`M${px - 8 * pour} ${py + 4}V560H${px + 6 * pour}V${py + 4}Z`} fill="#fffbe0" /></g>
        <path d={`M${MX - 60} 530L${MX - 14} 566H${MX + 14}L${MX + 60} 530Z`} fill="#ffb63a" opacity={0.95 * pour} />
        {/* mangkuk pijar pada rantai */}
        <g transform={`translate(${px} ${LY}) rotate(${-tilt})`}>
          <g transform="translate(184 50)"><path d="M-160 -70C-150 90 -100 170 0 174C100 170 150 90 160 -70Z" fill="url(#cr)" stroke="#0a0606" strokeWidth={5} /><path d="M-160 -70L-184 -50L-154 -34Z" fill="#7d6a64" /><path d="M-120 60C-90 130 -50 150 0 152" stroke="#ff9a3c" strokeWidth={8} fill="none" opacity={0.35 + 0.3 * wave(t0, 3)} strokeLinecap="round" /><rect x={-168} y={-4} width={336} height={26} rx={8} fill="url(#ir)" stroke="#0a0606" strokeWidth={3} /><ellipse cy={-70} rx={160} ry={34} fill="#3a2c2a" /><ellipse cy={-68} rx={142} ry={27} fill="#ffb43a" /><ellipse cx={-20} cy={-70} rx={96} ry={15} fill="#fff3b0" opacity={fx} /><circle cx={0} cy={-80} r={170} fill="url(#g)" opacity={0.5 * fx} /></g>
        </g>
        {(() => { const a = (-tilt * Math.PI) / 180, hx = px + 184 * Math.cos(a) - 59 * Math.sin(a), hy = LY + 184 * Math.sin(a) + 59 * Math.cos(a); return <g><path d={`M${hx} ${hy}L${hx + 26} -20`} stroke="#0a0606" strokeWidth={17} /><path d={`M${hx} ${hy}L${hx + 26} -20`} stroke="#8a7a74" strokeWidth={9} strokeDasharray="22 7" /><circle cx={hx} cy={hy} r={20} fill="url(#ir)" stroke="#0a0606" strokeWidth={4} /></g>; })()}
        {SPK.map((s, i) => { const p = (t0 * s.k + s.p) % 1; return <circle key={i} cx={px + Math.cos(s.a) * s.d * p} cy={528 + Math.sin(s.a) * s.d * p + p * p * 240} r={s.s * (1 - p * 0.7)} fill={i % 3 ? '#ffc04a' : '#fff0b0'} opacity={pour * (1 - p) * Math.min(1, p * 9)} />; })}
        <g opacity={0}><circle r={TAU} /></g>
      </svg>
    </AbsoluteFill>
  );
};
