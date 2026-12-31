import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Guntingan kertas: daun anggur bergulung membalut nasi jadi dolma, melompat ke papan hidang bergerak. */
const LX = 1060, LY = 560, BX = 1610, PIT = 152, K = 2;
const sm = (x: number) => { const c = Math.min(1, Math.max(0, x)); return c * c * (3 - 2 * c); };
const LEAF = 'M0 262C-14 236 -40 232 -66 246C-118 270 -170 236 -164 184C-214 196 -262 150 -240 96C-226 62 -250 44 -264 18C-284 -30 -246 -76 -198 -64C-216 -118 -170 -160 -124 -138C-112 -196 -54 -236 0 -270C54 -236 112 -196 124 -138C170 -160 216 -118 198 -64C246 -76 284 -30 264 18C250 44 226 62 240 96C262 150 214 196 164 184C170 236 118 270 66 246C40 232 14 236 0 262Z';
const RICE = (() => { const r = mulberry32(5); return Array.from({length: 64}, () => ({x: (r() - 0.5) * 210, y: (r() - 0.5) * 74, a: r() * 180, c: r()})); })();
const ALG = 'M0 0C-34 -20 -40 -58 -22 -84C-60 -74 -88 -104 -78 -140C-60 -120 -34 -122 -20 -138C-46 -172 -38 -214 0 -240C38 -214 46 -172 20 -138C34 -122 60 -120 78 -140C88 -104 60 -74 22 -84C40 -58 34 -20 0 0Z';
const CUT = [[150, 250, 1.0, -24, '#e2574c'], [470, 200, 0.8, 18, '#f2b134'], [120, 1060, 1.15, 10, '#2f6db5'], [420, 1075, 0.85, -14, '#f7f0df'], [1330, 250, 0.72, 30, '#f7f0df'], [1360, 1060, 0.8, -8, '#e2574c'], [700, 1080, 0.7, 22, '#1d3d6b']] as const;
const GR = (() => { const r = mulberry32(3); return Array.from({length: 380}, (_, i) => <circle key={i} cx={r() * W} cy={r() * H} r={0.8 + r() * 1.8} fill={r() > 0.5 ? '#fff' : '#1d2b1a'} opacity={0.12} />); })();

const Roll: React.FC<{w: number; h: number; spin: number}> = ({w, h, spin}) => { const d = `M${-w} ${-h * 0.72}C${-w * 0.5} ${-h * 1.08} ${w * 0.5} ${-h * 1.05} ${w} ${-h * 0.7}C${w * 1.1} ${-h * 0.3} ${w * 1.1} ${h * 0.35} ${w} ${h * 0.74}C${w * 0.5} ${h * 1.06} ${-w * 0.5} ${h * 1.08} ${-w} ${h * 0.72}C${-w * 1.1} ${h * 0.3} ${-w * 1.1} ${-h * 0.36} ${-w} ${-h * 0.72}Z`; return (<g>
  <path d={d} transform="translate(9 13)" fill="#14240f" opacity={0.3} /><path d={d} fill="#4c7434" /><path d={`M${-w * 0.95} ${-h * 0.62}C${-w * 0.5} ${-h * 0.95} ${w * 0.5} ${-h * 0.93} ${w * 0.95} ${-h * 0.6}C${w * 0.5} ${-h * 0.36} ${-w * 0.5} ${-h * 0.34} ${-w * 0.95} ${-h * 0.62}Z`} fill="#86a94f" />
  {[0, 1, 2].map((i) => { const q = (((spin + i / 3) % 1) + 1) % 1, y = -Math.cos(q * Math.PI) * h * 0.84, o = Math.sin(q * Math.PI); return <path key={i} d={`M${-w * 0.9} ${y - 5}Q${-w * 0.2} ${y + 15 * o} ${w * 0.3} ${y - 3}T${w * 0.9} ${y + 4}`} stroke="#2f5222" strokeWidth={6 * o + 0.4} fill="none" strokeLinecap="round" opacity={o} />; })}</g>); };

export const M100DolmaRoll: React.FC = () => {
  const t = useT(), f = (K * t + 0.36) % 1;
  const drop = sm(f / 0.16), fold = sm((f - 0.2) / 0.14), rl = sm((f - 0.34) / 0.32), jump = Math.min(1, Math.max(0, (f - 0.72) / 0.2)), shift = sm((f - 0.7) / 0.24), jy = sm(jump);
  const y0 = 196, y1 = -206, ry = y0 + (y1 - y0) * rl, half = 252 - 96 * fold, rh = 24 + 32 * Math.sqrt(rl);
  const top = -PIT + 250, lx = LX, ly = LY - (1 - drop) * 960, on = f < 0.72;
  return (
    <AbsoluteFill style={{background: '#f3b7a8'}}>
      <svg viewBox={`0 0 ${W} ${H}`}>
        <defs><clipPath id="lf"><rect x={-300} y={-300} width={600} height={300 + ry + 90 * (1 - sm((f - 0.27) / 0.07))} /></clipPath><clipPath id="nw"><rect x={-half} y={-300} width={half * 2} height={600} /></clipPath></defs>
        {/* blok kertas */}
        <path d="M0 0H640L616 540H0Z" fill="#f6c7ba" /><path d="M0 540L620 536L650 1080H0Z" fill="#efa494" /><path d="M640 0L1390 8L1382 1080H652L618 538Z" fill="#fbead0" /><path d="M1386 0H1920V1080H1380Z" fill="#2f6db5" />
        {CUT.map((c, i) => <g key={i} transform={`translate(${c[0]} ${c[1]}) rotate(${c[3] + wave(t, 1, i * 0.17) * 7}) scale(${c[2]})`}><path d={ALG} transform="translate(7 10)" fill="#3a1f18" opacity={0.2} /><path d={ALG} fill={c[4]} /></g>)}
        {/* papan hidang */}
        <path d="M1428 -20L1800 -20L1790 1100L1436 1100Z" transform="translate(14 16)" fill="#10233f" opacity={0.35} /><path d="M1428 -20L1800 -20L1790 1100L1436 1100Z" fill="#f7f0df" />
        {Array.from({length: 12}, (_, i) => { const y = -PIT * 2 + i * PIT + shift * PIT + 250; return [1454, 1766].map((x) => <path key={`${i}${x}`} transform={`translate(${x} ${y + PIT / 2}) rotate(45)`} d="M-11 -11H11V11H-11Z" fill={x < 1600 ? '#f2b134' : '#e2574c'} />); })}
        {Array.from({length: 9}, (_, i) => { const y = top + (i + 1 + shift) * PIT; return <g key={i} transform={`translate(${BX} ${y - PIT}) rotate(${-4})`} opacity={1}>{i === 0 ? null : <Roll w={132} h={56} spin={0.2} />}</g>; })}
        {/* alas bulat */}
        <path d={`M${LX - 330} ${LY + 20}C${LX - 350} ${LY - 220} ${LX - 170} ${LY - 350} ${LX + 20} ${LY - 338}C${LX + 230} ${LY - 330} ${LX + 330} ${LY - 170} ${LX + 316} ${LY + 30}C${LX + 304} ${LY + 240} ${LX + 150} ${LY + 340} ${LX - 30} ${LY + 330}C${LX - 200} ${LY + 322} ${LX - 318} ${LY + 200} ${LX - 330} ${LY + 20}Z`} transform="translate(12 16)" fill="#3a1f18" opacity={0.2} /><path d={`M${LX - 330} ${LY + 20}C${LX - 350} ${LY - 220} ${LX - 170} ${LY - 350} ${LX + 20} ${LY - 338}C${LX + 230} ${LY - 330} ${LX + 330} ${LY - 170} ${LX + 316} ${LY + 30}C${LX + 304} ${LY + 240} ${LX + 150} ${LY + 340} ${LX - 30} ${LY + 330}C${LX - 200} ${LY + 322} ${LX - 318} ${LY + 200} ${LX - 330} ${LY + 20}Z`} fill="#f2b134" />
        {/* daun */}
        {on && <g transform={`translate(${lx} ${ly}) rotate(${(1 - drop) * 24})`}>
          <g clipPath="url(#lf)">
            <g clipPath="url(#nw)"><path d={LEAF} transform="translate(9 13)" fill="#3a1f18" opacity={0.25} /><path d={LEAF} fill="#6d9440" /><g stroke="#b9cf7c" fill="none" strokeLinecap="round"><path d="M0 258V-236" strokeWidth={9} /><path d="M0 200C-60 170 -120 130 -206 128M0 200C60 170 120 130 206 128M0 120C-60 60 -140 10 -232 -10M0 120C60 60 140 10 232 -10M0 10C-40 -40 -90 -90 -150 -106M0 10C40 -40 90 -90 150 -106" strokeWidth={6} /></g></g>
            {/* sisi dilipat */}
            {fold > 0 && [-1, 1].map((s) => <g key={s} transform={`translate(${s * half} 0) scale(${s} 1)`}><path d={`M0 -190C${-50 * fold} -150 ${-104 * fold} -90 ${-100 * fold} -10C${-108 * fold} 90 ${-70 * fold} 170 0 210Z`} transform="translate(-5 9)" fill="#1d2b1a" opacity={0.25} /><path d={`M0 -190C${-50 * fold} -150 ${-104 * fold} -90 ${-100 * fold} -10C${-108 * fold} 90 ${-70 * fold} 170 0 210Z`} fill="#a8c06a" /><path d={`M0 20Q${-50 * fold} 6 ${-88 * fold} -6M0 110Q${-40 * fold} 100 ${-74 * fold} 84`} stroke="#6d9440" strokeWidth={6} fill="none" strokeLinecap="round" /></g>)}
            {/* inti nasi */}
            <g transform={`translate(0 118) scale(${1 - fold * 0.12} 1)`}><path d="M-122 -6C-112 -48 -40 -52 4 -48C60 -52 118 -40 124 0C116 44 50 50 -4 47C-60 50 -114 40 -122 -6Z" fill="#fff8e6" />{RICE.map((r, i) => <rect key={i} x={-11} y={-4} width={22} height={8} rx={4} transform={`translate(${r.x} ${r.y}) rotate(${r.a})`} fill={r.c > 0.86 ? '#e2574c' : r.c > 0.74 ? '#4c7434' : r.c > 0.35 ? '#ecd9ae' : '#ffffff'} />)}</g>
          </g>
          {rl > 0 && <g transform={`translate(0 ${ry})`}><Roll w={half - (156 - 132) * rl} h={rh} spin={rl * 2.2} /></g>}
        </g>}
        {/* lompat ke papan */}
        {!on && <g transform={`translate(${lx + (BX - lx) * jy} ${LY + y1 + (top + PIT - LY - y1) * jy - Math.sin(jump * Math.PI) * 130}) rotate(${-4 * jy + Math.sin(jump * Math.PI) * 14}) scale(${1 + Math.sin(jump * Math.PI) * 0.14})`}><Roll w={132} h={56} spin={0.2} /></g>}
        {/* ruang teks kiri: aksen kecil */}
        {[0, 1, 2].map((i) => <circle key={i} cx={470 + i * 60} cy={820 + wave(t, 2, i * 0.15) * 10} r={17} fill={['#2f6db5', '#f7f0df', '#6d9440'][i]} />)}
        {GR}<circle r={TAU * 0} />
      </svg>
    </AbsoluteFill>
  );
};
