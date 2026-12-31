import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Papan neon teko Maghribi pada dinding bata: aliran teh menyala berlari masuk ke gelas, wap berkelip. */
const OR = '#ff8a2a', TQ = '#2ff0dc', PK = '#ff5c9a', YE = '#ffd95e';
const sm = (x: number) => { const q = Math.min(1, Math.max(0, x)); return q * q * (3 - 2 * q); };
const Tube: React.FC<{d: string; c: string; w?: number; on?: number; dash?: string; off?: number}> = ({d, c, w = 11, on = 1, dash, off}) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} stroke="#050309" strokeWidth={w + 3} opacity={0.5} transform="translate(12 16)" />
    {on > 0.02 && <g opacity={on} strokeDasharray={dash} strokeDashoffset={off}><path d={d} stroke={c} strokeWidth={w * 8} opacity={0.06} /><path d={d} stroke={c} strokeWidth={w * 4.4} opacity={0.12} /><path d={d} stroke={c} strokeWidth={w * 2.2} opacity={0.25} /></g>}
    <path d={d} stroke="#4a3b44" strokeWidth={w} opacity={0.8} />
    <path d={d} stroke={c} strokeWidth={w} opacity={on} strokeDasharray={dash} strokeDashoffset={off} /><path d={d} stroke="#fff" strokeWidth={w * 0.42} opacity={0.88 * on} strokeDasharray={dash} strokeDashoffset={off} />
  </g>
);
const BR = (() => { const r = mulberry32(33), o: {x: number; y: number; w: number; c: string}[] = [], c = ['#3a1c24', '#42202a', '#33171f', '#4a2630', '#2c141c']; for (let j = 0; j < 22; j++) for (let i = -1; i < 17; i++) o.push({x: i * 124 + (j % 2) * 62, y: j * 50, w: 117, c: c[Math.floor(r() * 5)]}); return o; })();
const POT = 'M-150 120C-196 40 -150 -70 -66 -96H66C150 -70 196 40 150 120Z', FOOT = 'M-120 120L-136 152H136L120 120', LID = 'M-66 -96C-58 -168 -22 -176 0 -224C22 -176 58 -168 66 -96', KNOB = 'M0 -224C-20 -244 -14 -270 0 -284C14 -270 20 -244 0 -224', SPOUT = 'M-158 60C-240 60 -226 -34 -262 -90L-300 -108L-272 -132C-206 -112 -204 -20 -160 0', HAND = 'M140 -54C260 -90 290 40 158 92', PATT = 'M-110 10L-74 -26L-38 10L-74 46ZM-36 10L0 -26L36 10L0 46ZM38 10L74 -26L110 10L74 46ZM-140 84H140';
const GLASS = 'M-78 -160L-58 -8Q-56 6 -40 6H40Q56 6 58 -8L78 -160', RIM = 'M-78 -160Q0 -142 78 -160Q0 -178 -78 -160Z';
const star = (R: number, q = 0.42, n = 8) => 'M' + Array.from({length: n * 2}, (_, i) => { const a = (i / (n * 2)) * TAU - Math.PI / 2, k = i % 2 ? R * q : R; return `${(Math.cos(a) * k).toFixed(1)} ${(Math.sin(a) * k).toFixed(1)}`; }).join('L') + 'Z';

export const M475NeonTeapot: React.FC = () => {
  const t = (useT() + 0.4) % 1, po = sm((t - 0.08) / 0.12) * (1 - sm((t - 0.72) / 0.12)), tilt = -26 * po;
  const flow = sm((t - 0.17) / 0.05) * (1 - sm((t - 0.7) / 0.05)), fill = sm((t - 0.2) / 0.52) * (1 - sm((t - 0.86) / 0.12)), buzz = (k: number, p: number) => 0.93 + 0.07 * wave(t, k, p);
  const PX = 760, PY = 430, a = (tilt * Math.PI) / 180, tx = PX + -300 * Math.cos(a) - -108 * Math.sin(a), ty = PY - 60 * po + -300 * Math.sin(a) + -108 * Math.cos(a), GX = 372, GYY = 900, ly = GYY - 8 - 122 * fill;
  const st = `M${tx} ${ty}C${tx - 60} ${ty + 10} ${GX} ${ty + 70} ${GX} ${ty + 180}V${ly}`;
  const steam = (x: number, ph: number) => { const u = (t * 2 + ph) % 1, o = Math.sin(Math.PI * u); return {d: 'M' + Array.from({length: 13}, (_, i) => `${x + 15 * Math.sin((i / 12) * TAU * 1.1 + ph * 6)} ${GYY - 196 - i * 11 - u * 40}`).join('L'), o}; };
  return (
    <AbsoluteFill style={{background: '#1a0c12'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="g1"><stop offset="0" stopColor={OR} stopOpacity=".5" /><stop offset="1" stopColor={OR} stopOpacity="0" /></radialGradient><radialGradient id="g2"><stop offset="0" stopColor={TQ} stopOpacity=".42" /><stop offset="1" stopColor={TQ} stopOpacity="0" /></radialGradient><radialGradient id="g3"><stop offset="0" stopColor={YE} stopOpacity=".35" /><stop offset="1" stopColor={YE} stopOpacity="0" /></radialGradient>
          <linearGradient id="br" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".09" /><stop offset=".3" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".35" /></linearGradient>
          <radialGradient id="vg" cx=".38" cy=".5" r=".8"><stop offset=".4" stopColor="#05020a" stopOpacity="0" /><stop offset="1" stopColor="#05020a" stopOpacity=".75" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="#160a10" />{BR.map((b, i) => <g key={i}><rect x={b.x} y={b.y} width={b.w} height={44} rx={3} fill={b.c} /><rect x={b.x} y={b.y} width={b.w} height={44} rx={3} fill="url(#br)" /></g>)}
        <g style={{mixBlendMode: 'screen'}}><circle cx={PX} cy={PY} r={600} fill="url(#g2)" opacity={buzz(7, 0.1)} /><circle cx={GX} cy={760} r={460} fill="url(#g1)" opacity={0.35 + 0.65 * Math.max(flow, fill * 0.7)} /><circle cx={1180} cy={230} r={340} fill="url(#g3)" opacity={buzz(9, 0.4)} /></g>
        {/* kabel dan plat */}
        <path d={`M${PX + 150} 0C${PX + 170} 90 ${PX + 60} 110 ${PX + 40} 160M1180 0V120`} stroke="#0a0508" strokeWidth={7} fill="none" />
        <g transform={`translate(${PX} ${PY - 60 * po}) rotate(${tilt})`}><Tube d={SPOUT} c={TQ} on={buzz(7, 0.1)} /><Tube d={HAND} c={PK} on={buzz(11, 0.3)} w={13} /><Tube d={POT} c={TQ} on={buzz(7, 0.1)} /><Tube d={PATT} c={YE} w={7} on={buzz(5, 0.7)} /><Tube d={FOOT} c={TQ} on={buzz(7, 0.1)} /><Tube d={LID} c={PK} on={buzz(11, 0.3)} /><Tube d={KNOB} c={YE} on={buzz(5, 0.7)} w={9} /></g>
        {flow > 0.02 && <><Tube d={st} c={OR} w={13} on={flow * 0.55} /><Tube d={st} c={YE} w={8} on={flow} dash="34 46" off={-t * 80 * 30} /></>}
        <g transform={`translate(${GX} ${GYY})`}>{fill > 0.02 && Array.from({length: Math.floor(fill * 6.99)}, (_, i) => { const y = -14 - i * 20, w = 48 + i * 2.6; return <Tube key={i} d={`M${-w} ${y}Q${-w / 2} ${y + 7 * wave(t, 6, i * 0.2)} 0 ${y}T${w} ${y}`} c={OR} w={8} on={Math.min(1, fill * 6.99 - i) * buzz(6, i * 0.3)} />; })}<Tube d={GLASS} c={TQ} on={buzz(7, 0.1)} w={9} /><Tube d={RIM} c={TQ} on={buzz(7, 0.1)} w={6} /><Tube d="M-104 34Q0 62 104 34" c={PK} on={buzz(11, 0.3)} /></g>
        {[[GX - 34, 0], [GX + 34, 0.4]].map(([x, p], i) => { const s = steam(x, p); return <Tube key={i} d={s.d} c="#ffd9ee" w={6} on={s.o * fill * (1 - flow * 0.6)} />; })}
        <g transform="translate(1180 230)"><Tube d="M26 -100A104 104 0 1 0 100 56A85 85 0 1 1 26 -100Z" c={YE} on={buzz(9, 0.4)} w={11} /></g>
        {[[1310, 170, 34, 0], [1250, 60, 22, 0.35], [1110, 640, 26, 0.6], [560, 130, 26, 0.8]].map(([x, y, r, p], i) => <g key={i} transform={`translate(${x} ${y})`}><Tube d={star(r)} c={i % 2 ? TQ : PK} w={6} on={0.25 + 0.75 * sm(0.5 + 0.9 * wave(t, 3, p))} /></g>)}
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
