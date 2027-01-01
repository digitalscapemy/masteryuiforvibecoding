import {H, TAU, wave, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const es = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const seg = (t: number, a: number, b: number) => es((t - a) / (b - a));
const hold = (t: number, a: number, b: number, c: number, d: number) => { const m = mod(t); return seg(m, a, b) * (1 - seg(m, c, d)); };
const LG = ({id, c, x1 = 0, y1 = 0, x2 = 0, y2 = 1, u}: any) => <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{c.map((k: string, i: number) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const B = ({x, y, w, h, r = 0, f = 'none', ...p}: any) => <rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} rx={r} fill={f} {...p} />;

const art = (t: number) => {
const k = hold(t, 0.03, 0.72, 0.84, 0.98), X0 = 210, X1 = 1710, xe = lerp(X0 + 430, X1, k), bx = xe - lerp(270, 190, k), lv = 560 + (1 - Math.min(1, k * 8)) * 60, wl = (x: number) => lv + 7 * Math.sin(x / 70 - TAU * t * 6) + 5 * Math.sin(x / 41 + TAU * t * 4);
const wp = 'M' + Array.from({length: 76}, (_, i) => { const x = lerp(X0, xe, i / 75); return `${x.toFixed(1)} ${(wl(x) + (x > xe - 90 && k < 0.99 ? ((x - xe + 90) / 90) ** 2 * (800 - lv) * (1 - seg(k, 0.94, 1)) : 0)).toFixed(1)}`; }).join('L') + `L${xe} 810H${X0}Z`;
return <><defs><LG id="bg" c={['#cfeaf2', '#f6efdb']} /><LG id="wa" c={['#4fc0e0', '#1677a8']} /><LG id="e" c={['#c87f52', '#8f4f30']} /><clipPath id="tr"><path d="M210 500V740Q210 800 270 800H1650Q1710 800 1710 740V500Z" /></clipPath></defs><B x={0} y={0} w={W} h={H} f="url(#bg)" /><circle cx={1560} cy={170} r={74} fill="#ffdf8a" />
{[0, 1, 2].map((i) => <g key={i} transform={`translate(${mod(i * 800 + t * 2400, 2400) - 240} ${150 + i * 70})`} fill="#fff"><B x={-110} y={0} w={220} h={42} r={21} f="#fff" /><circle cx={-20} cy={-4} r={40} /><circle cx={38} cy={4} r={28} /></g>)}<path d="M0 470Q300 360 620 460T1240 440T1920 450V700H0Z" fill="#a8cf9a" /><path d="M0 500H1920V1080H0Z" fill="url(#e)" /><path d="M0 500H1920V530H0Z" fill="#6fae5c" />
{Array.from({length: 46}, (_, i) => { const x = (i * 211) % 1920, y = 850 + (i * 67) % 210; return <ellipse key={i} cx={x} cy={y} rx={14 + (i * 7) % 26} ry={9 + i % 9} fill={['#a5633f', '#dba27a', '#7a4128'][i % 3]} opacity={0.8} />; })}<path d="M0 880Q480 850 960 890T1920 870" stroke="#7a4128" strokeWidth={8} fill="none" opacity={0.5} /><path d="M0 980Q480 1000 960 970T1920 990" stroke="#dba27a" strokeWidth={8} fill="none" opacity={0.4} />
<path d="M180 496V740Q180 830 270 830H1650Q1740 830 1740 740V496H1710V740Q1710 800 1650 800H270Q210 800 210 740V496Z" fill="#e6d8bd" /><path d="M210 500V740Q210 800 270 800H1650Q1710 800 1710 740V500Z" fill="#5b3324" />
<g clipPath="url(#tr)"><path d={wp} fill="url(#wa)" />{Array.from({length: 16}, (_, i) => { const p = mod(t * 2 + i * 0.27), x = X0 + 40 + (i * 131) % 1400; return x < xe - 60 && <circle key={i} cx={x} cy={790 - p * 190} r={5 + i % 4 * 2} fill="#fff" opacity={0.35 * Math.sin(Math.PI * p)} />; })}</g>
{(() => { const y = wl(bx), r = (wl(bx + 40) - wl(bx - 40)) * 0.5; return <g transform={`translate(${bx} ${y + 8}) rotate(${r})`}><path d="M-120 -30H120Q96 40 50 40H-60Q-104 40 -120 -30Z" fill="#d9472f" /><path d="M-120 -30H120L114 -12H-115Z" fill="#fff" /><B x={-8} y={-260} w={12} h={234} r={5} f="#6b3b22" /><path d={`M8 -252Q${120 + 14 * wave(t, 3)} -160 112 -60H8Z`} fill="#fff8e8" /><path d={`M-12 -230Q${-80 - 8 * wave(t, 3)} -150 -84 -60H-12Z`} fill="#ffc65a" /><path d={`M4 -262q24 ${-8 + 8 * wave(t, 6)} 48 6l-48 14Z`} fill="#d9472f" /></g>; })()}
{[0, 0.25, 0.5, 0.75, 1].map((q, i) => { const on = k > q * 0.96; return <g key={i}><B x={lerp(X0, X1, q) - 4} y={440} w={8} h={62} f="#6b3b22" /><path d={`M${lerp(X0, X1, q) + 4} 442h46l-12 17l12 17h-46Z`} fill={on ? '#2f9a6b' : '#d8cdb4'} /></g>; })}</>;
};

export const U0252CanalProgress = () => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>{art(useT())}</svg>;
