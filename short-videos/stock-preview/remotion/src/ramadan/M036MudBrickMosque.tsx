import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Masjid lumpur Sahel, cukilan lino tiga blok: menara bertiang kayu toron, burung mengelilingi, bayang matahari beralih. */
const E = '#a8512c', D = '#2a1612', S = '#f3dcae', K = '#1f4fa0', O = '#e08a3c';
const CX = 1180, G = 850;
const gouge = (x: number, y: number, a: number, l: number, w: number) => { const c = Math.cos(a), s = Math.sin(a); return `M${x.toFixed(1)} ${y.toFixed(1)}Q${(x + c * l / 2 - s * w).toFixed(1)} ${(y + s * l / 2 + c * w).toFixed(1)} ${(x + c * l).toFixed(1)} ${(y + s * l).toFixed(1)}Q${(x + c * l / 2 + s * w).toFixed(1)} ${(y + s * l / 2 - c * w).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}Z`; };
const SKY = (() => { const r = mulberry32(3); let d = ''; for (let i = 0; i < 620; i++) { const x = r() * W, y = r() * 800, a = Math.atan2(y - 300, x - 480) + Math.PI / 2 + (r() - 0.5) * 0.2; d += gouge(x, y, a, 34 + r() * 60, 2 + r() * 3.4); } return d; })();
const SAND = (() => { const r = mulberry32(5); let d = ''; for (let i = 0; i < 260; i++) { const y = G + 16 + r() * 220; d += gouge(r() * W, y, (r() - 0.5) * 0.12, 40 + r() * 120, 1.6 + (y - G) * 0.017); } return d; })();
const NOISE = (() => { const r = mulberry32(8); return Array.from({length: 900}, () => [r() * W, r() * H, 1 + r() * 2.6, r()]); })();
// menara: [x, separuh tapak, separuh atas, tinggi, bil tiang]
const TW: [number, number, number, number][] = [[-430, 74, 46, 400], [-215, 88, 52, 500], [0, 122, 64, 640], [215, 88, 52, 500], [430, 74, 46, 400]];
const tw = (hw: number, tp: number, h: number) => `M${-hw} 0C${-hw + 4} ${-h * 0.5} ${-tp - 6} ${-h * 0.8} ${-tp} ${-h}C${-tp + 2} ${-h - 34} ${-tp * 0.4} ${-h - 42} 0 ${-h - 74}C${tp * 0.4} ${-h - 42} ${tp - 2} ${-h - 34} ${tp} ${-h}C${tp + 6} ${-h * 0.8} ${hw - 4} ${-h * 0.5} ${hw} 0Z`;
const at = (hw: number, tp: number, v: number) => hw + (tp - hw) * (1 - (1 - v) ** 1.7);
const TEX = TW.map(([, hw, tp, h], i) => { const r = mulberry32(20 + i); let l = '', d = ''; for (let k = 0; k < 90; k++) { const v = r() * 0.94, w = at(hw, tp, v), u = r() * 2 - 1, s = gouge(u * w * 0.86 - 8, -h * v, (r() - 0.5) * 0.5, 14 + r() * 24, 1.6 + r() * 2); if (u < 0.12) l += s; else d += s; } return [l, d]; });
const WALLT = (() => { const r = mulberry32(31); let l = '', d = ''; for (let k = 0; k < 420; k++) { const x = -590 + r() * 1180, y = -14 - r() * 270, s = gouge(x, y, (r() - 0.5) * 0.4, 16 + r() * 34, 1.5 + r() * 2); if (r() > 0.45) l += s; else d += s; } return [l, d]; })();

const Toron: React.FC<{x: number; y: number; sh: number; dir: number}> = ({x, y, sh, dir}) => (
  <g transform={`translate(${x} ${y})`}><path d={`M0 0L${sh * 34} ${24}L${sh * 34 + 5} 30L3 7Z`} fill={D} opacity={0.85} /><path d={`M${-4} -5H${dir * 34}V5H-4Z`} fill={D} /><path d={`M${dir * 6} -3H${dir * 32}`} stroke={O} strokeWidth={2.6} /></g>
);

export const M036MudBrickMosque: React.FC = () => {
  const t = useT(), sh = wave(t, 1, 0.1); // arah bayang -1..1
  return (
    <AbsoluteFill style={{background: K}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><clipPath id="sky"><rect width={W} height={G} /></clipPath>{TW.map(([, hw, tp, h], i) => <clipPath key={i} id={`t${i}`}><path d={tw(hw, tp, h)} /></clipPath>)}</defs>
        <rect width={W} height={H} fill={K} /><path d={SKY} fill="#8fb4e6" opacity={0.5} />
        {/* matahari bersinar torehan */}
        <circle cx={480} cy={300} r={118} fill={S} /><circle cx={480} cy={300} r={92} fill={O} />
        <g transform={`translate(480 300) rotate(${t * 20})`}>{Array.from({length: 36}, (_, i) => <path key={i} transform={`rotate(${i * 10})`} d={gouge(132, 0, 0, i % 2 ? 54 : 92, 6)} fill={S} />)}</g>
        {/* burung berkeliling menara: orbit elips, depan/belakang */}
        {[0, 1].map((front) => <g key={front}>{front === 1 && <>
          {/* tanah */}
          <rect y={G} width={W} height={H - G} fill={O} /><path d={SAND} fill={S} opacity={0.75} />
          <path d={`M${CX - 640} ${G}L${CX - 560 + sh * 260} ${G + 170}H${CX + 560 + sh * 260}L${CX + 640} ${G}Z`} fill={D} opacity={0.5} />{TW.map(([x, hw, , h], i) => <path key={i} d={`M${CX + x - hw} ${G + 150}L${CX + x + sh * (260 + h * 0.36) - 30} ${G + 170 + h * 0.13}H${CX + x + sh * (260 + h * 0.36) + 30}L${CX + x + hw} ${G + 150}Z`} fill={D} opacity={0.5} />)}
          {/* rumah kecil jauh */}
          {[[90, 120, 80], [230, 150, 110], [400, 100, 70]].map(([x, w, h], i) => <g key={i}><path d={`M${x} ${G + 6}V${G - h}H${x + w}V${G + 6}Z`} fill={E} stroke={D} strokeWidth={7} /><path d={`M${x + w * 0.62} ${G - h}H${x + w}V${G + 6}H${x + w * 0.7}Z`} fill={D} opacity={0.55} />{[0, 1, 2, 3].map((k) => <path key={k} d={`M${x + 4 + k * (w - 18) / 3} ${G - h - 14}h10v14h-10Z`} fill={D} />)}<path d={`M${x + 22} ${G + 4}v-34q11 -14 22 0v34Z`} fill={D} /></g>)}
          <g transform={`translate(${CX} ${G + 14})`}>
            {/* tembok utama */}
            <path d="M-640 0L-622 -262H622L640 0Z" fill={E} stroke={D} strokeWidth={11} strokeLinejoin="round" /><path d={WALLT[0]} fill={O} /><path d={WALLT[1]} fill={D} opacity={0.6} />
            {Array.from({length: 25}, (_, i) => <path key={i} d={`M${-614 + i * 51.2 - 15} -258L${-614 + i * 51.2 - 11} -300Q${-614 + i * 51.2} -330 ${-614 + i * 51.2 + 11} -300L${-614 + i * 51.2 + 15} -258Z`} fill={E} stroke={D} strokeWidth={6} strokeLinejoin="round" />)}
            {[-540, -325, -108, 108, 325, 540].map((x, k) => <g key={x}>{[-216, -170, -124].map((y) => <Toron key={y} x={x} y={y} sh={sh} dir={k < 3 ? -1 : 1} />)}</g>)}
            {/* menara */}
            {TW.map(([x, hw, tp, h], i) => <g key={i} transform={`translate(${x} 0)`}>
              <path d={tw(hw, tp, h)} fill={E} stroke={D} strokeWidth={11} strokeLinejoin="round" /><path d={TEX[i][0]} fill={O} /><path d={TEX[i][1]} fill={D} opacity={0.75} />
              <g clipPath={`url(#t${i})`}><path d={`M${sh * hw * 0.9 + (sh > 0 ? 0 : 0)} 20V${-h - 80}H${sh > 0 ? -hw - 20 : hw + 20}V20Z`} fill={D} opacity={0.34 * Math.abs(sh)} /></g>
              {Array.from({length: Math.floor(h / 76)}, (_, k) => { const v = 0.24 + (k / Math.floor(h / 76)) * 0.72, w = at(hw, tp, v); return <g key={k}><Toron x={-w * 0.86} y={-h * v} sh={sh} dir={-1} /><Toron x={w * 0.86} y={-h * v} sh={sh} dir={1} />{k % 2 === 0 && <Toron x={0} y={-h * v - 12} sh={sh} dir={sh > 0 ? 0.4 : -0.4} />}</g>; })}
              <path d={`M-4 ${-h - 70}V${-h - 100}H4V${-h - 70}Z`} fill={D} /><ellipse cy={-h - 108} rx={12} ry={16} fill={S} stroke={D} strokeWidth={6} />
              {i !== 2 && <path d={`M${-hw * 0.3} -30V-108Q0 -150 ${hw * 0.3} -108V-30Z`} fill={D} />}
            </g>)}
            {/* pintu */}
            <path d="M-64 0V-128Q-58 -196 0 -226Q58 -196 64 -128V0Z" fill={S} stroke={D} strokeWidth={9} /><path d="M-46 0V-122Q-40 -176 0 -200Q40 -176 46 -122V0Z" fill={K} stroke={D} strokeWidth={6} /><path d="M0 -196V0M-44 -120H44M-44 -62H44" stroke={D} strokeWidth={6} />{[-23, 23].map((x) => [-90, -30].map((y) => <path key={x + '' + y} d={`M${x} ${y - 15}L${x + 11} ${y}L${x} ${y + 15}L${x - 11} ${y}Z`} fill={S} />))}
            <path d="M-120 0H120L140 22H-140Z" fill={S} stroke={D} strokeWidth={7} strokeLinejoin="round" />
          </g></>}
          {Array.from({length: 9}, (_, i) => { const a = TAU * (t + i * 0.043 + (i % 3) * 0.012), z = Math.sin(a); if ((z > 0 ? 1 : 0) !== front) return null; const x = CX + Math.cos(a) * (590 + (i % 3) * 50), y = 250 + z * 90 + (i % 4) * 26 - i * 6, s = 0.85 + 0.35 * z, f = Math.sin(TAU * (t * 12 + i * 0.27)), dir = -Math.sin(a) > 0 ? 1 : -1; return <g key={i} transform={`translate(${x} ${y}) scale(${s * dir} ${s})`} fill={S} stroke={D} strokeWidth={3.5} strokeLinejoin="round"><path d="M-34 4C-14 -10 14 -9 30 -4L42 0L28 6C10 14 -14 12 -34 4L-50 8L-46 -2Z" /><path d={`M-10 -4C-14 ${-30 * f} -24 ${-52 * f} -34 ${-58 * f}C-8 ${-50 * f} 12 ${-26 * f} 14 -4Z`} /></g>; })}
        </g>)}
        {/* pokok akasia depan kiri */}
        <g transform="translate(300 1000)"><path d="M-14 40C-4 -40 -30 -90 -70 -140L-54 -146C-24 -110 -2 -90 4 -60C14 -100 50 -130 84 -148L94 -138C50 -100 20 -50 22 40Z" fill={D} /><g transform={`skewX(${2 * wave(t, 1)})`}><path d="M-170 -140C-160 -190 -60 -206 10 -200C90 -210 180 -184 184 -146C120 -128 -110 -124 -170 -140Z" fill={D} />{Array.from({length: 34}, (_, i) => <path key={i} d={gouge(-140 + (i * 53) % 290, -186 + (i * 17) % 44, 0.2, 26, 3)} fill={O} />)}</g></g>
        {NOISE.map((n, i) => <circle key={i} cx={n[0]} cy={n[1]} r={n[2]} fill={n[3] > 0.6 ? S : D} opacity={0.22} />)}
      </svg>
    </AbsoluteFill>
  );
};
