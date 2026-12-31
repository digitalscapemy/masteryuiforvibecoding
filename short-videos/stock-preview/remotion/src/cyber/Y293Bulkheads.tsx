import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Keratan rentas kapal berpetak: satu petak dimasuki air merah, pintu kedap turun, kapal terus terapung. */
const ss = (u: number) => { const x = Math.min(1, Math.max(0, u)); return x * x * (3 - 2 * x); };
const X0 = 390, CW = 190, N = 6, YT = 600, YB = 858; // petak
const HULL = 'M262 540H1690L1640 700Q1590 880 1420 892H480Q330 884 296 720Z';

export const Y293Bulkheads: React.FC = () => {
  const t = (useT() + 0.42) % 1, fill = ss((t - 0.1) / 0.32) * (1 - ss((t - 0.68) / 0.26)), door = ss((t - 0.14) / 0.09) * (1 - ss((t - 0.93) / 0.06)), leak = ss((t - 0.05) / 0.05) * (1 - ss((t - 0.52) / 0.08)), patch = ss((t - 0.5) / 0.08) * (1 - ss((t - 0.95) / 0.05)), pump = ss((t - 0.64) / 0.05) * (1 - ss((t - 0.92) / 0.05)), alarm = ss((t - 0.05) / 0.04) * (1 - ss((t - 0.64) / 0.06));
  const roll = 1.1 * wave(t, 1) + 0.9 * fill, bob = 10 * wave(t, 2) + 12 * fill;
  const sea = (y: number, a: number, k: number, m: number, p: number) => 'M-20 1100V' + y + Array.from({length: 98}, (_, i) => { const x = -20 + i * 20; return `L${x} ${(y + a * Math.sin((TAU * k * x) / W - TAU * m * t + p) + a * 0.4 * Math.sin((TAU * (k * 2 + 1) * x) / W + TAU * m * t)).toFixed(1)}`; }).join('') + 'V1100Z';
  const F = 2, wy = YB - (YB - YT - 34) * fill, fx = X0 + F * CW;
  return (
    <AbsoluteFill style={{background: '#bfe6ee'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="s" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#8fd0e3" /><stop offset="1" stopColor="#f4f3df" /></linearGradient><linearGradient id="u" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#2f8fb0" /><stop offset="1" stopColor="#0d3a5c" /></linearGradient><clipPath id="hc"><path d={HULL} /></clipPath><clipPath id="fc"><rect x={fx + 7} y={YT} width={CW - 14} height={YB - YT} /></clipPath></defs>
        <rect width={W} height={H} fill="url(#s)" /><circle cx={1560} cy={250} r={84} fill="#fff3c2" /><circle cx={1560} cy={250} r={120} fill="#fff3c2" opacity={0.35} />
        {[[300, 200, 1.1], [860, 130, 0.75], [1250, 230, 0.6]].map(([x, y, s], i) => <path key={i} transform={`translate(${x + 34 * wave(t, 1, i * 0.3)} ${y}) scale(${s})`} d="M-150 30H150Q160 -4 116 -10Q104 -50 56 -40Q28 -80 -20 -60Q-60 -70 -76 -28Q-140 -30 -150 30Z" fill="#fff" opacity={0.8} />)}
        <path d={sea(612, 13, 3, 1, 0.5)} fill="#5fb3cb" /><path d={sea(652, 14, 4, 2, 2)} fill="url(#u)" />
        {Array.from({length: 16}, (_, i) => { const u = (t * (1 + (i % 2)) + i * 0.21) % 1; return <circle key={i} cx={(i * 257) % 1920} cy={1080 - u * 380} r={4 + (i % 4) * 2.4} fill="none" stroke="#a9dff0" strokeWidth={2.4} opacity={0.5 * Math.sin(Math.PI * u)} />; })}
        {[[180, 960, 1, 1], [1780, 940, 1, -1], [1500, 1010, 0.7, 1]].map(([x, y, s, d], i) => <g key={i} transform={`translate(${x + 60 * wave(t, 1, i * 0.33)} ${y}) scale(${s * d} ${s})`} opacity={0.6}><path d="M-34 0Q0 -24 34 0Q0 24 -34 0ZM-30 0L-56 -17V17Z" fill="#69bfd2" /></g>)}
        <g transform={`translate(0 ${bob}) rotate(${roll} 960 700)`}>
          {/* struktur atas */}
          <path d="M1290 540V404H1540V540Z" fill="#fff8ea" /><path d="M1330 404V320H1500V404Z" fill="#f3e7cf" /><path d="M1310 320H1524V304H1310Z" fill="#e2673e" />{[1350, 1398, 1446].map((x) => <rect key={x} x={x} y={338} width={36} height={34} rx={5} fill="#2b5c79" />)}{[1322, 1386, 1450].map((x) => <circle key={x} cx={x + 20} cy={472} r={19} fill="#2b5c79" stroke="#d8c7a6" strokeWidth={7} />)}<path d="M1560 540V372H1626V540Z" fill="#e2673e" /><path d="M1560 398H1626V428H1560Z" fill="#fff8ea" /><g>{[0, 1, 2, 3].map((i) => { const u = (t * 2 + i / 4) % 1; return <circle key={i} cx={1593 - 130 * u} cy={352 - 130 * u} r={20 + 36 * u} fill="#fff" opacity={0.65 * Math.sin(Math.PI * Math.min(1, u * 1.05))} />; })}</g><path d="M1415 304V200" stroke="#5a4a42" strokeWidth={10} /><circle cx={1415} cy={196} r={17} fill="#ff4b3e" opacity={0.35 + 0.65 * Math.max(0, alarm * wave(t, 12))} /><circle cx={1415} cy={196} r={54} fill="#ff4b3e" opacity={0.28 * Math.max(0, alarm * wave(t, 12))} />
          {/* kotak data di dek */}
          {[430, 566, 702, 838].map((x, i) => <g key={x}><rect x={x} y={458} width={124} height={82} fill={['#3a86a8', '#eab54a', '#3fa58c', '#e2673e'][i]} />{[1, 2, 3, 4].map((k) => <path key={k} d={`M${x + k * 25} 466V532`} stroke="#1d3b4d" strokeWidth={5} opacity={0.25} />)}</g>)}<rect x={498} y={376} width={124} height={82} fill="#eab54a" /><rect x={634} y={376} width={124} height={82} fill="#3a86a8" />{[1, 2, 3, 4].map((k) => <path key={k} d={`M${498 + k * 25} 384V450M${634 + k * 25} 384V450`} stroke="#1d3b4d" strokeWidth={5} opacity={0.25} />)}
          {/* badan kapal */}
          <path d={HULL} fill="#24465c" /><g clipPath="url(#hc)"><path d="M200 800H1800V920H200Z" fill="#c4452f" /><path d="M200 786H1800V800H200Z" fill="#fff8ea" /></g><path d="M250 540H1702V562H250Z" fill="#fff8ea" /><path d="M250 562H1702V570H250Z" fill="#132c3c" />
          <circle cx={336} cy={634} r={9} fill="#fff8ea" /><path d="M336 634V690M314 676Q336 712 358 676" stroke="#fff8ea" strokeWidth={8} fill="none" strokeLinecap="round" />
          {/* petak keratan */}
          {Array.from({length: N}, (_, i) => { const x = X0 + i * CW, hot = i === F; return <g key={i}><rect x={x + 5} y={YT - 5} width={CW - 10} height={YB - YT + 10} rx={8} fill="#132c3c" /><rect x={x + 11} y={YT} width={CW - 22} height={YB - YT} rx={5} fill={hot ? '#f4d9c8' : '#ffeec6'} /><path d={`M${x + 11} ${YT}H${x + CW - 11}V${YT + 22}H${x + 11}Z`} fill="#e3cd9c" /><path d={`M${x + CW / 2} ${YT + 22}v14`} stroke="#5a4a42" strokeWidth={5} /><circle cx={x + CW / 2} cy={YT + 46} r={13} fill={hot && alarm > 0.1 ? '#ff4b3e' : '#ffc93c'} opacity={hot ? 0.6 + 0.4 * wave(t, alarm > 0.1 ? 12 : 1) : 1} />
            <g transform={`translate(${x + CW / 2} ${YB - 8})`}>{i % 2 ? <g><rect x={-46} y={-136} width={92} height={136} rx={7} fill="#2f6f8f" />{[0, 1, 2].map((k) => <g key={k}><rect x={-36} y={-124 + k * 41} width={72} height={30} rx={4} fill="#1b4a63" /><circle cx={20} cy={-109 + k * 41} r={6} fill="#8dffb0" opacity={0.6 + 0.4 * wave(t, 3, k * 0.3 + i * 0.2)} /><path d={`M-26 ${-109 + k * 41}H2`} stroke="#7fc4dc" strokeWidth={5} strokeLinecap="round" /></g>)}</g> : <g>{[0, 1, 2].map((k) => <g key={k} transform={`translate(0 ${-24 - k * 37})`}><path d="M-46 -14V14A46 12 0 0 0 46 14V-14Z" fill={hot ? '#b98a4a' : '#3fa58c'} /><ellipse cy={-14} rx={46} ry={12} fill={hot ? '#dcb274' : '#7ed3b9'} /></g>)}</g>}</g></g>; })}
          {/* air merah */}
          <g clipPath="url(#fc)"><path d={`M${fx - 10} ${YB + 10}V${wy}` + Array.from({length: 22}, (_, i) => `L${fx - 10 + i * 10} ${(wy + 6 * fill * Math.sin(i * 0.7 + TAU * 6 * t)).toFixed(1)}`).join('') + `V${YB + 10}Z`} fill="#d8323c" opacity={fill > 0.004 ? 0.82 : 0} /><path d={`M${fx} ${wy + 8}` + Array.from({length: 20}, (_, i) => `L${fx + i * 10} ${(wy + 9 + 6 * fill * Math.sin(i * 0.7 + TAU * 6 * t)).toFixed(1)}`).join('')} stroke="#ff9a94" strokeWidth={6} fill="none" opacity={fill > 0.02 ? 1 : 0} />{leak > 0.02 ? Array.from({length: 9}, (_, i) => { const u = (t * 16 + i / 9) % 1; return <circle key={i} cx={fx + 95 + (i % 3 - 1) * 60 * u} cy={YB - 14 - 200 * u + 210 * u * u} r={11 - 5 * u} fill="#e84a50" opacity={leak} />; }) : null}{[0, 1, 2, 3].map((i) => { const u = (t * 5 + i / 4) % 1, y = YB - u * (YB - wy); return <circle key={i} cx={fx + 36 + i * 38} cy={y} r={6} fill="none" stroke="#ffc1bc" strokeWidth={3} opacity={fill > 0.1 ? 0.8 : 0} />; })}</g>
          {/* lubang & tampalan */}
          <path d={`M${fx + 74} ${YB + 6}l12 -8 9 9 13 -9 10 10 -8 26h-30z`} fill="#0d1f2b" opacity={leak} /><g opacity={patch} transform={`translate(${fx + 95} ${YB + 18}) scale(${0.7 + 0.3 * patch})`}><rect x={-44} y={-16} width={88} height={34} rx={6} fill="#ffc93c" />{[-32, 32].map((x) => <circle key={x} cx={x} cy={1} r={5} fill="#5a4a42" />)}</g>
          {/* pintu kedap antara petak */}
          {Array.from({length: N - 1}, (_, i) => { const x = X0 + (i + 1) * CW, act = i === F - 1 || i === F; const d = act ? door : door * 0; return <g key={i}><rect x={x - 11} y={YT - 5} width={22} height={YB - YT + 10} fill="#132c3c" /><rect x={x - 11} y={YB - 128} width={22} height={122} fill={act ? '#ffe2ad' : '#ffeec6'} /><rect x={x - 9} y={YB - 128 - 118 * (1 - d)} width={18} height={122} rx={3} fill={act ? '#ffc93c' : '#7d95a3'} />{act ? [0, 1, 2, 3].map((k) => <path key={k} d={`M${x - 9} ${YB - 110 + k * 30 - 118 * (1 - d)}l18 -14`} stroke="#132c3c" strokeWidth={6} />) : null}</g>; })}
          {/* pam keluar */}
          {pump > 0.02 ? <g opacity={pump}><path d={`M${fx + 160} ${YT - 4}V520Q${fx + 160} 494 ${fx + 190} 494H${fx + 230}`} stroke="#5a4a42" strokeWidth={16} fill="none" /></g> : null}
        </g>
        <path d={sea(930, 12, 4, 1, 4)} fill="#0d3a5c" opacity={0.6} />
      </svg>
    </AbsoluteFill>
  );
};
