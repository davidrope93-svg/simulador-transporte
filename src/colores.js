/* Código de colores y buscador de acciones y fármacos (v1.39), sin DOM. Lo usan la interfaz y las pruebas del motor.
   Los colores son los de las tarjetas del Chuletario SVA (mismo número y mismo tono por tipo de paciente),
   para que un mismo color signifique lo mismo en las dos apps. */
(function (root) {
'use strict';
const CATS = {
  pcr: { lab: 'Parada', col: '#1d2434' },          // 1 PCR
  cardio: { lab: 'Circulación', col: '#c62828' },       // 2 Cardiológico
  resp: { lab: 'Vía aérea', col: '#1f5fa7' },      // 3 Respiratorio
  neuro: { lab: 'Neuro', col: '#3949ab' },         // 4 Neurológico
  tox: { lab: 'Tóxicos', col: '#2e7d32' },         // 7 Intoxicado
  alerg: { lab: 'Anafilaxia', col: '#d84315' },    // 8 Alérgico
  metab: { lab: 'Metabólico', col: '#00838f' },    // 9 Metabólico
  sepsis: { lab: 'Sepsis', col: '#ad1457' },       // 10 Séptico y shock
  sedo: { lab: 'Sedación', col: '#455a64' },       // 11 Dolor y sedación
  general: { lab: 'Exploración', col: '#1e3a5f' }, // 0 General
  obst: { lab: 'Neonato y parto', col: '#d0679a' },// 13 Gestante (más oscuro para que se lea sobre blanco)
  perf: { lab: 'Perfusiones', col: '#00897b' }     // la bomba de perfusión
};
// grupo de la interfaz → categoría
const GROUPS = {
  'Vía aérea y soporte': 'resp', 'Reanimación neonatal': 'obst', 'Circulación y exploración': 'cardio', 'Parada': 'pcr',
  'Inducción y relajante': 'sedo', 'Sedoanalgesia y antídoto': 'sedo', 'Hemodinámica y parada': 'pcr', 'Sepsis': 'sepsis', 'Neurología': 'neuro',
  'Tóxicos': 'tox', 'Síndrome coronario': 'cardio', 'Arritmias': 'cardio', 'Respiratorio y anafilaxia': 'alerg',
  'Metabólico, tóxicos y obstetricia': 'metab', 'EAP, HTIC e intoxicaciones': 'neuro', 'Perfusiones': 'perf'
};
const catOf = g => GROUPS[g] || 'general';
const colOf = g => CATS[catOf(g)].col;
// texto sin tildes, en minúsculas y con los espacios normalizados
const norm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9%:+.,]+/g, ' ').trim();
// coincide si cada palabra de la búsqueda empieza alguna palabra del texto («adre» → adrenalina; «via aer» → vía aérea)
function matches(q, text) {
  const qs = norm(q).split(' ').filter(Boolean); if (!qs.length) return true;
  const ws = norm(text).split(' ');
  return qs.every(t => ws.some(w => w.startsWith(t)));
}
// qué grupos se abren con una búsqueda: los que tienen algún resultado; sin búsqueda, se vuelve a como estaban
function filterPlan(q, groups) { // groups: [{ g, items: [{ id, text }] }]
  const any = !!norm(q);
  return groups.map(gr => { const hits = gr.items.filter(it => matches(q, it.text)).map(it => it.id); return { g: gr.g, hits, open: any ? hits.length > 0 : null, show: !any || hits.length > 0 }; });
}
root.SIM_COLORES = { CATS, GROUPS, catOf, colOf, norm, matches, filterPlan };
})(typeof window !== 'undefined' ? window : globalThis);
