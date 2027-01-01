import React, {useMemo} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, kembali 0 antara c..d (fasa 0..1). */
const hold = (t: number, a: number, b: number, c: number, d: number) => { const x = ((t % 1) + 1) % 1; return ss(a, b, x) * (1 - ss(c, d, x)); };
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0214BlackRadish: React.FC = () => {
  const t = useT(), k = hold(t, 0.08, 0.38, 0.6, 0.92), r = mulberry32(6), g = k * 190;
  const hatch = useMemo(() => { const q = mulberry32(40); return R(520).map((i) => { const a = q() * TAU, u = Math.pow(q(), 0.42), lit = Math.cos(a + 2.3); return u > 0.3 && q() < 0.28 + 0.72 * Math.max(0, lit * 0.7 + 0.25) ? <path key={i} d={`M${Math.cos(a) * 270 * u} ${Math.sin(a) * 270 * u}A${270 * u} ${270 * u} 0 0 1 ${Math.cos(a + 0.12 + q() * 0.16) * 270 * u} ${Math.sin(a + 0.12 + q() * 0.16) * 270 * u}`} stroke="#fff" strokeWidth={1 + q() * 2.6 * Math.max(0.3, lit)} strokeLinecap="round" fill="none" /> : null; }); }, []);
  const rays = useMemo(() => { const q = mulberry32(9); return R(90).map((i) => { const a = (i / 90) * TAU, b = 60 + q() * 90; return <path key={i} d={`M${Math.cos(a) * b} ${Math.sin(a) * b}L${Math.cos(a) * (b + 60 + q() * 70)} ${Math.sin(a) * (b + 60 + q() * 70)}`} stroke="#111" strokeWidth={1 + q() * 2} strokeLinecap="round" />; }); }, []);
  const Tail = <path d="M-20 262C-10 320 -34 360 -6 440C6 380 14 330 26 262Z" fill="#111" stroke="#fff" strokeWidth={3} />;
  return (
    <Svg bg="#0c0c0c">
      {R(620).map((i) => { const x = r() * W, y = r() * H, d = Math.hypot(x - 1280, y - 560); return d > 520 ? <path key={i} d={`M${x} ${y}l${(x - 1280) / d * 26} ${(y - 560) / d * 26}`} stroke="#fff" strokeOpacity={Math.max(0.05, 0.5 - (d - 520) / 1000)} strokeWidth={1.6} strokeLinecap="round" /> : null; })}
      <g transform="translate(1280 560)">
        {R(9).map((i) => { const s = i < 4.5 ? -1 : 1; return <g key={i} transform={`translate(${s * g * 0.9 + (i - 4) * 10} ${-245}) rotate(${(i - 4) * 15 + s * k * 10 + wave(t, 1, i * 0.1) * 4})`}><path d="M-9 20C-8 -60 -66 -90 -58 -140C-30 -130 -50 -180 -46 -214C-20 -260 20 -260 46 -214C50 -180 30 -130 58 -140C66 -90 8 -60 9 20Z" fill="#0c0c0c" stroke="#fff" strokeWidth={4} /><path d="M0 10V-226M0 -70L-34 -116M0 -70L34 -116M0 -124L-28 -176M0 -124L28 -176M0 -170L-18 -210M0 -170L18 -210" stroke="#fff" strokeWidth={3} fill="none" /></g>; })}
        {[-1, 1].map((s) => <g key={s} transform={`translate(${s * g} ${k * 14}) rotate(${s * k * 10})`}>
          <clipPath id={`h${s}`}><rect x={s < 0 ? -320 : 0} y={-300} width={320} height={780} /></clipPath>
          <g clipPath={`url(#h${s})`}><circle r={274} fill="#0c0c0c" stroke="#fff" strokeWidth={4} />{Tail}{hatch}</g>
          <g transform={`scale(${0.001 + k * 0.55} 1)`} opacity={ss(0, 0.06, k)}><circle r={274} fill="#0c0c0c" stroke="#fff" strokeWidth={4} /><circle r={256} fill="#fff" />{rays}<circle r={226} fill="none" stroke="#111" strokeWidth={2.5} strokeDasharray="14 7" /><circle r={30} fill="none" stroke="#111" strokeWidth={2} /></g>
        </g>)}
      </g>
      <path d="M760 1010C1000 996 1560 996 1830 1010" stroke="#fff" strokeWidth={4} fill="none" />{R(60).map((i) => <path key={i} d={`M${780 + r() * 1040} ${1020 + r() * 44}h${20 + r() * 90}`} stroke="#fff" strokeOpacity={0.5} strokeWidth={1 + r() * 2} />)}
    </Svg>
  );
};
