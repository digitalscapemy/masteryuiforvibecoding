import {H, TAU, wave, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const es = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const hx = (h0: string) => { const h = h0.length === 4 ? '#' + [...h0.slice(1)].map((c) => c + c).join('') : h0; return [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); };
const mix = (a: string, b: string, k: number) => { const A = hx(a), C = hx(b); return '#' + A.map((v, i) => Math.round(lerp(v, C[i], cl(k))).toString(16).padStart(2, '0')).join(''); };
const sh = (h: string, k: number) => mix(h, k > 0 ? '#ffffff' : '#000000', Math.abs(k));
const ramp = (c: string[], k: number) => { const u = cl(k) * (c.length - 1), i = Math.min(c.length - 2, Math.floor(u)); return mix(c[i], c[i + 1], u - i); };
const loopc = (c: string[], k: number) => ramp([...c, c[0]], mod(k));
const LG = ({id, c, x1 = 0, y1 = 0, x2 = 0, y2 = 1, u}: any) => <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{c.map((k: string, i: number) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const RG = ({id, c, x = 0.5, y = 0.5, r = 0.5}: any) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((k: string, i: number) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>;
const B = ({x, y, w, h, r = 0, f = 'none', ...p}: any) => <rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} rx={r} fill={f} {...p} />;
const Sf = ({x, y, w, h, r = 20, d = 40, dy = 24, o = 0.22, c = '#000000'}: any) => <g fill={c} fillOpacity={o / 11}>{[1, 0.9, 0.8, 0.7, 0.6, 0.5, 0.4, 0.3, 0.2, 0.1, 0].map((k) => <rect key={k} x={x - d * k} y={y - d * k + dy} width={Math.max(0, w + 2 * d * k)} height={Math.max(0, h + 2 * d * k)} rx={r + d * k} />)}</g>;

const art = (t: number) => {
const hs = ['#ff3b3b', '#ffb02e', '#e8f03a', '#3fe06a', '#2fe0e0', '#3f6bff', '#b04aff', '#ff3bb0'], hq = mod(t), hue = loopc(hs, hq), sx = 0.5 + 0.34 * Math.sin(TAU * 2 * t), sy = 0.42 + 0.28 * Math.sin(TAU * 3 * t + 0.6), col = mix(mix('#ffffff', hue, sx), '#000000', sy), X = 200, Y = 130, PW = 800, FH = 500;
return <><defs><LG id="bg" x2={1} c={['#1c1d24', '#121318']} /><LG id="s" x2={1} y2={0} c={['#ffffff', hue]} /><LG id="v" c={['rgba(0,0,0,0)', 'rgba(0,0,0,1)']} /><LG id="h" x2={1} y2={0} c={[...hs, hs[0]]} /><LG id="al" x2={1} y2={0} c={[hue + '00', hue]} /><RG id="g" c={[hue + '66', hue + '00']} /><pattern id="ck" width={24} height={24} patternUnits="userSpaceOnUse"><rect width={24} height={24} fill="#fff" /><rect width={12} height={12} fill="#c9ccd4" /><rect x={12} y={12} width={12} height={12} fill="#c9ccd4" /></pattern></defs><B x={0} y={0} w={W} h={H} f="url(#bg)" /><circle cx={600} cy={540} r={760} fill="url(#g)" />{Array.from({length: 30}, (_, i) => Array.from({length: 17}, (_, j) => <circle key={i + '-' + j} cx={i * 66 + 20} cy={j * 66 + 16} r={2} fill="#fff" opacity={0.08} />))}
<Sf x={X - 40} y={Y - 40} w={PW + 80} h={900} r={40} d={60} dy={40} o={0.6} /><B x={X - 40} y={Y - 40} w={PW + 80} h={900} r={40} f="#262832" /><B x={X - 38} y={Y - 38} w={PW + 76} h={896} r={38} stroke="#3c3f4d" strokeWidth={3} /><B x={X} y={Y} w={PW} h={FH} r={22} f="url(#s)" /><B x={X} y={Y} w={PW} h={FH} r={22} f="url(#v)" /><circle cx={X + PW * sx} cy={Y + FH * sy + 5} r={40} fill="#000" opacity={0.3} /><circle cx={X + PW * sx} cy={Y + FH * sy} r={36} fill={col} stroke="#fff" strokeWidth={9} />
<B x={X + 190} y={Y + FH + 50} w={PW - 190} h={38} r={19} f="url(#h)" /><circle cx={X + 209 + (PW - 228) * (hq > 0.94 ? lerp(0.94, 0, es((hq - 0.94) / 0.06)) : hq)} cy={Y + FH + 69} r={29} fill={hue} stroke="#fff" strokeWidth={8} /><B x={X + 190} y={Y + FH + 120} w={PW - 190} h={38} r={19} f="url(#ck)" /><B x={X + 190} y={Y + FH + 120} w={PW - 190} h={38} r={19} f="url(#al)" /><circle cx={X + 209 + (PW - 228) * (0.7 + 0.25 * wave(t, 2, 0.3))} cy={Y + FH + 139} r={29} fill={hue} stroke="#fff" strokeWidth={8} /><B x={X} y={Y + FH + 44} w={140} h={120} r={26} f={col} stroke="#fff" strokeOpacity={0.3} strokeWidth={4} />
{Array.from({length: 9}, (_, i) => <B key={i} x={X + i * 90} y={Y + FH + 210} w={74} h={74} r={20} f={i === 8 ? '#363946' : sh(loopc(hs, hq + i * 0.09), [0.3, 0, -0.2][i % 3])} />)}<path d={`M${X + 757} ${Y + FH + 232}v30m-15 -15h30`} stroke="#9aa0b4" strokeWidth={6} strokeLinecap="round" /></>;
};

export const U0353HuePicker = () => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>{art(useT())}</svg>;
