import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Lukisan rakyat rata: lembu Hanwoo di halaman hanok, daun ginkgo gugur. */
const LF = R(5, 54, (r) => [r() * 2100 - 90, r(), 1 + Math.floor(r() * 2), 0.5 + r() * 0.7, r()]);
const GK = 'M0 24C-2 8 -3 2 -4 -4C-22 -2 -36 -12 -38 -26C-24 -36 -10 -34 -2 -26L0 -18L2 -26C10 -34 24 -36 38 -26C36 -12 22 -2 4 -4C3 2 2 8 2 24Z';
const CAN = R(9, 190, (r) => { const a = r() * TAU, q = Math.sqrt(r()); return [1660 + Math.cos(a) * q * 400, 210 + Math.sin(a) * q * 250, r() * 360, 0.7 + r() * 0.8, r()]; });
export const G0012HanwooHanok: React.FC = () => {
  const t = useT(), nd = wave(t, 1) * 3, tail = wave(t, 2) * 40, ch = wave(t, 8) * 5, L = '#4a2a17';
  const roof = (x: number, y: number, w: number, h: number) => <g><path d={`M${x - w / 2 - 50} ${y + h}C${x - w * 0.42} ${y + h - 14} ${x - w * 0.36} ${y + h * 0.4} ${x - w * 0.33} ${y}H${x + w * 0.33}C${x + w * 0.36} ${y + h * 0.4} ${x + w * 0.42} ${y + h - 14} ${x + w / 2 + 50} ${y + h}L${x + w / 2 + 30} ${y + h + 22}Q${x} ${y + h - 18} ${x - w / 2 - 30} ${y + h + 22}Z`} fill="#3f5560" stroke="#22323a" strokeWidth={6} />{Array.from({length: 21}, (_, i) => { const u = i / 20 - 0.5; return <path key={i} d={`M${x + u * w * 0.66} ${y + 8}Q${x + u * w * 0.76} ${y + h * 0.5} ${x + u * (w + 60)} ${y + h + 4 - 20 * (1 - Math.abs(u) * 2)}`} stroke="#6b8792" strokeWidth={7} fill="none" />; })}<path d={`M${x - w * 0.35} ${y + 2}Q${x} ${y + 14} ${x + w * 0.35} ${y + 2}`} stroke="#22323a" strokeWidth={22} fill="none" strokeLinecap="round" />{Array.from({length: 26}, (_, i) => { const u = i / 25 - 0.5; return <circle key={i} cx={x + u * (w + 40)} cy={y + h + 10 - 30 * (1 - Math.abs(u) * 2)} r={9} fill="#8fa9b2" stroke="#22323a" strokeWidth={3} />; })}</g>;
  return (
    <AbsoluteFill style={{background: '#efe0bb'}}><Svg>
      <path d="M0 470C200 330 330 420 460 350S760 300 900 400S1300 330 1500 420S1800 360 1920 430V700H0Z" fill="#a9c7b0" /><path d="M0 540C260 450 500 520 760 470S1400 500 1920 470V700H0Z" fill="#7fae97" />
      {[0, 1, 2].map((i) => <path key={i} transform={`translate(${((t + i / 3) % 1) * 2700 - 400} ${100 + i * 74})`} d="M-130 20q-10 -40 34 -40q10 -36 52 -26q34 -30 66 4q46 -8 46 30q30 10 6 32Z" fill="none" stroke="#c5a96a" strokeWidth={6} opacity={0.55} />)}
      <rect y={640} width={W} height={460} fill="#dcb879" /><path d="M0 640H1920V690H0Z" fill="#c9a061" />
      <g>{roof(560, 300, 860, 170)}<rect x={170} y={478} width={780} height={190} fill="#f4ead2" stroke={L} strokeWidth={6} />{[170, 360, 560, 760, 944].map((x) => <rect key={x} x={x - 12} y={470} width={24} height={204} fill="#8a4b2a" stroke={L} strokeWidth={4} />)}
        {[380, 580].map((x) => <g key={x}><rect x={x} y={500} width={160} height={160} fill="#fbf3dd" stroke={L} strokeWidth={5} /><path d={Array.from({length: 5}, (_, i) => `M${x + 27 * (i + 1) - 1} 500v160M${x} ${500 + 27 * (i + 1)}h160`).join('')} stroke="#8a4b2a" strokeWidth={4} /></g>)}<path d="M140 668H980V700H140Z" fill="#a9a08c" stroke={L} strokeWidth={5} /><path d="M200 700v26h90v-26M820 700v26h90v-26" fill="#8f8672" stroke={L} strokeWidth={4} /></g>
      <path d={tube([1690, 800, 1670, 620, 1690, 470, 1640, 320], [60, 42, 36, 20])} fill="#6b4a2f" stroke={L} strokeWidth={5} /><path d={tube([1685, 520, 1780, 420, 1830, 300], [26, 18, 8])} fill="#6b4a2f" /><path d="M1664 760q10 -120 4 -220M1700 740q-14 -110 2 -200" stroke={L} strokeWidth={5} fill="none" />
      {CAN.map(([x, y, a, s, p], i) => <path key={i} transform={`translate(${x + wave(t, 1, p * 0.3) * 8} ${y}) rotate(${a + wave(t, 2, p) * 8}) scale(${s})`} d={GK} fill={['#f2b91f', '#e09a14', '#ffd34a'][i % 3]} stroke="#b9780c" strokeWidth={2} />)}
      <ellipse cx={1120} cy={984} rx={440} ry={40} fill="#a77b3c" opacity={0.5} />
      <g transform="translate(1120 980)">
        {[[-230, 1], [170, 1], [-290, 0], [110, 0]].map(([x, f], i) => <g key={i}><path d={tube([x, -200, x - (i % 2 ? 0 : 10), -100, x, -14], [50, 28, 24])} fill={f ? '#a5652b' : '#c9853d'} stroke={L} strokeWidth={6} /><path d={`M${x - 28} 4L${x - 22} -28H${x + 24}L${x + 30} 4Z`} fill={L} /></g>)}
        <path d={tube([-340, -380, -400, -300, -392 + tail * 0.5, -180, -400 + tail, -70], [20, 12, 9, 22])} fill="#a5652b" stroke={L} strokeWidth={5} />
        <path d={sm([-340, -390, -220, -430, -60, -410, 90, -444, 210, -430, 260, -320, 220, -200, 100, -130, -80, -116, -250, -130, -350, -200, -374, -300])} fill="#c9853d" stroke={L} strokeWidth={7} /><path d={sm([-250, -150, -80, -130, 90, -146, 10, -170, -160, -176])} fill="#eac890" />
        <path d="M-320 -350q20 90 -30 150M-280 -390q50 120 10 210M150 -420q-50 110 10 220M-150 -400q16 40 8 70M-60 -396q16 40 8 70M20 -400q12 36 6 60" stroke="#8a4f20" strokeWidth={6} fill="none" strokeLinecap="round" />
        <g transform={`rotate(${nd} 220 -400)`}>
          {[-1, 1].map((s) => <g key={s}><path d={tube([250 + s * 52, -500, 250 + s * 96, -530, 250 + s * 100, -590], [19, 14, 3])} fill="#f3e3bd" stroke={L} strokeWidth={5} /><path d={sm([250 + s * 72, -470, 250 + s * 140, -500, 250 + s * 196, -470, 250 + s * 170, -430, 250 + s * 84, -424])} fill="#b87431" stroke={L} strokeWidth={6} /><path d={sm([250 + s * 100, -464, 250 + s * 150, -480, 250 + s * 176, -464, 250 + s * 150, -446])} fill="#efb58c" /></g>)}
          <path d={sym([0, -526, 66, -512, 98, -440, 92, -350, 70, -250, 74, -190, 44, -150, 0, -142], 250)} fill="#d6934a" stroke={L} strokeWidth={7} /><path d={sym([0, -240, 62, -234, 74, -190, 44, -152, 0, -144], 250)} fill="#f2d3a5" />
          {[-1, 1].map((s) => <g key={s}><ellipse cx={250 + s * 58} cy={-398} rx={25} ry={21} fill="#fff6e0" stroke={L} strokeWidth={5} /><circle cx={250 + s * 56} cy={-396} r={14} fill="#2a150b" /><path d={`M${250 + s * 30} -432q${s * 30} -22 ${s * 62} 2`} stroke={L} strokeWidth={7} fill="none" strokeLinecap="round" /><path d={sm([250 + s * 20, -212, 250 + s * 42, -220, 250 + s * 48, -200, 250 + s * 30, -190])} fill={L} /></g>)}
          <path d={`M214 ${-172 + ch}Q250 ${-156 + ch} 286 ${-172 + ch}M214 -506q20 26 10 60M250 -520v66M286 -506q-20 26 -10 60`} stroke={L} strokeWidth={6} fill="none" strokeLinecap="round" />
          <circle cx={250} cy={-132} r={22} fill="#e5b33c" stroke={L} strokeWidth={5} />
        </g>
      </g>
      {R(31, 40, (r, i) => <path key={i} transform={`translate(${r() * W} ${800 + r() * 250}) rotate(${r() * 360}) scale(${0.5 + r() * 0.5} ${0.3 + r() * 0.3})`} d={GK} fill={i % 2 ? '#f2b91f' : '#e09a14'} />)}
      {LF.map(([x, p, k, s, q], i) => { const u = (t * k + p) % 1; return <path key={i} transform={`translate(${x + wave(t, k, q) * 70} ${u * 1180 - 50}) rotate(${q * 360 + Math.sin((t * k + q) * TAU) * 70}) scale(${s} ${s * (0.4 + 0.6 * Math.abs(Math.cos((t * k * 2 + q) * TAU)))})`} d={GK} fill={i % 2 ? '#ffd34a' : '#eba81a'} stroke="#b9780c" strokeWidth={2} />; })}
    </Svg></AbsoluteFill>
  );
};
