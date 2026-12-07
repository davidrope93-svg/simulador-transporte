# SVA Trainer · simulador de transporte: ventilación, monitor y RCP

Simulador docente para SVA terrestre y HEMS: ventilación mecánica invasiva y no invasiva, oxigenoterapia y alto flujo, monitor-desfibrilador (desfibrilación, cardioversión sincronizada, DEA, marcapasos), fármacos y RCP.

**Abrir el simulador:** https://svatrainer.es/ (la dirección antigua de GitHub Pages redirige aquí)

Funciona en el navegador del ordenador, la tablet o el móvil, sin instalar nada. Se abre en la **pantalla de inicio** (v1.33): la cuenta, seguir donde lo dejaste (caso en curso, itinerario o último caso; la primera vez, elegir itinerario), la biblioteca, un caso al azar, el ventilador libre y el modo práctica o examen.

**Instalarlo como app (funciona sin conexión):** al abrir la página por primera vez se guarda en el dispositivo y avisa «Listo: el simulador ya funciona sin conexión».
- Android (Chrome) y ordenador (Chrome o Edge): botón «Instalar app» de la barra superior, o en el menú del navegador «Instalar app».
- iPhone y iPad: abrir la página en Safari, Compartir y «Añadir a pantalla de inicio».

**Cuenta de beta tester (opcional, por invitación):** botón «Cuenta». Con ella, tu progreso (intentos, itinerarios, revisión y casos propios) se guarda en la nube y lo tienes en cualquier dispositivo; es la misma cuenta que en ECG en Ruta. Sin cuenta, todo funciona igual y se queda en el dispositivo. Ver «Cuentas» al final.

Instalado, se abre desde su icono a pantalla completa y funciona en el helicóptero o sin cobertura. Lo único que necesita red es enlazar al instructor desde otro dispositivo. Cuando se publica una versión nueva, la app avisa «Hay una versión nueva» con un botón para actualizar; mientras no se pulsa, sigue con la que tiene.

## Equipos

| Equipo | Qué reproduce |
|---|---|
| Ventilador de turbina con pantalla táctil (carcasa blanca, rueda de control) | Turbina, cmH₂O. Modos (A)VCV, (A)PCV, PRVC, VSIMV, PSIMV, PSV y CPV para RCP (PH y PL sincronizadas con las compresiones, con fase RCE); CPAP VNI, PSV VNI y (A)PCV VNI; oxigenoterapia de alto flujo. Rueda de control (tocar el mando, girar y pulsar para validar), O₂ 100 %, pausas inspiratoria y espiratoria, congelar, bloqueo, silencio 2 min, espera. Pantalla de inicio con sexo y talla (peso predicho), preajuste de emergencia y de preoxigenación. En VMNI la PS no pasa de 25. |
| Ventilador neumático de tres mandos (carcasa gris con franja roja) | Neumático, mbar. IPPV, SIMV + ASB, BiLevel + ASB, PRVC + ASB, CPAP + ASB, CPR (30:2 con MEDUtrigger y metrónomo, o continua a 10/min); en mascarilla RSI con Demand y Manual, CPAP y aPCV; preajuste RSI → IPPV. Relación I:E en lugar de Ti. Tres mandos giratorios (izquierdo Vt o presión, central frecuencia, derecho el resto), Air Mix / 100 % O₂, pMax que limita la presión sin cortar la inspiración, parada si se acaba el gas, alarma de suministro que no se silencia y consumo propio. |
| Ventilador de turbina compacto (pulsar y girar) | Turbina, cmH₂O. APVcmv, APVsimv, PCV+, PSIMV+, SPONT, ASV; NIV y NIV-ST; HiFlowO2. Mando de pulsar y girar (tocar el control, girar, confirmar), O₂ enrichment, respiración manual (mantenida = pausa inspiratoria), nebulizador. Valores calculados en cada ciclo (Pplateau, AutoPEEP, Cstat, Rinsp, RCexp); P-ramp en ms (hasta 200 en modos espontáneos); presión aplicada limitada a Pmax − 10. |
| Monitor-desfibrilador A (azul, teclas 1-2-3 bajo la pantalla) y B (modular, teclas al lado y pantalla clara) | ECG con motor de latidos (sinusal, TSV, FA, flutter, TV, BAV, AESP, FV, asistolia, ritmo estimulado), pletismografía, capnografía, PNI manual y automática (1–60 min), SpCO, feedback de RCP con pausas 30:2 o 15:2, desfibrilación manual, SINC con marcadores sobre la onda R, DEA con análisis y aviso de movimiento, marcapasos a demanda o fijo (y sobreestimulación en el corpuls3), marcadores de evento y tendencias. Teclas físicas numeradas: en el A, ① energía ▲▼, ② Cargar y ③ Descarga (más Analizar, SINC y Marcapasos); en el B, ① DEA, ② Analizar y ③ Descarga, con Manual, Cargar y la rueda de energía al lado. |
| Bomba de perfusión (v1.39) | Estación de 4 canales de jeringa: ◀ ▶ eligen el fármaco, ▲ ▼ la dosis, OK confirma; pausa, Stop y «Jeringa» nueva. Pasa la dosis a mL/h con una dilución de referencia (la de la hoja de fármacos del Chuletario cuando está), cuenta los mL puestos y lo que queda, avisa a ≤ 10 min y, si la jeringa se acaba, para la perfusión y pita. Va sincronizada con la lista de Perfusiones. |

Cada ventilador tiene sus alarmas con límites ajustables (botón Auto), silencio, sonido, curvas o bucles P-V y F-V, y los cambios quedan pendientes hasta confirmarlos (se descartan a los 20 s). Tras intubar, el ventilador queda en espera: hay que revisar los datos del paciente y pulsar «Iniciar ventilación».

Diseño propio: las pantallas siguen la lógica de manejo de cada equipo (modos, nombres de los modos, unidades, rangos, teclas, puesta en marcha y alarmas). Desde la v1.39 los equipos están dibujados desde cero con la disposición de teclas y los colores que recuerdan a los reales, pero sin marcas, logotipos ni su software, y en la app llevan nombres genéricos (las claves internas siguen siendo `monnal`, `medumat`, `t1`, `zoll` y `corpuls`). Los modelos reales solo se citan abajo, en «Fuentes de referencia».

## Casos

197 casos más el modo libre, en 16 grupos: VMI en SVA, VMI en HEMS, HEMS e interhospitalario, VMNI, vía aérea, oxigenoterapia e intoxicaciones, pediatría, neonatal, trauma y obstetricia, metabólico y ambiental, shock, cardiología, neurología, arritmias, parada y modo libre. Los casos propios aparecen en «Mis casos». Cada caso arranca a la velocidad que le corresponde (×1 en parada, ×5 en arritmias, ×10 en el resto; al entrar en parada pasa a ×1), que se cambia en el cronómetro grande de arriba (×1, ×2, ×5, ×10, ×20 y pausa; teclas P, + y −) y tiene objetivos que se colorean en tiempo real, eventos programados, una solución posible y un debrief al terminar (tiempo en objetivo, parada, arritmia, vía aérea, eventos, fármacos y peores valores).

## Para no perderse

- **Inicio** (v1.33): la pantalla de entrada y el botón «‹ Inicio» junto al título, que deja el caso en pausa y ofrece «Volver al caso». No sale con los enlaces que ya llevan a algo (`#caso=`, `#revision=`, `#aula=`) ni en la vista del instructor.
- **Guía**: un recorrido de 13 pasos por la pantalla que sale la primera vez que se abre un caso y se repite con el botón «Guía» o «Visita guiada de la pantalla» en el inicio.
- **Siguiente paso**: un recuadro flotante con el problema más urgente y el botón «Dónde se hace», que lleva al mando exacto y lo hace parpadear (abre el grupo de fármacos y, en el móvil, cambia de pestaña). Se pliega con ▾ y desaparece en el modo examen.
- **«Dónde»** junto a cada recomendación de la Lectura.
- **Cronómetro** (v1.39): fijo arriba mientras bajas por la pantalla, con el tiempo del paciente en grande, la pausa y las velocidades. La velocidad acelera todo a la vez: fisiología, fármacos, perfusiones y eventos programados.
- **Acciones con código de colores** (v1.39): cada grupo de acciones y de fármacos lleva el color de su tipo de paciente, el mismo de las tarjetas del Chuletario SVA (vía aérea azul, circulación y cardio rojo, parada negro, sepsis granate, neuro índigo, tóxicos verde, metabólico turquesa, sedación gris, anafilaxia naranja, neonato y parto rosa, perfusiones verde azulado). Los grupos se pliegan y la leyenda lleva a cada uno. Arriba, «Busca una acción o un fármaco»: según escribes quedan solo los botones que coinciden (también por sinónimos y nombres comerciales) y se abren sus grupos; Enter lleva al primero sin pulsarlo y Escape borra.
- **Buscar** (botón o tecla /): se escribe lo que se quiere hacer («calcio», «PEEP», «intubar», «cardioversión», «vía») y con Enter se hace o se va al mando.
- **Biblioteca** (botón junto al selector de caso, o «biblioteca» en Buscar): todos los casos con lo que enseña cada uno, buscador, filtros por grupo, ámbito (terrestre, HEMS, interhospitalario), dificultad, paciente (adulto, pediátrico, obstétrico) y estado (sin hacer, hechos, para repetir con nota < 6), «Caso aleatorio» (prefiere los que no has hecho) y la opción de cargar el caso como variante nueva. Marca cada caso con la mejor nota y el número de intentos de este dispositivo; los intentos de sus variantes cuentan para el original.
- **Nueva variante**: desde la tarjeta del caso genera otro caso a partir del abierto, con otro paciente (talla, peso, peso ideal; con IMC ≥ 35, pulmón de obeso), otra gravedad, a veces sin vía venosa, otra altitud de cabina en HEMS y una complicación añadida con su acción clave; en la parada del adulto cambian además la causa (hiperpotasemia, TEP, neumotórax, hipovolemia, tricíclicos, opiáceos, hipotermia, anafilaxia, hipoxia o cardíaca) y el ritmo. La solución, las acciones clave y el tutorial se adaptan. Cada variante tiene un código, se puede guardar en «Mis casos» y compartir con un enlace que carga exactamente la misma.
- **Guíame en este caso**: un tutorial opcional, solo si uno se pierde. Se activa con el botón de la tarjeta del caso o desde el ayudante (que lo ofrece tras un minuto sin tocar nada). Dice el siguiente paso de ese caso concreto con su porqué, señala el mando y avanza solo cuando el paso está hecho; se puede saltar un paso o salir en cualquier momento. Baja la velocidad a ×5, queda anotado en el informe y en el historial («con tutorial») y no está disponible en el modo examen. Los casos propios tienen un tutorial generado a partir de sus acciones clave y objetivos.

## Docencia

- **Modo examen**: oculta la Lectura, la solución y el color de los objetivos; al terminar da una nota sobre 10 con tiempo en objetivo, acciones clave del caso, parada (fracción de compresión, primera descarga, RCE) y seguridad (desaturación, paradas provocadas, eventos sin resolver).
- **Modo revisión** (v1.28): para que compañeros valoren los casos antes de la versión 2.0. Botón «Revisión» o enlace con el lote (`#revision=A` a `#revision=F`, 12 casos cada uno). Desde la v1.36 hay un lote por revisor, variado y pensado para su perfil: A, las islas y las decisiones médicas; B, HEMS, traslados y coordinación; C, trauma, hemorragia y entornos hostiles; D, paciente crítico y perfusiones; E, pediatría y neonatal; F (v1.38), urgencias y paciente crítico. Entre los seis suman 72 casos distintos. El revisor pone su nombre y perfil, juega cada caso y lo valora de 1 a 5 en fidelidad clínica, fisiología, utilidad docente y dificultad, marca problemas concretos (dosis, objetivos, fisiología, textos, solución, técnica) y escribe comentarios; también desde el debrief («Valorar este caso»). Al terminar exporta un JSON (o copia un resumen en texto). El coordinador importa los JSON en «Coordinación» y ve una tabla consolidada por caso, ordenada por la media más baja, exportable a CSV.
- **Debrief comparado** (v1.27): al terminar un caso, el equipo de referencia (el mismo bot que valida los casos, `src/bot.js`) juega en segundo plano la misma situación —mismo paciente, misma variante y mismos eventos programados— durante el tiempo que has simulado. El debrief enseña las dos notas, lo que más cambia (acciones que faltaron, retrasos y objetivos), tu evolución frente a la suya (SpO₂, TAS y EtCO₂), las acciones clave con su minuto, el tiempo en objetivo y el minuto a minuto de lo que hiciste tú y lo que hizo la referencia.
- **Itinerarios** (v1.26): rutas de casos para residente (32 casos en 6 etapas), enfermería de SVA (31 en 7) y HEMS y traslados interinsulares (23 en 6); la evaluación final repite casos de las etapas anteriores. Cada etapa se supera con un número de casos con nota ≥ 7 (también sus variantes, y solo si se ha simulado al menos el 30 % del caso) y abre la siguiente; la última es una evaluación final en modo examen con variantes nuevas. Progreso y nota por alumno (el nombre de «Alumno»), «Continuar» con el siguiente caso, aviso en el debrief con el siguiente del itinerario e informe imprimible para el portafolio. El instructor ve en la tarjeta de cada alumno su itinerario y su progreso.
- **Vista del instructor** (Instructor 2.0 desde la v1.25): botón «Vista del instructor» (otra ventana del mismo equipo: todas las ventanas del simulador se conectan solas) o, en otros dispositivos, «Abrir aula» en el instructor y cada alumno pulsa «Enlazar instructor» y escribe el código de 5 caracteres o abre el enlace del aula (`#aula=CÓDIGO`); WebRTC con PeerJS, la librería se carga solo al usarlo. El instructor ve a todos los alumnos a la vez (constantes, minuto, objetivos, alertas y parada), elige a uno o manda las órdenes a todos: cargar un caso, la misma variante para todos o una distinta para cada uno, provocar eventos ahora o dentro de 1–10 min, lanzar ya o cancelar los eventos programados del caso, pausar, velocidad, examen, altitud, mensajes y terminar. Del alumno seleccionado ve los valores reales, la Lectura, lo que pasa dentro y la evolución, y recoge los resultados de la clase (exportables a CSV).
- **Debrief** (resumido en la v1.33): arriba, la nota con su valoración, «Lo que has hecho bien» y «Lo que puedes mejorar» (máximo 3 cada una, con qué hacer y, cuando termina, lo que hizo el equipo de referencia) y qué hacer ahora (repetir, otro paciente, siguiente del itinerario, inicio). Plegados: la solución posible y el informe completo con la línea de tiempo (SpO₂, EtCO₂, TAS y FC con fármacos, acciones, eventos y descargas marcados), la comparación con la referencia y las tablas. El PDF sale completo.
- **Historial** de intentos por alumno, guardado en el dispositivo y exportable a CSV.
- **Editor de casos** sin tocar código: paciente, fisiología, ajustes iniciales, eventos, objetivos, acciones clave y textos; guarda en el dispositivo, exporta e importa JSON y genera un enlace que carga el caso al abrirlo.
- **Móvil** con pestañas (Ventilador, Monitor, Acciones, Caso) y aviso de alarma en la pestaña; **vista de proyector** para tablet en horizontal o pantalla grande.

### Añadir o modificar casos

Todos los casos están en [`src/cases.js`](src/cases.js). La cabecera del archivo explica cada campo. Para crear uno nuevo, copia un caso parecido, cambia la clave y los valores, y regenera la página:

```
python3 build.py
```

Eso produce `index.html`, que es lo que publica GitHub Pages. Si editas directamente en la web de GitHub, puedes pedirle a Claude que regenere `index.html` y lo suba. Para un caso suelto no hace falta: el editor de la propia página exporta el JSON, que se puede pegar en `src/cases.js`.

Además de los modos del motor, la interfaz usa modos propios de cada equipo que el motor resuelve con otro: `DEM` y `MAN` (RSI del Medumat), `CPR_M` (CPR del Medumat), `CPV_RCE` (fase RCE del Monnal) y `SIMV_V`, `SIMV_P`, `SIMV_A` (SIMV de volumen, presión o volumen con presión regulada).

## Estructura

| Archivo | Contenido |
|---|---|
| `src/model.js` | Motor fisiológico: pulmón unicompartimental, esfuerzo del paciente, fuga de mascarilla, intercambio de gases con shunt y V/Q, farmacocinética simplificada, hemodinámica, RCP, arritmias y marcapasos. |
| `src/devices.js` | Definición de cada ventilador y monitor: modos, mandos, rangos, teclas, preajustes y nombres de alarma. |
| `src/cases.js` | Casos clínicos. |
| `src/ui.js` | Interfaz: pantallas, mandos, alarmas, acciones, fármacos, lectura y debrief. |
| `src/pwa.js`, `src/sw.js`, `src/manifest.webmanifest` | Instalable y sin conexión: registro del service worker, botón «Instalar app» y aviso de versión nueva; el service worker guarda la página, los iconos y las tipografías. `build.py` genera `sw.js` (con la huella de cada versión) y `manifest.webmanifest` en la raíz. Solo van en la versión publicada, no en el artefacto. |
| `src/logo.png`, `tools/iconos.py` | Logo de SVA Trainer y el script que genera los iconos de `icons/` (`python3 tools/iconos.py`): normales con esquinas redondeadas, «maskable» para Android con el dibujo en la zona segura y el de iOS. Para cambiar el logo, sustituir `src/logo.png` (cuadrado, fondo #08294c), ejecutar el script y `build.py`. |
| `src/drugs.js` | Fármacos y perfusiones con su cálculo de dosis (adulto y por peso), sin DOM: los comparten la interfaz y el validador. |
| `src/solutions.js` | Solución de referencia de cada caso, en pasos (minuto, orden): la usa el validador y servirá para el informe comparado. |
| `tests/validar.js` | Validador de casos: juega cada caso con su solución y sin hacer nada. |
| `src/library.js` | Biblioteca de casos: buscador, filtros, caso aleatorio y marca de hechos. Se inserta en `ui.js` después de `tutor.js`. |
| `src/variants.js` | Generador de variantes: a partir de un caso y una semilla crea otro caso reproducible. Sin DOM, lo usan la interfaz y las pruebas. |
| `src/tutor.js` | Tutorial por caso: guion de pasos de cada caso, comprobación de que cada paso está hecho y tutorial generado para los casos propios. Se inserta después de `guide.js`. |
| `src/guide.js` | Orientación: guía paso a paso, «Dónde», ayudante con el siguiente paso y buscador. Se inserta dentro de `ui.js` después de `teach.js`. |
| `src/teach.js` | Docencia: examen y nota, instructor, línea de tiempo, PDF, historial, editor de casos, móvil y proyector. Se inserta dentro de `ui.js` al generar la página. |
| `src/template.html` | Maquetación y estilos. |
| `build.py` | Une todo en `index.html`. |
| `CNAME` | Dominio propio de GitHub Pages (svatrainer.es). No borrarlo: sin él, Pages vuelve a la dirección de github.io y el dominio queda expuesto. |
| `package.json`, `server.js` | Para Google AI Studio (vista previa y publicación en Cloud Run), sin dependencias: `npm run dev` sirve la raíz en el puerto 3000; `npm run build` copia a `dist/` solo lo que carga la app (`index.html`, `sw.js`, `manifest.webmanifest`, `icons/`); `npm start` sirve `dist/` con `$PORT`. Si la app empieza a cargar otro archivo, añadirlo a `PUBLIC` en `server.js`. No añadir dependencias de npm: sin un `package.json` válido, AI Studio no arranca. |
| `src/crono.js` | Cronómetro (v1.39), sin DOM: velocidades, formato del reloj y textos. |
| `src/colores.js`, `src/acciones.js` | Código de colores y buscador de acciones y fármacos (v1.39): `colores.js` sin DOM (categorías, colores y búsqueda), `acciones.js` lo pinta y filtra dentro de `ui.js`, después de `guide.js`. |
| `src/bomba.js`, `src/bomba_ui.js` | Bomba de perfusión (v1.39): `bomba.js` sin DOM (diluciones, mL/h, volumen y alarmas), `bomba_ui.js` la estación de 4 canales dentro de `ui.js`, después de `acciones.js`. |
| `tests/v2.js` | Pruebas de la renovación de la interfaz (cronómetro, colores, aparatos y bomba); las lanza `tests/run.js` y también se lanzan solas. |
| `src/cuenta.js` | Núcleo de las cuentas de beta tester, idéntico en ECG en Ruta: Firebase Authentication (correo y contraseña) y Firestore por su API REST, sin librerías; ventana de cuenta y panel del administrador. Si cambias uno, copia el otro. |
| `src/home.js` | Pantalla de inicio (v1.33). Se inserta dentro de `ui.js` después de `cuenta_app.js`. |
| `src/debrief.js` | Resumen del debrief sin DOM (v1.33): de los datos del intento a «lo que has hecho bien» y «lo que puedes mejorar». Va con los fármacos y lo prueban las pruebas del motor. |
| `src/cuenta_app.js` | Lo propio del simulador: qué se guarda (intentos, itinerario, revisión, casos propios, revisiones importadas), la fusión entre dispositivos, el detalle para el administrador y «Traer las revisiones a Coordinación». Se inserta dentro de `ui.js` después de `library.js`. |
| `firebase/` | Reglas de Firestore (`firestore.rules`, copia de las publicadas) y prueba contra los emuladores de Firebase (`prueba_emulador.js`). |
| `tests/cuenta_core.js` | Pruebas del núcleo de cuentas sin red (Firestore falso). Las lanza `tests/run.js`. |
| `tests/run.js` | Pruebas del motor (`node tests/run.js`): fisiología de referencia, independencia de la velocidad, parada, los 58 casos y sus variantes. GitHub las ejecuta en cada cambio. |

## Pruebas

Cada versión tiene que pasar 553 pruebas con rangos de referencia: regresión de la mecánica, tiempo de desaturación en apnea (sano preoxigenado 7–9,5 min, con aire 0,6–2 min, obeso 2,3–3,6 min) igual a ×1 que a ×20, PaCO₂ en respiración espontánea (TSV, TEP, opiáceos, EPOC con hiperoxia), SpO₂ del EPOC según FiO₂, EtCO₂ durante la RCP, tiempo de acción del relajante, tasas de RCE según se resuelva o no la causa, frecuencia mandatoria en SIMV, fracción de compresión con 30:2, vía aérea no oxigenable con bolsa y supraglótico, drenaje torácico en altitud, deterioro de la TV con pulso y sobreestimulación; y en la v0.7, hiperpotasemia con y sin calcio, hipoglucemia y su recurrencia, QRS de los tricíclicos con bicarbonato, FV en hipotermia, hemorragia con y sin hemostasia (y el coste del volumen liberal), convulsiones de la eclampsia con magnesio, crup, bronquiolitis con alto flujo, constantes de un lactante sano, nueva parada tras la RCE, parada traumática y compensación respiratoria según Winter.

**Validador de casos** (`node tests/validar.js`, también dentro de las pruebas): un bot juega cada caso con su solución de referencia (`src/solutions.js`) como lo haría un equipo experto (ajusta la FiO₂ y la FR a los objetivos, responde a las complicaciones, sigue el algoritmo de SVA y canaliza vía cuando hace falta) y otra vez sin hacer nada, con la misma nota que el examen. Un caso es válido si con la solución saca ≥ 7 (en la parada: ≥ 80 % de las acciones clave y RCE en ≥ 40 % de las partidas) y sin hacer nada ≤ 5. Además, la solución del original tiene que resolver ≥ 85 % de sus variantes. Con `--detalle` muestra cada objetivo; con `--variantes N`, las variantes que no se resuelven. Ningún caso nuevo entra sin pasar el validador.

## Cambios en la v1.39

Gran actualización de la interfaz.
- **Cronómetro grande** fijo arriba en cada caso: tiempo del paciente en MM:SS (H:MM:SS pasada la hora), pausa y velocidades ×1, ×2 (nueva), ×5, ×10 y ×20, que aceleran la fisiología, los fármacos, la bomba y los eventos. Teclas P (pausa) y + / − (velocidad). El instructor tiene las mismas velocidades.
- **Código de colores y buscador** en Acciones y Fármacos, con los colores de las tarjetas del Chuletario SVA, grupos plegables, leyenda y búsqueda que abre solo los grupos con resultados.
- **Aparatos sin marcas y con aspecto de equipo**: nombres genéricos en toda la app (selectores, rótulos, casos, tutorial, registro y avisos), carcasas propias para el ventilador de turbina táctil (blanco) y el neumático (gris con franja roja y tres mandos negros), y monitor-desfibrilador con teclas físicas numeradas 1-2-3: el A, azul con las teclas debajo; el B, modular con parachoques negro, pantalla clara y bloque de teclas al lado con la rueda de energía. Las teclas no desaparecen al cambiar de modo: se apagan.
- **Bomba de perfusión** nueva, de 4 canales (ver «Equipos»). En el caso del ferry, el evento «se acaba la jeringa de noradrenalina» hace pitar la bomba y «Jeringa» la reanuda.
- 49 pruebas nuevas (553 en total), en `tests/v2.js`.

## Cambios en la v1.38

- Pie de la página: fuera «Código y casos editables en github.com/…», que chocaba con «Todos los derechos reservados». Ahora dice que los casos propios se crean y editan dentro de la app, en «Mis casos».
- Modo revisión: lote F (`#revision=F`), «Variado: urgencias y paciente crítico», para una revisora de enfermería con experiencia en urgencias y UCI: ISR en shock séptico, SDRA con hipercapnia, TEP masivo intubado, shock séptico en un cardiópata, crisis suprarrenal, cetoacidosis en un adulto, tricíclicos, asma casi fatal, FA rápida con hipotensión, código ictus, taponamiento y parada por opiáceos. 12 casos que no estaban en ningún lote: 72 distintos entre los seis.
- 2 pruebas nuevas (504 en total).

## Cambios en la v1.37

- Derechos de autor: «© 2026 David Rodríguez Pérez. Todos los derechos reservados.» y «Herramienta de formación. No destinada al uso asistencial.» al final de la pantalla de inicio y al pie de la página (debajo de todo: no tapa el monitor ni los mandos). Archivo [LICENSE](LICENSE): todos los derechos reservados; las librerías y recursos de terceros se rigen por sus licencias.
- 2 pruebas nuevas (502 en total).

## Cambios en la v1.36

- Modo revisión: un lote por revisor, variado y personalizado, en vez de uno por tema. Cada lote tiene 12 casos: más de la mitad del terreno del revisor y el resto de otros bloques (8–10 grupos por lote). A: las islas y las decisiones médicas; B: HEMS, traslados y coordinación; C: trauma, hemorragia y entornos hostiles; D: paciente crítico y perfusiones; E: pediatría y neonatal. Entre los cinco, 60 casos distintos sin repetir (antes 48 en 4 lotes).
- Itinerarios: los casos de cada uno, sin contar los que se repiten en la evaluación final, son 32 (residente), 31 (enfermería) y 23 (HEMS).
- 1 prueba nueva (500 en total).

## Cambios en la v1.35

- Dominio propio: https://svatrainer.es/ (archivo `CNAME`; la dirección de GitHub Pages redirige). La cuenta (`src/cuenta.js`, idéntico en ECG en Ruta) enlaza a svatrainer.es y ecgenruta.es; la sesión es por dirección, así que se entra una vez en cada app. En Firebase, los dos dominios en «dominios autorizados».
- 1 prueba nueva (499 en total).

## Cambios en la v1.34

- Modo revisión: en el debrief, «Valorar este caso» va justo debajo de la nota (en el móvil se ve sin bajar) y es el botón principal; «Repetir» deja de estar destacado.
- 1 prueba nueva (498 en total).

## Cambios en la v1.33

- Pantalla de inicio: la app ya no abre directamente un caso. Arriba, la cuenta (opcional y por invitación: saluda, dice si el progreso está en la nube y no bloquea a quien no la tiene). Lo principal es seguir: el caso en curso, el itinerario activo con su progreso y el siguiente caso, el último caso (repetir o con otro paciente) o, la primera vez, elegir itinerario (residente, enfermería o HEMS). Después: biblioteca, itinerarios, caso al azar (de los que no has hecho), ventilador libre, práctica o examen, tu progreso (casos hechos, nota media, para repetir con nota < 6, dónde se guarda) y lo demás (visita guiada, mis casos, historial, instructor, revisión, instalar).
  - Botón «‹ Inicio» junto al título: pausa el caso y ofrece «Volver al caso». Cargar cualquier caso, desde donde sea, cierra el inicio.
  - La visita de 13 pasos sale al abrir el primer caso, no sobre el inicio. No sale el inicio con `#caso=`, `#revision=` ni `#aula=`, ni en la vista del instructor.
- Debrief resumido: la nota con su valoración (excelente, bien, mejorable, hay que repasarlo), la nota del equipo de referencia y las partes de la nota; «Lo que has hecho bien» y «Lo que puedes mejorar» (máximo 3, por orden: seguridad, acciones clave que faltaron, calidad de la RCP, objetivos fuera de rango diciendo si por encima o por debajo y qué hacer, y retrasos frente a la referencia); y qué hacer ahora. La solución y el informe completo, plegados. Botones: repetir, otro paciente (variante), inicio; «Seguir simulando» y «Exportar PDF» en pequeño.
  - El tiempo en objetivo registra también el tiempo por encima y por debajo del rango (`track.t[k].hi` y `.lo`).
  - Sin duplicados: una sola tabla de tiempo en objetivo (la comparada, con ↑/↓) y los consejos de la comparación pasan al resumen.
- 16 pruebas nuevas (497 en total).

## Cambios en la v1.32

- Cuentas de beta tester, opcionales y solo por invitación. Es la misma cuenta que en ECG en Ruta y, en GitHub Pages, la sesión sirve para las dos. Botón «Cuenta» en la barra: crear cuenta con el correo invitado, verificarlo, entrar, recuperar la contraseña, cambiar el nombre y borrar la cuenta con sus datos.
  - Se guardan en la nube los intentos (y con ellos el historial y los itinerarios), el itinerario elegido, la valoración de revisión, los casos propios y las revisiones importadas en «Coordinación». Se sincroniza al terminar cada caso, al volver la cobertura y al salir de la app.
  - Fusión entre dispositivos: los intentos se unen sin repetir («Borrar historial» deja una marca y no vuelven), las valoraciones se unen por caso, los casos propios se unen respetando los borrados y lo demás guarda el cambio más reciente. Las escrituras llevan condición de versión: si dos dispositivos guardan a la vez, se repite y no se pierde nada.
  - Con la cuenta iniciada, el alumno es el nombre de la cuenta. Al enlazar un dispositivo se suman los intentos sin nombre o con el nombre que había escrito; los de otros alumnos se quedan solo en el dispositivo.
- Administración (David, o quien tenga rol de administrador): invitar por correo (sale el mensaje listo para WhatsApp), retirar invitaciones, ver a cada tester con su resumen de las dos apps y su detalle (itinerarios, últimos intentos, revisión), descargar todo en JSON y «Traer las revisiones a Coordinación», que sustituye a ir importando los JSON uno a uno.
- Firebase: proyecto `apps-docentes-sva`, plan gratuito, Firestore en Madrid. Reglas en `firebase/firestore.rules`: solo los correos invitados y verificados, cada uno sus datos, y el administrador lo lee todo.
- 10 pruebas nuevas (481 en total), más 28 contra los emuladores de Firebase (`firebase/prueba_emulador.js`) y 20 de extremo a extremo en el navegador.

## Cambios en la v1.31

- Itinerarios: el primer caso (PCR en FV) no se daba por hecho si se conseguía la RCE en pocos minutos. Un intento seguía sin contar si duraba menos de 5 min de tiempo clínico, y en la parada el reloj va a ×1. Ahora una parada que termina con RCE y con todas las acciones clave indicadas hechas cuenta aunque sea corta (campo `full` del intento, `SIM_PATHCOUNTS`). El resto de casos mantienen el mínimo de tiempo.
- Acciones clave condicionadas (`'vf3'`, `SIM_CHKON`): adrenalina, antiarrítmico y cambio de vector solo se exigen si la FV/TVSP persiste tras la 3.ª descarga (ERC 2025). Con RCE antes, salen como «no indicada» y no restan. Se aplica a PCR en FV, FV en un niño y FV refractaria, en la nota del alumno, en la del bot de referencia, en el validador y en el debrief comparado. Antes, el bot perdía esas acciones en 28 de cada 40 partidas de PCR en FV.
- «Terminar caso» antes de que el intento cuente para el itinerario activo: el primer toque avisa de qué falta («consigue la RCE… o sigue hasta el min 5») y el segundo, en 6 s, termina.
- Debrief del itinerario: si el intento no cuenta, lo dice en un recuadro ámbar con el motivo, y el botón pasa a «Repetir: …» en vez de «Siguiente del itinerario: …» con el mismo caso.
- 8 pruebas nuevas (471 en total).

## Cambios en la v1.28

- Fase 4, sesión 25 (revisión externa): modo revisión con 4 lotes de 12 casos (48 casos que cubren 15 grupos), rúbrica de 4 criterios de 1 a 5, marcas de problema por tipo y comentarios; exportación en JSON o texto e importación del coordinador con tabla consolidada y CSV. Los nombres de los archivos exportados quedan sin tildes ni espacios.
- Barrido de los 197 casos en el navegador (cargar, simular, terminar y debrief comparado): ningún error de JavaScript, todos tienen tutorial y comparación. Se corrigen 16 anclas de tutorial que no señalaban su mando (temperatura, calor activo, hemoderivados, compresor mecánico, recolocar la mascarilla, ECG de 12 derivaciones, presión inspiratoria).
- Primera visita con el enlace de revisión: la visita guiada espera a que se abra el primer caso y la indicación va dentro de la ventana; antes la visita y el aviso tapaban el nombre, sobre todo en el móvil. Flujo completo probado en iPhone y Android (sin desbordes, botones de 44 px, descarga del JSON).
- 4 pruebas nuevas (462 en total).

## Cambios en la v1.27

- Fase 4, sesión 24 (debrief comparado): tu actuación frente a la de referencia, minuto a minuto. El bot del validador pasa a `src/bot.js` y lo usan a la vez las pruebas y la página, de modo que la referencia del debrief es exactamente la solución validada.
- En el debrief: las dos notas, lo que más cambia, la gráfica superpuesta (tú en línea continua, la referencia discontinua), acciones clave con su minuto, tiempo en objetivo y el registro minuto a minuto de los dos.
- Funciona con los casos y sus variantes; los casos propios y el modo libre no tienen referencia.
- 4 pruebas nuevas (458 en total); la validación completa no cambia con la reorganización (197 de 197 casos y 2283 de 2364 variantes).

## Cambios en la v1.26

- Fase 4, sesión 23 (itinerarios): botón «Itinerarios» junto a la Biblioteca con tres rutas (residente, enfermería de SVA y HEMS), etapas que se desbloquean al superar la anterior, evaluación final en modo examen con variantes nuevas, progreso y nota por alumno, «Continuar», bloque en el debrief con el siguiente caso del itinerario e informe imprimible.
- Un intento terminado antes del 30 % de la duración del caso (máximo 5 min de caso) no cuenta para el itinerario: terminar al empezar ya no sirve para sumar.
- En el móvil, el selector de caso ocupa toda la fila y la Biblioteca y los Itinerarios van debajo.
- 7 pruebas nuevas (454 en total).

## Cambios en la v1.25

- Fase 4, sesión 22 (Instructor 2.0): varios alumnos a la vez. Cada alumno se identifica y el instructor ve a todos en tarjetas (constantes, minuto, objetivos, alertas, parada) y manda las órdenes al seleccionado o a todos.
- Aula para otros dispositivos: el instructor pulsa «Abrir aula» y los alumnos se unen con el código o con el enlace del aula; se mantiene la conexión antigua (el alumno da su código).
- Desde el instructor: la misma variante para todos o una distinta para cada uno; eventos ahora o programados a 1–10 min del caso; lista de eventos programados del alumno con «Ya» y «Cancelar los pendientes»; resultados de la clase con exportación a CSV.
- En el móvil, la vista del instructor ya no muestra la barra de pestañas del alumno.
- 4 pruebas nuevas (447 en total) y comprobación en el navegador con dos alumnos en la misma máquina y con dos alumnos en otros navegadores por WebRTC.

## Cambios en la v1.24

- Fase 3, sesión 21 (HEMS e interhospitalario): grupo nuevo con diez traslados desde La Gomera, El Hierro y La Palma, con tutorial, solución y validados: ictus tras la trombólisis camino de la trombectomía, varices sangrantes que hay que intubar antes de volar, séptica intubada en el ferry a la que se le acaba la noradrenalina, BAV completo con marcapasos transcutáneo que pierde la captura en vuelo, TCE intubado con el balón inflado con aire, SDRA en altitud, politrauma con hipotermia en un vuelo largo, sepsis meningocócica pediátrica, lactante con bronquiolitis que fracasa en alto flujo y drenaje torácico pinzado al subir al helicóptero.
- Motor: presión del balón del tubo con la altitud (se duplica a 1.500 m y fuga al bajar; manómetro, botón nuevo), transformación hemorrágica tras la trombólisis con TAS > 180 o antitrombóticos, terlipresina (fármaco nuevo) en la hemorragia por varices y encefalopatía hepática, hematemesis masiva que broncoaspira si la vía aérea no está protegida, noradrenalina ya en perfusión al recibir al paciente y jeringa que se acaba, pérdida de captura del marcapasos por la vibración, drenaje con fuga aérea pinzado que rehace el neumotórax a tensión (despinzar, botón nuevo) y púrpura fulminante. Corregido: con captura, el marcapasos a demanda ya no se inhibe solo (la frecuencia intrínseca se calcula siempre).
- Lectura: balón a tensión o flácido, drenaje pinzado, pérdida de captura, hemorragia por varices, ictus tras trombólisis y perfusión de noradrenalina parada.
- 18 pruebas nuevas (443 en total).

## Cambios en la v1.23

- Fase 3, sesión 20 (vía aérea): once casos nuevos en «Vía aérea», con tutorial, solución y validados: ISR en el TCE grave, intubación de una asmática agotada, vía aérea difícil en una gestante a término tras una eclampsia, angioedema por IECA, laringectomizado con la cánula obstruida, ISR pediátrica en el estatus, intubación con collarín cervical, laringoespasmo durante una sedación con ketamina, plan B con supraglótico tras dos intentos fallidos, ISR en el shock hemorrágico con TCE y secuencia retrasada con ketamina.
- Motor: laringoespasmo (cede con presión positiva, Larson, propofol o relajante), traqueostomía y laringectomía (la boca no comunica con la tráquea; cánula interna y cambio de cánula, botones nuevos), collarín cerrado que duplica el fracaso de la laringoscopia (estabilización manual en línea, botón nuevo), gestante que desatura antes (menos capacidad residual), la ketamina disociativa deja tolerar la mascarilla, el validador limita los intentos de intubación y una inspiración lentísima a través de una obstrucción casi completa ya no cuenta como una respiración normal (la ventilación cae igual a cualquier velocidad).
- Lectura: cánula obstruida o permeable, laringoespasmo, collarín cerrado o abierto con estabilización manual y angioedema sin habones en el paciente con IECA.
- 14 pruebas nuevas (425 en total).

## Cambios en la v1.22

- Fase 3, sesión 19 (neurología): once casos nuevos en «Neurología», con tutorial, solución y validados: ictus del despertar, ictus basilar, hipoglucemia que imita un ictus, hemorragia subaracnoidea, meningitis bacteriana con petequias, Guillain-Barré con fallo respiratorio, glioblastoma con hipertensión intracraneal, disreflexia autonómica en un tetrapléjico, encefalopatía hipertensiva, síndrome neuroléptico maligno y hematoma subdural en un anciano anticoagulado.
- Motor: ictus vertebrobasilar (más Glasgow perdido y disfagia), hemorragia subaracnoidea con resangrado según la TA, imitador de ictus por hipoglucemia, Glasgow bajo en la meningitis, debilidad que progresa con succinilcolina que dispara el potasio en la denervación, disreflexia autonómica que cede al cambiar la sonda vesical (botón nuevo), convulsiones por encefalopatía hipertensiva, dexametasona IV (fármaco nuevo) y las marcas de cada caso ya no se comparten entre partidas.
- Lectura: ictus del despertar (código ictus hasta 24 h), basilar con bajo nivel de conciencia, déficit focal con hipoglucemia, TA en la HSA, meningitis, Guillain-Barré, disreflexia, encefalopatía hipertensiva, neuroléptico maligno y TCE en el anticoagulado.
- 13 pruebas nuevas (411 en total).

## Cambios en la v1.21

- Fase 3, sesión 18 (pediatría y obstetricia): once casos nuevos, con tutorial, solución y validados. En «Pediatría»: convulsión febril prolongada, TSV del lactante, metadona en un niño de 2 años, atragantamiento con un fruto seco, ventilación de un lactante de 5 kg y crisis hipoxémica de Fallot. En «Neonatal»: distocia de hombros en un parto en casa. En «Trauma y obstetricia»: preeclampsia grave, embarazo ectópico roto, miocardiopatía periparto y embolia de líquido amniótico.
- Motor: obstrucción de la vía aérea por cuerpo extraño (golpes y compresiones, pinzas de Magill y expulsión con las compresiones de la RCP; botones nuevos), crisis hipoxémica de la tetralogía de Fallot (shunt que sube con el llanto y baja con las rodillas al pecho, la sedación, el volumen y el vasopresor; botón nuevo), distocia de hombros (el feto se asfixia hasta que nace; McRoberts, presión suprapúbica y brazo posterior), TSV del lactante a ≈ 270 lpm, la energía de la cardioversión cuenta por kilo en el niño, riesgo de eclampsia graduable y ecografía con líquido libre en el sangrado abdominal.
- Lectura: obstrucción por cuerpo extraño, crisis de Fallot, distocia de hombros, ectópico roto, miocardiopatía periparto y embolia de líquido amniótico.
- Variantes: el peso del niño y el peso fetal estimado cambian en cada variante. 14 pruebas nuevas (398 en total).

## Cambios en la v1.20

- Fase 3, sesión 17 (intoxicaciones y metabólico): once casos nuevos, con tutorial, solución y validados. En «Oxigenoterapia e intoxicaciones»: coma por benzodiacepinas con tricíclicos (sin flumazenilo), cianuro en un taller de galvanizado, síndrome anticolinérgico por estramonio, salicilatos, coma «etílico» con hipoglucemia e hipotermia, e ingesta de cáustico. En «Metabólico y ambiental»: estado hiperosmolar, crisis suprarrenal, larga permanencia en el suelo (hiperpotasemia, rabdomiólisis e hipotermia), cetoacidosis del adulto y tormenta tiroidea con FA rápida.
- Motor: benzodiacepinas (Glasgow y respiración) y flumazenilo (fármaco nuevo) que convulsiona si hay tricíclicos o consumo crónico; alcohol; salicilatos con acidosis que avanza si no se alcaliniza; crisis suprarrenal en la que las catecolaminas no responden sin hidrocortisona (fármaco nuevo); tormenta tiroidea (betabloqueante e hidrocortisona; el labetalol frena también la FA); diuresis osmótica; el cianuro y la osmolaridad bajan el Glasgow.
- Lectura y exploración: coma por benzodiacepinas, «el alcohol no lo explica todo», salicilatos, estado hiperosmolar, crisis suprarrenal, tormenta tiroidea, síndrome anticolinérgico y edema de vía aérea por cáustico.
- 15 pruebas nuevas (384 en total).

## Cambios en la v1.19

- Fase 3, sesión 16 (arritmias y cardiología): once casos nuevos, con tutorial, solución y validados. En «Arritmias»: flutter 2:1 a 150, FA preexcitada (WPW), taquicardia sinusal compensadora en una hemorragia digestiva, QT largo con torsades por metadona y ciprofloxacino, y fallo de captura del marcapasos. En «Cardiología»: SCASEST de muy alto riesgo, SCACEST en El Hierro con la fibrinólisis contraindicada, fibrinólisis fallida con ICP de rescate, shock cardiogénico, disección aórtica e IAM inferior con BAV completo nodal.
- Motor: FA preexcitada (la adenosina puede degenerarla en FV; revierte con cardioversión sincronizada), torsades autolimitadas en el QT largo (el magnesio y subir la FC las previenen; pueden acabar en FV), BAV nodal con escape estrecho que responde a la atropina, espículas de marcapasos sin captura, SCASEST de muy alto riesgo, contraindicación de la fibrinólisis (hemorragia intracraneal si se da) y fibrinólisis fallida (la reperfusión adecuada es activar la ICP), y disección aórtica tipo A que progresa a derrame pericárdico con la TA, la FC y los antitrombóticos.
- Monitor y Lectura: trazados de FA preexcitada, torsade de pointes, BAV con escape estrecho y fallo de captura; avisos de FA preexcitada, QT largo, torsade, fallo de captura, BAV nodal, SCASEST, fibrinólisis contraindicada o fallida, hemorragia intracraneal y disección (con o sin antitrombóticos).
- 12 pruebas nuevas (369 en total).

## Cambios en la v1.18

- Fase 3, sesión 15 (VMI terrestre): once casos nuevos en «VMI · SVA», con tutorial, solución y validados: DOPE en un traslado (fuga del balón, tapón de moco e intubación selectiva), neumotórax a tensión en un SDRA ventilado con Vt por peso real, anafilaxia en el paciente intubado, obesidad mórbida con Vt por peso ideal y PEEP alta, hipercapnia permisiva en el SDRA (subir la FR, no el Vt), EAP intubado, TEP masivo intubado (la EtCO₂ engaña), coma por monóxido de carbono con FiO₂ 100 %, EPOC con alcalosis posthipercápnica, eclampsia intubada a las 34 semanas (EtCO₂ 30–35) y estatus epiléptico bajo el relajante.
- Motor: ajustes del fenotipo propios de cada caso; objetivo nuevo de pH; la exploración del estatus relajado muestra midriasis, taquicardia e hipertensión en lugar de convulsiones, y la anafilaxia en el intubado se describe sin «voz ronca».
- Lectura: alcalosis posthipercápnica, acidosis respiratoria en el intubado (hipercapnia permisiva) y EtCO₂ alta para una gestante; la gestante en decúbito supino avisa aunque no esté hipotensa.
- 21 pruebas nuevas (357 en total).

## Cambios en la v1.17

- Fase 3, sesión 14 (trauma): diez casos nuevos en «Trauma y obstetricia», con tutorial, solución y validados: amputación con hemorragia masiva (<C>ABCDE), lesión medular C4 con shock neurogénico y fallo respiratorio, hematoma epidural tras un intervalo lúcido, herida torácica soplante, síndrome de aplastamiento, electrocución de alta tensión con FV tardía, traumatismo en una gestante de 32 semanas, puñalada abdominal con el cuchillo clavado, fractura de fémur con hipotermia en un barranco de La Gomera y shock oculto en un anciano betabloqueado y anticoagulado.
- Motor: neumotórax abierto que crece con cada inspiración y parche torácico valvulado (botón nuevo) por el que sale el aire; liberación del miembro aplastado con potasio, ácido e hipovolemia, atenuados por el volumen previo; férula de tracción en el fémur (menos dolor y menos sangrado); compresión de la cava por el útero gestante también fuera de la parada; la herniación cerebral deprime el centro respiratorio (antes solo bajaba el Glasgow); FV presenciada y desfibrilada en menos de 2 minutos con más probabilidad de RCE.
- Lectura: neumotórax abierto, miembro atrapado antes de la liberación, gestante en decúbito supino y shock con la FC frenada por betabloqueantes. Los textos de la hemorragia externa ya no dan por hecho que la herida está en el muslo.
- 13 pruebas nuevas (336 en total).

## Cambios en la v1.16

- Fase 3, sesión 13 (disnea y VMNI): diez casos nuevos en «VMNI», con tutorial, solución y validados: obesidad-hipoventilación con demasiado O₂, asma casi fatal en una adulta, neumotórax espontáneo (no es para VMNI), EAP que no tolera la mascarilla, edema pulmonar de altura en el Teide, inhalación de cloro en una piscina, VMNI en el helicóptero, ELA sin su ventilador domiciliario (voluntades anticipadas), edema pulmonar por presión negativa e hiperventilación con SpO₂ normal.
- Motor: retenedor crónico de CO₂ en cualquier fenotipo; neumotórax simple que crece sin O₂ alto y pasa a tensión con la presión positiva; edema de altura que empeora arriba y mejora al bajar, con O₂, CPAP y nifedipino (fármaco nuevo); intolerancia a la mascarilla que la desplaza; crisis de ansiedad con hiperventilación que cede al tranquilizar (botón nuevo); edema pulmonar lesional como evento.
- Lectura: neumotórax sin drenar con presión positiva, edema de altura (y furosemida), hiperventilación (descartar lo orgánico; VMNI sin indicación), intolerancia a la mascarilla y exposición a cloro.
- Variantes: sin convertir en obeso al paciente cuya constitución es parte de la historia. 11 pruebas nuevas (323 en total).

## Cambios en la v1.15

- Fase 3, sesión 12 (parada): diez casos nuevos en «Parada», con tutorial, solución y validados: FV monitorizada con tres descargas seguidas, sobredosis de opiáceos (apnea tras la RCE), anafilaxia, hiperpotasemia en diálisis, hipotermia grave (Las Cañadas del Teide), taponamiento por arma blanca, gestante de 34 semanas, tricíclicos, hemorragia digestiva y torsade de pointes.
- Motor: descargas seguidas sin RCP entre ellas (acción clave «stacked»); gestante con compresión aortocava que hunde la probabilidad de RCE si no se desplaza el útero (botón nuevo); torsade de pointes que recurre sin magnesio; exploración en la parada con pistas de la causa (pupilas puntiformes, habones, herida y yugulares, útero).
- Lectura de la parada por causa: FV monitorizada, gestante, torsade, hiperpotasemia, tricíclicos, anafilaxia, hipovolemia y taponamiento; tras la RCE, apnea por opiáceos y torsade sin magnesio.
- Casos de parada sin RCE esperable en el traslado (hipotermia < 30 °C): la nota valora llegar con RCP de calidad, también en sus variantes.
- Las variantes de parada que cambian de causa ya no arrastran la fisiopatología del caso original (gestación, torsade, anafilaxia, taponamiento…). Correcciones: el aviso de QRS ancho por cocaína salía con cualquier QRS ancho. 8 pruebas nuevas (312 en total).

## Cambios en la v1.14

- Parada pediátrica: botón de 5 ventilaciones de rescate (visible en la parada del niño) que oxigena antes de comprimir; en la parada hipóxica pediátrica, hacerlas pronto casi duplica la probabilidad de RCE por análisis. Lectura: parada hipóxica (rescate primero) y 30:2 en un niño (pasa a 15:2). Exploración del ahogado: agua y espuma en la boca.
- TCE con lesión secundaria: el Glasgow empeora con la hipotensión (TAS < 90), la hipoxia y el frío. Lectura del shock hemorrágico con TCE (sangre o cristaloide 10 mL/kg hasta TAS ≥ 90, sin hipotensión permisiva) y de la hipotermia en el traumatizado; el aviso de hipotensión permisiva ya no sale si hay TCE.
- Dos casos nuevos en «Pediatría»: parada por ahogamiento en piscina en una niña de 3 años y niño atropellado con shock hemorrágico y TCE; con tutorial, solución y validados. 9 pruebas nuevas (304 en total).

## Cambios en la v1.13

- Asma pediátrica en el motor: hambre de aire, taquicardia y unidades de baja V/Q que responden al O₂; el niño con broncoespasmo grave se agota (sube la PaCO₂, tórax silente y parada si no se trata), y se recupera cuando los broncodilatadores, el corticoide y el magnesio bajan el broncoespasmo.
- Neumonía: consolidación con unidades de baja V/Q (mejora con O₂, poco con PEEP) y menos distensibilidad; crepitantes y soplo tubárico en la exploración.
- Shock pediátrico: el niño compensa con más taquicardia (escalada por peso) y la TA cae tarde. Lectura pediátrica del shock séptico (bolos de 10 mL/kg reevaluando, intraósea, antibiótico, glucemia y adrenalina si es refractario a volumen), del hipovolémico y de la sobrecarga (crepitantes e hígado que crece). Perfusión nueva de adrenalina en mcg/kg/min para el niño.
- Edema cerebral de la cetoacidosis pediátrica: aparece en el traslado y es más grave con más de 20 mL/kg, bicarbonato o bolo de insulina; manitol o salino hipertónico 3 % lo hacen retroceder. Su presión intracraneal parte de la pCO₂ que traía (normoventilarla tras intubar la sube). Lectura: rehidratación prudente, sin bicarbonato ni bolo de insulina, insulina en perfusión 1–2 h después, y Cushing.
- Dosis pediátricas nuevas: sulfato de magnesio 50 mg/kg (máx. 2 g), metilprednisolona 2 mg/kg, salino hipertónico 3 % 5 mL/kg y salbutamol según el peso. Nuevo objetivo de Glasgow y acciones clave «sin» (sin bicarbonato, sin bolo de insulina).
- Cuatro casos nuevos en «Pediatría»: crisis asmática grave, neumonía con shock séptico, lactante deshidratado en shock y cetoacidosis con edema cerebral; con tutorial, solución y validados. 23 pruebas nuevas (295 en total).

## Cambios en la v1.12

- Prematuro en el motor (ERC 2021): edad gestacional, pulmón sin surfactante que se colapsa en cada espiración si no hay PEEP (más cuanto más inmaduro), agotamiento con apnea si respira solo con el pulmón colapsado, TA más baja y presiones de 25 cmH₂O en las insuflaciones del < 32 semanas.
- Pieza en T completa en «Reanimación neonatal»: CPAP con mascarilla, PEEP de 4 a 8 cmH₂O y presión inspiratoria de 20, 25 o 30 cmH₂O. Sin CPAP ni ventilación, el oxígeno en flujo libre llega a medias.
- Termorregulación del recién nacido: el < 32 semanas pierde calor por evaporación aunque se le seque; bolsa de plástico sin secar, gorro y calor radiante, e incubadora de transporte en el traslado. La hipotermia y la hipoglucemia mantenidas lo deprimen.
- Hipoglucemia neonatal: G10 % 2 mL/kg (200 mg/kg; la glucosa al 50 % no se usa) y perfusión nueva de G10 % por peso (mL/kg/h, con mg/kg/min); en ≤ 10 kg sustituye a la de mL/h.
- Neumotórax a tensión en el recién nacido: desaturación, shock obstructivo y bradicardia; exploración con asimetría y transiluminación; punción en el 2.º espacio intercostal.
- Lectura neonatal ampliada: bolsa de plástico, dificultad respiratoria del prematuro (CPAP), FiO₂ inicial 30 % en < 28 semanas, más PEEP antes que más oxígeno, presión alta para un prematuro, hiperoxia (objetivo 90–95 %), glucemia, hipoglucemia y perfusión, incubadora, hipo e hipertermia y neumotórax.
- Dos casos nuevos en «Neonatal»: prematuro de 27 semanas nacido en el domicilio y traslado interhospitalario de un prematuro de 32 semanas en CPAP con neumotórax en vuelo; con tutorial, solución y validados. Sus variantes cambian la edad gestacional y el peso.
- Correcciones: el umbral de volumen de cada respiración era fijo (30 mL) y descartaba las del recién nacido pequeño; ahora es proporcional al peso. Y el ritmo se etiquetaba como taquicardia sinusal con cualquier FC > 100 en el niño; ahora usa la normalidad de su edad (180 en el recién nacido). 22 pruebas nuevas (272 en total).

## Cambios en la v1.11

- Pediatría por edad en el motor (APLS/ERC 2021): edad del caso (o estimada por el peso), constantes normales por edad (FC, FR y TAS mínima = 70 + 2 × edad), peso estimado por edad, triángulo de evaluación pediátrica en la exploración (apariencia, respiración y circulación, con la impresión: estable, dificultad o fallo respiratorio, shock compensado o descompensado, disfunción neurológica o fallo cardiorrespiratorio) y Glasgow pediátrica por debajo de 2 años.
- Cinta pediátrica en Acciones para cualquier caso pediátrico o neonatal: edad y peso, normalidad, tubo (con y sin balón) y profundidad, i-gel, pala, sonda de aspiración, Vt y FR, julios, adrenalina, líquidos y glucosa.
- Lectura pediátrica por edad: taquipnea, hipotensión con la TAS mínima de la edad, bradicardia con mala perfusión como parada inminente, FR del respirador fuera de la de su edad y Vt pequeño en el Medumat (que ajusta de 50 en 50 mL).
- Caso nuevo en «Pediatría»: TCE grave en un niño de 6 años conectado con ajustes de adulto, con tutorial, solución y validado. El validador canaliza vía cuando la pide una acción clave. 17 pruebas nuevas (250 en total).
- Revisión clínica: sin válvula a demanda en la descompresiva (el máximo es la mascarilla con reservorio) y golpe de calor solo con enfriamiento por evaporación y hielo.

## Cambios en la v1.10

- Ambiental de Canarias en el motor: ahogamiento con agua en el alveolo, sin surfactante y muy reclutable con PEEP; enfermedad descompresiva con carga de burbujas que el O₂ al 100 % y el volumen reducen y que la altitud de cabina expande (Boyle), con afectación medular y pulmonar; golpe de calor con hipertermia que sigue subiendo, vasodilatación, deshidratación, lactato, convulsiones y parada por encima de 42 °C, y enfriamiento activo de ≈ 0,15 °C/min.
- Objetivo nuevo de altitud de cabina (el deslizador equivale a pedirle cota al piloto). Lectura de hipertermia y enfriamiento para cualquier caso, enfermedad descompresiva y ahogamiento.
- 3 casos nuevos en «Metabólico y ambiental» (surfista ahogado en El Médano con VMNI, buceador de La Restinga trasladado en helicóptero y golpe de calor en la maratón de Santa Cruz), con tutorial, solución y validados.
- Revisión de «Incendio»: la solución preoxigena más y sube la PEEP tras intubar, y el validador espera a tener vía antes de la inducción; resuelve 11 de 12 variantes (antes 2 de 6). 11 pruebas nuevas (233 en total).

## Cambios en la v1.9

- Reanimación neonatal en el motor (ERC 2021): pulmón lleno de líquido que se airea con las 5 insuflaciones de 2–3 s a 30 cmH₂O (y más despacio con la ventilación a 30/min), circulación de transición que deja la SpO₂ baja los primeros minutos, FC que sigue a la oxigenación y a la reserva del miocardio, apnea que cede cuando el niño se oxigena, vía aérea que no deja entrar las insuflaciones hasta corregir la posición, el sellado y las secreciones, compresiones 3:1 y adrenalina de 20 mcg/kg, necesaria con el miocardio muy deprimido. Pérdida de calor del recién nacido mojado. Exploración con color, tono, respiración, FC por auscultación y Apgar estimado; Lectura propia con el algoritmo neonatal y los objetivos de SpO₂ preductal por minuto.
- Controles nuevos (solo en los casos neonatales): 5 insuflaciones, posición neutra y sellado, aspirar boca y nariz, compresiones 3:1, catéter venoso umbilical y FiO₂ de la pieza en T. La adrenalina se dosifica a 20 mcg/kg en el recién nacido.
- Grupo nuevo «Neonatal» con 2 casos (recién nacido que no respira y reanimación completa con meconio, compresiones y adrenalina), con tutorial, solución y validados; en sus variantes cambia la profundidad de la asfixia o aparecen secreciones.
- Revisión clínica de sesiones anteriores: el caso «Incendio» suma un gran quemado (cristaloide en bomba), el hematoma cerebral crece más despacio y el midazolam de la crisis pasa a 0,2 mg/kg (máx. 10 mg), como el levetiracetam (60 mg/kg, máx. 4.500 mg) y el valproato (40 mg/kg, máx. 3.000 mg) de las guías pediátricas. 15 pruebas nuevas (222 en total).

## Cambios en la v1.8

- Betabloqueantes y calcioantagonistas en el motor: bradicardia sin taquicardia refleja e hipotensión que responden poco a la atropina y a los vasopresores; el glucagón rinde más en el betabloqueante y el calcio en el calcioantagonista; la insulina a dosis altas, en los dos, tarda 15–30 min y baja la glucemia y el potasio. Fármacos nuevos: glucagón IV y en perfusión, insulina a dosis altas en bolo y perfusión y emulsión lipídica.
- Organofosforados: síndrome muscarínico (broncorrea, bradicardia, miosis) y nicotínico (fasciculaciones, debilidad), absorción que sigue hasta descontaminar (acción nueva «Descontaminar»), atropina en dosis dobles (2, 4, 8, 16 mg y perfusión) hasta atropinizar, pralidoxima y bloqueo prolongado si se usa succinilcolina.
- Cocaína: taquicardia, HTA, hipertermia progresiva, agitación, convulsiones, QRS algo ancho e isquemia en el ECG; las benzodiacepinas frenan el cuadro; acción nueva «Enfriamiento activo».
- Cetoacidosis: acidemia grave que hunde la TA y puede parar el corazón si el intubado no mantiene su compensación respiratoria; tampón agudo proporcional al bicarbonato que queda; insulina en perfusión (0,1 UI/kg/h) que baja la glucemia y el potasio. Objetivos nuevos de FC y K⁺.
- Revisión clínica: la pralidoxima sale del maletín (el SUC no la lleva; queda como pre-aviso al hospital) y el caso de organofosforados pide mantener la perfusión de atropina.
- 5 casos nuevos: calcioantagonistas, betabloqueantes, organofosforados y cocaína en «Oxigenoterapia e intoxicaciones», y cetoacidosis intubada trasladada desde El Hierro en «Metabólico y ambiental», con tutorial, solución y validados. 28 pruebas nuevas (207 en total).

## Cambios en la v1.7

- Estatus epiléptico en el motor: crisis mantenida con hipoxemia, taquicardia, HTA, hipertermia y lactato; las benzodiacepinas funcionan peor cuanto más dura; segunda línea (levetiracetam y valproato, nuevos, con dosis máximas y pediátricas); en el refractario solo la anestesia (propofol, midazolam a dosis altas o ketamina) la controla, y vuelve al bajar la dosis. El relajante quita los movimientos, no la crisis. Midazolam para la crisis (0,15 mg/kg, máx. 10 mg, IM o IV).
- Ictus: isquémico con escala RACE, hora de inicio y penumbra que empeora si la TA cae más de un 20 %, con hipotensión, hipoxia o disglucemia; hemorrágico con hematoma que crece con la TAS alta, GCS que cae, vómito y broncoaspiración sin vía aérea protegida. Acción nueva «Activar código ictus».
- Sodio: natremia en la gasometría, hiponatremia aguda con confusión, convulsiones y edema pulmonar no cardiogénico; salino hipertónico 3 % (nuevo) y 7,5 % y cristaloides que cambian el sodio según el agua corporal (fórmula de Adrogué, peso ajustado en el obeso). Objetivos nuevos: «Sin convulsión», Na⁺ y «Subida de Na⁺». Lectura y resumen final adaptados.
- Grupo nuevo «Neurología» con 3 casos (estatus refractario, código ictus por oclusión de gran vaso y hemorragia cerebral trasladada en helicóptero a neurocirugía) y un caso de hiponatremia tras la Transvulcania en «Metabólico y ambiental», con tutorial, solución y validados. En las variantes, el paciente obeso conserva la TA y la FC del planteamiento. 25 pruebas nuevas (179 en total).

## Cambios en la v1.6

- Trauma torácico en el motor: hemotórax que se llena con el sangrado intratorácico (matidez, murmullo abolido y yugulares planas; shunt y menos distensibilidad), drenaje que evacua la sangre y anota el volumen (≥ 1.500 mL o > 200 mL/h: criterio de toracotomía) y por el que sigue saliendo el sangrado activo; volet costal con respiración paradójica, contusión que da shunt y recluta con PEEP, y presión positiva que lo estabiliza por dentro.
- Dolor en el motor: sube la FC, la TA y la FR y, en el volet, frena la inspiración. Analgesia (ketamina 0,3 mg/kg nueva, fentanilo y morfina): a dosis analgésicas el opiáceo apenas deprime la respiración, y menos con dolor; la ketamina analgésica casi no seda. Perfusión de ketamina a dosis bajas (0,15–0,3 mg/kg/h).
- Gran quemado: superficie quemada con fuga capilar que consume el volumen, pérdida de calor y cristaloide en bomba nuevo (mL/h). Objetivos nuevos de temperatura y de ritmo de cristaloide. Exploración, ecografía, Lectura (criterios de toracotomía, dolor, fluidos y calor del quemado) y resumen final adaptados.
- 3 casos nuevos en «Trauma y obstetricia» (hemotórax masivo, volet costal con contusión y gran quemado), con tutorial, solución y validados; en sus variantes, el volet puede complicarse con un neumotórax a tensión y el hemotórax no tiene «resangrado». 27 pruebas nuevas (154 en total).

## Cambios en la v1.5

- Shock distributivo en el motor: vasoplejia séptica que baja sobre todo la diastólica (presión de pulso ancha y PAM baja), taquicardia y lactato que sube; progresa hasta unos 20 min después del antibiótico; la fuga capilar consume el volumen (los primeros bolos suben la PAM y los siguientes casi no) y la noradrenalina rinde más. Sobrecarga de volumen según lo que tolere cada pulmón (crepitantes, líneas B y caída de la SpO₂). Shock neurogénico: hipotensión con bradicardia y piel caliente, que responde a atropina y noradrenalina.
- PNI con la diastólica real y objetivo nuevo de PAM. Antibióticos (ceftriaxona, piperacilina-tazobactam y meropenem, con dosis pediátricas). Exploración, ecografía clínica (vena cava, líneas B) y Lectura adaptadas.
- Grupo nuevo «Shock» con 3 casos validados (sepsis urinaria, sepsis en un cardiópata que tolera poco volumen y shock neurogénico), con tutorial y solución. 15 pruebas nuevas (127 en total).

## Cambios en la v1.4

- Cardiología en el motor: SCACEST (localización, afectación del VD, minutos de evolución y distancia a la ICP primaria), con ST en la derivación II del monitor, FV primaria y bradicardia del inferior, y reperfusión tras la tenecteplasa más probable cuanto antes se da; los nitratos hunden la TA en el infarto de VD. Taponamiento que crece, con hipotensión, taquicardia, bajo voltaje y alternancia eléctrica; la PEEP lo empeora, el volumen gana tiempo, la pericardiocentesis lo resuelve y, si no se trata, AESP (causa reversible también en las variantes de parada).
- Acciones nuevas: ECG de 12 derivaciones (interpreta SCACEST con V4R, hiperpotasemia, tricíclicos, hipotermia, TEP y taponamiento), ecografía clínica (derrame y colapso del VD, neumotórax, VD dilatado, vena cava, líneas B), pericardiocentesis y activar la ICP primaria. Fármacos del síndrome coronario: AAS, ticagrelor, clopidogrel, heparina sódica y enoxaparina. Objetivo nuevo «Reperfusión adecuada»: ICP primaria si llega en ≤ 120 min; si no, fibrinólisis.
- Grupo nuevo «Cardiología» con 4 casos (SCACEST anterior con ICP primaria, SCACEST inferior en La Gomera con fibrinólisis, infarto de VD y taponamiento), con su tutorial, su solución de referencia y validados. 13 pruebas nuevas (112 en total).

## Cambios en la v1.3

- Instalable como app y sin conexión: manifiesto, iconos, service worker con caché de la página y de las tipografías, botón «Instalar app» (con instrucciones en el iPhone), aviso al perder la red y aviso de versión nueva con «Actualizar». 4 pruebas nuevas (99 en total) y la integración continua comprueba que `sw.js` y el manifiesto están al día.

## Cambios en la v1.2

- Validador de casos (`tests/validar.js`) con la solución de referencia de los 58 casos (`src/solutions.js`) y 4 pruebas nuevas (95 en total). Los fármacos pasan a `src/drugs.js` para que el validador dé las mismas dosis que los botones.
- Errores que encontró el validador, corregidos: con una vía periférica ya puesta, la interfaz seguía diciendo «sin acceso vascular» y el tutorial no daba el paso por hecho (solo reconocía la intraósea); y durante la parada la vía nunca terminaba de canalizarse, así que en las paradas sin vía no se podían dar fármacos.
- Casos ajustados para que tengan una solución alcanzable y no se aprueben sin hacer nada: TCE (FR 12–14 para normocapnia con 7 mL/kg), herniación (EtCO₂ 30–38), ahogamiento (SpO₂ 88–95 % como en el SDRA), broncoaspiración (más marcada; PEEP 10–14), se despierta (sedación como acción clave), EAP con shock (TAS de partida 85; PEEP 8–10 con PS baja y noradrenalina), neumonía en VMNI (intubar a tiempo como acción clave), ¿fracasa la VMNI? (30 min, pCO₂ ≤ 85 e intubación), vía aérea difícil (SpO₂ ≥ 92 %), inhalación de humo (el edema obstruye la vía aérea si no se intuba), extubación en vuelo (30 min), EPOC con demasiado O₂ (pCO₂ ≤ 78) y monóxido (40 min, objetivo nuevo de SpCO ≤ 25 % y O₂ al 100 % como acción clave). Elegir un dispositivo de O₂ queda registrado para las acciones clave.

## Cambios en la v1.1

- Biblioteca de casos (`src/library.js`) y ficha de cada caso en `cases.js` (ámbito, dificultad y qué enseña), con su prueba. Las ventanas emergentes quedan por encima del ayudante y de la barra de pestañas del móvil.

## Cambios en la v1.0

- Botón «Nueva variante» con su generador (`src/variants.js`) y 15 pruebas nuevas: misma semilla, misma variante; ninguna variante igual al original; ninguna con valores imposibles; y en las paradas por hiperpotasemia, tricíclicos, neumotórax, TEP, hipovolemia y opiáceos, RCE tratando la causa (50–100 %) y no sin tratarla (≤ 25 %).

## Cambios en la v0.9

- Tutorial por caso opcional («Guíame en este caso») para los 58 casos y los casos propios, en los tres ventiladores; los pasos que dependen de una tecla que el equipo no tiene (pausa espiratoria en Medumat y T1) se saltan solos.

## Cambios en la v0.8

- Guía paso a paso al entrar por primera vez, botón «Dónde» en la Lectura, ayudante flotante con el siguiente paso y buscador de acciones, fármacos y mandos (tecla /).

## Cambios en la v0.7

- Docencia: modo examen con nota, vista del instructor en otra ventana o en otro dispositivo, debrief con línea de tiempo y PDF, historial por alumno, editor de casos con enlace para compartir, móvil con pestañas y vista de proyector.
- Motor: potasio con efecto en el ECG (T picudas, QRS ancho, bradicardia y parada) y en la TA; glucemia con nivel de conciencia y convulsiones; temperatura con bradicardia, ondas J, FV al movilizar, menos consumo de O₂ y descargas ineficaces por debajo de 30 °C; hemorragia según la presión, la hemostasia, el tranexámico, la oxitocina y la coagulopatía; tricíclicos con QRS ancho, hipotensión y convulsiones; eclampsia; crup con agotamiento; bronquiolitis; escalado pediátrico de pulmón, metabolismo y constantes; nueva parada tras la RCE; acceso vascular que hay que conseguir (vía venosa que puede fallar o intraósea); GCS estimado; compensación respiratoria de la acidosis metabólica según Winter.
- Acciones nuevas: vía venosa, intraósea, glucemia capilar, temperatura, calor activo, hemostasia según el foco (torniquete, cinturón pélvico, masaje uterino) y concentrado de hematíes.
- Fármacos nuevos: cloruro cálcico, bicarbonato, glucosa, glucagón, insulina con glucosa, sulfato de magnesio 4 g, labetalol, urapidilo, oxitocina, ácido tranexámico, sugammadex, midazolam intranasal, adrenalina nebulizada y dexametasona; perfusiones de ketamina, rocuronio, isoprenalina, magnesio y glucosa al 10 %.
- 13 casos nuevos: bronquiolitis, crup, anafilaxia pediátrica, FV pediátrica, fractura de pelvis, parada traumática, eclampsia, hemorragia posparto, hiperpotasemia, hipotermia, hipoglucemia, tricíclicos y RCE inestable.
- Objetivos evaluados con el valor que se ve en pantalla; tendencia del monitor de 30 min clínicos a cualquier velocidad; accesibilidad (valor del mando giratorio, sin controles anidados, objetivos táctiles de 44 px, textos ≥ 11 px, contraste).

## Cambios en la v0.6

- Medumat: relación I:E, rangos del equipo (PEEP hasta 30, ΔpASB hasta 35), SIMV + ASB, modo CPR 30:2 con MEDUtrigger y metrónomo a 110/min o continuo a 10/min con PEEP 0, preajuste RSI → IPPV y alarma de suministro que no se silencia.
- Hamilton T1: P-ramp en ms (0–2000, hasta 200 en SPONT, NIV y ASV), TI 0,1–12 s, Vt desde 20 mL, HiFlowO2 hasta 100 L/min, APVsimv y PSIMV+.
- Monnal T60: CPV con presión alta y baja sincronizadas y fase RCE, VSIMV y PSIMV, PS máxima 25 en VMNI y preajuste de preoxigenación.
- SIMV en el motor: mandatorias programadas con ventana de sincronización y soporte de presión entre ellas.
- RCP: relación compresión-ventilación (continuas, 30:2, 15:2) con pausas que bajan la fracción de compresión; insuflaciones con bolsa solo en las pausas.
- Vía aérea: dispositivo supraglótico (i-gel) que sella hasta ≈ 25 cmH₂O y puede fallar; bolsa y mascarilla difícil; el caso «No intubable, no oxigenable» ya obliga a la cricotiroidotomía. La ventilación estimada descarta en el acto las respiraciones de una fuente que ya no ventila.
- Toracostomía con drenaje: el neumotórax no vuelve a tensarse.
- Arritmias que empeoran sin tratamiento (la TV con pulso puede degenerar en parada) y sobreestimulación en el corpuls3.
- Monitores: PNI automática de 1 a 60 min.
- Velocidad inicial por caso y paso automático a ×1 en la parada.

## Cambios en la v0.5

- La fisiología ya no depende de la velocidad: la ventilación alveolar se calcula a partir de las últimas respiraciones y cae a cero en el acto en apnea.
- Parada: la RCE depende de resolver la causa, de la fracción de compresión, del tiempo sin flujo, de la adrenalina y de la duración; FV refractaria con cambio de parches a anteroposterior (ERC 2025); lidocaína como alternativa a la amiodarona.
- EtCO₂ de la RCP proporcional al flujo de las compresiones (10–20 mmHg, baja con el tiempo y con mala calidad).
- Control ventilatorio en respiración espontánea: respuesta al CO₂, a la hipoxemia frenada por la hipocapnia, a la acidosis láctica y al TEP; lactato y tampón agudo en el pH; fatiga de la musculatura débil.
- EPOC: SpO₂ 88 % con aire y 93 % con FiO₂ 28 %; la hiperoxia sube la pCO₂. Nueva Venturi 28 %.
- Intubación solo con bloqueo completo (45–60 s tras el relajante).
- Parada por hipotensión mantenida (TAS < 50 durante 2,5 min).
- Caso pediátrico con dosis y energías por peso (ERC soporte vital pediátrico) y energías bajas en los monitores.
- Textos según ERC 2025: FA inestable a energía máxima, sin atropina en el BAV de QRS ancho, ventilador en RCP en volumen control con PEEP 0–5.

## Supuestos sin confirmar en la documentación pública

- Air Mix del Medumat ≈ 60 % de FiO₂ (coherente con la fórmula de autonomía del fabricante, que se duplica con Air Mix); Vt del preajuste «Paciente nuevo» 7 mL/kg.
- Vt del Quick setup 1 del T1 8 mL/kg; ASV simplificado.
- Duración de O₂ 100 % del Monnal: 2 min.
- Nombres de modos del Monnal y del Medumat aproximados a las versiones habituales.
- Pasos de energía del corpuls3 (el fabricante da 2–200 J), rango de sobreestimulación (hasta 300 lpm) y secuencia del DEA aproximados; ventana de sincronización de la SIMV (40 % final del intervalo) genérica; nombres VSIMV/PSIMV del Monnal aproximados; probabilidades de éxito de descarga, cardioversión y RCE orientativas.
- Tiempo de descarte de cambios sin confirmar: 20 s, genérico.
- Medio interno, temperatura, hemorragia y tóxicos simplificados para docencia: magnitudes y tiempos orientativos, no farmacocinética real.
- La vista del instructor en otro dispositivo usa el servidor público de PeerJS solo para poner en contacto los navegadores; los datos van directos entre ellos.

## Fuentes de referencia

Guía rápida y especificaciones técnicas del Hamilton T1; manual de usuario del Monnal T60; instrucciones de uso del Medumat Standard²; especificaciones del ZOLL X Series; folletos del corpuls3. Recomendaciones ERC de soporte vital avanzado.

## Aviso

Herramienta docente. Valores y dosis orientativos (dosis de referencia para adulto, o pediátricas por peso en los casos marcados como pediátricos). No sustituye al manual del equipo, a los protocolos del servicio ni al juicio clínico.

## Cuentas

- Proyecto de Firebase `apps-docentes-sva` (cuenta de Google de David), plan gratuito Spark. Authentication con correo y contraseña; Firestore en `europe-southwest1` (Madrid). Es el mismo proyecto que ECG en Ruta.
- Solo entra quien tenga invitación (`invites/{correo}`) y el correo verificado. Lo imponen las reglas de `firebase/firestore.rules`, que hay que publicar en la consola de Firebase si se cambian. Administrador por configuración: davidrope93@gmail.com; también lo es cualquier invitado con rol «administrador».
- Datos: `users/{uid}` (nombre, correo y un resumen por app para el panel) y `users/{uid}/apps/sva` (JSON con `hist`, `values`, `stamps`, `clearedAt` y `del`). En el dispositivo: `simvmi.stamps` (hora de cada cambio) y `simvmi.acct` (qué cuenta está enlazada).
- Para invitar: Cuenta → Administración → correo, nombre y rol → Invitar, y enviar el mensaje que aparece. El tester crea su cuenta con ese correo y pulsa el enlace de verificación.
- Probar cambios de las cuentas sin tocar la de verdad: con Java instalado, `cd firebase && npx firebase-tools emulators:start --only auth,firestore --project demo-apps-docentes-sva` y, en otra terminal, `node firebase/prueba_emulador.js`. Para que la app use los emuladores: `localStorage.setItem('apps-sva.emu', JSON.stringify({ auth: 'http://127.0.0.1:9099', fs: 'http://127.0.0.1:8080' }))`.
- La clave web de Firebase (`apiKey` en `src/cuenta.js`) es pública por diseño. La seguridad la dan las reglas.

© 2026 David Rodríguez Pérez. Todos los derechos reservados. Ver [LICENSE](LICENSE).
