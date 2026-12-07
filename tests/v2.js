/* Pruebas de la renovación de la interfaz (v1.39 en adelante): cronómetro, código de colores y búsqueda,
   aparatos sin marcas y bomba de perfusión. Las lanza tests/run.js; también se pueden lanzar solas: node tests/v2.js */
const fs = require('fs'), path = require('path');
const R = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
module.exports = function (check, VMI) {
  const TM = R('src/template.html'), U = R('src/ui.js'), B = R('build.py');

  console.log('— Cronómetro del caso (v1.39): grande, fijo arriba, con pausa y velocidades');
  require('../src/crono.js'); const C = globalThis.SIM_CRONO;
  check('Velocidades del cronómetro: ×1, ×2, ×5, ×10 y ×20', C.SPEEDS.join(',') === '1,2,5,10,20' ? 1 : 0, 1, 1);
  check('Reloj en MM:SS y H:MM:SS pasada la hora', C.clockText(0) === '00:00' && C.clockText(1.5) === '01:30' && C.clockText(59.99) === '59:59' && C.clockText(61.25) === '1:01:15' && C.clockText(-3) === '00:00' ? 1 : 0, 1, 1);
  check('Teclas + y −: velocidad siguiente y anterior, sin salirse de la lista', C.stepSpeed(1, 1) === 2 && C.stepSpeed(10, 1) === 20 && C.stepSpeed(20, 1) === 20 && C.stepSpeed(5, -1) === 2 && C.stepSpeed(1, -1) === 1 && C.stepSpeed(3, 1) === 5 && C.stepSpeed(3, -1) === 2 ? 1 : 0, 1, 1);
  check('Texto de la velocidad (tiempo real, multiplicador y pausa)', C.speedHint(1) === 'Tiempo real' && /10 min del paciente/.test(C.speedHint(10)) && /pausa/i.test(C.speedHint(5, true)) ? 1 : 0, 1, 1);
  { // la velocidad acelera la fisiología: 6 s de reloj son 6 s × velocidad de paciente
    const clinAfter = sc => { const sim = VMI.create({ pheno: 'sano', seed: 3, scale: sc, cfg: { mode: 'VCV', vt: 450, fr: 14, ti: 1, peep: 5, fio2: 40 } }); sim.warm(2); const t0 = sim.S.clin; for (let i = 0; i < 6 / .004; i++) sim.step(.004); return sim.S.clin - t0; };
    check('×2: 6 s de reloj = 0,2 min del paciente', clinAfter(2), .195, .205, ' min'); check('×20: 6 s de reloj = 2 min del paciente', clinAfter(20), 1.95, 2.05, ' min');
    const sim = VMI.create({ pheno: 'sano', seed: 3, scale: 1 }); sim.warm(2); sim.setScale(10); const t0 = sim.S.clin; for (let i = 0; i < 3 / .004; i++) sim.step(.004);
    check('Cambiar la velocidad en marcha (×1 → ×10) acelera desde ese momento', sim.S.clin - t0, .49, .51, ' min'); }
  const crono = (TM.match(/<div class="crono"[\s\S]*?\n  <\/div>/) || [''])[0];
  check('El cronómetro está fuera de las pestañas del móvil (se ve en todas) y lleva reloj, pausa y velocidad', crono && !/data-tabsec/.test(crono.split('\n')[0]) && /id="clock"/.test(crono) && /id="pauseBtn"/.test(crono) && /id="speedSeg"/.test(crono) && /data-s="2"/.test(crono) ? 1 : 0, 1, 1);
  check('El cronómetro queda fijo arriba al bajar por la pantalla', /\.crono\{position:sticky;top:0/.test(TM) ? 1 : 0, 1, 1);
  check('La interfaz usa el reloj, la pausa visible y las teclas P, + y −', /SIM_CRONO\.clockText\(S\.clin\)/.test(U) && /classList\.toggle\('paused'/.test(U) && /e\.key === 'p'/.test(U) && /SIM_CRONO\.stepSpeed\(scale/.test(U) && /src\('crono\.js'\)/.test(B) ? 1 : 0, 1, 1);
  check('El instructor puede poner las mismas velocidades', /SIM_CRONO\.SPEEDS\.includes\(\+m\.v\)/.test(R('src/teach.js')) && /id="iSpeed">\$\{SIM_CRONO\.SPEEDS/.test(R('src/teach.js')) ? 1 : 0, 1, 1);

  console.log('— Código de colores y buscador de acciones y fármacos (v1.39)');
  require('../src/colores.js'); require('../src/drugs.js'); const K = globalThis.SIM_COLORES, DS = globalThis.SIM_DRUGS;
  const groupsTM = [...TM.matchAll(/<div class="agroup"(?: id="\w+")?(?: hidden)?><span class="flabel">([^<]+)<\/span>/g)].map(m => m[1]);
  const allG = groupsTM.concat(DS.DRUGSET.map(g => g.g), ['Perfusiones']);
  check('Cada grupo de acciones y de fármacos tiene su color', allG.filter(g => !K.GROUPS[g]).length + (groupsTM.length >= 4 ? 0 : 99), 0, 0);
  check('Mismos colores que las tarjetas del Chuletario (PCR, cardiológico, respiratorio, neurológico, intoxicado, metabólico, séptico, sedación)', K.CATS.pcr.col === '#1d2434' && K.CATS.cardio.col === '#c62828' && K.CATS.resp.col === '#1f5fa7' && K.CATS.neuro.col === '#3949ab' && K.CATS.tox.col === '#2e7d32' && K.CATS.metab.col === '#00838f' && K.CATS.sepsis.col === '#ad1457' && K.CATS.sedo.col === '#455a64' ? 1 : 0, 1, 1);
  check('Grupos con sentido: vía aérea en azul, parada en negro, sepsis en granate, arritmias en rojo', K.colOf('Vía aérea y soporte') === '#1f5fa7' && K.colOf('Parada') === '#1d2434' && K.colOf('Hemodinámica y parada') === '#1d2434' && K.colOf('Sepsis') === '#ad1457' && K.colOf('Arritmias') === '#c62828' ? 1 : 0, 1, 1);
  check('Búsqueda sin tildes ni mayúsculas y por el principio de cada palabra', K.matches('adre', 'Adrenalina IM') && K.matches('via aer', 'Vía aérea') && K.matches('INTUB', 'Intubar') && !K.matches('drenal', 'Adrenalina') && K.matches('', 'lo que sea') && K.matches('noradre', 'Noradrenalina perfusion') ? 1 : 0, 1, 1);
  { const plan = K.filterPlan('amio', [{ g: 'Hemodinámica y parada', items: [{ id: 'a', text: 'Adrenalina 1 mg' }, { id: 'b', text: 'Amiodarona 300 mg' }] }, { g: 'Sepsis', items: [{ id: 'c', text: 'Ceftriaxona 2 g' }] }]);
    check('Al buscar se abren solo los grupos con resultados y se esconden los demás', plan[0].open === true && plan[0].hits.join() === 'b' && plan[0].show && plan[1].open === false && !plan[1].show ? 1 : 0, 1, 1);
    const p0 = K.filterPlan('  ', [{ g: 'Sepsis', items: [{ id: 'c', text: 'x' }] }]); check('Sin búsqueda, cada grupo vuelve a como estaba', p0[0].open === null && p0[0].show && p0[0].hits.length === 1 ? 1 : 0, 1, 1); }
  { const A = R('src/acciones.js');
    check('Buscador en la tarjeta Acciones, con contador de resultados y leyenda de colores', /id="actQ"/.test(TM) && /id="actQn"/.test(TM) && /id="actLegend"/.test(TM) && /id="actCard"/.test(TM) ? 1 : 0, 1, 1);
    check('Busca también por sinónimos y nombres comerciales (los del buscador general)', /QSYN\[b\.dataset\.drug\]/.test(A) && /QACT\[b\.dataset\.act\]/.test(A) ? 1 : 0, 1, 1);
    check('Enter lleva al primer resultado sin pulsarlo (no se pone un fármaco por error) y Escape borra', /Enter lleva al primero, no lo pulsa/.test(A) && /t\.focus\(\)/.test(A) && !/f\.click\(\)/.test(A) && /e\.key === 'Escape'/.test(A) ? 1 : 0, 1, 1);
    check('Los grupos fijos se pliegan y se recolorean en cada caso', /colorizeActs\(\); \/\/ v1\.39/.test(U) && /\.cat\.collapsed>:not\(\.flabel\)\{display:none/.test(TM) && /src\('acciones\.js'\)/.test(B) && /src\('colores\.js'\)/.test(B) ? 1 : 0, 1, 1); }

  console.log('— Aparatos sin marcas (v1.39): nombres genéricos y teclas físicas numeradas en el desfibrilador');
  { require('../src/devices.js'); const DV = globalThis.SIM_DEV, brands = /monnal|medumat|hamilton|zoll|corpuls|weinmann|braun|medutrigger|real cpr|rainbow/i;
    const shown = [...Object.values(DV.DEVS).flatMap(d => [d.name, d.short, d.sub]), ...Object.values(DV.MONS).flatMap(m => [m.name, m.short, m.cpr, m.rainbow])];
    check('Ningún nombre visible de ventilador o monitor lleva una marca', shown.filter(s => brands.test(s)).length, 0, 0);
    const opts = [...TM.matchAll(/<option value="(?:monnal|medumat|t1|zoll|corpuls)">([^<]+)</g)].map(m => m[1]);
    check('Los selectores de equipo (caso y editor) tampoco', opts.length >= 7 && !opts.some(s => brands.test(s)) ? 1 : 0, 1, 1);
    const txt = ['src/cases.js', 'src/tutor.js', 'src/ui.js', 'src/devices.js'].map(R).join('\n').split('\n').filter(l => !/^\s*\/\//.test(l)).join('\n');
    const quoted = [...txt.matchAll(/'[^'\n]*'|`[^`]*`/g)].map(m => m[0]).filter(s => /[a-záéíóú] /i.test(s) && brands.test(s.replace(/DEVS\.\w+|MONS\.\w+|'(monnal|medumat|t1|zoll|corpuls)'|\.(zoll|corpuls)\b|#zoll\b/g, '')));
    check('Ni los textos de los casos, el tutorial o los avisos', quoted.length, 0, 0); if (quoted.length) console.log('   ', quoted.slice(0, 3).join(' | '));
    check('Las claves internas no cambian (no se pierde el equipo elegido ni los casos guardados)', ['monnal', 'medumat', 't1'].every(k => DV.DEVS[k]) && ['zoll', 'corpuls'].every(k => DV.MONS[k]) ? 1 : 0, 1, 1);
    check('Pie de la página: equipos dibujados desde cero, sin marcas ni logotipos', /dibujados desde cero, sin marcas, logotipos ni el software de ningún fabricante/.test(TM) ? 1 : 0, 1, 1);
    const panel = (TM.match(/<div class="zpanel"[\s\S]*?\n          <\/div>/) || [''])[0];
    check('Desfibrilador A: energía (1), Cargar (2) y Descarga (3) como teclas físicas', /data-na="1"[^>]*>[\s\S]*?id="zkUp"/.test(panel) && /id="zCharge" data-na="2"/.test(panel) && /id="zShock" data-na="3"/.test(panel) ? 1 : 0, 1, 1);
    check('Desfibrilador B: DEA (1), Analizar (2) y Descarga (3), Manual y Cargar al lado', /id="zkAed" data-nb="1"/.test(panel) && /id="zAnalyze" data-nb="2"/.test(panel) && /data-nb="3"/.test(panel) && /id="zkMan"/.test(panel) ? 1 : 0, 1, 1);
    check('Los números salen según el equipo, sin depender del texto de la tecla', /\.zoll:not\(\.corpuls\) \.zk\[data-na\]::before\{content:attr\(data-na\)\}/.test(TM) && /\.zoll\.corpuls \.zk\[data-nb\]::before\{content:attr\(data-nb\)\}/.test(TM) ? 1 : 0, 1, 1);
    check('Las teclas mueven los mismos controles que el menú (energía, modo y marcapasos) y no desaparecen: se apagan', /s\.selectedIndex = i; s\.dispatchEvent\(new Event\('change'\)\)/.test(U) && /zSetMode\('aed'\)/.test(U) && /c\.checked = !c\.checked; c\.dispatchEvent/.test(U) && /\$\('#zAnalyze'\)\.disabled = !isAed/.test(U) && /b\.disabled = isAed \|\| defib\.st !== 'idle'/.test(U) && !/\$\('#zAnalyze'\)\.hidden/.test(U) ? 1 : 0, 1, 1);
    check('Pantalla clara en el B: el marcador de SINC usa el color de su pantalla', /--z-mk:#14222b/.test(TM) && /zctx\.fillStyle = ZC\.mk \|\| '#ffffff'/.test(U) ? 1 : 0, 1, 1);
    check('Cada ventilador con su carcasa: blanco el de turbina táctil, gris con franja roja el neumático', /\.vent:not\(\.medumat\):not\(\.t1\)\{--hous:#f7f8f9/.test(TM) && /\.vent\.medumat\{--hous:#d3d8dc[^}]*inset -14px 0 0 #c62828/.test(TM) ? 1 : 0, 1, 1); }

  console.log('— Bomba de perfusión (v1.39): dilución, mL/h, volumen y fin de jeringa');
  { require('../src/bomba.js'); const BB = globalThis.SIM_BOMBA, PF = DS.PERFS;
    check('Todas las perfusiones tienen dilución en la bomba', PF.filter(p => !BB.DIL[p.id]).length, 0, 0);
    const ml = (id, r, kg) => BB.mlh(id, PF.find(p => p.id === id).u, r, kg);
    check('Noradrenalina 0,1 mcg/kg/min, 80 kg, 50 mcg/mL → 9,6 mL/h', ml('nor', .1, 80), 9.59, 9.61, ' mL/h');
    check('Adrenalina 10 mcg/min, 10 mcg/mL → 60 mL/h (la hoja: 2–10 mcg/min = 12–60 mL/h)', ml('adrI', 10, 70), 59.9, 60.1, ' mL/h');
    check('NTG 200 mcg/min, 100 mcg/mL → 120 mL/h (la hoja: 10–200 mcg/min = 6–120 mL/h)', ml('ntg', 200, 70), 119.9, 120.1, ' mL/h');
    check('Isoprenalina 2 mcg/min, 4 mcg/mL → 30 mL/h (la hoja: 30–150 mL/h)', ml('iso', 2, 70), 29.9, 30.1, ' mL/h');
    check('Propofol 150 mg/h puro → 15 mL/h; ketamina 1 mg/kg/h, 70 kg → 7 mL/h', ml('prop', 150, 70) === 15 && Math.abs(ml('ketP', 1, 70) - 7) < 1e-9 ? 1 : 0, 1, 1);
    check('Las que ya van en mL: glucosa 10 % neonatal 3 mL/kg/h, 3 kg → 9 mL/h; cristaloide 500 mL/h → 500', ml('g10kg', 3, 3) === 9 && ml('cris', 500, 70) === 500 && ml('nor', 0, 70) === 0 ? 1 : 0, 1, 1);
    const ch = { id: 'nor', vol: 50, inf: 0 }; let st = BB.advance(ch, 24, 60);
    check('Volumen: 24 mL/h durante 60 min del paciente son 24 mL', ch.inf, 23.99, 24.01, ' mL'); check('… quedan 65 min', st.minLeft, 64.9, 65.1, ' min');
    st = BB.advance(ch, 24, 60); check('Prealarma a ≤ 10 min o ≤ 10 % de la jeringa', st.alarm === 'near' ? 1 : 0, 1, 1);
    st = BB.advance(ch, 24, 30); check('Fin de jeringa: no pasa de 50 mL y da la alarma', ch.inf === 50 && st.alarm === 'empty' ? 1 : 0, 1, 1);
    check('Duración legible', BB.durText(125) === '2 h 05 min' && BB.durText(9.5) === '9 min' && BB.durText(Infinity) === '–' && BB.durText(700) === '> 10 h' ? 1 : 0, 1, 1);
    check('▲ ▼ recorren las dosis de la perfusión sin salirse', BB.stepOpt([0, .05, .1, .2], .05, 1) === .1 && BB.stepOpt([0, .05, .1, .2], .2, 1) === .2 && BB.stepOpt([0, .05, .1], 0, -1) === 0 && BB.stepOpt([0, .05, .1], .07, 1) === .1 ? 1 : 0, 1, 1);
    const BU = R('src/bomba_ui.js');
    check('La bomba mueve los selectores de Perfusiones (los del tutorial, el buscador y el instructor)', /s\.value = String\(r\); s\.dispatchEvent\(new Event\('change'/.test(BU) && /perfNowOf\(p\.id\) > 0 && !pumps\.some/.test(BU) ? 1 : 0, 1, 1);
    check('El evento «se acaba la jeringa de noradrenalina» pita en la bomba, y «Jeringa» la reanuda', /bombaVacia\('nor', \+pn\.value\)/.test(U) && /if \(was && ch\.prev > 0\) pumpApply\(ch, ch\.prev\)/.test(BU) ? 1 : 0, 1, 1);
    check('Se gasta con el tiempo del paciente (no con el del reloj) y empieza con lo que ya lleva el caso', /S \? S\.clin : 0\) - pumpClin/.test(BU) && /bombaReset\(\); \/\/ v1\.39/.test(U) && /bombaSync\(\); \/\/ v1\.39/.test(U) ? 1 : 0, 1, 1);
    check('Tarjeta de la bomba en la pestaña Acciones, con hasta 4 canales', /id="pumpCard"[^>]*data-tabsec="act"/.test(TM) && BB.CHANNELS === 4 && /src\('bomba_ui\.js'\)/.test(B) && /src\('bomba\.js'\)/.test(B) ? 1 : 0, 1, 1); }
};
if (require.main === module) {
  global.window = global; const VMI = require('../src/model.js'); let n = 0, fails = 0;
  module.exports((name, val, lo, hi, u = '') => { n++; const ok = val != null && isFinite(val) && val >= lo && val <= hi; if (!ok) fails++; console.log(`${ok ? 'ok  ' : 'FALLA'} ${name}: ${val}${u} (rango ${lo}–${hi})`); }, VMI);
  console.log(`\n${n - fails} de ${n}`); process.exit(fails ? 1 : 0);
}
