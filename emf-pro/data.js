/* Creanova FMRA — datos del instrumento (v1.0 piloto)
   10 dimensiones x 3 ítems = 30 ítems. Cada ítem trae 4 opciones guardadas de menor (índice 0 = 1 punto)
   a mayor (índice 3 = 4 puntos). El orden en pantalla se aleatoriza en core.js. */
var FMRA_DATA = {
  STATES: {
    ent: { name: "En entrenamiento" },
    con: { name: "En construcción" },
    fue: { name: "Fuerte" },
    sup: { name: "Superpoder" }
  },

  LEVELS: [
    { min: 0,  max: 25,  name: "Exploradora Inicial",
      child: "Estás empezando tu viaje. Cada pregunta que te haces y cada cosa que pruebas te hace avanzar.",
      family: "Está empezando a construir confianza para crear. Lo que más ayuda ahora es un espacio seguro para practicar." },
    { min: 26, max: 45,  name: "Aprendiz Curiosa",
      child: "Tienes mucha curiosidad. Con pequeños retos te vas a animar a probar cosas nuevas.",
      family: "Tiene interés genuino, aunque todavía evita algunos riesgos. Los retos pequeños la ayudan a animarse." },
    { min: 46, max: 65,  name: "Constructora Emergente",
      child: "Ya estás probando cosas por tu cuenta. Sigue experimentando: así se aprende.",
      family: "Empieza a experimentar por su cuenta. Falta consolidar el hábito de probar y ajustar." },
    { min: 66, max: 85,  name: "Innovadora en Desarrollo",
      child: "Las dudas no te frenan, pides opiniones y empiezas a liderar pequeñas ideas.",
      family: "Tolera la incertidumbre, busca opiniones y ya lidera pequeñas iniciativas." },
    { min: 86, max: 100, name: "Founder Mindset",
      child: "Eres curiosa, aprendes rápido, pruebas sin miedo y piensas en el impacto. ¡A seguir creando!",
      family: "Muestra alta curiosidad, aprende rápido, experimenta sin miedo y piensa en el impacto." }
  ],

  DIMENSIONS: [
    { id: "autoeficacia", icon: "💪", color: "#FFC857",
      child: "Confío en mí misma", fam: "Confía en que puede aprender",
      family: {
        ent: "Todavía está construyendo la confianza de que aprender es cuestión de práctica. Es el músculo que más rinde entrenar.",
        con: "Empieza a creer que puede aprender cosas difíciles, aunque a veces duda de sí misma.",
        fue: "Suele confiar en que con práctica puede lograrlo, y se anima a intentarlo.",
        sup: "Confía firmemente en que puede aprender lo que se proponga. Es una base sólida para crear."
      },
      conversa: "¿Qué aprendiste hace poco que antes creías que no podías?",
      practica: "Escriban juntas tres cosas que hoy sabe hacer y hace un año no sabía.",
      retos: [
        "Aprende algo nuevo esta semana practicando, sin que nadie te lo explique todo.",
        "Anota una vez que algo te costó y lo lograste igual.",
        "Cuando algo te salga mal, di en voz alta: 'todavía no lo logro', no 'no puedo'."
      ] },
    { id: "error", icon: "🔧", color: "#5EEAD4",
      child: "Aprendo de mis errores", fam: "Aprende de sus errores",
      family: {
        ent: "Los errores todavía le pesan: puede esconderlos o evitar mostrar trabajos sin terminar.",
        con: "Va aprendiendo a ver el error como información, aunque aún le cuesta mostrar lo que no está perfecto.",
        fue: "Suele revisar qué pasó cuando algo sale mal y volver a intentarlo.",
        sup: "Ve los errores como parte natural del aprendizaje y comparte sus avances sin esperar la perfección."
      },
      conversa: "¿Qué error reciente te enseñó algo útil?",
      practica: "Cuando algo le salga mal, pídanle que cuente una cosa que aprendió de eso.",
      retos: [
        "Muestra un trabajo tuyo aunque todavía no esté terminado.",
        "La próxima vez que te equivoques, anota una cosa que aprendiste.",
        "Cuenta un error tuyo a otra persona sin disculparte por él."
      ] },
    { id: "valentia", icon: "🎤", color: "#FF6B6B",
      child: "Me atrevo a hablar", fam: "Se atreve a hablar",
      family: {
        ent: "Preguntar o hablar frente a otras personas todavía le genera mucha tensión.",
        con: "Se anima a preguntar o a hablar en algunos momentos, aunque con nervios.",
        fue: "Suele preguntar y compartir sus ideas aunque sienta nervios.",
        sup: "Se expresa con confianza y pregunta sin miedo a cómo la vean."
      },
      conversa: "¿Qué pregunta te gustaría hacerle a alguien que sabe mucho de lo que te interesa?",
      practica: "Esta semana, que haga una pregunta a un adulto que no conoce bien.",
      retos: [
        "Hazle una pregunta a un adulto que no conoces.",
        "Cuéntale tu idea a alguien nuevo, aunque te dé nervios.",
        "La próxima vez que tengas una duda, pregúntala en voz alta."
      ] },
    { id: "creatividad", icon: "💡", color: "#FFC857",
      child: "Se me ocurren ideas", fam: "Se le ocurren ideas",
      family: {
        ent: "Todavía siente que las ideas 'les salen a otras personas'. Necesita espacios sin respuestas correctas.",
        con: "Genera ideas, pero a veces las descarta pronto o espera a que otras personas propongan.",
        fue: "Suele proponer varias ideas y se anima a darles su toque personal.",
        sup: "Disfruta explorar caminos poco comunes y mejorar ideas que ya existen."
      },
      conversa: "Si tuvieras que resolver ese problema de tres maneras distintas, ¿cuáles serían?",
      practica: "Pídanle cinco ideas para un mismo problema cotidiano, sin descartar ninguna.",
      retos: [
        "Piensa en 3 formas distintas de resolver el mismo problema.",
        "Toma una idea que ya existe y agrégale tu propio toque.",
        "Anota una idea 'rara' que se te ocurra esta semana, sin descartarla."
      ] },
    { id: "liderazgo", icon: "🤝", color: "#5EEAD4",
      child: "Sumo a mi equipo", fam: "Suma a su equipo",
      family: {
        ent: "En equipo tiende a esperar indicaciones o a trabajar sola.",
        con: "Colabora cuando se lo piden y empieza a animarse a proponer.",
        fue: "Suele involucrar a otras personas y pedir ayuda cuando la necesita.",
        sup: "Impulsa que todas participen y valora las ideas que son mejores que las suyas."
      },
      conversa: "¿Cómo lograste que todas participaran la última vez que trabajaron juntas?",
      practica: "En su próxima tarea en equipo, que pregunte la opinión de cada persona antes de decidir.",
      retos: [
        "En tu próximo trabajo en equipo, pregunta qué opinan las demás antes de decidir.",
        "Pide ayuda a alguien aunque creas que puedes sola.",
        "Reparte una tarea del equipo en vez de hacerla toda tú."
      ] },
    { id: "emprendedor", icon: "🔍", color: "#FF6B6B",
      child: "Escucho a las personas", fam: "Escucha a las personas",
      family: {
        ent: "Tiende a defender su idea más que a preguntar qué necesitan las demás personas.",
        con: "Escucha opiniones, aunque una crítica todavía puede desanimarla.",
        fue: "Suele preguntar qué piensan las personas y ajustar su idea con eso.",
        sup: "Busca entender el problema de verdad antes de construir, y cambia de rumbo con gusto."
      },
      conversa: "¿A quién le preguntarías cuál es su problema antes de proponer una solución?",
      practica: "Que entreviste a dos personas sobre un problema antes de pensar en la solución.",
      retos: [
        "Pregúntale a 2 personas qué problema tienen antes de pensar en una solución.",
        "Si alguien critica tu idea, pregúntale por qué en vez de defenderla.",
        "Cambia una parte de tu idea después de escuchar a alguien más."
      ] },
    { id: "perseverancia", icon: "🔥", color: "#FFC857",
      child: "No me rindo fácil", fam: "No se rinde fácil",
      family: {
        ent: "Cuando algo no sale rápido, tiende a dejarlo.",
        con: "Sigue intentando un tiempo, aunque la duda a veces la detiene.",
        fue: "Suele seguir adelante aunque cueste trabajo.",
        sup: "Entiende que lo valioso toma tiempo y usa la duda para prepararse mejor."
      },
      conversa: "¿Qué te ayudó a seguir con algo que te costó mucho esfuerzo?",
      practica: "Dividan una meta grande en pasos pequeños, cada uno con su fecha.",
      retos: [
        "Elige algo que se te dificulte y practícalo 10 minutos cada día esta semana.",
        "Cuando quieras rendirte, espera un día antes de decidir.",
        "Anota un esfuerzo tuyo que no salió rápido, pero sí valió la pena."
      ] },
    { id: "identidad", icon: "🌟", color: "#5EEAD4",
      child: "Sé quién soy", fam: "Sabe quién es",
      family: {
        ent: "Hoy parte de su valor puede sentirlo atado a las notas o a los resultados.",
        con: "Empieza a separar su valor de los resultados, aunque a veces todavía pesan.",
        fue: "Suele reconocer que es más que una nota o un premio.",
        sup: "Se valora más allá de los resultados y siente que su edad no la detiene."
      },
      conversa: "¿Qué cosas te hacen valiosa que no tengan nada que ver con ganar?",
      practica: "Que escriba tres cualidades suyas que no dependan de ningún resultado.",
      retos: [
        "Escribe 3 cosas que te gustan de ti que no sean logros ni premios.",
        "Después de un resultado que no esperabas, recuerda algo bueno de ti misma.",
        "Comparte con alguien algo en lo que estás mejorando, sin hablar de notas ni premios."
      ] },
    { id: "proposito", icon: "🌍", color: "#FF6B6B",
      child: "Pienso en el impacto", fam: "Piensa en el impacto",
      family: {
        ent: "Todavía ve los proyectos como algo para ganar o destacar más que para ayudar.",
        con: "Empieza a conectar sus ideas con personas reales, aunque duda de si los problemas pequeños cuentan.",
        fue: "Suele pensar a quién ayuda lo que crea y le da valor a lo pequeño.",
        sup: "Se mueve por el impacto: le importa el problema, gane o no."
      },
      conversa: "¿A quién le ayudaría tu idea si funcionara, aunque fuera a una sola persona?",
      practica: "Que elija un problema pequeño de su comunidad e imagine cómo resolverlo.",
      retos: [
        "Piensa en una persona real a quien le ayudaría tu idea.",
        "Elige un problema pequeño de tu comunidad e imagina cómo resolverlo.",
        "Comparte tu idea pensando en a quién ayuda, no en cuánto ganarías."
      ] },
    { id: "curiosidad", icon: "🚀", color: "#FFC857",
      child: "Quiero descubrir cómo funciona", fam: "Quiere descubrir cómo funciona",
      family: {
        ent: "Ante problemas o herramientas nuevas tiende a esperar o a no tocarlas.",
        con: "Se pregunta por qué pasan las cosas, aunque no siempre las explora.",
        fue: "Suele investigar por su cuenta y animarse a probar.",
        sup: "Experimenta con entusiasmo: ve un problema y piensa cómo probar una solución."
      },
      conversa: "¿Qué fue lo último que aprendiste solo porque te dio curiosidad?",
      practica: "Que explore una app o herramienta nueva sin instrucciones y les cuente tres cosas que descubrió.",
      retos: [
        "Explora una herramienta o app nueva esta semana, sin que nadie te explique todo.",
        "Cuando veas un problema a tu alrededor, pregúntate '¿por qué pasa esto?'.",
        "Elige algo que no entiendas y busca información por tu cuenta."
      ] }
  ],

  /* options[0..3] = 1..4 puntos. v13: reemplazos de redacción para la variante 13+ (índice de opción -> texto).
     Los reemplazos de v13 son una propuesta: validar con 13-17 en el piloto. */
  ITEMS: [
    { id: "Q01", dim: "autoeficacia", stem: "Cuando algo me parece muy difícil...",
      options: ["Pienso que seguramente nunca lo lograré.", "Pienso que necesitaré que alguien lo haga conmigo.", "Pruebo distintas maneras hasta que me sale.", "Me da curiosidad descubrir cómo se resuelve."],
      v13: { options: { 3: "Me interesa descubrir cómo se resuelve." } } },
    { id: "Q02", dim: "autoeficacia", stem: "Cuando alguien me dice que hice algo muy bien...",
      options: ["Pienso que fue solo suerte, nada más.", "Me da miedo no poder repetirlo otra vez.", "Recuerdo lo que practiqué para lograrlo.", "Con práctica puedo llegar más lejos."] },
    { id: "Q03", dim: "autoeficacia", stem: "Cuando veo que otras personas lo hacen mejor que yo...",
      options: ["Siento que nunca las voy a alcanzar.", "Me desanimo y me dan ganas de parar.", "Me fijo en qué hacen para aprender de ellas.", "Me comparo con cómo era yo hace un tiempo."] },

    { id: "Q04", dim: "error", stem: "Cuando me equivoco en algo...",
      options: ["Me siento mal por mucho rato después.", "Prefiero que nadie se dé cuenta.", "Reviso qué pasó para entenderlo.", "Aprendí algo que antes no sabía."] },
    { id: "Q05", dim: "error", stem: "Antes de mostrar un trabajo mío a alguien...",
      options: ["Prefiero no mostrarlo si no está perfecto.", "Me da vergüenza enseñarlo sin terminar.", "Lo muestro cuando ya tiene lo más importante.", "Lo muestro pronto para mejorarlo."],
      v13: { options: { 1: "Me incomoda enseñarlo sin terminar." } } },
    { id: "Q06", dim: "error", stem: "Si algo que hice no funcionó...",
      options: ["Siento que todo lo que hice se perdió.", "Me cuesta volver a intentarlo.", "Busco qué parte puedo cambiar.", "Lo veo como parte normal de aprender."] },

    { id: "Q07", dim: "valentia", stem: "Si tengo una duda en una clase o taller...",
      options: ["Me quedo callada para no parecer tonta.", "Espero a que otra persona pregunte primero.", "Pregunto aunque me den un poco de nervios.", "Pregunto tranquila, porque así aprendo más."],
      v13: { options: { 0: "Me quedo callada para que no piensen que no entiendo.", 3: "Pregunto con tranquilidad, así aprendo más." } } },
    { id: "Q08", dim: "valentia", stem: "Cuando tengo que contar mi idea frente a otras personas...",
      options: ["Prefiero no decir nada.", "Me pongo tan nerviosa que casi no puedo.", "Me pongo nerviosa, pero igual la cuento.", "Tengo ganas de compartirla con todas."],
      v13: { options: { 3: "Quiero compartirla con otras personas." } } },
    { id: "Q09", dim: "valentia", stem: "Si un adulto que no conozco podría ayudarme con mi proyecto...",
      options: ["No me atrevería a hablarle.", "Lo pensaría mucho y quizá no lo haría.", "Le preguntaría si se da la oportunidad.", "Buscaría la forma de contactarlo."] },

    { id: "Q10", dim: "creatividad", stem: "Cuando necesito ideas para resolver un problema...",
      options: ["Siento que a mí no se me ocurre nada.", "Espero a ver qué proponen las demás.", "Se me ocurren algunas ideas.", "Se me ocurren muchas, incluso raras."],
      v13: { options: { 0: "Siento que no soy una persona creativa.", 3: "Se me ocurren muchas, incluso poco comunes." } } },
    { id: "Q11", dim: "creatividad", stem: "Si alguien ya tuvo una idea parecida a la mía...",
      options: ["Pienso que ya no vale la pena seguir.", "Me desanimo, aunque sigo un poco.", "Sigo, porque puedo hacerla a mi manera.", "Me emociona mejorarla con mi toque."] },
    { id: "Q12", dim: "creatividad", stem: "Cuando busco la solución a un problema...",
      options: ["Busco la única respuesta que sea correcta.", "Pruebo la primera idea que se me ocurre.", "Comparo varias opciones antes de elegir.", "Me gusta probar caminos que nadie usa."],
      v13: { options: { 3: "Me gusta probar caminos poco comunes." } } },

    { id: "Q13", dim: "liderazgo", stem: "En un trabajo en grupo...",
      options: ["Espero a que alguien decida por todas.", "Hago solo mi parte y ya.", "Ayudo cuando me lo piden.", "Me aseguro de que todas participen."] },
    { id: "Q14", dim: "liderazgo", stem: "Si necesito ayuda para terminar algo...",
      options: ["Prefiero no pedirla, aunque me cueste.", "La pido solo cuando ya no puedo más.", "La pido cuando la necesito.", "La pido pronto, es trabajo en equipo."] },
    { id: "Q15", dim: "liderazgo", stem: "Si alguien del equipo tiene una idea mejor que la mía...",
      options: ["Prefiero que se haga la mía y no otra.", "Me cuesta aceptarlo.", "La escucho y la tomo en cuenta.", "Me alegra que el proyecto mejore."] },

    { id: "Q16", dim: "emprendedor", stem: "Si alguien me dice que mi idea no le gusta...",
      options: ["Prefiero abandonar mi idea.", "Me pongo triste y prefiero no decir nada.", "Le pregunto por qué piensa eso.", "Quiero entender qué problema tiene."] },
    { id: "Q17", dim: "emprendedor", stem: "Antes de construir una solución para un problema...",
      options: ["Empiezo a construirla de inmediato.", "Pienso en lo que a mí me gustaría.", "Pregunto a algunas personas qué opinan.", "Quiero entender bien el problema real."] },
    { id: "Q18", dim: "emprendedor", stem: "Si tengo que cambiar mi idea original...",
      options: ["Siento que me estoy rindiendo.", "Me cuesta mucho soltarla.", "Lo veo como parte del proceso.", "Me emociona que quede mejor."],
      v13: { options: { 3: "Me motiva que quede mejor." } } },

    { id: "Q19", dim: "perseverancia", stem: "Si algo no funciona rápido...",
      options: ["Pienso que mejor lo dejo.", "Me frustro y me cuesta mucho seguir.", "Sigo intentando un poco más.", "Sé que lo bueno toma su tiempo."] },
    { id: "Q20", dim: "perseverancia", stem: "Cuando algo me exige mucho esfuerzo...",
      options: ["Pienso que no debería ser tan difícil.", "Dudo de si vale la pena seguir.", "Sigo, aunque cueste trabajo.", "El esfuerzo es parte de aprender."] },
    { id: "Q21", dim: "perseverancia", stem: "Cuando dudo de si voy a lograr algo...",
      options: ["Prefiero no intentarlo.", "La duda me detiene.", "Sigo adelante aunque tenga dudas.", "Uso la duda para prepararme."] },

    { id: "Q22", dim: "identidad", stem: "Si no gano un concurso o no logro lo que esperaba...",
      options: ["Siento que yo valgo menos.", "Pienso que no sirvo para esto.", "Recuerdo que soy más que un resultado.", "Lo uso para aprender para la próxima."] },
    { id: "Q23", dim: "identidad", stem: "Sobre mi edad para crear cosas importantes...",
      options: ["Pienso que soy muy joven para eso.", "Creo que debo esperar a ser adulta.", "Puedo empezar poco a poco desde ahora.", "Pienso que mi edad no me detiene."] },
    { id: "Q24", dim: "identidad", stem: "Cuando pienso en las notas del colegio...",
      options: ["Creo que dicen qué tan inteligente soy.", "Me hacen sentir mal conmigo misma.", "Son solo una parte de cómo me va.", "No definen lo que puedo lograr."] },

    { id: "Q25", dim: "proposito", stem: "Pienso que un proyecto o una empresa sirve sobre todo para...",
      options: ["Ganar dinero y nada más.", "Tener éxito y que me reconozcan.", "Resolver un problema y también sostenerse.", "Mejorar la vida de personas o del planeta."] },
    { id: "Q26", dim: "proposito", stem: "Sobre resolver problemas pequeños, pienso que...",
      options: ["No valen la pena, solo importan los grandes.", "Sirven de práctica, nada más.", "Pueden ayudar a algunas personas.", "Cada uno que se resuelve cambia algo real."] },
    { id: "Q27", dim: "proposito", stem: "Probaría un proyecto nuevo solo si...",
      options: ["Estoy segura de que voy a ganar.", "Tengo bastante seguridad de lograrlo.", "Creo que vale la pena, aunque no esté segura.", "Me importa el problema, gane o no gane."] },

    { id: "Q28", dim: "curiosidad", stem: "Cuando veo un problema a mi alrededor...",
      options: ["Prefiero no meterme en eso.", "Pienso que otra persona debería resolverlo.", "Me pregunto por qué pasa.", "Pienso cómo podría probar una solución."],
      v13: { options: { 0: "Prefiero no involucrarme." } } },
    { id: "Q29", dim: "curiosidad", stem: "Cuando aprendo algo nuevo que me interesa...",
      options: ["Lo dejo ahí y sigo con otra cosa.", "Lo recuerdo, pero no busco más.", "Busco más información por mi cuenta.", "Quiero probarlo o usarlo enseguida."] },
    { id: "Q30", dim: "curiosidad", stem: "Frente a una herramienta que no conozco...",
      options: ["Prefiero no tocarla para no dañarla.", "Espero a que me expliquen todo.", "La exploro con cuidado para entenderla.", "Me emociona experimentar y descubrir."],
      v13: { stem: "Frente a una herramienta o tecnología que no conozco...",
             options: { 0: "Prefiero no usarla por si algo sale mal.", 3: "Me motiva experimentar y descubrir cómo funciona." } } }
  ]
};

if (typeof module !== "undefined" && module.exports) { module.exports = FMRA_DATA; }
