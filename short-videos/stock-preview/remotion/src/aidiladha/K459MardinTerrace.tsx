import React, {useMemo} from 'react';
import {f1, H, Lg, mod, mulberry32, Rg, Svg, times, useT, W, wave} from './K401CounterchangeCamels';

/** Teres batu Mardin gaya cat air: gerbang berukir di kiri, meja sarapan bertaplak, dataran Mesopotamia kabur; layang-layang berpusing. */
export const K459MardinTerrace: React.FC = () => {
  const t = useT();
  const wash = useMemo(() => { const r = mulberry32(12); return times(60, () => { const x = r() * W, y = r() * H, R = 40 + r() * 150; let d = ''; for (let i = 0; i <= 14; i++) { const a = (i / 14) * 6.2832, q = R * (0.8 + r() * 0.35); d += `${i ? 'L' : 'M'}${f1(x + q * Math.cos(a))} ${f1(y + q * 0.6 * Math.sin(a))}`; } return {d: d + 'Z', o: 0.03 + r() * 0.05, w: r() > 0.5}; }); }, []);
  const fields = useMemo(() => { const r = mulberry32(3); return times(46, (i) => { const y = 566 + (i / 46) ** 1.5 * 250, h = 5 + (i / 46) * 20, x = r() * 1500 + 300, w = 180 + r() * 420; return {d: `M${f1(x)} ${f1(y)}Q${f1(x + w * 0.5)} ${f1(y - h * 0.4)} ${f1(x + w)} ${f1(y + 2)}L${f1(x + w * 0.94)} ${f1(y + h)}Q${f1(x + w * 0.4)} ${f1(y + h * 1.2)} ${f1(x - 20)} ${f1(y + h)}Z`, c: ['#cdb06a', '#a9ac6c', '#dcc48a', '#8fa07a', '#c99a62'][Math.floor(r() * 5)]}; }); }, []);
  const st = '#e3b56c', stl = '#f3d49a', std = '#b98242';
  return (
    <Svg bg="#fbf3e2">
      <defs><Lg id="sk" s={[[0, '#8fbfe0', 0.9], [0.4, '#cfe2ea', 0.85], [0.56, '#fbe3c0', 0.9]]} /><Lg id="hz" s={[[0, '#a9bccf', 0], [0.5, '#c7ccd2', 0.85], [1, '#e2d3b0', 0]]} /><Rg id="sn" s={[[0, '#fff7da'], [0.3, '#ffeeb8', 0.7], [1, '#ffeeb8', 0]]} /></defs>
      <rect width={W} height={620} fill="url(#sk)" /><circle cx={1500} cy={330} r={460} fill="url(#sn)" />
      {times(4, (i) => { const x = mod(i * 620 + t * 2480, 2480) - 300; return <g key={i} transform={`translate(${f1(x)} ${150 + (i % 3) * 90})`} fill="#ffffff"><path d="M-150 20C-150 -14 -96 -26 -70 -8C-54 -44 10 -44 26 -12C54 -34 110 -18 112 14C140 16 150 30 120 34H-130C-150 34 -156 26 -150 20Z" opacity={0.6} /><path d="M-110 24C-100 -4 -66 -8 -50 6C-30 -20 14 -18 26 6C50 -8 88 2 92 24Z" opacity={0.5} /></g>; })}
      <path d="M0 560H1920V860H0Z" fill="#d9c08a" /><path d="M900 566L1080 536L1210 552L1380 520L1530 548L1700 528L1920 556V580H900Z" fill="#a8b4c6" opacity={0.8} />
      {fields.map((q, i) => <path key={i} d={q.d} fill={q.c} opacity={0.5} />)}<rect y={500} width={W} height={200} fill="url(#hz)" opacity={0.9 + 0.08 * wave(t, 1)} />
      {/* bandar batu di cerun kiri tengah */}
      {times(26, (i) => { const r = mulberry32(i * 5 + 2), k = Math.floor(i / 7), x = 560 + (i % 7) * 74 + k * 22 + r() * 20, y = 640 + k * 62 + (i % 7) * 10; return <g key={i} transform={`translate(${f1(x)} ${f1(y)})`}><rect width={84} height={66} fill={['#e6c083', '#dcae69', '#f0d09a'][i % 3]} opacity={0.95} /><rect x={70} width={14} height={66} fill="#a9773c" opacity={0.6} /><path d="M0 0h84" stroke="#fff2cf" strokeWidth={5} />{[14, 42].map((u) => <path key={u} d={`M${u} 46V26Q${u + 8} 14 ${u + 16} 26V46Z`} fill="#7a5230" opacity={0.75} />)}</g>; })}
      {/* teres */}
      <path d={`M0 850H${W}V${H}H0Z`} fill="#eccb8f" /><path d={times(7, (i) => `M0 ${880 + i * i * 6}H${W}`).join('') + times(17, (i) => `M${960 + (i - 8) * 120} 850L${960 + (i - 8) * 240} ${H}`).join('')} stroke={std} strokeOpacity={0.4} strokeWidth={3} />
      {/* langkan */}
      <g><rect x={420} y={726} width={1500} height={28} fill={stl} /><rect x={420} y={748} width={1500} height={8} fill={std} opacity={0.6} /><rect x={420} y={842} width={1500} height={24} fill={st} />{times(23, (i) => <g key={i} transform={`translate(${462 + i * 66} 756)`}><path d="M-13 0H13L8 22C20 38 20 56 8 70L13 86H-13L-8 70C-20 56 -20 38 -8 22Z" fill={stl} /><path d="M4 0H13L8 22C20 38 20 56 8 70L13 86H4C10 60 10 30 4 0Z" fill={std} opacity={0.5} /></g>)}</g>
      {/* gerbang batu kiri */}
      <path d={`M0 0H470V${H}H0Z`} fill={st} /><path d={times(16, (j) => `M0 ${j * 70}H470` + times(4, (i) => `M${i * 130 + (j % 2) * 65} ${j * 70}v70`).join('')).join('')} stroke={std} strokeOpacity={0.38} strokeWidth={3} /><path d={`M96 ${H}V430Q100 210 235 150Q370 210 374 430V${H}Z`} fill={stl} /><path d={`M126 ${H}V440Q130 250 235 196Q340 250 344 440V${H}Z`} fill="#6b4526" /><path d={`M126 ${H}V440Q130 250 235 196V${H}Z`} fill="#8a5c34" />
      {times(13, (i) => { const a = Math.PI * (1.08 - (i / 12) * 1.16), x = 235 + 122 * Math.cos(a), y = 400 - 200 * Math.max(-0.2, Math.sin(a)); return <g key={i} transform={`translate(${f1(x)} ${f1(y)})`}>{times(6, (k) => <ellipse key={k} rx={4.4} ry={9} cy={-8} transform={`rotate(${k * 60})`} fill={std} opacity={0.75} />)}</g>; })}
      {[180, 290].map((x) => <circle key={x} cx={x} cy={680} r={12} fill="none" stroke="#e2b456" strokeWidth={6} />)}<rect x={440} width={30} height={H} fill={std} opacity={0.5} />
      {/* bugenvila di tepi gerbang */}
      {times(70, (i) => { const r = mulberry32(i + 90), y = -10 + r() * 470 * (r() * 0.6 + 0.4), x = 380 + r() * 150 - y * 0.12 + 7 * wave(t, 1, r()); return <circle key={i} cx={f1(x)} cy={f1(y)} r={f1(12 + r() * 15)} fill={['#d8447a', '#ef7aa2', '#b82f63', '#6f9a4a'][Math.floor(r() * 4)]} opacity={0.62} />; })}
      {/* meja */}
      <g transform="translate(860 900)"><ellipse cx={10} cy={140} rx={250} ry={26} fill="#7a5230" opacity={0.35} /><path d="M-10 0V130M-70 134H50" stroke="#5a4030" strokeWidth={13} strokeLinecap="round" /><path d={`M-226 0C${f1(-236 + 6 * wave(t, 1))} 40 ${f1(-214 + 8 * wave(t, 2))} 80 ${f1(-206 + 12 * wave(t, 1, 0.1))} 104L${f1(-140 + 10 * wave(t, 1, 0.2))} 82L${f1(-70 + 10 * wave(t, 1, 0.3))} 110L${f1(0 + 10 * wave(t, 1, 0.4))} 84L${f1(70 + 10 * wave(t, 1, 0.5))} 110L${f1(140 + 10 * wave(t, 1, 0.6))} 82L${f1(206 + 12 * wave(t, 1, 0.7))} 104C214 70 230 40 226 0Z`} fill="#fbf6ea" /><path d={`M-222 30Q0 58 222 30M-214 60Q0 88 214 60`} stroke="#d2533f" strokeWidth={7} fill="none" /><ellipse rx={228} ry={34} fill="#fffaf0" /><ellipse rx={210} ry={27} fill="none" stroke="#d2533f" strokeWidth={5} />
        <g transform="translate(-110 -8)"><ellipse rx={56} ry={12} fill="#cfd9dc" /><path d="M-40 -4Q0 -46 40 -4Z" fill="#d99a52" /><path d="M-22 -16l10 -9M-2 -22l10 -9M18 -16l8 -7" stroke="#fbe0ae" strokeWidth={5} strokeLinecap="round" /></g>
        <g transform="translate(20 -6)"><path d="M-34 0C-40 -40 -22 -62 0 -62S40 -40 34 0Z" fill="#c4783a" /><path d="M34 -40C64 -44 60 -8 32 -14M-34 -34L-62 -56" fill="none" stroke="#a85f28" strokeWidth={9} strokeLinecap="round" /><path d="M-18 -62H18L10 -74H-10Z" fill="#a85f28" /><path d={`M-62 -62Q${f1(-74 + 8 * wave(t, 1))} -84 -62 -104T-64 -146`} stroke="#ffffff" strokeOpacity={0.6} strokeWidth={7} fill="none" strokeLinecap="round" /></g>
        {[112, 160].map((x) => <g key={x} transform={`translate(${x} 2)`}><path d="M-14 -44C-8 -26 -20 -14 -12 0H12C20 -14 8 -26 14 -44Z" fill="#b8451f" opacity={0.85} /><path d="M-14 -44H14" stroke="#fff" strokeWidth={4} /></g>)}</g>
      {/* layang-layang */}
      {times(9, (i) => { const k = 1 + (i % 2), a = 6.2832 * (k * t + i * 0.113), R = 150 + (i % 4) * 46, x = 1290 + R * 1.7 * Math.cos(a), y = 330 + R * 0.6 * Math.sin(a) + 22 * wave(t, 3, i * 0.2), f = -Math.sin(a), w = 9 + 7 * wave(t, 12, i * 0.3); return <g key={i} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1((Math.atan2(R * 0.6 * Math.cos(a), R * 1.7 * f) * 180) / Math.PI)}) scale(1.15)`}><path d={`M18 0Q0 -5 -14 0L-30 -7L-20 0L-30 7L-14 0Q0 5 18 0Z`} fill="#33405c" /><path d={`M4 0Q-8 ${f1(-w * 1.6)} -22 ${f1(-w * 2.4)}Q-4 ${f1(-w)} -4 0Q-4 ${f1(w)} -22 ${f1(w * 2.4)}Q-8 ${f1(w * 1.6)} 4 0Z`} fill="#33405c" /></g>; })}
      {wash.map((q, i) => <path key={i} d={q.d} fill={q.w ? '#ffffff' : '#8a5c34'} opacity={q.o} />)}
      <rect x={10} y={10} width={W - 20} height={H - 20} fill="none" stroke="#fffaf0" strokeWidth={26} strokeLinejoin="round" />
    </Svg>
  );
};
