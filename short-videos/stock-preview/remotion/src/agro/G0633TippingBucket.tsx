import React from 'react';
import {H, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Mekanikal rata: baldi jongkit berayun dua kali seloop, isi penuh lalu menuang; denyut data di kanan. */
const CX = 680;
export const G0633TippingBucket: React.FC = () => {
  const t = useT();
  const c = fr(t * 2 + 0.3), L = c < 0.5, f = fr(t * 4 + 0.6); // separuh kitar setiap sisi
  const sw = ss(0.88, 1, f), a = (L ? 1 : -1) * mix(-17, 17, sw), fill = ss(0, 0.86, f);
  const Side = (s: number) => { const cur = L ? s < 0 : s > 0, lv = cur ? fill * (1 - sw) : 0; return <g key={s}><clipPath id={`c${s + 1}`}><path d={`M0 -104L${s * 210} -40L${s * 210} 20L0 6Z`} /></clipPath><path d={`M0 -104L${s * 210} -40L${s * 210} 20L0 6Z`} fill="#eaf1f6" opacity={0.3} /><g clipPath={`url(#c${s + 1})`}><path d={`M0 ${20 - 100 * lv}L${s * 220} ${24 - 62 * lv}V40H0Z`} fill="#4fb4e8" /><path d={`M0 ${20 - 100 * lv}L${s * 220} ${24 - 62 * lv}`} stroke="#e6f8ff" strokeWidth={6} /></g><path d={`M0 6L${s * 214} 22V-40`} stroke="#ffc638" strokeWidth={13} fill="none" strokeLinejoin="round" strokeLinecap="round" /></g>; };
  const out = f < 0.3 ? f / 0.3 : -1, os = L ? 1 : -1; // sisi yang baru tertuang
  return (
    <Sv bg="#15264a">
      <defs><G id="b" r c={['#25437c', '#152648', '#0c1831']} u="0.35 0.45 0.9" /><G id="mt" h c={['#ffd766', '#f5b21f', '#c9820c']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />{R(22, (i) => R(12, (j) => <circle key={`${i}${j}`} cx={50 + i * 86} cy={50 + j * 90} r={3} fill="#3f5f9c" opacity={0.5} />))}
      {/* badan dipotong */}
      <path d={`M${CX - 330} 250H${CX - 300}V960H${CX - 330}ZM${CX + 300} 250H${CX + 330}V960H${CX + 300}Z`} fill="url(#mt)" /><path d={`M${CX - 380} 950H${CX + 380}V1000H${CX - 380}Z`} fill="url(#mt)" /><path d={`M${CX - 300} 250H${CX + 300}V950H${CX - 300}Z`} fill="#0f1d3b" opacity={0.75} />
      <path d={`M${CX - 340} 130H${CX + 340}L${CX + 320} 170L${CX + 44} 330V404H${CX - 44}V330L${CX - 320} 170Z`} fill="#dfe9f2" stroke="#8fa6bf" strokeWidth={7} strokeLinejoin="round" /><path d={`M${CX - 296} 170H${CX + 296}L${CX + 22} 322V404H${CX - 22}V322Z`} fill="#243b6b" />
      {/* hujan */}
      {R(30, (i) => { const u = fr(t * 8 + i * 0.381), x = CX - 300 + ((i * 97) % 600), yb = 322 - Math.abs(x - CX) * 0.5; return <path key={i} d={`M${x} ${-40 + (yb + 30) * u}v28`} stroke="#8fd6f7" strokeWidth={6} strokeLinecap="round" opacity={u > 0.94 ? 0 : 0.95} />; })}
      {[-1, 1].map((s) => <path key={s} d={`M${CX + s * 280} 180L${CX + s * 20} 322`} stroke="#4fb4e8" strokeWidth={10} strokeDasharray="36 18" strokeDashoffset={-t * 54 * 12} strokeLinecap="round" />)}
      {R(4, (i) => { const u = fr(t * 20 + i / 4); return <path key={i} d={`M${CX} ${404 + 130 * u * u}q-12 20 0 28q12 -8 0 -28z`} fill="#8fd6f7" />; })}
      {/* jongkit */}
      <path d={`M${CX - 80} 950L${CX} 660L${CX + 80} 950`} fill="none" stroke="#8fa6bf" strokeWidth={24} strokeLinejoin="round" />
      {[-1, 1].map((s) => <g key={s}><rect x={CX + s * 180 - 12} y={724} width={24} height={226} fill="#8fa6bf" /><rect x={CX + s * 180 - 26} y={712} width={52} height={18} rx={8} fill="#ff6b57" /></g>)}
      <g transform={`translate(${CX} 660) rotate(${a})`}>{Side(-1)}{Side(1)}<path d="M0 10V-116" stroke="#ffc638" strokeWidth={13} strokeLinecap="round" /><circle r={26} fill="#dfe9f2" stroke="#8fa6bf" strokeWidth={7} /><circle r={9} fill="#15264a" /><rect x={-16} y={-142} width={32} height={30} rx={6} fill="#ff6b57" /></g>
      {out >= 0 && <g opacity={1 - out * 0.9}>{R(14, (i) => { const u = Math.min(1, Math.max(0, out * 1.5 - i * 0.03)); return <circle key={i} cx={CX + os * (214 + 30 * u + (i % 4) * 9)} cy={715 + 225 * u * u} r={(14 - i * 0.5) * hp(u)} fill={i % 3 ? '#4fb4e8' : '#e6f8ff'} />; })}</g>}
      <path d={`M${CX - 290} 940H${CX + 290}`} stroke="#4fb4e8" strokeWidth={15 + 4 * wave(t, 4)} strokeLinecap="round" />{[-210, 210].map((x) => <path key={x} d={`M${CX + x} 1000v60`} stroke="#4fb4e8" strokeWidth={17} strokeDasharray="22 12" strokeDashoffset={-t * 34 * 12} strokeLinecap="round" />)}
      {/* denyut data */}
      <path d={`M${CX + 330} 560H1160`} stroke="#3f5f9c" strokeWidth={7} />{R(4, (i) => { const u = fr(t * 4 - 0.97 + i * 0); return i ? null : <circle key={i} cx={CX + 330 + 150 * u} cy={560} r={13} fill="#ffc638" opacity={1 - u} />; })}
      <path d="M1160 760H1800" stroke="#3f5f9c" strokeWidth={6} strokeLinecap="round" /><clipPath id="d"><rect x={1160} y={400} width={640} height={370} /></clipPath><g clipPath="url(#d)">{R(18, (i) => { const x = 1160 + (i - fr(t * 4)) * 40 * 1; return <rect key={i} x={x} y={756 - [90, 90, 90, 90][i % 4]} width={11} height={90} rx={5} fill="#ffc638" opacity={0.35 + 0.65 * (i / 17)} />; })}</g><rect x={1144} y={500} width={34} height={120} rx={13} fill="#dfe9f2" />
    </Sv>
  );
};
