import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Kolam hidroterapi dari atas: kaustik air dikira piksel, dumbel busa, mi terapung dan papan apung berayun. Ruang teks tengah. */
const CW = 640, CH = 360;
const Foat: React.FC<{x: number; y: number; r: number; t: number; p: number; dx?: number; children: React.ReactNode}> = ({x, y, r, t, p, dx = 26, children}) => <g transform={`translate(${x + wave(t, 1, p) * dx} ${y + wave(t, 1, p + 0.25) * dx * 0.7}) rotate(${r + wave(t, 1, p + 0.1) * 9})`}>{children}</g>;
const Shadow: React.FC<{x: number; y: number; r: number; t: number; p: number; children: React.ReactNode}> = (q) => <g transform="translate(38 54)" opacity={0.28}><Foat {...q} dx={22} /></g>;
const Dumb: React.FC<{c?: string; d?: string}> = ({c, d}) => c ? <g><rect x={-70} y={-15} width={140} height={30} rx={12} fill="#fff" /><rect x={-70} y={3} width={140} height={12} rx={6} fill="#c7d7dd" />{[-1, 1].map((s) => <g key={s}><rect x={s * 108 - 48} y={-72} width={96} height={144} rx={34} fill={c} /><rect x={s * 108 - 48 + (s > 0 ? 60 : 0)} y={-72} width={36} height={144} rx={18} fill={d} opacity={0.7} /><rect x={s * 108 - 34} y={-56} width={14} height={80} rx={7} fill="#fff" opacity={0.45} /></g>)}</g> : <g fill="#04384e"><rect x={-70} y={-15} width={140} height={30} /><rect x={-156} y={-72} width={96} height={144} rx={34} /><rect x={60} y={-72} width={96} height={144} rx={34} /></g>;
const Kick: React.FC<{c?: string}> = ({c}) => <g><path d="M-90 130V-60C-90 -140 -50 -170 0 -170C50 -170 90 -140 90 -60V130C90 150 74 160 56 150C30 136 -30 136 -56 150C-74 160 -90 150 -90 130Z" fill={c ?? '#04384e'} />{c && <><path d="M-66 116V-56C-66 -116 -36 -144 0 -144" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.6} /><path d="M-14 -70H14V-36H48V-8H14V26H-14V-8H-48V-36H-14Z" fill="#fff" /></>}</g>;
export const D423HydroPool: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null), off = useMemo(() => { const c = document.createElement('canvas'); c.width = CW; c.height = CH; return c; }, []);
  useLayoutEffect(() => {
    const o = off.getContext('2d', {willReadFrequently: true})!, im = o.createImageData(CW, CH), d = im.data, T = TAU * t;
    for (let j = 0, q = 0; j < CH; j++) for (let i = 0; i < CW; i++, q += 4) {
      let x = (i / CW) * 16, y = (j / CW) * 16; const x0 = x, y0 = y; let s = 0;
      for (let k = 1; k < 5; k++) { const a = T * (k % 2 ? 1 : -1) + k * 1.7; const nx = x0 + Math.cos(a - x) + Math.sin(a + y), ny = y0 + Math.sin(a - y) + Math.cos(a + x); x = nx; y = ny; const u = Math.sin(x + a), v = Math.cos(y + a); s += 1 / (0.14 + Math.hypot(u, v) * 1.7); }
      let c = Math.min(1, Math.max(0, (s / 4 - 0.62) * 0.95)); c = c * c * (3 - 2 * c);
      const vg = 1 - 0.25 * Math.hypot(i / CW - 0.5, j / CH - 0.5), gx = ((i + Math.sin(y0 * 1.3 + T) * 2.2) % 40 + 40) % 40, gy = ((j + Math.sin(x0 * 1.3 - T) * 2.2) % 40 + 40) % 40, gr = gx < 1.6 || gy < 1.6 ? 0.82 : 1;
      d[q] = (26 + c * 205) * vg * gr; d[q + 1] = (176 + c * 76) * vg * gr; d[q + 2] = (196 + c * 54) * vg * (gr * 0.6 + 0.4); d[q + 3] = 255;
    }
    o.putImageData(im, 0, 0); const g = ref.current!.getContext('2d')!; g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(off, 0, 0, W, H);
  }, [t, off]);
  const nd = (p: number) => { let s = ''; for (let i = 0; i <= 20; i++) { const u = i / 20 - 0.5; s += `${i ? 'L' : 'M'}${(u * 620).toFixed(1)} ${(Math.sin(u * 5 + TAU * (t + p)) * 60 + Math.sin(u * 9 - TAU * t) * 14).toFixed(1)}`; } return s; };
  return (
    <AbsoluteFill><canvas ref={ref} width={W} height={H} style={{width: W, height: H, position: 'absolute'}} /><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
      <Shadow x={360} y={300} r={-28} t={t} p={0}><Dumb /></Shadow><Shadow x={1580} y={760} r={24} t={t} p={0.3}><Dumb /></Shadow><Shadow x={1540} y={280} r={38} t={t} p={0.55}><Kick /></Shadow>
      <Shadow x={470} y={830} r={-12} t={t} p={0.7}><path d={nd(0)} stroke="#04384e" strokeWidth={56} strokeLinecap="round" fill="none" /></Shadow>
      <Foat x={470} y={830} r={-12} t={t} p={0.7}><path d={nd(0)} stroke="#f0a11c" strokeWidth={58} strokeLinecap="round" fill="none" /><path d={nd(0)} stroke="#ffd23f" strokeWidth={42} strokeLinecap="round" fill="none" transform="translate(-3 -6)" /><path d={nd(0)} stroke="#fff3b8" strokeWidth={9} strokeLinecap="round" fill="none" transform="translate(-6 -16)" opacity={0.8} /></Foat>
      <Foat x={360} y={300} r={-28} t={t} p={0}><Dumb c="#ff7a59" d="#d64f31" /></Foat><Foat x={1580} y={760} r={24} t={t} p={0.3}><Dumb c="#ffc531" d="#e19a12" /></Foat><Foat x={1540} y={280} r={38} t={t} p={0.55}><Kick c="#ff7a59" /></Foat>
      {/* tepi kolam dengan pemegang */}
      <path d="M0 0H1920V46H0Z" fill="#fdf6e6" /><path d="M0 46H1920V60H0Z" fill="#2b8ea6" opacity={0.55} />{Array.from({length: 24}, (_, i) => <path key={i} d={`M${i * 84} 0V46`} stroke="#dccfb4" strokeWidth={4} />)}
      <path d="M770 70H1150" stroke="#0b5068" strokeWidth={18} strokeLinecap="round" opacity={0.25} transform="translate(14 22)" /><path d="M770 40V74H1150V40" stroke="#b9c9cf" strokeWidth={20} strokeLinejoin="round" strokeLinecap="round" fill="none" /><path d="M776 69H1144" stroke="#fff" strokeWidth={7} strokeLinecap="round" />
      {[0, 1, 2, 3].map((i) => { const u = (t * 2 + i / 4) % 1; return <circle key={i} cx={960} cy={1010} r={u * 170} fill="none" stroke="#fff" strokeWidth={5} opacity={0.4 * (1 - u) * Math.min(1, u * 6)} />; })}
    </svg></AbsoluteFill>
  );
};
