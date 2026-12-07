/* ---------- v1.39: código de colores y buscador de acciones y fármacos (datos en colores.js) ----------
   Cada grupo lleva el color de su tipo de paciente (el de las tarjetas del Chuletario SVA). Los grupos se pliegan;
   al escribir en «Busca una acción o un fármaco» solo quedan los botones que coinciden y se abren sus grupos.
   Al borrar la búsqueda, cada grupo vuelve a como estaba. Se inserta dentro de ui.js después de guide.js (usa QSYN y QACT). */
const CLR = window.SIM_COLORES;
let actQ = '';
function actGroups() { // los grupos de la tarjeta Acciones: los fijos de la plantilla y los de fármacos (que se rehacen con cada caso)
  const out = [];
  $$('#actCard > .agroup').forEach(g => { if (g.id === 'drugPanel') return; const l = g.querySelector(':scope > .flabel'); if (l) out.push({ el: g, g: l.textContent.trim(), head: l }); });
  $$('#drugPanel details.dg').forEach(d => out.push({ el: d, g: d.querySelector('summary').textContent.trim(), head: d.querySelector('summary') }));
  return out;
}
function actItems(el) { // los botones y selectores de un grupo, con el texto que se busca (nombre, dosis y sinónimos)
  const its = [];
  el.querySelectorAll('[data-act], [data-drug]').forEach(b => its.push({ el: b, text: b.textContent + ' ' + (QACT[b.dataset.act] || QSYN[b.dataset.drug] || '') }));
  el.querySelectorAll('.range').forEach(r => { const s = r.querySelector('select'); if (s) its.push({ el: r, text: r.textContent.replace(/\s+/g, ' ').slice(0, 80) + ' ' + (r.querySelector('label') || {}).textContent + ' ' + (s.dataset.perf ? 'perfusion bomba ' + (QSYN[s.dataset.perf] || s.dataset.perf) : '') }); });
  return its;
}
function colorizeActs() {
  actGroups().forEach(({ el, g, head }) => {
    const cat = CLR.catOf(g); el.classList.add('cat'); el.dataset.cat = cat; el.style.setProperty('--gc', CLR.CATS[cat].col);
    if (el.tagName !== 'DETAILS' && !head.classList.contains('ghead')) { // los grupos fijos también se pliegan, como los de fármacos
      head.classList.add('ghead'); head.setAttribute('role', 'button'); head.tabIndex = 0; head.setAttribute('aria-expanded', 'true');
      const tog = () => { const c = el.classList.toggle('collapsed'); head.setAttribute('aria-expanded', String(!c)); };
      head.addEventListener('click', tog); head.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tog(); } });
    }
  });
  renderActLegend(); if (actQ) applyActFilter(actQ);
}
function renderActLegend() { // la leyenda: un chip por grupo visible; al tocarlo, abre ese grupo y lleva a él
  const seen = new Set(), chips = [];
  actGroups().forEach(({ el }) => { if (el.hidden || (el.id === 'neoGrp' && !(S && S.neo)) || seen.has(el.dataset.cat)) return; seen.add(el.dataset.cat); const c = CLR.CATS[el.dataset.cat]; chips.push(`<button class="lchip" data-cat="${el.dataset.cat}" style="--gc:${c.col}">${c.lab}</button>`); });
  $('#actLegend').innerHTML = chips.join('');
}
function openGroup(el, on) { if (el.tagName === 'DETAILS') el.open = on; else { el.classList.toggle('collapsed', !on); const h = el.querySelector(':scope > .flabel'); if (h) h.setAttribute('aria-expanded', String(on)); } }
function isOpen(el) { return el.tagName === 'DETAILS' ? el.open : !el.classList.contains('collapsed'); }
function applyActFilter(q) {
  const any = !!CLR.norm(q), gs = actGroups();
  if (any && !actQ) gs.forEach(({ el }) => { el.dataset.was = isOpen(el) ? '1' : '0'; }); // al empezar a buscar, se guarda cómo estaba cada grupo
  const plan = CLR.filterPlan(q, gs.map(({ el, g }) => ({ g, items: actItems(el).map((it, i) => ({ id: i, text: it.text })) })));
  let first = null, n = 0;
  gs.forEach(({ el }, gi) => {
    const p = plan[gi], its = actItems(el);
    its.forEach((it, i) => { const hit = !any || p.hits.includes(i); it.el.classList.toggle('qhide', !hit); if (hit && any && !it.el.hidden && !(it.el.closest('[hidden]'))) { n++; if (!first) first = it.el; } });
    el.classList.toggle('qhide', !p.show);
    if (any && p.open) openGroup(el, true);
    if (!any && el.dataset.was != null) { openGroup(el, el.dataset.was === '1'); delete el.dataset.was; }
  });
  $('#findings').classList.toggle('qhide', any); $('#pedKit').classList.toggle('qhide', any);
  actQ = any ? q : '';
  $('#actQn').textContent = any ? (n ? `${n} resultado${n > 1 ? 's' : ''}` : 'Nada con ese nombre. Prueba otra palabra o el buscador general (tecla /).') : '';
  return first;
}
$('#actQ').addEventListener('input', e => applyActFilter(e.target.value));
$('#actQ').addEventListener('keydown', e => {
  if (e.key === 'Escape') { e.target.value = ''; applyActFilter(''); }
  if (e.key === 'Enter') { e.preventDefault(); const f = applyActFilter(e.target.value); if (f) { const t = f.matches('button') ? f : f.querySelector('select'); t.focus(); t.scrollIntoView({ block: 'center', behavior: 'smooth' }); } } // Enter lleva al primero, no lo pulsa
});
$('#actQx').addEventListener('click', () => { $('#actQ').value = ''; applyActFilter(''); $('#actQ').focus(); });
$('#actLegend').addEventListener('click', e => {
  const b = e.target.closest('[data-cat]'); if (!b) return;
  if (actQ) { $('#actQ').value = ''; applyActFilter(''); }
  const gs = actGroups().filter(x => x.el.dataset.cat === b.dataset.cat && !x.el.hidden); gs.forEach(x => openGroup(x.el, true));
  if (gs[0]) gs[0].el.scrollIntoView({ block: 'start', behavior: 'smooth' });
});
