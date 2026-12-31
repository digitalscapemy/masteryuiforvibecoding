import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pelan arkitek: elevasi kubah + pelan lantai bintang terlukis garis demi garis, kemudian terpadam. Tiada huruf atau angka. */
type S = {d: string; w: number; a: number; o?: number; dash?: boolean};
const ease = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };
const CX = 1260, BY = 910;
const p2 = (r: number, a: number, x = 0, y = 0) => `${(x + Math.cos(a) * r).toFixed(1)} ${(y + Math.sin(a) * r).toFixed(1)}`;
const SEG: S[] = (() => {
  const o: S[] = [], m = (d: string, w = 3, a = 0, op = 1, dash = false) => o.push({d, w, a, o: op, dash});
  const M = (d: string, w: number, a: number, op = 1) => { m(`${d}`, w, a, op); };
  // garis paksi + dasar
  m(`M${CX} 40V1010`, 2, 0, 0.7, true); m(`M640 ${BY}H1880`, 5, 0.02); m(`M640 ${BY + 16}H1880`, 2, 0.03, 0.7); m(`M700 560H1820`, 2, 0.05, 0.6, true); m(`M700 430H1820`, 2, 0.06, 0.6, true);
  // badan
  for (const s of [-1, 1]) { const x = (v: number) => CX + s * v; M(`M${x(0)} 620H${x(330)}V${BY}`, 4.5, 0.08); M(`M${x(0)} 604H${x(346)}V620H${x(330)}`, 3, 0.1); M(`M${x(0)} ${BY - 26}H${x(330)}`, 2.5, 0.12, 0.8);
    // gerbang sisi
    for (const [q, w, h] of [[120, 44, 190], [228, 44, 190]]) { M(`M${x(q - w)} ${BY - 26}V${BY - h * 0.62}C${x(q - w)} ${BY - h * 0.9} ${x(q - w * 0.3)} ${BY - h * 1.0} ${x(q)} ${BY - h * 1.16}C${x(q + w * 0.3)} ${BY - h * 1.0} ${x(q + w)} ${BY - h * 0.9} ${x(q + w)} ${BY - h * 0.62}V${BY - 26}`, 3.5, 0.16); M(`M${x(q - w + 9)} ${BY - 26}V${BY - h * 0.6}C${x(q - w + 9)} ${BY - h * 0.84} ${x(q - w * 0.3)} ${BY - h * 0.93} ${x(q)} ${BY - h * 1.06}C${x(q + w * 0.3)} ${BY - h * 0.93} ${x(q + w - 9)} ${BY - h * 0.84} ${x(q + w - 9)} ${BY - h * 0.6}V${BY - 26}`, 2, 0.2, 0.75); }
    // gendang + kubah
    M(`M${x(0)} 520H${x(212)}V604`, 4, 0.22); M(`M${x(0)} 536H${x(212)}M${x(0)} 588H${x(212)}`, 2, 0.24, 0.8);
    for (const q of [28, 78, 128, 178]) M(`M${x(q - 14)} 586V562A14 14 0 0 ${s > 0 ? 1 : 0} ${x(q + 14)} 562V586`, 2.2, 0.26 + q / 4000);
    M(`M${x(204)} 520C${x(250)} 430 ${x(212)} 320 ${x(120)} 256C${x(60)} 214 ${x(20)} 190 ${x(0)} 146`, 5.5, 0.28); M(`M${x(190)} 520C${x(232)} 436 ${x(198)} 332 ${x(112)} 272C${x(56)} 232 ${x(20)} 208 ${x(0)} 170`, 2, 0.32, 0.75);
    for (const k of [0.22, 0.46, 0.72]) M(`M${x(204 * k)} 520C${x(250 * k)} 430 ${x(212 * k)} 320 ${x(120 * k)} 256C${x(60 * k)} 214 ${x(20 * k)} 190 ${x(0)} 146`, 2, 0.36 + k * 0.05, 0.8);
    M(`M${x(0)} 146V74`, 3.5, 0.44); M(`M${x(0)} 128C${x(17)} 124 ${x(17)} 106 ${x(0)} 102`, 3, 0.45); 
    // kubah kecil + menara
    M(`M${x(210)} 604C${x(204)} 560 ${x(240)} 540 ${x(262)} 512C${x(284)} 540 ${x(320)} 560 ${x(314)} 604`, 3.5, 0.4); M(`M${x(262)} 512V486`, 3, 0.42);
    M(`M${x(420)} ${BY}V300H${x(490)}V${BY}`, 4, 0.34); M(`M${x(408)} 300V282H${x(502)}V300ZM${x(406)} 520V504H${x(504)}V520Z`, 3, 0.4); M(`M${x(430)} 282V216H${x(480)}V282`, 3, 0.43); M(`M${x(424)} 216C${x(420)} 176 ${x(446)} 160 ${x(455)} 116C${x(464)} 160 ${x(490)} 176 ${x(486)} 216Z`, 3.5, 0.46); M(`M${x(455)} 116V84`, 3, 0.48);
    for (const y of [360, 440, 590, 680, 770]) M(`M${x(446)} ${y + 32}V${y}A9 9 0 0 ${s > 0 ? 1 : 0} ${x(464)} ${y}V${y + 32}Z`, 2, 0.46 + y / 9000, 0.85);
    // garis dimensi
    M(`M${x(0)} 978H${x(330)}M${x(330)} 966V990M${x(322)} 986L${x(338)} 970`, 2.4, 0.52, 0.85); M(`M${x(330)} 978H${x(490)}M${x(490)} 966V990M${x(482)} 986L${x(498)} 970`, 2.4, 0.54, 0.85);
  }
  m(`M${CX - 62} ${BY - 26}V${BY - 170}C${CX - 62} ${BY - 226} ${CX - 20} ${BY - 240} ${CX} ${BY - 272}C${CX + 20} ${BY - 240} ${CX + 62} ${BY - 226} ${CX + 62} ${BY - 170}V${BY - 26}`, 4.5, 0.18);
  m(`M1846 ${BY}V146M1834 ${BY}H1858M1834 520H1858M1834 146H1858M1838 ${BY + 8}L1854 ${BY - 8}M1838 528L1854 512M1838 154L1854 138`, 2.4, 0.55, 0.85); m(`M${CX} 146H1846`, 1.6, 0.56, 0.5, true);
  // pelan lantai (kiri)
  const X = 330, Y = 760, st = (R: number, q: number, ro = 0) => Array.from({length: 16}, (_, i) => `${i ? 'L' : 'M'}${p2(i % 2 ? R * q : R, (i / 16) * TAU + ro, X, Y)}`).join('') + 'Z', cir = (r: number) => `M${X + r} ${Y}A${r} ${r} 0 1 1 ${X - r} ${Y}A${r} ${r} 0 1 1 ${X + r} ${Y}`;
  m(`M${X - 226} ${Y - 226}H${X + 226}V${Y + 226}H${X - 226}Z`, 4.5, 0.3); m(`M${X - 206} ${Y - 206}H${X + 206}V${Y + 206}H${X - 206}Z`, 2, 0.34, 0.8); m(cir(176), 3.5, 0.38); m(cir(160), 1.8, 0.4, 0.7, true); m(st(160, 0.765), 3, 0.44); m(st(108, 0.765, TAU / 16), 2.4, 0.5); m(st(62, 0.765), 2.4, 0.54); m(cir(24), 2.4, 0.57);
  m(`M${X - 262} ${Y}H${X + 262}M${X} ${Y - 262}V${Y + 262}`, 1.8, 0.28, 0.65, true); for (let i = 0; i < 8; i++) { const a = (i + 0.5) * TAU / 8; m(`M${p2(62, a, X, Y)}L${p2(176, a, X, Y)}`, 1.8, 0.5 + i * 0.006, 0.7); }
  for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) m(`M${X + a * 206} ${Y + b * 150}H${X + a * 150}V${Y + b * 206}`, 2.4, 0.42);
  return o;
})();
const PEN = (() => { const r = mulberry32(7); return Array.from({length: 260}, () => [r() * W, r() * H, 1 + r() * 2.2, r()]); })();

export const M049BlueprintDome: React.FC = () => {
  const t = (useT() + 0.5) % 1;
  const D = 0.16;
  return (
    <AbsoluteFill style={{background: '#12498f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="bg" cx="0.45" cy="0.4" r="0.85"><stop offset="0" stopColor="#2468b8" /><stop offset="0.6" stopColor="#154e98" /><stop offset="1" stopColor="#0b2f66" /></radialGradient>
          <pattern id="g1" width={24} height={24} patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#9cc8ff" strokeWidth={1} opacity={0.2} /></pattern><pattern id="g2" width={120} height={120} patternUnits="userSpaceOnUse"><path d="M120 0H0V120" fill="none" stroke="#bcdcff" strokeWidth={2} opacity={0.26} /></pattern>
          <linearGradient id="sw" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#cfe6ff" stopOpacity="0" /><stop offset="0.5" stopColor="#cfe6ff" stopOpacity="0.14" /><stop offset="1" stopColor="#cfe6ff" stopOpacity="0" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#g1)" /><rect width={W} height={H} fill="url(#g2)" />
        <path d="M430 0L520 1080M1500 0L1470 1080" stroke="#0a2a5c" strokeWidth={5} opacity={0.26} /><path d="M434 0L524 1080M1504 0L1474 1080" stroke="#cfe6ff" strokeWidth={2} opacity={0.18} />
        <rect x={34} y={30} width={W - 68} height={H - 60} fill="none" stroke="#dcedff" strokeWidth={4} opacity={0.75} /><rect x={48} y={44} width={W - 96} height={H - 88} fill="none" stroke="#dcedff" strokeWidth={1.6} opacity={0.6} />
        {PEN.map((n, i) => <circle key={i} cx={n[0]} cy={n[1]} r={n[2]} fill={n[3] > 0.5 ? '#fff' : '#08234e'} opacity={0.12} />)}
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          {SEG.map((s, i) => {
            const a = s.a * 0.72, v = ease((t - a) / D), e = ease((t - 0.74 - s.a * 0.2) / 0.13); if (v <= 0 || e >= 1) return null;
            if (s.dash) return <path key={i} d={s.d} stroke="#e8f4ff" strokeWidth={s.w} strokeDasharray="22 9 4 9" opacity={(s.o ?? 1) * v * (1 - e)} />;
            const pen = v < 1 && v > 0;
            return <g key={i}><path d={s.d} pathLength={1} stroke="#7fb8ff" strokeWidth={s.w + 7} opacity={0.17 * (1 - e)} strokeDasharray={`${Math.max(0, v - e)} 2`} strokeDashoffset={-e} /><path d={s.d} pathLength={1} stroke="#f4faff" strokeWidth={s.w} opacity={s.o ?? 1} strokeDasharray={`${Math.max(0, v - e)} 2`} strokeDashoffset={-e} />{pen && <path d={s.d} pathLength={1} stroke="#ffe08a" strokeWidth={s.w + 5} strokeDasharray="0.012 2" strokeDashoffset={-Math.max(0, v - 0.012)} />}</g>;
          })}
        </g>
        {/* tanda silang penjajaran + jangka lukis kekal */}
        {[[90, 90], [W - 90, 90], [90, H - 90], [W - 90, H - 90]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${t * 90})`} stroke="#dcedff" strokeWidth={2.4} fill="none"><circle r={14} /><path d="M-24 0H24M0 -24V24" /></g>)}
        <rect x={-700 + ((useT()) % 1) * 3100} y={-100} width={560} height={1300} transform="skewX(-14)" fill="url(#sw)" />
        <g transform={`translate(330 760) rotate(${360 * ease((t - 0.05) / 0.6) + 24 * wave(t, 1)})`} opacity={0.95}><path d="M0 0L64 -210L132 -8" fill="none" stroke="#0a2a5c" strokeWidth={17} opacity={0.32} transform="translate(8 12)" /><path d="M0 0L66 -210" stroke="#dfe8f2" strokeWidth={12} strokeLinecap="round" /><path d="M66 -210L132 -8" stroke="#c3cfdd" strokeWidth={12} strokeLinecap="round" /><circle cx={66} cy={-212} r={20} fill="#e8b44e" /><path d="M66 -232V-262" stroke="#e8b44e" strokeWidth={13} strokeLinecap="round" /><path d="M0 0L6 -18M132 -8L126 -24" stroke="#e8b44e" strokeWidth={8} strokeLinecap="round" /></g>
      </svg>
    </AbsoluteFill>
  );
};
