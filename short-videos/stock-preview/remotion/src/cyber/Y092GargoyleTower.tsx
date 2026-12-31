import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const r = mulberry32(192);
const fl = (t: number, c: number) => { const d = (((t - c) % 1) + 1) % 1; return d < 0.012 ? d / 0.012 : d < 0.03 ? 0.35 : d < 0.04 ? 0.9 : d < 0.16 ? 0.9 * (1 - (d - 0.04) / 0.12) ** 2 : 0; };
const bolt = (x: number, y: number, sd: number) => { const q = mulberry32(sd); let d = `M${x} ${y}`, cx = x, cy = y; const br: string[] = []; while (cy < 620) { cx += (q() - 0.45) * 90; cy += 30 + q() * 46; d += `L${cx.toFixed(0)} ${cy.toFixed(0)}`; if (q() > 0.72) { let bx = cx, by = cy, b = `M${bx} ${by}`; for (let i = 0; i < 4; i++) { bx += (q() - 0.2) * 80; by += 24 + q() * 34; b += `L${bx.toFixed(0)} ${by.toFixed(0)}`; } br.push(b); } } return [d, ...br]; };
const B1 = bolt(1500, -20, 7), B2 = bolt(1690, -20, 21);
const WIN = Array.from({length: 40}, () => [r(), r()]);
/** Gargoyle batu di atas menara pelayan gothic: mata merah menyala, sayap bergerak perlahan, kilat, hujan dan kabus. */
export const Y092GargoyleTower: React.FC = () => {
  const t = useT(), f1 = fl(t, 0.22), f2 = fl(t, 0.7), F = Math.max(f1, f2), e = 0.6 + 0.4 * wave(t, 3), hd = wave(t, 1) * 5, wg = wave(t, 2, 0.1) * 4;
  const spire = (x: number, y: number, w: number, h: number, c: string) => <path d={`M${x - w} ${H}V${y + h}H${x - w * 0.8}V${y + h * 0.72}L${x - w * 0.66} ${y + h * 0.62}V${y + h * 0.5}L${x} ${y}L${x + w * 0.66} ${y + h * 0.5}V${y + h * 0.62}L${x + w * 0.8} ${y + h * 0.72}V${y + h}H${x + w}V${H}Z`} fill={c} />;
  const st = (a: string, b: string) => (F > 0.5 ? b : a);
  return (
    <AbsoluteFill style={{background: '#1c1830'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#15122a" /><stop offset="0.55" stopColor="#4a3f6e" /><stop offset="1" stopColor="#8a6f94" /></linearGradient><radialGradient id="fg"><stop offset="0" stopColor="#b9a4cf" stopOpacity="0.42" /><stop offset="1" stopColor="#b9a4cf" stopOpacity="0" /></radialGradient><radialGradient id="rd"><stop offset="0" stopColor="#ff3a30" stopOpacity="0.9" /><stop offset="1" stopColor="#ff3a30" stopOpacity="0" /></radialGradient><linearGradient id="tw" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5d567a" /><stop offset="0.4" stopColor="#3b3556" /><stop offset="1" stopColor="#1c182e" /></linearGradient><linearGradient id="sn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8f88aa" /><stop offset="0.5" stopColor="#565070" /><stop offset="1" stopColor="#28233c" /></linearGradient><radialGradient id="cl"><stop offset="0" stopColor="#0f0c1e" stopOpacity="0.75" /><stop offset="1" stopColor="#0f0c1e" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#sk)" /><circle cx={420} cy={260} r={120} fill="#efe3f5" opacity={0.85} /><circle cx={420} cy={260} r={210} fill="#efe3f5" opacity={0.1} />
        <rect width={W} height={H} fill="#d9cfff" opacity={0.42 * F} />
        {[[B1, f1], [B2, f2]].map(([b, f], i) => (f as number) > 0.02 && <g key={i} fill="none" strokeLinejoin="round" opacity={f as number}>{(b as string[]).map((d, k) => <g key={k}><path d={d} stroke="#b9a8ff" strokeWidth={k ? 14 : 30} opacity={0.3} /><path d={d} stroke="#fff" strokeWidth={k ? 4 : 9} /></g>)}</g>)}
        {[[260, 90, 380], [860, 60, 420], [1420, 100, 460], [1820, 70, 360], [620, 180, 340]].map(([x, y, q], i) => <ellipse key={i} cx={x + wave(t, 1, i * 0.23) * 60} cy={y} rx={q} ry={90} fill="url(#cl)" />)}
        {/* siluet bandar katedral */}
        {spire(160, 420, 70, 330, '#3f365f')}{spire(330, 520, 46, 260, '#3f365f')}{spire(560, 380, 84, 380, '#352d52')}{spire(760, 540, 44, 240, '#3f365f')}{spire(1760, 360, 90, 400, '#352d52')}
        {WIN.map(([a, b], i) => { const T = [[160, 780, 60], [560, 790, 72], [1760, 790, 78], [330, 800, 38]][i % 4], x = T[0] - T[2] + 14 + Math.floor(a * 5) * ((T[2] * 2 - 34) / 4), y = T[1] + Math.floor(b * 9) * 32; return <rect key={i} x={x} y={y} width={13} height={18} rx={6} fill={i % 3 ? '#ffb45c' : '#ff5a4a'} opacity={0.4 + 0.5 * Math.max(0, wave(t, 2 + (i % 3), a))} />; })}
        {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={((i * 480 + t * 2400) % 2400) - 240} cy={820 + (i % 2) * 90} rx={460} ry={80} fill="url(#fg)" />)}
        {/* menara pelayan */}
        <path d="M900 1090V720H1500V1090Z" fill="url(#tw)" /><path d="M860 740L880 670H1520L1540 740Z" fill="url(#sn)" /><path d="M840 676H1560V650H840Z" fill="#6d6689" /><path d="M844 652H1556" stroke="#c9c2de" strokeWidth={5} opacity={0.6} />{Array.from({length: 9}, (_, i) => <path key={i} d={`M${878 + i * 74} 740v28q22 26 44 0v-28`} fill="#28233c" />)}
        {[0, 1, 2].map((j) => <g key={j}><path d={`M944 ${800 + j * 104}Q944 ${786 + j * 104} 960 ${786 + j * 104}H1440Q1456 ${786 + j * 104} 1456 ${800 + j * 104}V${868 + j * 104}H944Z`} fill="#141024" stroke="#6d6689" strokeWidth={5} />{Array.from({length: 6}, (_, i) => <circle key={i} cx={980 + i * 34} cy={828 + j * 104} r={8} fill={wave(t, 3 + ((i * 5 + j) % 5), i * 0.23 + j * 0.31) > 0 ? '#ff5a4a' : '#5a2438'} />)}{[0, 1].map((k) => <rect key={k} x={1210} y={812 + j * 104 + k * 24} width={210 - k * 60} height={9} rx={4} fill="#565070" />)}</g>)}
        {/* gargoyle */}
        <g transform="translate(1190 660)" strokeLinejoin="round">
          <g transform={`rotate(${-wg} 60 -240)`}><path d="M40 -230C120 -400 260 -500 420 -520C380 -470 380 -430 396 -390C350 -400 322 -370 322 -324C280 -340 250 -310 246 -262C200 -280 150 -250 130 -190Z" fill={st('#3b3556', '#8f88aa')} stroke="#141024" strokeWidth={7} /><path d="M60 -230C180 -360 300 -470 416 -516M100 -220C200 -320 300 -380 392 -392M120 -204C190 -270 250 -310 320 -326" stroke="#141024" strokeWidth={6} fill="none" /></g>
          <path d="M150 -20C230 -10 270 -60 250 -110C290 -120 300 -90 330 -100C320 -40 280 30 170 20Z" fill="#3b3556" stroke="#141024" strokeWidth={7} />
          <path d="M-90 10C-130 -90 -110 -220 -20 -280C60 -320 150 -270 170 -170C186 -90 190 -40 170 10Z" fill="url(#sn)" stroke="#141024" strokeWidth={8} /><path d="M-40 -60C0 -40 40 -40 80 -62M-36 -100C0 -80 50 -80 90 -104M-30 -140C0 -122 50 -122 90 -146" stroke="#28233c" strokeWidth={6} fill="none" />
          <path d="M80 10C60 -70 100 -130 150 -120C200 -100 210 -30 200 10Z" fill="#6d6689" stroke="#141024" strokeWidth={7} />
          {[-96, -22].map((x, i) => <g key={x}><path d={`M${x + 4} -170C${x - 30} -110 ${x - 14} -50 ${x - 8} -10H${x + 48}C${x + 44} -60 ${x + 52} -120 ${x + 50} -166Z`} fill={i ? '#6d6689' : '#565070'} stroke="#141024" strokeWidth={7} /><path d={`M${x - 22} 12Q${x - 26} -22 ${x + 6} -20H${x + 40}Q${x + 60} -10 ${x + 52} 12Z`} fill="#8f88aa" stroke="#141024" strokeWidth={6} />{[-14, 8, 30].map((k) => <path key={k} d={`M${x + k} 8l5 24l12 -24Z`} fill="#d8d2e8" stroke="#141024" strokeWidth={4} />)}</g>)}
          <g transform={`rotate(${wg} -20 -240)`}><path d="M20 -240C-40 -420 -160 -520 -330 -560C-300 -510 -306 -466 -326 -430C-280 -432 -258 -400 -262 -354C-216 -364 -190 -330 -190 -284C-140 -290 -100 -250 -90 -190Z" fill="url(#sn)" stroke="#141024" strokeWidth={8} /><path d="M0 -240C-100 -400 -220 -510 -326 -556M-30 -226C-120 -350 -220 -420 -320 -432M-60 -206C-120 -290 -190 -340 -258 -356" stroke="#141024" strokeWidth={6} fill="none" /><path d="M-40 -330C-110 -430 -200 -500 -290 -536" stroke="#c9c2de" strokeWidth={6} fill="none" opacity={0.45 + 0.5 * F} /></g>
          <g transform={`translate(-70 -292) rotate(${hd})`}><circle cx={-46} cy={-6} r={190} fill="url(#rd)" opacity={0.36 + 0.32 * e} /><path d="M20 -60C60 -110 120 -120 150 -100C120 -96 90 -70 64 -30Z" fill="#8f88aa" stroke="#141024" strokeWidth={7} /><path d="M-30 -70C-20 -130 10 -160 50 -164C30 -140 26 -100 30 -60Z" fill="#8f88aa" stroke="#141024" strokeWidth={7} /><path d="M60 60C90 10 80 -60 20 -80C-40 -92 -90 -70 -106 -30C-130 -24 -166 -10 -176 14C-170 40 -140 46 -120 46C-110 76 -60 96 -10 92Z" fill="url(#sn)" stroke="#141024" strokeWidth={8} /><path d="M-168 24C-130 22 -90 34 -56 20" stroke="#141024" strokeWidth={8} fill="none" /><path d="M-148 24l8 30l12 -28ZM-104 30l10 24l10 -26Z" fill="#e8e2f2" stroke="#141024" strokeWidth={4} /><path d="M-160 -4l14 -4" stroke="#141024" strokeWidth={9} strokeLinecap="round" /><path d="M-92 -34L-30 -14" stroke="#141024" strokeWidth={15} strokeLinecap="round" /><path d="M-84 -20L-38 -6Q-50 12 -70 6Q-84 -2 -84 -20Z" fill="#ff4a3a" /><circle cx={-62} cy={-4} r={6 + 2 * e} fill="#fff0c0" /></g>
          <path d="M-70 -270C-40 -300 20 -310 70 -290" stroke="#e6e0f5" strokeWidth={7} fill="none" opacity={0.3 + 0.6 * F} />
        </g>
        {Array.from({length: 90}, (_, i) => { const v = (i * 0.0717 + t * 7) % 1, x = ((i * 191) % 2300) - v * 220; return <path key={i} d={`M${x} ${-120 + v * 1300}l-17 96`} stroke="#d8d0f0" strokeWidth={2.4} opacity={0.32} />; })}
        {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={(((i * 640 - t * 2560) % 2560) + 2560) % 2560 - 320} cy={1040} rx={520} ry={84} fill="url(#fg)" />)}<path d="" strokeWidth={TAU} />
      </svg>
    </AbsoluteFill>
  );
};
