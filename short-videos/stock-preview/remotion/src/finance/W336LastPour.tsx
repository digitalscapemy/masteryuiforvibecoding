import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Faundri: senduk besar menuang logam cair terakhir ke acuan, aliran menipis dan putus, senduk tegak semula. */
const ss = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * (3 - 2 * v); };
const r = mulberry32(336);
const SP = Array.from({length: 70}, () => ({p: r(), k: 3 + Math.floor(r() * 3), a: -Math.PI * (0.12 + r() * 0.76), v: 180 + r() * 420, s: 1.6 + r() * 3.6}));
const PLT = Array.from({length: 11}, (_, i) => ({x: i * 180 - 20, d: r()}));
const riv = (pts: number[][], f = '#caa468') => pts.map(([x, y]) => <g key={`${x}${y}`}><circle cx={x + 2} cy={y + 3} r={9} fill="#120b08" opacity={0.6} /><circle cx={x} cy={y} r={8} fill={f} /><circle cx={x - 2.5} cy={y - 2.5} r={3} fill="#fff0c8" opacity={0.8} /></g>);
export const W336LastPour: React.FC = () => {
  const t = useT(), tilt = ss((t - 0.04) / 0.2) * (1 - ss((t - 0.66) / 0.24)), th = Math.max(0, Math.min(1, (tilt - 0.72) / 0.16)) * (t < 0.46 ? 1 : Math.max(0, 1 - (t - 0.46) / 0.18)), a = tilt * 62;
  const fill = ss((t - 0.2) / 0.44) * (1 - ss((t - 0.86) / 0.12)), PX = 1300, PY = 330, ar = (a * TAU) / 360, lx = 0, ly = 0;
  const ax = PX - (188 * Math.cos(ar) - 150 * Math.sin(ar)), ay = PY - (188 * Math.sin(ar) + 150 * Math.cos(ar)), GX = 1100, SY = 836, tw = 30 * th, glow = 0.25 + 0.75 * Math.max(th, fill * 0.6);
  const sx = ax - 6, mid = `M${sx} ${ay}C${sx - 40} ${ay + 10} ${GX} ${ay + 60} ${GX} ${ay + 220}V${SY}`;
  return (
    <AbsoluteFill style={{background: '#150d0b'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="b336" cx=".57" cy=".7" r=".75"><stop offset="0" stopColor="#6b3418" /><stop offset=".45" stopColor="#33190f" /><stop offset="1" stopColor="#0e0807" /></radialGradient><radialGradient id="g336"><stop offset="0" stopColor="#ffb347" stopOpacity=".85" /><stop offset=".4" stopColor="#ff7a1c" stopOpacity=".32" /><stop offset="1" stopColor="#ff5a10" stopOpacity="0" /></radialGradient><linearGradient id="m336" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#2c1a12" /><stop offset=".18" stopColor="#b98a52" /><stop offset=".32" stopColor="#f0cf94" /><stop offset=".5" stopColor="#8f6236" /><stop offset="1" stopColor="#24140d" /></linearGradient><linearGradient id="k336" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#4a3b34" /><stop offset=".3" stopColor="#8d7a6c" /><stop offset="1" stopColor="#1d1512" /></linearGradient><linearGradient id="h336" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ff8a1e" /><stop offset=".5" stopColor="#fff6c8" /><stop offset="1" stopColor="#ff9a2a" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#b336)" />
      {PLT.map((p, i) => <g key={i}><rect x={p.x} width={172} height={860} fill={i % 2 ? '#26160f' : '#1f120d'} opacity={0.75} /><path d={`M${p.x} 0V860`} stroke="#5f3a22" strokeWidth={4} opacity={0.6} />{[80, 320, 560, 780].map((y) => <circle key={y} cx={p.x + 18} cy={y + p.d * 30} r={6} fill="#6e472a" />)}</g>)}
      {/* paip loyang + gear besar */}
      <path d="M-20 180H520C580 180 600 210 600 260V500" stroke="#120b08" strokeWidth={58} fill="none" /><path d="M-20 174H520C586 174 606 206 606 260V500" stroke="#8a5e33" strokeWidth={42} fill="none" /><path d="M-20 164H520C590 164 614 200 614 260V500" stroke="#e8c486" strokeWidth={8} fill="none" opacity={0.7} />{[140, 380].map((x) => <rect key={x} x={x} y={144} width={34} height={64} rx={6} fill="url(#k336)" />)}<rect x={570} y={480} width={74} height={34} rx={6} fill="#a87843" />
      {[[1690, 640, 220, 16, 1], [1456, 880, 130, 12, -1]].map(([x, y, q, n, d], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${(d * t * 720) / n * 2 + (i ? 15 : 0)})`} opacity={0.9}><path d={Array.from({length: n}, (_, j) => { const p = (u: number, R: number) => `${(Math.cos(((j + u) / n) * TAU) * R).toFixed(1)} ${(Math.sin(((j + u) / n) * TAU) * R).toFixed(1)}`; return `${j ? 'L' : 'M'}${p(-0.3, q)}L${p(-0.18, q + 32)}L${p(0.18, q + 32)}L${p(0.3, q)}`; }).join('') + 'Z'} fill="#6b4526" stroke="#1a0f0a" strokeWidth={6} /><circle r={q * 0.78} fill="#38210f" /><circle r={q * 0.78} fill="none" stroke="#b98a52" strokeWidth={8} />{(i ? [0, 60, 120] : [0, 45, 90, 135]).map((g) => <rect key={g} x={-q * 0.8} y={-13} width={q * 1.6} height={26} fill="#7d5430" transform={`rotate(${g})`} />)}<circle r={q * 0.24} fill="#b98a52" stroke="#1a0f0a" strokeWidth={6} /></g>)}
      <circle cx={GX} cy={SY - 40} r={620} fill="url(#g336)" opacity={glow * (0.8 + 0.08 * wave(t, 9))} />
      <rect y={900} width={W} height={180} fill="#120b08" /><path d="M0 900H1920" stroke="#9b6235" strokeWidth={6} opacity={0.7} />
      {/* aliran */}
      {th > 0.01 && <g fill="none" strokeLinecap="round"><path d={mid} stroke="#ff7a14" strokeWidth={tw + 26} opacity={0.35} /><path d={mid} stroke="#ffb03a" strokeWidth={tw + 6} /><path d={mid} stroke="#fff5c4" strokeWidth={tw * 0.6 + 2 * wave(t, 14)} strokeDasharray="130 26" strokeDashoffset={-t * 156 * 14} /></g>}
      {/* titisan terakhir */}
      {[0, 1, 2].map((i) => { const q = (t - 0.635 - i * 0.022) / 0.055; return q > 0 && q < 1 ? <ellipse key={i} cx={GX} cy={ay + 120 + q * q * (SY - ay - 120)} rx={9 - i * 2} ry={16 - i * 3} fill="#ffcf62" /> : null; })}
      {/* acuan */}
      <g transform={`translate(${GX} 0)`}><path d="M-240 836H240L214 960H-214Z" fill="#17100d" transform="translate(10 12)" opacity={0.6} /><path d="M-240 830H240L214 960H-214Z" fill="url(#k336)" /><ellipse cy={832} rx={240} ry={30} fill="#5e4e44" /><ellipse cy={834} rx={196} ry={21} fill="#1a0f0a" /><ellipse cy={842 - fill * 9} rx={150 + fill * 44} ry={9 + fill * 11} fill="#ff8a1e" opacity={fill} /><ellipse cy={841 - fill * 9} rx={(120 + fill * 40) * (0.9 + 0.05 * wave(t, 6))} ry={6 + fill * 7} fill="#ffe9a0" opacity={fill} />{riv([[-200, 884], [-100, 892], [0, 894], [100, 892], [200, 884]], '#a89684')}</g>
      {/* percikan */}
      {SP.map((s, i) => { const q = (t * s.k + s.p) % 1, e = q * 0.75; return th > 0.05 ? <circle key={i} cx={GX + Math.cos(s.a) * s.v * e} cy={SY - 6 + Math.sin(s.a) * s.v * e + 420 * e * e} r={s.s * (1 - q * 0.6)} fill={i % 3 ? '#ffc355' : '#fff2c0'} opacity={th * (1 - q)} /> : null; })}
      {/* rangka gantung + senduk */}
      <path d="M1180 -10V-10M1300 -20V60" stroke="#120b08" strokeWidth={30} /><path d="M1296 -20V60" stroke="#a87843" strokeWidth={14} /><path d={`M1080 330V120C1080 80 1110 64 1150 64H1450C1490 64 1520 80 1520 120V330`} fill="none" stroke="#120b08" strokeWidth={46} /><path d={`M1080 330V120C1080 80 1110 64 1150 64H1450C1490 64 1520 80 1520 120V330`} fill="none" stroke="#7d5430" strokeWidth={32} /><path d={`M1072 330V120C1072 76 1106 56 1150 56H1450`} fill="none" stroke="#e8c486" strokeWidth={6} opacity={0.7} />
      <g transform={`translate(${PX} ${PY}) rotate(${-a})`}><path d="M-190 -150H190L150 210C146 240 -146 240 -150 210Z" fill="url(#m336)" /><path d="M-190 -150H190L186 -112H-186ZM-168 60H168L164 92H-164Z" fill="#3a2316" opacity={0.85} />{riv([[-150, -131], [-75, -131], [0, -131], [75, -131], [150, -131], [-130, 76], [-45, 76], [45, 76], [130, 76]])}<path d="M-190 -150L-236 -172L-222 -140L-186 -112Z" fill="#c99a5c" /><ellipse cy={-150} rx={190} ry={26} fill="#1a0f0a" /><ellipse cy={-148} rx={174} ry={20} fill="#ff8a1e" opacity={0.35 + 0.65 * (1 - fill * 0.7)} /><ellipse cx={-30} cy={-150} rx={120} ry={11} fill="#ffeaa0" opacity={0.75 * (1 - fill * 0.8)} /></g>
      {[1080, 1520].map((x) => <g key={x}><circle cx={x} cy={330} r={46} fill="#120b08" /><circle cx={x} cy={330} r={38} fill="#a87843" /><circle cx={x} cy={330} r={20} fill="#3a2316" />{[0, 90, 180, 270].map((g) => <circle key={g} cx={x} cy={302} r={5} fill="#f0cf94" transform={`rotate(${g - a} ${x} 330)`} />)}</g>)}<path d="M1126 330H1150M1450 330H1474" stroke="#7d5430" strokeWidth={34} /><g opacity={0}>{lx + ly}</g>
      {/* wap */}
      {Array.from({length: 9}, (_, i) => { const q = (t * 2 + i / 9) % 1; return <circle key={i} cx={GX - 160 + i * 40 + 30 * Math.sin(q * 5 + i)} cy={810 - q * 360} r={30 + q * 90} fill="#caa183" opacity={Math.sin(q * Math.PI) * 0.07 * (0.4 + fill)} />; })}
    </svg></AbsoluteFill>
  );
};
