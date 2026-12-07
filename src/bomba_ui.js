/* ---------- v1.39: bomba de perfusión (cálculos en bomba.js) ----------
   Hasta 4 canales, como una estación de bombas de jeringa. Cada canal lleva un fármaco de «Perfusiones»: ◀ ▶ eligen el fármaco,
   ▲ ▼ cambian la dosis y OK la confirma; la tecla verde pausa o reanuda, Stop la para y libera el canal y «Jeringa» pone una nueva.
   Mueve los mismos selectores que la lista de Perfusiones (los que usan el tutorial, el buscador y el instructor), así que las dos
   vistas siempre dicen lo mismo. Gasta volumen con el tiempo del paciente; si se acaba, la perfusión se para y la bomba pita.
   Se inserta dentro de ui.js después de acciones.js. */
const BB = window.SIM_BOMBA;
let pumps = [], pumpClin = 0, pumpN = -1;
const perfOf = id => PERFS.find(p => p.id === id);
const perfAvail = () => PERFS.filter(p => $('#pf_' + p.id)); // las que tiene este paciente (las pediátricas o las de adulto)
function bombaReset() { pumps = []; pumpClin = S ? S.clin : 0; pumpN = -1; bombaSync(); }
function pumpApply(ch, r) {
  const s = $('#pf_' + ch.id); if (!s) return;
  if (r > 0) ch.prev = r;
  if (+s.value === r) return; s.value = String(r); s.dispatchEvent(new Event('change', { bubbles: true }));
}
// cuando el fármaco se acaba (o el evento del caso lo vacía): para la perfusión y deja la alarma
function bombaVacia(id, rate) {
  let ch = pumps.find(c => c.id === id);
  if (!ch) { ch = { id, vol: (BB.DIL[id] || { vol: 50 }).vol, inf: 0, pend: null, cand: null, prev: rate || 0 }; pumps.push(ch); }
  if (rate > 0) ch.prev = rate; ch.inf = ch.vol; ch.alarm = 'empty'; bombaRender();
}
function bombaSync() { // la bomba sigue a los selectores: cada perfusión en marcha ocupa un canal
  const dt = Math.max(0, (S ? S.clin : 0) - pumpClin); pumpClin = S ? S.clin : 0;
  perfAvail().forEach(p => { if (perfNowOf(p.id) > 0 && !pumps.some(c => c.id === p.id)) { const free = pumps.find(c => !c.id); const ch = { id: p.id, vol: (BB.DIL[p.id] || { vol: 50 }).vol, inf: 0, pend: null, cand: null, prev: perfNowOf(p.id) }; if (free) Object.assign(free, ch); else if (pumps.length < BB.CHANNELS) pumps.push(ch); } });
  pumps.forEach(ch => {
    if (!ch.id) return; const p = perfOf(ch.id), r = perfNowOf(ch.id); if (!p) return;
    const st = BB.advance(ch, BB.mlh(ch.id, p.u, r, peso), dt);
    if (st.alarm === 'empty' && r > 0) { ch.prev = r; ch.alarm = 'empty'; pumpApply(ch, 0); ch.prev = r; logIt(`Bomba: fin de jeringa de ${p.lab.toLowerCase()}. Perfusión parada`); }
    else if (ch.alarm !== 'empty') ch.alarm = st.alarm;
  });
  bombaRender();
}
function pumpView(ch, i) { // texto de la pantalla de un canal
  const L = 'ABCD'[i];
  if (!ch.id) { const p = ch.cand ? perfOf(ch.cand) : null;
    return { l1: `${L} · ${p ? p.lab : 'Canal libre'}`, l2: p ? 'OK para elegir' : '◀ ▶ elige el fármaco', l3: p ? (BB.DIL[p.id] || {}).txt || '' : '', l4: '', state: p ? 'pend' : 'idle' }; }
  const p = perfOf(ch.id), r = perfNowOf(ch.id), show = ch.pend != null ? ch.pend : r, ml = BB.mlh(ch.id, p.u, show, peso), st = BB.status(ch, BB.mlh(ch.id, p.u, r, peso));
  const dose = show > 0 ? `${fmt(show, p.d)} ${p.u}` : 'parada';
  const l4 = ch.alarm === 'empty' ? '¡Fin de jeringa! Pulsa «Jeringa»' : ch.pend != null ? `OK para ${r > 0 ? 'cambiar' : 'empezar'} · C cancela` : r > 0 ? `Quedan ${fmt(st.left, 1)} mL · ${BB.durText(st.minLeft)}${ch.alarm === 'near' ? ' · casi vacía' : ''}` : ch.prev ? 'En pausa: ▶ reanuda' : '▲ ▼ dosis y OK';
  return { l1: `${L} · ${p.lab}`, l2: dose, l3: `${fmt(ml, ml < 10 ? 1 : 0)} mL/h · ${fmt(ch.inf, 1)} mL puestos`, l4, l5: (BB.DIL[ch.id] || {}).txt || '', state: ch.alarm === 'empty' ? 'alarm' : ch.pend != null ? 'pend' : r > 0 ? (ch.alarm === 'near' ? 'near' : 'run') : 'paused' };
}
function bombaRender() {
  const box = $('#pumps'); if (!box) return;
  const free = c => !c.id && !c.cand; // siempre un canal libre (si cabe) y nunca dos libres al final; los canales no cambian de letra
  while (pumps.length > 1 && free(pumps[pumps.length - 1]) && pumps.slice(0, -1).some(c => !c.id)) pumps.pop();
  if (pumps.length < BB.CHANNELS && !pumps.some(c => !c.id)) pumps.push({ id: null, cand: null, vol: 0, inf: 0 });
  if (pumpN !== pumps.length) { pumpN = pumps.length;
    box.innerHTML = pumps.map((_, i) => `<div class="pump" data-ch="${i}"><div class="pleds" aria-hidden="true"><i class="g"></i><i class="y"></i><i class="r"></i></div>
      <div class="plcd" aria-live="polite"><b class="pl1"></b><span class="pl2"></span><span class="pl3"></span><span class="pl4"></span><small class="pl5"></small></div>
      <div class="pkeys"><button data-pk="left" aria-label="Fármaco anterior">◀</button><button data-pk="up" aria-label="Subir la dosis">▲</button><button data-pk="right" aria-label="Fármaco siguiente">▶</button><button data-pk="ok" class="pok">OK</button><button data-pk="down" aria-label="Bajar la dosis">▼</button><button data-pk="c" aria-label="Cancelar">C</button></div>
      <div class="pside"><button data-pk="run" class="prun" aria-label="Pausar o reanudar">▶ ⏸</button><button data-pk="stop" class="pstop">Stop</button><button data-pk="syr" class="psyr">Jeringa</button></div></div>`).join(''); }
  let run = 0, al = 0;
  pumps.forEach((ch, i) => { const el = box.children[i]; if (!el) return; const v = pumpView(ch, i);
    ['l1', 'l2', 'l3', 'l4', 'l5'].forEach(k => { const e = el.querySelector('.p' + k); if (e && e.textContent !== (v[k] || '')) e.textContent = v[k] || ''; });
    el.dataset.state = v.state; if (v.state === 'run' || v.state === 'near') run++; if (v.state === 'alarm' || v.state === 'near') al++; });
  const pill = $('#pumpPill'); pill.textContent = al ? 'alarma' : run ? `${run} en marcha` : 'parada'; pill.className = 'chip' + (al ? ' off' : run ? ' ok' : '');
}
$('#pumps').addEventListener('click', e => {
  const b = e.target.closest('[data-pk]'), el = e.target.closest('.pump'); if (!b || !el || !S) return;
  const ch = pumps[+el.dataset.ch]; if (!ch) return; const k = b.dataset.pk; track.acts++;
  if (!ch.id) { // canal libre: elegir fármaco
    const av = perfAvail().filter(p => !pumps.some(c => c.id === p.id)), i = av.findIndex(p => p.id === ch.cand);
    if (k === 'left' || k === 'right' || k === 'up' || k === 'down') { const d = k === 'left' || k === 'up' ? -1 : 1; ch.cand = av.length ? av[(i < 0 ? (d > 0 ? 0 : av.length - 1) : (i + d + av.length) % av.length)].id : null; }
    else if (k === 'ok' && ch.cand) { const p = perfOf(ch.cand); Object.assign(ch, { id: ch.cand, cand: null, vol: (BB.DIL[ch.cand] || { vol: 50 }).vol, inf: 0, pend: p.opts.find(v => v > 0), prev: 0, alarm: null }); }
    else if (k === 'c') ch.cand = null;
    bombaRender(); return;
  }
  const p = perfOf(ch.id), r = perfNowOf(ch.id);
  if (k === 'up' || k === 'down') { if (ch.alarm === 'empty') return; ch.pend = BB.stepOpt(p.opts, ch.pend != null ? ch.pend : r, k === 'up' ? 1 : -1); if (ch.pend === r) ch.pend = null; }
  else if (k === 'ok') { if (ch.pend != null && ch.alarm !== 'empty') { pumpApply(ch, ch.pend); ch.pend = null; } }
  else if (k === 'c') { if (ch.pend != null) ch.pend = null; else if (!(r > 0) && !ch.prev) Object.assign(ch, { id: null, cand: null, inf: 0, alarm: null }); }
  else if (k === 'run') { if (ch.alarm === 'empty') { logIt('Bomba: sin fármaco en la jeringa, cámbiala'); } else if (r > 0) { pumpApply(ch, 0); logIt(`Bomba: ${p.lab.toLowerCase()} en pausa`); } else if (ch.prev > 0) pumpApply(ch, ch.prev); }
  else if (k === 'stop') { pumpApply(ch, 0); Object.assign(ch, { id: null, cand: null, inf: 0, pend: null, prev: 0, alarm: null }); }
  else if (k === 'syr') { const was = ch.alarm === 'empty'; ch.inf = 0; ch.alarm = null; logIt(`Bomba: jeringa nueva de ${p.lab.toLowerCase()} (${(BB.DIL[ch.id] || {}).txt || ''})`); if (was && ch.prev > 0) pumpApply(ch, ch.prev); }
  bombaRender();
});
