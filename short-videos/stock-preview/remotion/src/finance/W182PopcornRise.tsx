import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Pop art: bekas popcorn berjalur meletup, bertih melambung dan melimpah; tiket kosong dan kon cahaya projektor. */
const K = '#16121a', RD = '#f0303c', YE = '#ffd524', CY = '#27b8ea', CR = '#fff6dc', r = mulberry32(69), X = 1240, TY = 520;
const PC = 'M-30 14C-52 10 -50 -20 -28 -20C-30 -46 6 -52 12 -30C34 -42 54 -16 36 0C48 20 24 38 8 26C-2 42 -34 36 -30 14Z';
const Pop: React.FC<{x: number; y: number; s: number; a: number; g?: boolean}> = ({x, y, s, a, g}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><path d={PC} fill={K} transform="translate(5 6)" /><path d={PC} fill={g ? YE : CR} stroke={K} strokeWidth={6} strokeLinejoin="round" /><path d="M-14 6C-18 -8 -4 -16 4 -6C12 -14 24 -4 16 8" stroke="#eda31c" strokeWidth={7} fill="none" strokeLinecap="round" /><circle cx={2} cy={8} r={6} fill="#c9761a" /></g>;
const HP = Array.from({length: 62}, () => { const u = r() * 2 - 1, v = r(); return {x: u * 226, y: -v * 132 * (1 - Math.abs(u) ** 1.6), a: r() * 360, s: 0.95 + r() * 0.5, p: r(), g: r() > 0.8}; }).sort((a, b) => a.y - b.y);
const JP = Array.from({length: 26}, (_, i) => ({p: i / 26, vx: (r() - 0.5) * 1150, h: 240 + r() * 260, a: r() * 360, w: Math.round((r() - 0.5) * 4) || 1, s: 0.9 + r() * 0.5, g: r() > 0.75, far: r() > 0.4}));

export const W182PopcornRise: React.FC = () => {
  const t = useT(), pulse = Math.max(0, wave(t, 8)) ** 3;
  const jump = (j: typeof JP[number], front: boolean) => { const u = (t * 2 + j.p) % 1, x = X + j.vx * u, y = TY - 30 - j.h * 4 * u * (1 - u) + (u ** 2) * 470; if (front !== u > 0.5) return null; return <Pop key={j.p} x={x} y={y} s={j.s * Math.min(1, u * 9) * Math.min(1, (1 - u) * 12)} a={j.a + u * 360 * j.w} g={j.g} />; };
  return (
    <AbsoluteFill style={{background: CY}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="dy" width="28" height="28" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="14" cy="14" r="7.6" fill={YE} /></pattern><pattern id="dw" width="24" height="24" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="12" cy="12" r="6" fill="#fff" opacity=".6" /></pattern><pattern id="dk" width="15" height="15" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="7.5" cy="7.5" r="3.6" fill={K} opacity=".55" /></pattern><clipPath id="bx"><path d={`M${X - 262} ${TY}L${X - 186} 1010H${X + 186}L${X + 262} ${TY}Z`} /></clipPath></defs>
        <rect width={W} height={H} fill={CY} /><rect width={W} height={H} fill="url(#dw)" opacity={0.55} />
        <g transform={`rotate(${t * 22.5} ${X} 560)`}>{Array.from({length: 16}, (_, i) => { const a = (i / 16) * 6.2832, b = a + 0.2; return <path key={i} d={`M${X} 560L${X + Math.cos(a) * 1900} ${560 + Math.sin(a) * 1900}L${X + Math.cos(b) * 1900} ${560 + Math.sin(b) * 1900}Z`} fill={i % 2 ? YE : 'url(#dy)'} />; })}</g>
        <path d={Array.from({length: 28}, (_, i) => { const a = (i / 28) * 6.2832, k = (i % 2 ? 330 : 446) * (1 + pulse * 0.05); return `${i ? 'L' : 'M'}${X + Math.cos(a) * k * 1.12} ${400 + Math.sin(a) * k * 0.86}`; }).join('') + 'Z'} fill="#fff" stroke={K} strokeWidth={13} strokeLinejoin="round" /><path d={Array.from({length: 28}, (_, i) => { const a = (i / 28) * 6.2832, k = (i % 2 ? 276 : 376) * (1 + pulse * 0.05); return `${i ? 'L' : 'M'}${X + Math.cos(a) * k * 1.12} ${400 + Math.sin(a) * k * 0.86}`; }).join('') + 'Z'} fill={RD} stroke={K} strokeWidth={9} strokeLinejoin="round" />
        <path d="M0 970H1920V1080H0Z" fill={K} /><path d="M0 984H1920V1080H0Z" fill="#7a2fb0" /><path d="M0 984H1920V1080H0Z" fill="url(#dk)" />
        {/* tiket */}
        {[[330, 760, -14, YE, 0], [500, 850, 9, RD, 0.4]].map(([x, y, a, c, p], i) => <g key={i} transform={`translate(${x} ${(y as number) + wave(t, 2, p as number) * 12}) rotate(${(a as number) + wave(t, 1, p as number) * 3})`}>{[K, c as string].map((f, k) => <path key={k} transform={k ? '' : 'translate(11 12)'} d="M-190 -84H190V-30A30 30 0 0 0 190 30V84H-190V30A30 30 0 0 0 -190 -30Z" fill={f} stroke={K} strokeWidth={11} strokeLinejoin="round" />)}<path d="M96 -84V84" stroke={K} strokeWidth={7} strokeDasharray="13 11" /><path d={Array.from({length: 10}, (_, q) => { const m = (q / 10) * 6.2832, d = q % 2 ? 22 : 50; return `${q ? 'L' : 'M'}${-46 + Math.sin(m) * d} ${-Math.cos(m) * d}`; }).join('') + 'Z'} fill="#fff" stroke={K} strokeWidth={7} strokeLinejoin="round" /><path d="M126 -44V44M150 -44V44M166 -44V44" stroke={K} strokeWidth={8} /></g>)}
        {JP.map((j) => jump(j, false))}
        <ellipse cx={X + 16} cy={1012} rx={250} ry={22} fill={K} /><path d={`M${X - 262} ${TY}C${X - 240} ${TY - 60} ${X + 240} ${TY - 60} ${X + 262} ${TY}L${X + 240} ${TY + 60}H${X - 240}Z`} fill="#8f1420" stroke={K} strokeWidth={11} />
        {HP.map((h, i) => <Pop key={i} x={X + h.x} y={TY + 6 + h.y - Math.max(0, wave(t, 8, h.p * 0.25)) ** 4 * 22} s={h.s} a={h.a + wave(t, 8, h.p) * 7} g={h.g} />)}
        <g clipPath="url(#bx)"><rect x={X - 300} y={TY} width={600} height={500} fill="#fff" />{[-2, -1, 0, 1, 2].map((i) => <path key={i} d={`M${X + i * 116 - 30} ${TY}H${X + i * 116 + 30}L${X + i * 82 + 21} 1012H${X + i * 82 - 21}Z`} fill={RD} />)}<path d={`M${X + 90} ${TY}H${X + 300}V1020H${X + 60}Z`} fill="url(#dk)" /><circle cx={X} cy={770} r={104} fill={YE} stroke={K} strokeWidth={11} /><path d="M-46 -30H26V34H-46ZM26 -10L58 -30V34L26 14Z" transform={`translate(${X - 4} 780)`} fill={K} /><circle cx={X - 30} cy={732} r={17} fill={K} /><circle cx={X + 10} cy={732} r={17} fill={K} /></g>
        <path d={`M${X - 262} ${TY}` + Array.from({length: 8}, (_, i) => `q33 40 65.5 0`).join('') + `L${X + 186} 1010H${X - 186}Z`} fill="none" stroke={K} strokeWidth={15} strokeLinejoin="round" />
        {JP.map((j) => jump(j, true))}
        <rect x={10} y={10} width={W - 20} height={H - 20} fill="none" stroke={K} strokeWidth={20} />
      </svg>
    </AbsoluteFill>
  );
};
