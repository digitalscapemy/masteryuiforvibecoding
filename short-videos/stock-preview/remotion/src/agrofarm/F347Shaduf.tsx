import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Gaya lukisan dinding kuno: shaduf mencelup timba ke sungai, mengangkat dan mencurah ke parit kebun. */
const OC = '#e3b566', LN = '#4a2716', BLU = '#2a6d8f', TQ = '#4fb0a5', RD = '#b5442a', CRM = '#f3dfb2', GR = '#5f7f3a';
const r = mulberry32(77);
const CRACK = Array.from({length: 26}, () => { let x = r() * W, y = r() * H, a = r() * TAU, d = `M${x} ${y}`; for (let i = 0; i < 7; i++) { a += (r() - 0.5) * 1.4; x += Math.cos(a) * 26; y += Math.sin(a) * 26; d += `L${x.toFixed(0)} ${y.toFixed(0)}`; } return d; });
const SPK = Array.from({length: 700}, () => ({x: r() * W, y: r() * H, s: 1 + r() * 3.4, c: r()}));
const ez = (v: number) => { const c = Math.max(0, Math.min(1, v)); return c * c * (3 - 2 * c); };
export const F347Shaduf: React.FC = () => {
  const t = useT(), u = (t * 2) % 1; // dua kitar
  // 0-.2 turun(berakhir), .2-.3 rendam, .3-.56 naik, .56-.78 curah, .78-1 turun
  const up = ez((u - 0.28) / 0.28) * (1 - ez((u - 0.78) / 0.34 )) + (u < 0.12 ? 1 - ez((u + 0.22) / 0.34) : 0);
  const PX = 1120, PY = 330, LA = 470, LB = 240, ang = (17 - 43 * up) * Math.PI / 180; // hujung kiri (timba), kanan pemberat
  const A = [PX - Math.cos(ang) * LA, PY + Math.sin(ang) * LA], B = [PX + Math.cos(ang) * LB, PY - Math.sin(ang) * LB];
  const rope = 384, tip = ez((u - 0.55) / 0.09) * (1 - ez((u - 0.77) / 0.09)), sw = 5 * Math.sin(TAU * 4 * t) * up, K = [A[0] + sw, A[1] + rope];
  const flow = u > 0.6 && u < 0.82 ? Math.sin(((u - 0.6) / 0.22) * Math.PI) : 0, inW = K[1] > 820 ? 1 : 0;
  const zig = (y: number, h: number, c: string, dir: number) => <g transform={`translate(${((((t * 3 * dir) % 1) + 1) % 1) * 60 - 60} 0)`}><path d={`M0 ${y}` + Array.from({length: 34}, () => `l30 ${-h}l30 ${h}`).join('')} stroke={c} strokeWidth={9} fill="none" strokeLinejoin="miter" /></g>;
  const Lotus: React.FC<{x: number; y: number; s: number; ph: number; bud?: boolean}> = ({x, y, s, ph, bud}) => { const w = wave(t, 1, ph) * 9; return <g transform={`translate(${x} ${y}) scale(${s})`}><path d={`M0 0C-8 -60 ${w - 6} -110 ${w} -170`} stroke={GR} strokeWidth={11} fill="none" /><g transform={`translate(${w} -170) rotate(${w * 0.7})`}>{bud ? <path d="M0 14C-24 0 -20 -44 0 -66C20 -44 24 0 0 14Z" fill={TQ} stroke={LN} strokeWidth={5} /> : <>{[-52, -26, 26, 52].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 12C-15 -10 -13 -50 0 -78C13 -50 15 -10 0 12Z" fill={Math.abs(a) > 30 ? BLU : CRM} stroke={LN} strokeWidth={4.5} />)}<path d="M0 14C-17 -10 -15 -54 0 -84C15 -54 17 -10 0 14Z" fill={RD} stroke={LN} strokeWidth={4.5} /><path d="M-26 4C-10 22 10 22 26 4L16 22H-16Z" fill={GR} stroke={LN} strokeWidth={4} /></>}</g></g>; };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: OC}}>
      <defs><radialGradient id="vg" cx="0.5" cy="0.45" r="0.8"><stop offset="0.5" stopColor="#5a2f14" stopOpacity="0" /><stop offset="1" stopColor="#5a2f14" stopOpacity="0.45" /></radialGradient></defs>
      <rect width={W} height={H} fill={OC} /><path d="M60 110H1860V870H60Z" fill="#ecc67d" />
      {/* jalur hiasan atas: petak berwarna + lotus kecil */}
      <rect x={0} y={0} width={W} height={26} fill={LN} />{Array.from({length: 49}, (_, i) => <rect key={i} x={i * 40 + 3} y={30} width={34} height={42} fill={[BLU, CRM, RD, TQ][i % 4]} stroke={LN} strokeWidth={4} opacity={0.82 + 0.18 * wave(t, 2, i / 12)} />)}<rect x={0} y={76} width={W} height={12} fill={LN} />
      {/* matahari cakera bersayap ringkas */}
      <circle cx={430} cy={270} r={74} fill={RD} stroke={LN} strokeWidth={7} /><circle cx={430} cy={270} r={52} fill="none" stroke="#e88a4a" strokeWidth={7} />
      {Array.from({length: 9}, (_, i) => { const a = Math.PI * (0.12 + i * 0.095), L = 92 + 14 * wave(t, 2, i * 0.11); return <path key={i} d={`M${430 + Math.cos(a) * 88} ${270 + Math.sin(a) * 88}L${430 + Math.cos(a) * (88 + L)} ${270 + Math.sin(a) * (88 + L)}`} stroke={RD} strokeWidth={8} strokeLinecap="round" />; })}
      {/* tebing kanan bertingkat dengan parit kebun */}
      <path d="M850 900V690H1000V640H1920V900Z" fill="#a9622f" stroke={LN} strokeWidth={8} strokeLinejoin="round" /><path d="M850 690H1000V640H1920V672H1034V724H850Z" fill="#c98343" /><path d="M850 690H1000V640H1920" stroke={LN} strokeWidth={8} fill="none" />
      {Array.from({length: 11}, (_, i) => <path key={i} d={`M${900 + i * 92} ${770 + (i % 3) * 34}h48`} stroke={LN} strokeWidth={6} opacity={0.4} strokeLinecap="round" />)}
      <path d="M760 640H1000V660H1920V694H980V676H760Z" fill={CRM} stroke={LN} strokeWidth={7} strokeLinejoin="round" transform="translate(0 -6)" /><path d="M768 644H994V664H1920V682H984V662H768Z" fill={BLU} />
      <path d="M776 652H988V672H1920" stroke={CRM} strokeWidth={6} strokeDasharray="30 28" strokeDashoffset={-((t * 10) % 1) * 58} fill="none" opacity={0.55 + 0.45 * flow} />
      {/* tanaman kebun */}
      {[1290, 1410, 1530, 1650, 1770, 1880].map((x, i) => { const w = wave(t, 2, i * 0.13) * 6; return i % 2 ? <g key={i} transform={`translate(${x} 652)`}><path d={`M0 0V-70`} stroke={GR} strokeWidth={10} />{[-1, 1].map((s) => [0, 1, 2].map((k) => <path key={`${s}${k}`} d={`M0 ${-14 - k * 22}Q${s * 28} ${-26 - k * 22} ${s * 42 + w} ${-54 - k * 20}Q${s * 12} ${-46 - k * 20} 0 ${-14 - k * 22}Z`} fill={k % 2 ? TQ : GR} stroke={LN} strokeWidth={4} />))}</g> : <g key={i} transform={`translate(${x} 652)`}>{[-26, -9, 9, 26].map((d, k) => <g key={k}><path d={`M${d * 0.4} 0Q${d * 0.6} -70 ${d + w} -118`} stroke={GR} strokeWidth={7} fill="none" /><path d={`M${d + w} -112C${d - 11 + w} -130 ${d - 9 + w} -160 ${d + w} -178C${d + 9 + w} -160 ${d + 11 + w} -130 ${d + w} -112Z`} fill={OC} stroke={LN} strokeWidth={4.5} /><path d={`M${d + w} -120V-166`} stroke={LN} strokeWidth={3} strokeDasharray="4 5" /></g>)}</g>; })}
      {/* pokok kurma bergaya */}
      <g transform="translate(1590 640)"><path d="M-20 0C-14 -110 -14 -220 -8 -300H14C18 -220 16 -110 24 0Z" fill="#a9622f" stroke={LN} strokeWidth={6} />{Array.from({length: 9}, (_, i) => <path key={i} d={`M-16 ${-22 - i * 31}L2 ${-8 - i * 31}L20 ${-22 - i * 31}`} stroke={LN} strokeWidth={5} fill="none" />)}{[-86, -58, -30, 0, 30, 58, 86].map((a, i) => <g key={i} transform={`translate(3 -300) rotate(${a + wave(t, 1, i * 0.07) * 4})`}><path d="M0 0C-24 -40 -20 -130 0 -176C20 -130 24 -40 0 0Z" fill={i % 2 ? GR : TQ} stroke={LN} strokeWidth={5} /><path d="M0 -8V-150M0 -40l-11 -14M0 -40l11 -14M0 -76l-12 -14M0 -76l12 -14M0 -112l-9 -12M0 -112l9 -12" stroke={LN} strokeWidth={3.5} /></g>)}{[-18, 24].map((x) => <g key={x}>{[0, 1, 2, 3].map((k) => <circle key={k} cx={x + (k % 2 ? 7 : -5)} cy={-290 + k * 15} r={9} fill={RD} stroke={LN} strokeWidth={3} />)}</g>)}</g>
      {/* sungai zigzag */}
      <path d="M0 846H860V1080H0Z" fill={BLU} /><path d="M0 846H850" stroke={LN} strokeWidth={8} /><path d="M850 900H1920V1080H850Z" fill="#8a4a22" /><path d="M850 900H1920" stroke={LN} strokeWidth={8} />
      <clipPath id="rv"><path d="M0 852H846V1080H0Z" /></clipPath><g clipPath="url(#rv)">{zig(894, 20, CRM, 1)}{zig(934, 20, TQ, -1)}{zig(974, 20, CRM, 1)}{zig(1014, 20, TQ, -1)}{zig(1054, 20, CRM, 1)}
        {[0, 0.5].map((p, i) => { const x = -120 + ((t + p) % 1) * 1090, y = 960 + i * 66; return <g key={i} transform={`translate(${x} ${y})`}><path d="M66 0C38 -36 -14 -34 -44 -8L-80 -28V28L-44 8C-14 34 38 36 66 0Z" fill={i ? RD : OC} stroke={LN} strokeWidth={6} strokeLinejoin="round" /><path d="M20 -26V26M0 -27V27M-20 -22V22" stroke={LN} strokeWidth={4} /><circle cx={42} cy={-6} r={6} fill={LN} /></g>; })}</g>
      <Lotus x={90} y={870} s={1.15} ph={0.1} /><Lotus x={190} y={866} s={0.85} ph={0.4} bud /><Lotus x={280} y={872} s={1} ph={0.7} />
      {Array.from({length: 11}, (_, i) => <path key={i} d={`M${1000 + i * 90} 940l22 34l22 -34M${1000 + i * 90} 1000l22 34l22 -34`} stroke={i % 2 ? '#c98343' : '#5f3015'} strokeWidth={8} fill="none" strokeLinejoin="round" />)}
      {/* tiang shaduf */}
      <path d="M1082 640L1100 320H1140L1164 640Z" fill="#c98343" stroke={LN} strokeWidth={7} strokeLinejoin="round" />{[380, 450, 520, 590].map((y) => <path key={y} d={`M${1098 - (y - 320) * 0.05} ${y}H${1142 + (y - 320) * 0.07}`} stroke={LN} strokeWidth={6} />)}
      {/* palang + pemberat */}
      <path d={`M${A}L${B}`} stroke={LN} strokeWidth={34} strokeLinecap="round" /><path d={`M${A}L${B}`} stroke="#a9622f" strokeWidth={21} strokeLinecap="round" /><path d={`M${A}L${B}`} stroke={OC} strokeWidth={6} strokeDasharray="4 34" strokeLinecap="round" />
      <path d={`M${B[0] - 46} ${B[1] - 24}C${B[0] - 40} ${B[1] - 60} ${B[0] + 44} ${B[1] - 58} ${B[0] + 52} ${B[1] - 14}C${B[0] + 62} ${B[1] + 44} ${B[0] + 20} ${B[1] + 66} ${B[0] - 14} ${B[1] + 58}C${B[0] - 54} ${B[1] + 48} ${B[0] - 58} ${B[1] + 8} ${B[0] - 46} ${B[1] - 24}Z`} fill="#8a4a22" stroke={LN} strokeWidth={7} /><path d={`M${B[0] - 24} ${B[1] - 18}q22 -18 44 0M${B[0] - 26} ${B[1] + 18}q26 16 52 -4`} stroke={OC} strokeWidth={6} fill="none" strokeLinecap="round" />
      <circle cx={PX} cy={PY} r={26} fill={RD} stroke={LN} strokeWidth={7} /><path d={`M${PX - 20} ${PY - 12}L${PX + 20} ${PY + 12}M${PX - 20} ${PY + 12}L${PX + 20} ${PY - 12}`} stroke={CRM} strokeWidth={5} />
      {/* tali + timba */}
      <path d={`M${A}L${K[0]} ${K[1] - 56}`} stroke={LN} strokeWidth={8} /><path d={`M${A}L${K[0]} ${K[1] - 56}`} stroke={CRM} strokeWidth={3} strokeDasharray="9 7" />
      {flow > 0.02 && <path d={`M${K[0] + 2} ${K[1] - 6}C${K[0] + 60} ${K[1] - 22} ${800} ${K[1] + 30} ${806} 650H${806 + 44 * flow}C${806 + 44 * flow} ${K[1] + 6} ${K[0] + 96} ${K[1] - 58} ${K[0] + 4} ${K[1] - 44}Z`} fill={BLU} stroke={LN} strokeWidth={5} opacity={Math.min(1, flow * 3)} strokeLinejoin="round" />}
      <g transform={`translate(${K[0]} ${K[1] - 56}) rotate(${tip * 74})`}><path d="M0 0L-40 26M0 0L40 26" stroke={LN} strokeWidth={6} /><path d="M-54 24H54C52 74 30 106 0 108C-30 106 -52 74 -54 24Z" fill={RD} stroke={LN} strokeWidth={7} strokeLinejoin="round" /><path d="M-52 40H52M-44 72H44" stroke={LN} strokeWidth={5} /><path d="M-50 44H50L44 68H-44Z" fill={CRM} />{[-30, -10, 10, 30].map((x) => <path key={x} d={`M${x - 8} 66L${x} 48L${x + 8} 66Z`} fill={BLU} />)}{up > 0.1 && tip < 0.6 && <path d="M-50 26C-20 14 20 14 50 26Z" fill={TQ} stroke={LN} strokeWidth={4} />}</g>
      {inW === 1 && <g><clipPath id="wb"><rect x={0} y={850} width={846} height={230} /></clipPath><rect x={K[0] - 70} y={850} width={140} height={90} fill={BLU} opacity={0.72} clipPath="url(#wb)" /></g>}
      {[0, 1].map((k) => { const q = ((u - 0.12 - k * 0.08) % 1 + 1) % 1 / 0.36, a0 = K[1] > 740 ? 1 : 0; return q < 1 && (a0 || u < 0.5) ? <ellipse key={k} cx={PX - LA * 0.96} cy={852} rx={50 + q * 110} ry={6 + q * 12} fill="none" stroke={CRM} strokeWidth={8 * (1 - q)} /> : null; })}
      {/* plaster lama */}
      {SPK.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill={s.c > 0.5 ? '#fff0c9' : '#6b3a1a'} opacity={0.2} />)}{CRACK.map((d, i) => <path key={i} d={d} stroke="#6b3a1a" strokeWidth={2.2} fill="none" opacity={0.32} />)}
      <rect width={W} height={H} fill="url(#vg)" />
    </svg>
  );
};
