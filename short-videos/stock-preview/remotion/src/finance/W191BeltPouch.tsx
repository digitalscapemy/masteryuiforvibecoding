import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bordir dan kulit: tali pinggang ditarik melalui gesper pada uncang duit; pinggang uncang mengecil, kedutan jahitan bertambah. */
type P = [number, number];
const r = mulberry32(72), X = 720, Y = 580;
const TW = Array.from({length: 900}, () => ({x: r() * W, y: r() * H, l: 8 + r() * 20, o: r()}));
/** Jahitan satin mengikut medan: garis pendek berselang mengikut lengkung lajur (u) dan baris (v). */
const COLS = 46, ROWS = 17, J = Array.from({length: COLS * ROWS}, () => r());

export const W191BeltPouch: React.FC = () => {
  const t = useT(), raw = 0.5 - 0.5 * Math.cos(TAU * t), k = Math.min(1, Math.max(0, (Math.floor(raw * 3.999) + Math.min(1, (raw * 3.999 % 1) * 1.6)) / 4)), q = 1 - 0.42 * k;
  const hw = (v: number) => { const a = v < 0.42 ? 170 + (v / 0.42) * 150 * 0.72 : 278, b = Math.sin(Math.PI * Math.min(1, 0.12 + v * 0.8)) ** 0.6 * 372; const nat = v < 0.18 ? 210 - v * 500 : b; const waist = Math.exp(-(((v - 0.52) / 0.15) ** 2)); void a; return nat * (1 - waist * (1 - q) * 1.0) + (1 - waist) * k * 16; };
  const yy = (v: number) => Y - 330 + v * 690, pt = (u: number, v: number): P => [X + u * hw(v), yy(v) + Math.cos(u * 1.5) * 26 * (v - 0.2)];
  const edge = 'M' + Array.from({length: 40}, (_, i) => pt(-1, i / 39).map((n) => n.toFixed(1)).join(' ')).join('L') + 'L' + Array.from({length: 24}, (_, i) => pt(-1 + (i / 23) * 2, 1).map((n) => n.toFixed(1)).join(' ')).join('L') + 'L' + Array.from({length: 40}, (_, i) => pt(1, 1 - i / 39).map((n) => n.toFixed(1)).join(' ')).join('L') + 'Z';
  const lay = [0, 1, 2, 3].map(() => [] as string[]); for (let j = 0; j < ROWS; j++) for (let i = 0; i < COLS; i++) { const u = -0.98 + (i / (COLS - 1)) * 1.96, z = J[j * COLS + i], v0 = Math.max(0, (j + (i % 2 ? 0.5 : 0)) / ROWS), v1 = Math.min(1, v0 + 1.02 / ROWS), a = pt(u, v0), b = pt(u, v1); const fold = Math.sin(u * 15 + 1) * (0.3 + 0.7 * k * Math.exp(-(((v0 - 0.52) / 0.3) ** 2))), sh = u * 0.55 - fold * 0.7 + (z - 0.5) * 0.5; lay[sh < -0.35 ? 0 : sh < 0.1 ? 1 : sh < 0.55 ? 2 : 3].push(`M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}`); }
  const by = yy(0.52) + 14, bw = hw(0.52) + 14, belt = (o: number, y: number) => `M${X - bw - o} ${by - y}Q${X} ${by - y + 48} ${X + bw + o} ${by - y}V${by + y}Q${X} ${by + y + 48} ${X - bw - o} ${by + y}Z`;
  const pull = k * 250, ex = X + 96 + pull, tail = `M${X + 60} ${by + 6}C${X + 220} ${by + 34} ${ex + 160} ${by - 30 + wave(t, 2) * 10} ${ex + 330} ${by + 26 + wave(t, 2, 0.1) * 16}`;
  return (
    <AbsoluteFill style={{background: '#d8b184'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="tw" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="#d9b48a" /><path d="M-3 10L10 -3M4 17L17 4" stroke="#c79d6e" strokeWidth="3.4" /><path d="M-3 13L13 -3" stroke="#ecd0ab" strokeWidth="1.8" opacity=".8" /></pattern><radialGradient id="vg" cx=".42" cy=".48" r=".8"><stop offset=".45" stopColor="#5a3416" stopOpacity="0" /><stop offset="1" stopColor="#5a3416" stopOpacity=".5" /></radialGradient><linearGradient id="lt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b5642f" /><stop offset=".5" stopColor="#8f4a1e" /><stop offset="1" stopColor="#5f2d0f" /></linearGradient><linearGradient id="gd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff2ba" /><stop offset=".5" stopColor="#e0a63a" /><stop offset="1" stopColor="#8f5f12" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#tw)" />{TW.map((q2, i) => <path key={i} d={`M${q2.x} ${q2.y}l${q2.l} ${-q2.l}`} stroke={q2.o > 0.5 ? '#f3dcbc' : '#a97c4c'} strokeWidth={2.4} opacity={0.22} />)}
        <path d={edge} fill="#3a1f0c" opacity={0.32} transform="translate(20 26)" /><path d={edge} fill="#173f2a" stroke="#173f2a" strokeWidth={13} strokeLinejoin="round" />
        {lay.map((d, i) => <path key={i} d={d.join('')} stroke={['#6cb583', '#3f8f5e', '#2c7048', '#1d5236'][i]} strokeWidth={15 - i * 0.4} strokeLinecap="round" fill="none" />)}
        {/* mulut uncang: syiling dan tali kerut */}
        <path d={`M${X - 214} ${Y - 344}C${X - 240} ${Y - 420} ${X - 120} ${Y - 390} ${X - 90} ${Y - 424}C${X - 50} ${Y - 384} ${X + 50} ${Y - 384} ${X + 90} ${Y - 424}C${X + 120} ${Y - 390} ${X + 240} ${Y - 420} ${X + 214} ${Y - 344}C${X + 160} ${Y - 300} ${X - 160} ${Y - 300} ${X - 214} ${Y - 344}Z`} fill="#2c7048" stroke="#173f2a" strokeWidth={9} strokeLinejoin="round" />{Array.from({length: 27}, (_, i) => <path key={i} d={`M${X - 190 + i * 14.6} ${Y - 326 + Math.sin((i / 26) * Math.PI) * 16}L${X - 200 + i * 15.4} ${Y - 380 - Math.abs(Math.sin(i * 0.36)) * 20}`} stroke={i % 2 ? '#6cb583' : '#3f8f5e'} strokeWidth={11} strokeLinecap="round" />)}
        <path d={`M${X - 150} ${yy(0.13)}Q${X} ${yy(0.13) + 36} ${X + 150} ${yy(0.13)}`} stroke="#8f5f12" strokeWidth={21} fill="none" strokeLinecap="round" /><path d={`M${X - 150} ${yy(0.13)}Q${X} ${yy(0.13) + 36} ${X + 150} ${yy(0.13)}`} stroke="#f0c463" strokeWidth={15} fill="none" strokeLinecap="round" strokeDasharray="13 8" />{[-1, 1].map((d) => <path key={d} d={`M${X + d * 6} ${yy(0.13) + 18}C${X + d * 70} ${yy(0.13) - 50} ${X + d * 130} ${yy(0.13) + 10} ${X + d * 30} ${yy(0.13) + 24}M${X + d * 10} ${yy(0.13) + 24}q${d * 30 + wave(t, 2) * 5} 36 ${d * 24 + wave(t, 2) * 9} 84`} stroke="#f0c463" strokeWidth={13} fill="none" strokeLinecap="round" strokeDasharray="13 7" />)}
        {/* lambang syiling bersulam di bawah */}
        <g transform={`translate(${X} ${yy(0.8) + 16})`}><circle r={60} fill="#8f5f12" />{Array.from({length: 15}, (_, i) => { const y = -52 + i * 7.5, w = Math.sqrt(Math.max(0, 3150 - y * y)); return <path key={i} d={`M${-w} ${y}H${w}`} stroke={i % 2 ? '#f0c463' : '#ffdf90'} strokeWidth={7.5} strokeLinecap="round" />; })}<path d="M0 -34L9 -11L34 -11L14 5L21 29L0 15L-21 29L-14 5L-34 -11L-9 -11Z" fill="#a86f14" stroke="#7a4d0c" strokeWidth={4} strokeDasharray="8 4" /></g>
        {/* tali pinggang */}
        <path d={belt(4, 42)} fill="#2a1206" opacity={0.42} transform="translate(8 16)" /><path d={belt(0, 40)} fill="url(#lt)" /><path d={`M${X - bw + 8} ${by - 28}Q${X} ${by + 20} ${X + bw - 8} ${by - 28}M${X - bw + 8} ${by + 28}Q${X} ${by + 76} ${X + bw - 8} ${by + 28}`} stroke="#f0c463" strokeWidth={6} strokeDasharray="17 10" fill="none" strokeLinecap="round" />
        <path d={tail} stroke="#2a1206" strokeWidth={82} fill="none" opacity={0.3} transform="translate(10 20)" /><path d={tail} stroke="#5f2d0f" strokeWidth={82} fill="none" /><path d={tail} stroke="#9a5122" strokeWidth={72} fill="none" /><path d={tail} stroke="#f0c463" strokeWidth={58} fill="none" strokeDasharray="17 10" opacity={0.95} strokeDashoffset={-pull} /><path d={tail} stroke="#9a5122" strokeWidth={47} fill="none" /><path d={tail} stroke="#2a1206" strokeWidth={19} fill="none" strokeDasharray="0.1 62" strokeLinecap="round" strokeDashoffset={-pull} />
        {/* gesper */}
        <g transform={`translate(${X + 26} ${by + 24})`}><rect x={-76} y={-74} width={152} height={138} rx={30} fill="none" stroke="#3a1f0c" strokeWidth={30} opacity={0.4} transform="translate(8 12)" /><rect x={-76} y={-74} width={152} height={138} rx={30} fill="none" stroke="#6b430c" strokeWidth={29} /><rect x={-76} y={-74} width={152} height={138} rx={30} fill="none" stroke="url(#gd)" strokeWidth={22} /><path d={`M-72 -4L${66} ${-2}`} stroke="#6b430c" strokeWidth={24} strokeLinecap="round" /><path d="M-72 -6L64 -4" stroke="url(#gd)" strokeWidth={17} strokeLinecap="round" /></g>
        {[-1, 1].map((d) => [0, 1, 2].map((i) => <path key={`${d}${i}`} d={`M${X + d * (bw + 40)} ${by - 66 + i * 58 + (d > 0 ? -90 : 0)}l${d * 48} ${(i - 1) * 20}`} stroke="#b5402a" strokeWidth={13} strokeLinecap="round" opacity={d < 0 ? k : 0} />))}
        <rect width={W} height={H} fill="url(#vg)" /><rect x={34} y={34} width={W - 68} height={H - 68} rx={20} fill="none" stroke="#1d5236" strokeWidth={8} strokeDasharray="30 18" strokeLinecap="round" opacity={0.8} />
      </svg>
    </AbsoluteFill>
  );
};
