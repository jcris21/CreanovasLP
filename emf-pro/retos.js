/* Miniretos del "Siguiente paso", por área, edad y resultado.
   kid[área].ref | up = [ [3 retos 10-12], [3 retos 13-14], [3 retos 15-17, más extensos] ]
   adult[área].ref | up = [ qué, por qué, cómo ]   (ref = reforzar, up = subir de nivel)
   mod = cierre del "cómo" del adulto según edad.   Texto en borrador: validar con el piloto. */
(function (root) {
  var kid = {
    autoeficacia: {
      ref: [
        ["Elige algo que no sabes hacer y practícalo 10 minutos hoy.", "Anota tres cosas que hoy haces bien y hace un año no podías.", "Cuando digas «no puedo», agrega la palabra «todavía»."],
        ["Escoge una habilidad nueva y practícala 10 minutos al día durante tres días.", "Haz una lista de tres cosas que aprendiste sola y cómo lo hiciste.", "Cambia «no puedo» por «todavía no, ¿qué me falta?» y anota qué respondes."],
        ["Elige una habilidad que te intimide y practícala 15 minutos al día durante una semana. Al final anota qué cambió entre el primer y el último día.", "Escribe tres cosas que dominas hoy y que te costaron al principio. Identifica qué método usaste y úsalo en lo que sigue.", "Cuando te bloquees, divide la tarea en pasos de 15 minutos y haz solo el primero. Registra cuánto tardaste de verdad frente a lo que creías."]
      ],
      up: [
        ["Enséñale a alguien algo que ya sabes hacer.", "Elige un reto un poco más difícil que el de ayer y atrévete.", "Cuéntale a tu familia cómo aprendiste lo último."],
        ["Enséñale una habilidad tuya a alguien en menos de 10 minutos.", "Sube un nivel: escoge algo que hoy te parezca difícil y planifícalo.", "Escribe cómo aprendiste lo último para poder repetirlo."],
        ["Arma una mini guía de una habilidad tuya y compártela con quien la necesite. Pide una crítica para mejorarla.", "Define un reto de aprendizaje de un mes con meta medible y revisión semanal.", "Busca a alguien que sepa más que tú en eso y pídele un consejo concreto."]
      ]
    },
    error: {
      ref: [
        ["Muestra un trabajo tuyo aunque no esté terminado.", "Cuando te equivoques, anota una cosa que aprendiste.", "Cuéntale un error tuyo a alguien sin disculparte."],
        ["Comparte un borrador con alguien antes de pulirlo y pide una opinión.", "Cada vez que te equivoques esta semana, anota qué aprendiste.", "Cuenta un error reciente como una anécdota, sin pedir perdón."],
        ["Comparte un borrador de algo tuyo con alguien de confianza antes de que esté listo y pide dos mejoras concretas. Aplica una.", "Lleva un registro de errores durante una semana: qué pasó, qué aprendiste, qué cambiarás. Revísalo el domingo.", "Cuéntale un error tuyo a un amigo o a tu familia como lo que fue: un dato. Observa cómo reaccionan."]
      ],
      up: [
        ["Ayuda a alguien a quien le da miedo equivocarse.", "Prueba algo nuevo donde sea probable fallar un poquito.", "Cuéntale a tu familia el mejor error que te enseñó algo."],
        ["Anima a alguien a mostrar su borrador y cuéntale uno tuyo.", "Elige algo nuevo donde sea normal fallar y hazlo igual.", "Comparte el error que más te enseñó y qué cambiaste después."],
        ["Propón en tu grupo una ronda de «errores útiles»: cada quien cuenta uno y qué aprendió. Empieza tú.", "Elige un proyecto donde fallar sea barato y fíjate una meta de intentos, no de aciertos (por ejemplo, cinco intentos).", "Escribe el error que más te enseñó, qué decisión cambiaste por eso y cómo lo aplicarías hoy."]
      ]
    },
    valentia: {
      ref: [
        ["Haz una pregunta en voz alta en clase o en casa.", "Cuéntale una idea tuya a una persona de confianza.", "Practica frente al espejo lo que quieres decir, un minuto."],
        ["Haz una pregunta en voz alta en tu próxima clase o reunión.", "Cuéntale una idea tuya a alguien y pídele que te la repita con sus palabras.", "Graba un audio de un minuto explicando algo que sabes."],
        ["Haz una pregunta o da una opinión en voz alta en una reunión o clase esta semana. Antes, escribe tu idea en una frase y después anota cómo te fue.", "Graba un audio de dos minutos explicando algo que dominas, escúchalo y mejora una cosa.", "Presenta una idea tuya a dos personas distintas y compara qué entendió cada una."]
      ],
      up: [
        ["Ayuda a alguien tímido a decir su idea.", "Cuenta una idea tuya a un grupo pequeño.", "Pide la palabra la próxima vez que haya una charla."],
        ["Invita a alguien más tímido a opinar y escúchalo.", "Presenta una idea tuya a un grupo pequeño en dos minutos.", "Ofrécete a abrir la próxima conversación del grupo."],
        ["Ofrécete a presentar algo ante un grupo y pide feedback sobre una cosa concreta: claridad, ritmo o voz.", "Prepara tu mensaje en tres frases (problema, idea, pedido) y practícalo con alguien que no conoce el tema.", "Crea un espacio donde otra persona pueda hablar: haz preguntas en lugar de hablar solo tú."]
      ]
    },
    creatividad: {
      ref: [
        ["Escribe 10 ideas para resolver un problema, aunque suenen locas.", "Toma algo de casa y piensa tres usos distintos.", "Mezcla dos ideas que ya existen y dibuja el resultado."],
        ["Escribe 10 ideas para un mismo problema sin juzgarlas y luego elige una.", "Toma un objeto y propón tres usos que no sean los normales.", "Combina dos ideas que ya existen y esboza lo nuevo."],
        ["Pon un temporizador de 10 minutos y genera 15 ideas para un problema real que veas. No descartes ninguna hasta el final; luego elige una y justifica por qué.", "Toma un producto que usas y rediséñalo para alguien muy distinto a ti. Anota qué cambiaste.", "Combina dos ideas de campos distintos y describe en un párrafo qué problema resolvería."]
      ],
      up: [
        ["Elige tu mejor idea y hazle un prototipo con lo que tengas en casa.", "Cuéntale tu idea a alguien y pídele que le agregue algo.", "Inventa un reto de ideas para tu familia."],
        ["Convierte tu mejor idea en un prototipo rápido con materiales a la mano.", "Pide a alguien que mejore tu idea con una sola sugerencia.", "Propón un reto de ideas a tus amigos o a tu familia."],
        ["Prototipa tu mejor idea con lo que tengas y pruébala con una persona real. Anota qué aprendiste.", "Construye sobre la idea de otra persona en lugar de reemplazarla y observa qué mejora.", "Convierte una de tus ideas en una propuesta de una página: problema, idea, primer paso."]
      ]
    },
    liderazgo: {
      ref: [
        ["En tu próximo trabajo en equipo, pregunta qué opinan las demás.", "Pide ayuda aunque creas que puedes sola.", "Reparte una tarea en vez de hacerla toda tú."],
        ["En tu próximo trabajo grupal, pregunta la opinión de cada persona antes de decidir.", "Pide ayuda en algo que podrías hacer sola y observa qué pasa.", "Reparte una tarea según lo que mejor hace cada persona."],
        ["En tu próximo trabajo en grupo, pide la opinión de cada persona antes de decidir y resume lo que escuchaste. Luego anota si cambió tu decisión.", "Delega una tarea que normalmente harías tú y explica el resultado esperado, no el método.", "Pide feedback a un compañero sobre cómo trabajas en equipo y elige una cosa para ajustar."]
      ],
      up: [
        ["Ayuda a que alguien nuevo se sienta parte del equipo.", "Reconoce en voz alta algo bueno que hizo una compañera.", "Propón un reparto de tareas que le guste a todas."],
        ["Haz que alguien nuevo se sienta parte del grupo con una tarea concreta.", "Reconoce en voz alta algo bueno que hizo alguien del equipo.", "Facilita un acuerdo de reparto de tareas con las ideas de todos."],
        ["Facilita una reunión corta: define el objetivo, da la palabra a todos y cierra con acuerdos y responsables.", "Da reconocimiento específico a dos personas del equipo y pregunta qué necesitan para rendir mejor.", "Busca a alguien con una fortaleza distinta a la tuya y propónle un proyecto conjunto."]
      ]
    },
    emprendedor: {
      ref: [
        ["Pregúntale a alguien qué le molesta de algo y solo escucha.", "Repite con tus palabras lo que te dijo antes de opinar.", "Observa a las personas cinco minutos y anota un problema que veas."],
        ["Pregúntale a alguien qué le molesta de algo y escucha sin dar soluciones.", "Repite con tus palabras lo que te dijeron antes de responder.", "Observa un lugar 10 minutos y anota dos problemas de las personas."],
        ["Entrevista a una persona sobre un problema cotidiano suyo: haz cinco preguntas abiertas, no ofrezcas soluciones y anota sus palabras exactas.", "En una conversación, repite lo que entendiste antes de responder y verifica si acertaste.", "Observa a personas en un lugar real durante 15 minutos y anota tres fricciones que ellas no mencionarían."]
      ],
      up: [
        ["Pregúntale a tres personas sobre un problema que quieras resolver.", "Cambia tu idea según lo que oíste.", "Cuéntale a alguien qué aprendiste de escucharlo."],
        ["Haz tres mini-entrevistas sobre un problema que te interese.", "Ajusta una idea tuya con lo que escuchaste.", "Cuenta qué aprendiste de escuchar a alguien."],
        ["Entrevista a tres personas distintas sobre el mismo problema y busca qué se repite. Resume en un párrafo.", "Reescribe tu propuesta usando las palabras que usaron las personas, no las tuyas.", "Pregúntale a alguien que no se parezca a ti cómo vive ese problema."]
      ]
    },
    perseverancia: {
      ref: [
        ["Elige algo difícil y sigue intentando tres días seguidos.", "Divide una tarea grande en tres pasos pequeños.", "Anota cada intento: qué hiciste y qué cambiarías."],
        ["Elige algo difícil y trabaja 15 minutos al día durante tres días.", "Divide una meta en pasos chicos y marca cada paso que termines.", "Después de cada intento, anota qué cambiarías."],
        ["Elige una meta que te cueste y trabaja 20 minutos al día durante una semana. Registra cada intento y qué ajustaste.", "Divide la meta en hitos semanales, cada uno con una señal clara de que lo lograste.", "Cuando quieras parar, haz primero un intento más con una variante distinta y anota el resultado."]
      ],
      up: [
        ["Elige un reto grande y fija una meta para dos semanas.", "Ayuda a alguien a no rendirse en algo.", "Celebra cada paso que terminas, no solo el final."],
        ["Fíjate una meta de dos semanas y revisa tu avance cada tres días.", "Acompaña a alguien que está por rendirse en algo.", "Celebra cada paso completado."],
        ["Define un proyecto de un mes con revisiones semanales y qué harás si te estancas.", "Documenta tus ajustes: qué falló, qué cambiaste y qué resultó.", "Apoya a una persona del equipo con un obstáculo suyo y comparte cómo superaste el tuyo."]
      ]
    },
    identidad: {
      ref: [
        ["Escribe tres cosas que te hacen especial, sin compararte.", "Pregúntale a alguien qué le gusta de ti.", "Anota lo que más disfrutaste hacer esta semana."],
        ["Escribe tres cosas que te definen sin compararte con nadie.", "Pregunta a alguien cercano qué ve en ti que tú no ves.", "Anota qué actividades te dan energía esta semana."],
        ["Escribe tus tres valores y un momento reciente en el que los viviste. Anota cuál te costó más sostener.", "Pregunta a dos personas cercanas en qué ven que destacas y compara con lo que tú piensas.", "Esta semana, lleva un registro de cuándo te sentiste tú misma y cuándo no."]
      ],
      up: [
        ["Dibuja tu Súper Poder de Héroe y cuéntaselo a alguien.", "Ayuda a un amigo a descubrir algo que le sale bien.", "Elige algo que ames y propónte aprender más."],
        ["Resume en una frase tu Súper Poder y cuéntaselo a alguien.", "Ayuda a un amigo a descubrir algo que hace bien.", "Elige algo que te guste y escoge una forma de profundizarlo."],
        ["Redacta en cinco líneas quién eres y qué quieres aportar, y compártelo con alguien de confianza.", "Elige un proyecto que refleje tus valores y define su primer paso.", "Ayuda a otra persona a identificar sus fortalezas con preguntas, sin imponerle las tuyas."]
      ]
    },
    proposito: {
      ref: [
        ["Mira a tu alrededor y anota un problema que te gustaría arreglar.", "Pregunta a alguien a quién ayudaría tu idea.", "Cuenta cómo cambiaría la vida de esa persona."],
        ["Anota un problema real de tu barrio o colegio que te importe.", "Pregunta a alguien a quién ayudaría tu idea y cómo.", "Describe en dos frases cómo cambiaría el día a día de esa persona."],
        ["Elige un problema real que te importe y escribe un Problem Statement en una oración: quién necesita qué y por qué. Revísalo con alguien que viva ese problema.", "Investiga qué se ha hecho ya sobre ese problema y qué falta.", "Define cómo sabrías que tu idea ayudó a alguien, con un indicador simple."]
      ],
      up: [
        ["Elige tu problema favorito y cuenta por qué te importa.", "Busca a una persona real a quien podrías ayudar.", "Dibuja tu idea ayudando a esa persona."],
        ["Convierte tu problema en un Problem Statement de una oración.", "Habla con una persona real que viva ese problema.", "Piensa un primer paso pequeño para ayudar esta semana."],
        ["Define el primer paso verificable de tu proyecto con impacto: a quién, qué cambia y cómo lo medirás.", "Presenta tu problema a alguien que lo viva y ajusta con su respuesta.", "Busca una organización que ya trabaje en eso y descubre qué falta."]
      ]
    },
    curiosidad: {
      ref: [
        ["Desarma, con permiso, algo viejo y descubre qué tiene adentro.", "Pregunta «¿por qué?» tres veces sobre algo de todos los días.", "Averigua cómo funciona algo que usas y cuéntaselo a alguien."],
        ["Pregunta «¿por qué?» tres veces sobre algo cotidiano.", "Investiga cómo funciona algo que usas todos los días.", "Haz un mini-experimento y anota qué esperabas y qué pasó."],
        ["Elige algo que usas y no entiendes. Investígalo con dos fuentes distintas y explícalo en cinco líneas.", "Diseña un mini-experimento con hipótesis: qué esperas que pase y por qué. Anota el resultado.", "Haz los 3 Porqués sobre un problema real hasta llegar a la raíz."]
      ],
      up: [
        ["Haz un experimento y cuéntale a alguien qué pasó.", "Enséñale a alguien cómo funciona algo que investigaste.", "Elige una pregunta grande y busca su respuesta esta semana."],
        ["Diseña un experimento con una pregunta propia.", "Explícale a alguien algo que investigaste, con un ejemplo.", "Elige una pregunta grande y planifica cómo responderla."],
        ["Plantea una hipótesis sobre algo que te intrigue, pruébala y registra qué aprendiste, aunque falle.", "Documenta un descubrimiento como un mini informe: pregunta, método, resultado, siguiente pregunta.", "Busca a alguien experto en tu tema y llévale tres preguntas concretas."]
      ]
    }
  };

  var adult = {
    autoeficacia: {
      ref: ["Que ella vea sus habilidades como algo que se entrena.", "Cuando una niña cree que aprender es cuestión de práctica y no de talento, persiste más ante lo difícil y pide ayuda antes.", "Pregunta «¿qué aprendiste hace poco que antes creías que no podías?». Escriban juntas tres cosas que hoy sabe hacer y hace un año no sabía. Elogia el esfuerzo y la estrategia, no la inteligencia."],
      up: ["Que use su confianza para ayudar y retarse.", "Enseñar consolida lo aprendido y le muestra que su avance sirve a otras personas.", "Invítala a enseñarte algo que sabe y pregúntale cómo lo aprendió. Propongan juntas un reto un poco más grande, que ella elija."]
    },
    error: {
      ref: ["Que los errores de ella sean información y no vergüenza.", "Si equivocarse se siente como fracaso, tiende a esconder lo imperfecto y deja de probar. Verlo como dato le permite mejorar más rápido.", "Cuenta tú un error reciente y qué aprendiste, sin dramatizar. Cuando ella se equivoque, pregunta «¿qué te enseñó esto?» antes de corregir. Pídele que te muestre un trabajo aunque no esté terminado."],
      up: ["Que su manera de mirar el error contagie a otras personas.", "Quien ya aprende de sus errores puede ayudar a perder el miedo a otras, y eso refuerza su propia práctica.", "Pregúntale por el mejor error que le enseñó algo y propón que lo cuente en el equipo o en la familia. Reconoce el hecho concreto, no la nota."]
    },
    valentia: {
      ref: ["Que tenga espacios seguros para decir lo que piensa.", "Animarse a hablar mejora con práctica de bajo riesgo. Si equivocarse al hablar sale caro, ella elige callar.", "Pregúntale su idea en casa y escúchala sin corregir ni completar sus frases. Pídele que te explique algo que sabe, como si tú no lo supieras. Agradece el intento, aunque no salga pulido."],
      up: ["Que use su voz para dar espacio a otras personas.", "Hablar con seguridad se consolida cuando se usa para algo más grande que una misma, como presentar o facilitar.", "Pregúntale en qué situación le gustaría hablar o presentar. Ofrécete como audiencia de práctica y pídele que te pida feedback sobre algo puntual."]
    },
    creatividad: {
      ref: ["Que su imaginación tenga espacio y no se corrija enseguida.", "Las ideas necesitan cantidad antes que calidad. Si se juzgan al nacer, aprende a guardarlas o a no pensarlas.", "Jueguen a «10 ideas en 5 minutos» sobre algo cotidiano, sin descartar ninguna. Pregunta «¿y qué más?» antes de opinar. Guarden las ideas en un cuaderno."],
      up: ["Que pase de ideas a pruebas pequeñas.", "Una idea gana valor cuando se prueba con alguien real. Ese paso construye criterio y la prepara para lo que sigue en el curso.", "Pregunta cuál de sus ideas le gusta más y ayúdala a probarla con una persona esta semana. Sé esa persona si ella quiere. Pregunta qué cambiaría después."]
    },
    liderazgo: {
      ref: ["Que practique sumar a otras personas en lugar de hacerlo todo ella.", "Un equipo funciona cuando cada quien aporta, y ella aprende a pedir y dar ayuda. Hacerlo todo sola limita lo que puede lograr.", "Pregunta «¿cómo lograste que todas participaran la última vez que trabajaron juntas?». En una tarea de casa, propón que reparta partes y pida ayuda. Reconoce cuando delegue, aunque el resultado no quede igual."],
      up: ["Que lidere cuidando a quienes la rodean.", "Liderar es lograr que otras personas aporten. Quien ya suma al equipo puede aprender a facilitar y a reconocer.", "Pregúntale cómo hace para que todas participen. Propón que facilite una actividad familiar con reparto de roles. Dale feedback sobre algo concreto que hizo bien."]
    },
    emprendedor: {
      ref: ["Que se acostumbre a escuchar antes de proponer.", "Escuchar bien es la base de crear algo útil: quien entiende a las personas encuentra problemas reales.", "Cuando conversen, pregúntale qué piensa de lo que dijo otra persona. Propón que entreviste a un familiar sobre algo que le cuesta y te cuente lo que entendió, sin dar soluciones."],
      up: ["Que escuche para descubrir y no solo para entender.", "Ya escucha bien: ahora puede convertirlo en descubrimientos útiles para su proyecto.", "Pregúntale a quién le gustaría entrevistar. Ofrécete como primera persona entrevistada y pídele que te cuente qué patrón encontró."]
    },
    perseverancia: {
      ref: ["Que practique seguir intentando, de a poco.", "La constancia crece cuando el reto es alcanzable y se ve el avance. Si el obstáculo es muy grande, la duda la detiene.", "Pregúntale en qué se quedó a medio camino y qué la detuvo. Ayúdala a dividirlo en pasos de 15 minutos. Reconoce cada intento, no solo el resultado."],
      up: ["Que sostenga metas más largas con apoyo cercano.", "Ya persiste: ahora puede aprender a planificar y a ajustar cuando se estanca, que es lo que hacen las fundadoras.", "Pregúntale qué meta de varias semanas le gustaría tener. Acuerden una revisión semanal corta y deja que ella la guíe. Pregunta qué ajustó, no si lo logró."]
    },
    identidad: {
      ref: ["Que construya su valor propio más allá de resultados o comparaciones.", "Cuando la identidad depende de las notas o de lo que piensan otros, los fracasos pesan de más y se evitan los retos.", "Pregúntale qué la hace sentir orgullosa que no tenga que ver con una nota. Reconoce cualidades (cómo ayudó, cómo insistió) y no solo logros. Evita comparar con hermanos o amigas."],
      up: ["Que use su identidad para decidir qué proyectos asumir.", "Saber quién es le ayuda a elegir retos que valgan la pena y a no depender de la aprobación externa.", "Pregúntale qué proyecto reflejaría lo que más le importa y ofrécele apoyo para probarlo. Respeta si cambia de idea: es parte de explorar."]
    },
    proposito: {
      ref: ["Que conecte sus ideas con personas reales.", "El propósito se fortalece cuando ve a quién ayuda. Pensar en el impacto le da dirección a su creatividad.", "Ante sus ideas, pregunta «¿a quién ayudaría esto?». Conversen sobre un problema de la familia o del barrio y pídele que lo describa en una frase. No le pidas que sea grande: los problemas pequeños también cuentan."],
      up: ["Que dé un primer paso concreto sobre un problema que le importa.", "Cuando ya piensa en impacto, necesita pasar de la idea a una acción pequeña para mantener la motivación.", "Pregúntale qué problema le importa más y cuál sería el paso más pequeño posible. Acompáñala a hablar con alguien afectado y pregunta qué descubrió."]
    },
    curiosidad: {
      ref: ["Que la curiosidad tenga tiempo y permiso.", "Quien explora cómo funcionan las cosas aprende a investigar por su cuenta, base de cualquier proyecto.", "Cuando pregunte «¿por qué?», devuélvele la pregunta: «¿qué crees tú?». Propón desarmar algo viejo o hacer un mini-experimento en casa, sin buscar un resultado. Pregunta qué descubrió."],
      up: ["Que convierta preguntas en pequeños experimentos.", "Probar hipótesis es el paso de curiosa a creadora. Se entrena con ciclos cortos de pregunta, prueba y resultado.", "Pregúntale qué quiere averiguar esta semana y ayúdale a decir qué espera que pase antes de probar. Al terminar, pregunta qué aprendió, aunque falle."]
    }
  };

  var mod = {
    ref: { "10-12": "A esta edad conviene hacerlo juntas y en pocos minutos.", "13-14": "Propónlo como opción y deja que ella elija cuándo; evita que parezca una tarea.", "15-17": "Ofrécelo una sola vez y respeta su decisión: ella lidera y tú acompañas con preguntas." },
    up: { "10-12": "Celébrenlo en familia con algo simple, como contárselo a alguien.", "13-14": "Reconócelo en privado; a esta edad el elogio público puede incomodar.", "15-17": "Pregúntale cómo quiere usarlo y ofrécete como apoyo, no como supervisión." }
  };
  var AGES = ["10-12", "13-14", "15-17"];

  /* ---------- Siguiente paso: qué área, qué tipo de reto y los textos por edad ----------
     next(F, D, dims, cmp, age, area) → { fid, d, t, all, kid:{tag,txt,list,les}, adult:{tag,txt,qpc,les} }
     dims = summarizeRaw(...).dims ; cmp = FMRA.compare(...) o null ; area = id de dimensión o "auto".
     t = "up" (fuerte: subir de nivel) | "ref" (reforzar) | "conversar" (bajó: primero conversar, retos suaves). */
  var LES = { // solo lecciones del T0 (terminado). Las áreas sin entrada no citan lección por ahora.
    identidad: { t: "T0", n: "Golden Circle e Ikigai: tu WHY y tu Súper Poder de Héroe" },
    proposito: { t: "T0", n: "Problem Statement: quién necesita qué y por qué" },
    curiosidad: { t: "T0", n: "Los 3 Porqués: preguntar hasta llegar a la raíz" },
    autoeficacia: { t: "T0", n: "¿El emprendedor nace o se hace? Las habilidades se entrenan" }
  };
  function strong(st) { return st === "fue" || st === "sup"; }
  function hasL(id) { return !!LES[id]; }
  function lesTxt(id) { return LES[id].t + " «" + LES[id].n + "»"; }
  function lower1(t) { return t.charAt(0).toLowerCase() + t.slice(1); }
  function next(F, D, dims, cmp, age, area) {
    var ids = D.DIMENSIONS.map(function (x) { return x.id; });
    var all = ids.every(function (i) { return strong(dims[i].state); });
    var fid = area && area !== "auto" ? area : (all ? F.topStrengths(dims, 1)[0] : F.focusDim(dims));
    var d = F.dimById(fid), st = dims[fid].state, cd = cmp ? cmp.dims.filter(function (x) { return x.id === fid; })[0] : null;
    var t = strong(st) ? "up" : (cd && cd.label === "atencion" ? "conversar" : "ref");
    var allTop = all && (!area || area === "auto");
    var ai = AGES.indexOf(age); if (ai < 0) ai = 0;
    var lib = kid[fid][t === "up" ? "up" : "ref"][ai], q = adult[fid][t === "up" ? "up" : "ref"];
    var ktag = t === "up" ? "Felicitación" : (t === "conversar" ? "Para mirar con calma" : "Refuerzo"), kintro;
    if (t === "up") kintro = { "10-12": (allTop ? "¡Superpoder desbloqueado! Dominas todo lo que medimos. " : "¡Muy bien! En «" + d.child + "» ya eres fuerte. ") + "Tus 3 miniretos para seguir creciendo:", "13-14": (allTop ? "Dominas todas las áreas. " : "En «" + d.child + "» ya estás fuerte. ") + "Tres miniretos para subir de nivel:", "15-17": (allTop ? "Estás fuerte en todas las áreas. " : "«" + d.child + "» ya es una fortaleza. ") + "Úsala como ventaja. Tres miniretos para llevarla más lejos; elige uno y dale una semana:" }[age];
    else if (t === "conversar") kintro = { "10-12": "En «" + d.child + "» hoy te sientes con menos seguridad. Es normal. Elige un miniretito, el que más te guste:", "13-14": "En «" + d.child + "» hoy te exiges más, y eso es buena señal. Si quieres, prueba uno de estos miniretos:", "15-17": "En «" + d.child + "» tu autoevaluación bajó. Suele pasar cuando se afina el criterio. Si quieres trabajarlo, elige uno de estos tres miniretos:" }[age];
    else kintro = { "10-12": "Esta semana entrenamos «" + d.child + "». Elige uno de tus 3 miniretos:", "13-14": "Para subir «" + d.child + "», elige uno de estos 3 miniretos:", "15-17": "Si quieres mover «" + d.child + "», aquí tienes 3 miniretos. Elige uno, hazlo esta semana y anota qué notaste:" }[age];
    var lead = t === "up" ? "Reconoce algo concreto que hizo, no la nota. Por ejemplo: «Vi que " + lower1(d.fam) + "; me di cuenta cuando…». " : "";
    var pre = t === "conversar" ? "Esta área bajó entre el inicio y el final. Suele ser mayor exigencia propia, no retroceso. Abre con curiosidad: «" + d.conversa + "» Después, si ella quiere, pueden seguir con esto. " : "";
    return {
      fid: fid, d: d, t: t, all: allTop,
      kid: { tag: ktag, txt: kintro, list: lib, les: hasL(fid) ? (t === "up" ? "Para subir el nivel, vuelve a " + lesTxt(fid) + " y llévala a un proyecto real." : "Vuelve a ver " + lesTxt(fid) + ".") : null },
      adult: { tag: t === "up" ? "Felicitar y acompañar" : (t === "conversar" ? "Conversar antes de proponer" : "Reforzar en casa"), txt: lead + pre,
        qpc: { que: q[0], por: q[1], como: q[2] + " " + mod[t === "up" ? "up" : "ref"][age] },
        les: hasL(fid) ? "El curso lo trabaja en " + lesTxt(fid) + ". " + { "10-12": "Véanla juntos y háganla en familia.", "13-14": "Sugiérele repasarla, sin imponerlo.", "15-17": "Ofrécele repasarla solo si ella lo pide." }[age] : null }
    };
  }
  root.FMRA_RETOS = { kid: kid, adult: adult, mod: mod, AGES: AGES, LES: LES, next: next };
})(typeof window !== "undefined" ? window : this);
