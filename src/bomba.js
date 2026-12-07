/* Bomba de perfusión (v1.39), sin DOM: dilución de cada perfusión, paso de dosis a mL/h y volumen que queda.
   Diluciones de referencia: las de la hoja de fármacos del Chuletario SVA cuando están (noradrenalina 50 mcg/mL,
   adrenalina 10 mcg/mL, NTG 100 mcg/mL, propofol 10 mg/mL, midazolam 1 mg/mL, fentanilo 7,5 mcg/mL, ketamina 10 mg/mL,
   rocuronio 10 mg/mL, isoprenalina 4 mcg/mL). El volumen avanza con el tiempo del paciente: a ×10 se gasta diez veces antes. */
(function (root) {
'use strict';
// conc: unidades del fármaco (las del numerador de la dosis) por mL; vol: mL de la jeringa o de la bolsa
const DIL = {
  nor: { conc: 50, vol: 50, txt: '5 mg en 100 mL · 50 mcg/mL' },
  adrI: { conc: 10, vol: 50, txt: '1 mg en 100 mL · 10 mcg/mL' },
  adrIkg: { conc: 10, vol: 50, txt: '1 mg en 100 mL · 10 mcg/mL' },
  ntg: { conc: 100, vol: 50, txt: '5 mg en 50 mL · 100 mcg/mL' },
  prop: { conc: 10, vol: 50, txt: 'propofol 1 % puro · 10 mg/mL' },
  mid: { conc: 1, vol: 50, txt: '50 mg en 50 mL · 1 mg/mL' },
  fent: { conc: 7.5, vol: 50, txt: '750 mcg en 100 mL · 7,5 mcg/mL' },
  ketP: { conc: 10, vol: 50, txt: '500 mg en 50 mL · 10 mg/mL' },
  rocP: { conc: 10, vol: 50, txt: 'rocuronio puro · 10 mg/mL' },
  iso: { conc: 4, vol: 250, txt: '1 mg en 250 mL · 4 mcg/mL', bag: true },
  mgP: { conc: .04, vol: 100, txt: '4 g en 100 mL · 40 mg/mL', bag: true },
  g10: { conc: 1, vol: 500, txt: 'glucosa 10 % · bolsa de 500 mL', bag: true },
  g10kg: { conc: 1, vol: 50, txt: 'glucosa 10 % · jeringa de 50 mL' },
  cris: { conc: 1, vol: 500, txt: 'cristaloide · bolsa de 500 mL', bag: true },
  glucgP: { conc: .2, vol: 50, txt: '10 mg en 50 mL · 0,2 mg/mL' },
  insP: { conc: 1, vol: 50, txt: '50 UI en 50 mL · 1 UI/mL' },
  insD: { conc: 1, vol: 50, txt: '50 UI en 50 mL · 1 UI/mL' },
  atrP: { conc: 1, vol: 50, txt: 'atropina pura · 1 mg/mL' }
};
// dosis en la unidad de la perfusión (mcg/kg/min, mg/h, mL/kg/h…) → mL/h con la dilución de referencia
function mlh(id, u, r, peso) {
  const d = DIL[id]; if (!d || !(r > 0)) return 0;
  const perKg = /\/kg\//.test(u), perMin = /\/min$/.test(u), isMl = /^mL\//.test(u);
  let x = r * (perKg ? peso : 1) * (perMin ? 60 : 1); // unidades por hora
  return isMl ? x : x / d.conc;
}
// un canal de la bomba: { id, vol, inf } → avanza dtMin minutos del paciente a ml_h y dice cómo va
function advance(ch, ml_h, dtMin) {
  const left0 = ch.vol - ch.inf; if (ml_h > 0 && left0 > 0) ch.inf = Math.min(ch.vol, ch.inf + ml_h * dtMin / 60);
  return status(ch, ml_h);
}
function status(ch, ml_h) {
  const left = Math.max(0, ch.vol - ch.inf), minLeft = ml_h > 0 ? left / ml_h * 60 : Infinity;
  return { left, minLeft, alarm: left <= 1e-6 ? 'empty' : ml_h > 0 && (minLeft <= 10 || left <= .1 * ch.vol) ? 'near' : null };
}
const durText = m => !isFinite(m) ? '–' : m >= 600 ? '> 10 h' : m >= 60 ? `${Math.floor(m / 60)} h ${String(Math.floor(m % 60)).padStart(2, '0')} min` : `${Math.max(0, Math.floor(m))} min`;
// el valor siguiente o el anterior de la lista de dosis de la perfusión (teclas ▲ ▼)
function stepOpt(opts, cur, dir) { const i = opts.indexOf(cur); if (i < 0) return dir > 0 ? (opts.find(v => v > cur) ?? opts[opts.length - 1]) : ([...opts].reverse().find(v => v < cur) ?? opts[0]); return opts[Math.max(0, Math.min(opts.length - 1, i + dir))]; }
root.SIM_BOMBA = { DIL, mlh, advance, status, durText, stepOpt, CHANNELS: 4 };
})(typeof window !== 'undefined' ? window : globalThis);
