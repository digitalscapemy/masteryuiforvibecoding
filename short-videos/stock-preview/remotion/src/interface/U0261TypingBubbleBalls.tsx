import {H, TAU, wave, useT, W} from '../lib';
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const pol = (x: number, y: number, r: number, a: number): [number, number] => [x + r * Math.cos(TAU * a), y + r * Math.sin(TAU * a)];
const arc = (x: number, y: number, r: number, a: number, b: number) => { const n = Math.max(2, Math.ceil(Math.abs(b - a) * 90)); return 'M' + Array.from({length: n + 1}, (_, i) => pol(x, y, r, lerp(a, b, i / n)).map((v) => v.toFixed(1)).join(' ')).join('L'); };
const RG = ({id, c, x = 0.5, y = 0.5, r = 0.5}: any) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((k: string, i: number) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>;
const B = ({x, y, w, h, r = 0, f = 'none', ...p}: any) => <rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} rx={r} fill={f} {...p} />;
const Sh = ({x, y, rx, ry, o = 0.3, c = '#000000'}: any) => <g fill={c} fillOpacity={o / 13}>{[1, 0.94, 0.88, 0.82, 0.76, 0.7, 0.64, 0.57, 0.5, 0.42, 0.34, 0.25, 0.15].map((k) => <ellipse key={k} cx={x} cy={y} rx={rx * k} ry={ry * k} />)}</g>;

const art = (t: number) => {
const b = [0, 1, 2].map((i) => Math.abs(Math.sin(Math.PI * (t * 8 - i * 0.16)))), sq = b.map((v) => 1 - 0.24 * Math.exp(-((v / 0.16) ** 2)));
return <><defs><RG id="bg" x={0.5} y={0.5} r={0.8} c={['#efe3ff', '#d3bdf7', '#b79bee']} /><RG id="bu" x={0.36} y={0.25} r={0.95} c={['#ffffff', '#f2eaff', '#cdb9f5', '#a98be6']} /><RG id="in" x={0.5} y={0.1} r={1} c={['#8b6bd6', '#a98be6', '#d9c9fb']} /><RG id="y" x={0.35} y={0.28} r={0.8} c={['#fff8cf', '#ffd03f', '#f29a12', '#c76d00']} /></defs><B x={0} y={0} w={W} h={H} f="url(#bg)" /><Sh x={960} y={1000} rx={560} ry={44} o={0.35} c="#4a2a9a" />
<g transform={`translate(960 640) scale(${1 + 0.012 * wave(t, 8)} ${1 - 0.016 * wave(t, 8)})`}><path d="M-400 200L-470 330Q-474 350 -450 344L-230 270Z" fill="#a98be6" /><B x={-560} y={-290} w={1120} h={580} r={250} f="url(#bu)" /><B x={-470} y={-210} w={940} h={420} r={180} f="url(#in)" /><path d="M-440 -40Q-440 -190 -290 -190H290Q440 -190 440 -40" fill="none" stroke="#6b49bd" strokeWidth={22} opacity={0.25} /><path d="M-490 -130Q-440 -244 -320 -252" stroke="#fff" strokeWidth={26} strokeLinecap="round" fill="none" />
{[0, 1, 2].map((i) => { const x = (i - 1) * 260, y = 84 - 190 * b[i]; return <g key={i}><Sh x={x} y={176} rx={92 - 40 * b[i]} ry={17 - 7 * b[i]} o={0.45 - 0.25 * b[i]} c="#3a1f86" /><g transform={`translate(${x} ${y + (1 - sq[i]) * 84}) scale(${2 - sq[i]} ${sq[i]})`}><circle r={86} fill="url(#y)" /><ellipse cx={-28} cy={-44} rx={24} ry={14} fill="#fff" opacity={0.85} transform="rotate(-30 -28 -44)" /><path d={arc(0, 0, 72, 0.06, 0.2)} stroke="#ffe28a" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.7} /></g></g>; })}</g>
{[[260, 260, 54], [1690, 300, 70], [1560, 130, 30], [430, 120, 26]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y + 18 * wave(t, 1, i / 4)})`}><circle r={r} fill="url(#bu)" opacity={0.8} /></g>)}</>;
};

export const U0261TypingBubbleBalls = () => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>{art(useT())}</svg>;
