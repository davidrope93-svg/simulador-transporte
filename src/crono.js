/* Cronómetro del caso (v1.39), sin DOM: velocidades, formato del reloj y textos. Lo usan la interfaz y las pruebas del motor.
   La velocidad multiplica el tiempo del paciente (sim.setScale): a ×10, un minuto de reloj son diez del paciente,
   y la fisiología, los fármacos y los eventos programados avanzan igual de rápido. */
(function (root) {
'use strict';
const SPEEDS = [1, 2, 5, 10, 20];
const pad = n => String(n).padStart(2, '0');
// minutos clínicos → «MM:SS» (o «H:MM:SS» a partir de una hora)
function clockText(min) {
  const s = Math.max(0, Math.floor((+min || 0) * 60 + 1e-6)), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, ss = s % 60;
  return h ? `${h}:${pad(m)}:${pad(ss)}` : `${pad(m)}:${pad(ss)}`;
}
// la velocidad siguiente o la anterior de la lista (con las teclas + y −)
function stepSpeed(cur, dir) {
  if (dir > 0) return SPEEDS.find(v => v > cur) || SPEEDS[SPEEDS.length - 1];
  return SPEEDS.slice().reverse().find(v => v < cur) || SPEEDS[0];
}
function speedHint(v, paused) {
  if (paused) return 'En pausa: el paciente no avanza';
  return v === 1 ? 'Tiempo real' : `1 min de reloj = ${v} min del paciente`;
}
root.SIM_CRONO = { SPEEDS, clockText, stepSpeed, speedHint };
})(typeof window !== 'undefined' ? window : globalThis);
