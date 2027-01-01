import React from 'react';
import {H, TAU, useT, W} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const pa = (p: number[][], z = 'Z') => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + z;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Isometrik lembut: kuali keluli atas palet, paras turun, wap berpilin naik; anemometer mangkuk berputar. */
const CX = 900, CY = 690;
export const G0637EvaporationPan: React.FC = () => {
  const t = useT();
  const lv = 0.5 + 0.5 * Math.cos(TAU * t), y = mix(CY - 62, CY - 116, lv);
  const P = (x: number, z: number, h = 0) => [CX + (x - z) * 0.866, CY + 74 + (x + z) * 0.5 - h];
  const plank = (i: number) => pa([P(-330 + i * 96, -340), P(-250 + i * 96, -340), P(-250 + i * 96, 340), P(-330 + i * 96, 340)]), pf = (i: number) => pa([P(-330 + i * 96, 340), P(-250 + i * 96, 340), P(-250 + i * 96, 340, -26), P(-330 + i * 96, 340, -26)]);
  return (
    <Sv bg="#ffd9a0">
      <defs><G id="b" r c={['#fff3cf', '#ffd596', '#f5a05c']} u="0.72 0.14 1.05" /><G id="st" h c={['#8fa0ab', '#f4f8fa 1 .22', '#c2cfd6 1 .5', '#7c8e99 1 .82', '#aebcc4']} /><G id="in" h c={['#6f818c', '#a9b8c1 1 .5', '#d9e2e7']} /><G id="wa" r c={['#bff0fa', '#5cc0e0', '#2f8fbe']} u="0.6 0.35 0.7" /><G id="sh" r c={['#8a4a1c .45', '#8a4a1c 0']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />
      <circle cx={1490} cy={190} r={96} fill="#fff8de" />{R(3, (i) => { const u = fr(t * 2 + i / 3); return <circle key={i} cx={1490} cy={190} r={88 + 190 * u} fill="none" stroke="#fff8de" strokeWidth={13 * (1 - u)} opacity={0.8 * (1 - u)} />; })}
      {/* haba turun */}
      {R(5, (i) => { const u = fr(t * 2 + i * 0.2), x0 = 1400 - i * 46, y0 = 290 + i * 26; return <path key={i} d={wl(0, 90, 16, (x) => 9 * Math.sin(x / 9))} transform={`translate(${x0 - 190 * u} ${y0 + 150 * u}) rotate(142)`} stroke="#f07a35" strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.8 * hp(u)} />; })}
      <ellipse cx={CX} cy={CY + 120} rx={700} ry={270} fill="url(#sh)" /><path d={pa([P(-470, -470), P(470, -470), P(470, 470), P(-470, 470)])} fill="#b9cf7a" /><path d={pa([P(-470, 470), P(470, 470), P(470, 470, -34), P(-470, 470, -34)])} fill="#8a6a3c" /><path d={pa([P(470, -470), P(470, 470), P(470, 470, -34), P(470, -470, -34)])} fill="#73552e" />
      {R(70, (i) => { const p = P(-450 + ((i * 197) % 900), -450 + ((i * 313) % 900)); return <path key={i} d={`M${p[0]} ${p[1]}l-5 -12m5 12l1 -16m-1 16l6 -11`} stroke="#7fa046" strokeWidth={3.5} strokeLinecap="round" />; })}
      {R(7, (i) => <g key={i}><path d={pf(i)} fill="#8a5a34" transform="translate(0 -26)" /><path d={plank(i)} fill={i % 2 ? '#d9a268' : '#cc9257'} transform="translate(0 -26)" stroke="#9a683c" strokeWidth={2} /></g>)}
      {/* kuali */}
      <ellipse cx={CX + 20} cy={CY + 62} rx={350} ry={190} fill="#6b431f" opacity={0.3} />
      <path d={`M${CX - 330} ${CY - 140}V${CY + 36}A330 186 0 0 0 ${CX + 330} ${CY + 36}V${CY - 140}Z`} fill="url(#st)" /><ellipse cx={CX} cy={CY - 140} rx={330} ry={186} fill="#f4f8fa" /><ellipse cx={CX} cy={CY - 138} rx={312} ry={174} fill="url(#in)" />
      <clipPath id="c"><ellipse cx={CX} cy={CY - 138} rx={312} ry={174} /></clipPath><g clipPath="url(#c)"><ellipse cx={CX} cy={y} rx={312} ry={174} fill="url(#wa)" />{R(6, (i) => <path key={i} d={wl(CX - 250 + Math.abs(i - 2.5) * 30, CX + 250 - Math.abs(i - 2.5) * 30, 30, (x) => y - 110 + i * 44 + 5 * Math.sin(TAU * (x / 125 + 2 * t + i * 0.3)))} stroke="#eafcff" strokeWidth={5} strokeDasharray="60 44" strokeDashoffset={t * 104 * 2} strokeLinecap="round" fill="none" opacity={0.7} />)}<ellipse cx={CX} cy={y} rx={308} ry={170} fill="none" stroke="#eafcff" strokeWidth={5} opacity={0.7} /></g>
      {[36, 72].map((d) => <path key={d} d={`M${CX - 330} ${CY - 140 + d * 1.6}A330 186 0 0 0 ${CX + 330} ${CY - 140 + d * 1.6}`} stroke="#8797a1" strokeWidth={4} fill="none" opacity={0.6} />)}
      {/* telaga tenang + cangkuk */}
      <g transform={`translate(${CX - 130} ${CY - 120})`}><path d="M-34 0V-80A34 17 0 0 1 34 -80V0A34 17 0 0 1 -34 0Z" fill="url(#st)" stroke="#6b7b86" strokeWidth={3} /><ellipse cy={-80} rx={34} ry={17} fill="#57707c" /><path d={`M0 -80V-190`} stroke="#c8782c" strokeWidth={8} /><rect x={-24} y={-214} width={48} height={32} rx={9} fill="#e8843a" /><path d={`M-10 ${-190 + 20 * (1 - lv)}h20`} stroke="#fff" strokeWidth={6} /></g>
      {/* wap */}
      {R(9, (i) => { const x0 = CX - 190 + i * 52, pth = R(26, (k) => { const q = k / 25, yy = y - 20 - q * 480; return `${k ? 'L' : 'M'}${(x0 + (20 + 34 * q) * Math.sin(q * 7 - TAU * 2 * t + i * 1.3) + 40 * q).toFixed(1)} ${yy.toFixed(1)}`; }).join(''); return <path key={i} d={pth} stroke="#ffffff" strokeWidth={15 - (i % 3) * 3} strokeLinecap="round" fill="none" pathLength={100} strokeDasharray="24 26" strokeDashoffset={-t * 100 - i * 13} opacity={0.62} />; })}
      {R(20, (i) => { const u = fr(t * 2 + i * 0.381); return <circle key={i} cx={CX - 220 + ((i * 89) % 440) + 26 * Math.sin(u * 9 + i)} cy={y - 10 - 430 * u} r={(5 + (i % 3) * 3) * hp(u)} fill="#eafcff" opacity={0.9} />; })}
      {/* anemometer */}
      {(() => { const p = P(330, -330, 0); return <g transform={`translate(${p[0]} ${p[1]})`}><path d="M0 0V-270" stroke="#7c8e99" strokeWidth={13} /><path d="M-30 6L0 -24L30 6" stroke="#7c8e99" strokeWidth={10} fill="none" />{R(3, (i) => { const a = TAU * (i / 3 + t * 4), x = Math.cos(a) * 74, z = Math.sin(a) * 26; return <g key={i}><path d={`M0 -270L${x} ${-270 + z}`} stroke="#56666f" strokeWidth={7} /><circle cx={x} cy={-270 + z} r={21 + z * 0.16} fill={z > 0 ? '#f4f8fa' : '#aebcc4'} stroke="#56666f" strokeWidth={4} /></g>; })}<circle cy={-274} r={12} fill="#e8843a" /></g>; })()}
    </Sv>
  );
};
