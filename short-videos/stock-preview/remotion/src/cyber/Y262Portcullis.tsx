import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Ukiran kayu: jeriji besi berat turun menutup gerbang batu apabila mata merah muncul di luar, kemudian naik semula. */
const K = '#17120e', C = '#f0e2c2', O = '#e8792a', R = mulberry32(262);
const ss = (u: number) => { const x = Math.min(1, Math.max(0, u)); return x * x * (3 - 2 * x); };
const X = 700, AW = 230, AT = 380, BOT = 930;
const gouge = (x: number, y: number, l: number, w: number, a: number) => { const c = Math.cos(a), s = Math.sin(a); return `M${x.toFixed(0)} ${y.toFixed(0)}L${(x + c * l * 0.4 - s * w).toFixed(0)} ${(y + s * l * 0.4 + c * w).toFixed(0)}L${(x + c * l).toFixed(0)} ${(y + s * l).toFixed(0)}L${(x + c * l * 0.5 + s * w * 0.5).toFixed(0)} ${(y + s * l * 0.5 - c * w * 0.5).toFixed(0)}Z`; };
const SKY = Array.from({length: 190}, () => { const y = R() * 560; return gouge(R() * W, y, 60 + R() * 190, 1.5 + R() * 3, 0.02 * (R() - 0.5)); }).join('');
const GRD = Array.from({length: 150}, () => gouge(R() * W, 944 + R() * 130, 50 + R() * 160, 1.6 + R() * 3.4, 0.03 * (R() - 0.5))).join('');
const STONE = (() => { const o: {x: number; y: number; w: number; h: number; g: string}[] = []; for (let r = 0; r < 14; r++) { let x = 330 - (r % 2) * 34; while (x < 1070) { const w = 66 + R() * 46, y = 176 + r * 54; const cx = x + w / 2, cy = y + 27; if (!(Math.abs(cx - X) < AW + 74 && cy > AT + 90) && !(Math.hypot(cx - X, cy - (AT + AW)) < AW + 74)) o.push({x: Math.max(330, x) + 3, y: y + 3, w: Math.min(1070, x + w) - Math.max(330, x) - 6, h: 47, g: Array.from({length: 5}, () => gouge(Math.max(330, x) + 8 + R() * Math.max(4, w * 0.5), y + 8 + R() * 34, 14 + R() * 30, 1.6, (R() - 0.5) * 0.5)).join('')}); x += w; } } return o.filter((s) => s.w > 12); })();
const VOU = Array.from({length: 13}, (_, i) => { const a = Math.PI + (i / 13) * Math.PI + 0.012, b = Math.PI + ((i + 1) / 13) * Math.PI - 0.012, q = (r: number, x: number) => `${(X + Math.cos(x) * r).toFixed(1)} ${(AT + AW + Math.sin(x) * r).toFixed(1)}`; return `M${q(AW + 6, a)}L${q(AW + 66, a)}L${q(AW + 66, b)}L${q(AW + 6, b)}Z`; }).join('');
const EYES = [[-120, 640], [30, 580], [130, 690], [-40, 740], [90, 800], [-140, 790]];

export const Y262Portcullis: React.FC = () => {
  const t = (useT() + 0.33) % 1, dn = ss((t - 0.18) / 0.09) ** 2.2 - ss((t - 0.72) / 0.24), y = AT - 10 - 545 * (1 - dn), hit = Math.exp(-(((t - 0.272) / 0.012) ** 2)), eye = ss((t - 0.05) / 0.1) - ss((t - 0.42) / 0.2), sh = hit * 5 * Math.sin(t * 900);
  return (
    <AbsoluteFill style={{background: C}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><clipPath id="g"><path d={`M${X - AW} ${BOT}V${AT + AW}A${AW} ${AW} 0 0 1 ${X + AW} ${AT + AW}V${BOT}Z`} /></clipPath></defs>
        <rect width={W} height={H} fill={C} /><path d={SKY} fill={K} opacity={0.5} />
        <circle cx={1560} cy={270} r={128} fill={O} />{Array.from({length: 26}, (_, i) => <path key={i} transform={`translate(1560 270) rotate(${i * (360 / 26) + (360 / 13) * t})`} d="M-5 -150L0 -230L5 -150Z" fill={i % 2 ? O : K} />)}<path d={Array.from({length: 9}, (_, i) => `M${1452 + i * 4} ${214 + i * 16}h${210 - Math.abs(i - 4) * 14}l-20 4h-${180 - Math.abs(i - 4) * 14}z`).join('')} fill={C} opacity={0.75} />
        <path d="M1040 944L1180 780L1290 850L1430 700L1570 830L1700 740L1920 860V944Z" fill={K} /><path d={Array.from({length: 40}, (_, i) => gouge(1130 + ((i * 97) % 760), 800 + ((i * 53) % 130), 46, 2.6, 0.9 + (i % 2) * 1.2)).join('')} fill={C} />
        <g transform={`translate(${sh} ${Math.abs(sh) * 0.4})`}>
          {/* dinding */}
          <path d="M318 944V160H1082V944Z" fill={K} />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${318 + i * 136} 166V96h84v70z`} fill={K} />)}{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${326 + i * 136} 160V104h68v56z`} fill={C} />)}{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={[0, 1, 2, 3].map((k) => gouge(334 + i * 136, 116 + k * 12, 40, 2, 0)).join('')} fill={K} />)}
          {STONE.map((s, i) => <g key={i}><rect x={s.x} y={s.y} width={s.w} height={s.h} rx={5} fill={C} /><path d={s.g} fill={K} /></g>)}
          <path d={VOU} fill={C} /><path d={`M${X - AW - 66} ${AT + AW + 4}h60v${BOT - AT - AW - 4}h-60zM${X + AW + 6} ${AT + AW + 4}h60v${BOT - AT - AW - 4}h-60z`} fill={C} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${X - AW - 66} ${AT + AW + 60 + i * 62}h60v7h-60zM${X + AW + 6} ${AT + AW + 60 + i * 62}h60v7h-60z`} fill={K} />)}
          {/* dalam gerbang */}
          <path d={`M${X - AW} ${BOT}V${AT + AW}A${AW} ${AW} 0 0 1 ${X + AW} ${AT + AW}V${BOT}Z`} fill={K} />
          <g clipPath="url(#g)">
            <path d={`M${X - 150} ${BOT}V${AT + AW + 20}A150 150 0 0 1 ${X + 150} ${AT + AW + 20}V${BOT}Z`} fill="#3a1c10" /><path d={Array.from({length: 22}, (_, i) => gouge(X - 140 + ((i * 71) % 250), 560 + ((i * 47) % 340), 50, 2, 0)).join('')} fill={O} opacity={0.5} />
            {EYES.map(([ex, ey], i) => { const o = Math.max(0, Math.min(1, eye * 1.6 - i * 0.1)), bl = 1 - 0.9 * Math.exp(-((((t * 3 + i * 0.37) % 1 - 0.5) / 0.03) ** 2)); return <g key={i} transform={`translate(${X + ex + 8 * wave(t, 2, i * 0.2)} ${ey}) scale(${o} ${o * bl})`}><path d="M-46 -12L-10 4L-14 14Q-34 14 -46 -12ZM46 -12L10 4L14 14Q34 14 46 -12Z" fill="#ff4a2a" /><circle cx={-24} cy={5} r={4.5} fill={C} /><circle cx={24} cy={5} r={4.5} fill={C} /></g>; })}
            {/* jeriji */}
            <g transform={`translate(0 ${y})`}>{Array.from({length: 7}, (_, i) => { const x = X - 198 + i * 66; return <g key={i}><path d={`M${x - 14} -40V505L${x} 556L${x + 14} 505V-40Z`} fill={C} stroke={K} strokeWidth={6} /><path d={`M${x + 3} -30V508L${x + 9} 500V-30Z`} fill={K} />{Array.from({length: 6}, (_, k) => <path key={k} d={gouge(x - 9, 20 + k * 84, 26, 1.6, 1.4)} fill={K} />)}</g>; })}{Array.from({length: 6}, (_, k) => <g key={k}><path d={`M${X - AW} ${30 + k * 86}H${X + AW}V${54 + k * 86}H${X - AW}Z`} fill={C} stroke={K} strokeWidth={6} /><path d={`M${X - AW} ${46 + k * 86}H${X + AW}v5H${X - AW}Z`} fill={K} />{Array.from({length: 7}, (_, i) => <circle key={i} cx={X - 198 + i * 66} cy={41 + k * 86} r={7} fill={K} />)}</g>)}</g>
          </g>
          <path d={`M${X - AW} ${BOT}V${AT + AW}A${AW} ${AW} 0 0 1 ${X + AW} ${AT + AW}V${BOT}`} fill="none" stroke={K} strokeWidth={9} />
          {/* perisai batu */}
          <path d={`M${X} 218C${X + 34} 236 ${X + 56} 238 ${X + 74} 236C${X + 76} 296 ${X + 50} 330 ${X} 352C${X - 50} 330 ${X - 76} 296 ${X - 74} 236C${X - 56} 238 ${X - 34} 236 ${X} 218Z`} fill={O} stroke={K} strokeWidth={9} /><path d={`M${X - 30} 288L${X - 6} 312L${X + 34} 262`} stroke={C} strokeWidth={14} fill="none" strokeLinejoin="round" />
          {/* obor */}
          {[X - 330, X + 330].map((x, i) => <g key={x}><path d={`M${x - 11} 700L${x - 6} 590H${x + 6}L${x + 11} 700ZM${x - 28} 566H${x + 28}L${x + 14} 602H${x - 14}Z`} fill={K} stroke={C} strokeWidth={5} /><path transform={`translate(${x} 568) scale(1 ${1 + 0.12 * wave(t, 6, i * 0.4)})`} d={`M-28 0C-48 -36 -14 -58 ${-6 + 10 * wave(t, 5, i * 0.3)} -112C26 -74 50 -40 28 0Z`} fill={O} stroke={K} strokeWidth={7} /><path transform={`translate(${x} 568) scale(1 ${1 + 0.12 * wave(t, 6, i * 0.4)})`} d={`M-11 0C-18 -18 -4 -28 ${4 * wave(t, 5, i * 0.3)} -52C12 -30 20 -16 11 0Z`} fill={C} /></g>)}
        </g>
        <path d="M0 938H1920V1080H0Z" fill={K} /><path d={GRD} fill={C} />
        <path d={`M${X - AW} 938H${X + AW}L${X + 420} 1080H${X - 420}Z`} fill={C} /><path d={Array.from({length: 36}, (_, i) => gouge(X - 330 + ((i * 89) % 640), 950 + ((i * 37) % 116), 60, 3, 0)).join('')} fill={K} />
        {/* debu hentaman */}
        {Array.from({length: 18}, (_, i) => { const u = (t - 0.27) / 0.16; if (u < 0 || u > 1) return null; const s = i % 2 ? 1 : -1, d = 60 + ((i * 53) % 260); return <circle key={i} cx={X + s * (d * 0.6 + 260 * u * (d / 300))} cy={934 - 70 * Math.sin(Math.PI * Math.min(1, u * 1.1)) * (0.4 + (i % 4) * 0.25)} r={(10 + (i % 4) * 7) * Math.sin(Math.PI * u)} fill={C} stroke={K} strokeWidth={5} />; })}
      </svg>
    </AbsoluteFill>
  );
};
