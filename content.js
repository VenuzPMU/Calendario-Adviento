/* Cartas editables del calendario de Emily. */
const calendarContent = [
  {
    "title": "La primera puerta",
    "message": "Peque, quería hacerte un regalo que te acompañara más de un día. Así salieron estas 24 puertas: algunas tienen fotos tuyas, otras guardan un plan y varias son cosas que quería decirte hace rato. Ábrelas de a poquitos. Me hizo ilusión prepararlo pensando en ti."
  },
  {
    "title": "La sonrisa que elegí",
    "message": "Esta foto me gusta mucho. Tienes esa sonrisa que me dan ganas de mirar un ratito más. No sé si te acuerdas cuándo te la tomaste, pero yo la guardé porque sales preciosa y porque quería que apareciera en tu calendario.",
    "photo": "media/emily-03.jpeg",
    "alt": "Emily sonriendo en un retrato"
  },
  {
    "title": "Una hora para nosotros",
    "message": "Te debo una hora contigo y con el celular guardado. Escoge qué hacemos y el día que te venga bien; te preparo un ticket para que no quede en un «ya, algún día». Puede ser un paseo, algo rico o una película en casa.",
    "choices": [
      "Paseo y conversación",
      "Algo rico para compartir",
      "Película y abrazo"
    ],
    "answer": "Ya quedó, Peque. Esa hora es tuya: tú eliges el día y yo me encargo de estar presente.",
    "ticket": {
      "label": "Vale por una hora juntos",
      "terms": "Un solo canje en la fecha elegida. No se puede reutilizar."
    }
  },
  {
    "title": "La de la gorra",
    "message": "Siempre me da risa lo linda que sales en esta foto acomodándote la gorra. Me gusta porque no parece posada; eres tú, en uno de esos momentos simples que a mí se me quedan.",
    "photo": "media/emily-06.jpeg",
    "alt": "Emily con una gorra"
  },
  {
    "title": "Ganaste uñas pintadas gratis",
    "message": "¡Peque, te ganaste un vale por uñas pintadas! Elige el color o el diseño y pon la fecha en que quieras usarlo. Yo me encargo del regalo. Descarga tu ticket y guárdalo: vale por un solo canje.",
    "choices": [
      "Rojo navideño",
      "Rosa o nude",
      "El diseño que yo elija"
    ],
    "answer": "Listo, ese es el diseño. Cuando llegue el día, vamos y yo invito.",
    "ticket": {
      "label": "Vale por uñas pintadas gratis",
      "terms": "Válido por un solo canje, únicamente en la fecha elegida. El mismo ticket no se puede reutilizar."
    }
  },
  {
    "title": "Una foto solo porque sí",
    "message": "Hoy no hay reto ni pregunta. Solo quería dejarte esta foto porque me gusta verte así. Y sí: sales muy bonita, Peque. No necesitas hacer nada especial para que me encante mirarte.",
    "photo": "media/emily-01.jpeg",
    "alt": "Retrato de Emily"
  },
  {
    "title": "Tú eliges la tarde",
    "message": "Para esta tarde no hace falta armar un plan enorme. Elige lo que te provoca y yo pongo el tiempo: pasear un rato, cocinar juntos o quedarnos viendo una película. Esta vez sí lo agendamos, ¿ya?",
    "choices": [
      "Paseo sin apuro",
      "Cocinar con lo que haya",
      "Peli y algo para picar"
    ],
    "answer": "Trato hecho. Lo organizamos para el día que te provoque."
  },
  {
    "title": "Tu mirada",
    "message": "Esta foto con lentes me encanta. Tienes una mirada bien bonita y en esta se nota un montón. Te la dejo por aquí para que tengas otra de tus fotos en este pequeño recorrido.",
    "photo": "media/emily-02.jpeg",
    "alt": "Emily con lentes"
  },
  {
    "title": "Mi respuesta sincera",
    "message": "Te hago una pregunta fácil: si hoy pudiéramos elegir cualquier plan, ¿qué crees que escogería yo? Toca para ver si acertaste.",
    "revealLabel": "Descubrir mi respuesta",
    "revealText": "Un plan sencillo contigo. Caminar, conversar o quedarnos tranquilos me gusta más que hacer algo complicado, si estamos juntos y sin apuro."
  },
  {
    "title": "Una postal para Peque",
    "message": "Esta foto frente al espejo merecía su propia postal. Mírala con calma y luego toca para leer lo que te escribiría detrás.",
    "photo": "media/emily-04.jpeg",
    "alt": "Emily frente al espejo",
    "revealLabel": "Dar vuelta a la postal",
    "revealText": "«Peque, ojalá pudieras verte un ratito como te veo yo. No tienes que posar ni salir perfecta; me gustas tú, así como eres»."
  },
  {
    "title": "Tres promesas chiquitas",
    "message": "Hay cosas que prefiero prometerte y cumplir en vez de escribirte frases grandotas. Toca aquí; te dejo tres que sí quiero poner en práctica.",
    "revealLabel": "Leer mis promesas",
    "revealText": "Escucharte sin apurarme a responder. Hacer espacio para nosotros aunque la semana esté movida. Y si te digo que voy a hacer algo, acordarme y cumplirlo. Si me equivoco, reconocerlo y conversarlo contigo."
  },
  {
    "title": "La portada de nuestro diciembre",
    "message": "Si nuestra historia tuviera una canción para este diciembre, tú la escogerías. Elige el estilo y mándame cuál pondrías; prometo aprenderme el coro, aunque desafine un poco.",
    "photo": "media/emily-12.jpeg",
    "alt": "Retrato de Emily",
    "choices": [
      "Una para cantar fuerte",
      "Una tranquila",
      "Una que me quieras dedicar"
    ],
    "answer": "Ya tengo el estilo. Ahora mándame la canción que pondrías primera en nuestra lista."
  },
  {
    "title": "Hola, Peque",
    "message": "Hola, Peque. Puse esta puerta porque a veces se me pasa preguntarte cómo estás y no quiero que eso se vuelva costumbre. Cuando la abras, cuéntame cómo te fue hoy, aunque sea con un audio cortito."
  },
  {
    "title": "Tu foto de hoy",
    "message": "Otra foto tuya para el calendario. Me gusta que haya distintas versiones de ti aquí: arreglada, distraída, riéndote… todas me recuerdan lo mucho que me gusta tenerte cerca.",
    "photo": "media/emily-08.jpeg",
    "alt": "Retrato de Emily"
  },
  {
    "title": "Vale por una tarde elegida por ti",
    "message": "Este vale es para una cita a tu gusto. Elige el plan y la fecha; cuando descargues el ticket, ya queda anotado. Puede ser algo tranquilo en casa o salir un rato. Yo me encargo de organizar lo que escojas. Un solo canje, obvio.",
    "choices": [
      "Merienda y paseo",
      "Juegos en casa",
      "Película y algo rico"
    ],
    "answer": "Esa es nuestra cita entonces. Escoge el día y yo la preparo.",
    "ticket": {
      "label": "Vale por una cita juntos",
      "terms": "Válido por un solo canje, únicamente en la fecha elegida. El mismo ticket no se puede reutilizar."
    }
  },
  {
    "title": "Lo que quiero que sepas",
    "message": "Si hoy te pesa algo, me lo puedes contar como te salga. No tienes que arreglarlo para que yo lo entienda. Voy a tratar de escucharte primero y preguntarte si quieres que te acompañe o que pensemos juntos qué hacer.",
    "photo": "media/emily-10.jpeg",
    "alt": "Emily en una selfie"
  },
  {
    "title": "Adivina qué preparé",
    "message": "Pista: tiene fotos tuyas, tiene 24 partes y me tuvo un buen rato escogiendo qué poner en cada una. ¿Ya sabes qué es?",
    "revealLabel": "Ver la respuesta",
    "revealText": "Tu calendario, Peque. Lo fui armando con tus fotos y con cosas que quería compartir contigo. Cuando se termine diciembre, igual quiero seguir teniendo esos detallitos contigo."
  },
  {
    "title": "Una favorita tuya",
    "message": "De todas las fotos de este calendario, ¿cuál sientes más tuya? Esta es una de mis favoritas, pero quiero saber cuál escogerías tú. Después me cuentas qué te gusta de esa.",
    "photo": "media/emily-09.jpeg",
    "alt": "Emily en un retrato frente al espejo"
  },
  {
    "title": "La canción que sigue",
    "message": "Para la próxima salida hagamos una lista entre los dos: tú pones una canción, yo pongo otra. Elige con qué ánimo empezamos y mándame la primera.",
    "choices": [
      "Algo para cantar",
      "Algo para bailar",
      "Algo tranquilo"
    ],
    "answer": "Perfecto, así arranca nuestra lista. Mándame la canción cuando quieras."
  },
  {
    "title": "Un retrato para guardar",
    "message": "Esta foto me encanta, pero también quería dejarte algo más que un cumplido. Quiero hablarte con más calma, incluso cuando esté cansado o molesto. No siempre me va a salir perfecto; sí quiero darme cuenta y corregirlo.",
    "photo": "media/emily-05.jpeg",
    "alt": "Emily frente al espejo"
  },
  {
    "title": "Mi tiempo también es tuyo",
    "message": "Hoy te prometo algo simple: cuando tengamos nuestro rato para conversar, voy a dejar el celular a un lado y escucharte bien. Quiero saber qué te hizo reír, qué te preocupó o qué tienes ganas de contarme."
  },
  {
    "title": "Ponle título a esta escena",
    "message": "Mírala como si fuera una escena de una película sobre ti. Piensa qué título le pondrías y luego toca para ver el mío.",
    "photo": "media/emily-11.jpeg",
    "alt": "Emily sonriendo en una selfie",
    "revealLabel": "Ver mi título",
    "revealText": "«Emily siendo Emily». Me gusta cuando estás en tu mundo, haciendo tus cosas a tu manera. Yo feliz de acompañarte desde cerquita."
  },
  {
    "title": "Mañana es la última",
    "message": "Mañana ya es Navidad y se acaba el calendario. Antes de la última puerta, gracias por abrirlas y seguirme el juego. Ojalá te hayas reído o hayas encontrado alguna foto que te guste. Mañana te dejo lo más importante.",
    "photo": "media/emily-07.jpeg",
    "alt": "Retrato de Emily"
  },
  {
    "title": "Feliz Navidad, mi Peque",
    "message": "Peque, ya es Navidad. No tengo una forma perfecta de decirte todo esto, así que te lo digo simple: te quiero muchísimo y me hace feliz tenerte en mi vida. Gracias por ser tú, Emily, y por dejarme llamarte Peque.\n\nTambién quiero hablarte con sinceridad. Sé que a veces mi actitud o mi manera de reaccionar puede hacerte sentir mal. No quiero justificarlo ni quedarme solo en pedir perdón. Para el año que viene quiero trabajar en eso: escucharte hasta el final, pensar antes de contestar y hablarte con más calma, incluso cuando estemos molestos. Si me equivoco, quiero reconocerlo y hacerme cargo.\n\nQuiero cuidar mejor nuestro tiempo, cumplir lo que te prometa y demostrarte con hechos que me importas. Sé que decirlo es fácil; lo que cuenta es cómo te trato cada día, y ahí quiero mejorar de verdad.\n\nGracias por acompañarme este año. Ojalá el nuevo nos traiga más paciencia, más risas y muchos ratitos nuestros. Para empezar el 2027, escoge nuestra primera cita del año: tú eliges el plan y el día, y yo la preparo. Feliz Navidad, Emily. Te quiero, mi Peque.",
    "photo": "media/emily-03.jpeg",
    "alt": "Emily sonriendo",
    "final": true,
    "choices": [
      "Paseo y algo rico",
      "Noche de juegos o peli en casa",
      "Una salida sorpresa sencilla"
    ],
    "answer": "Nuestra primera cita del 2027 queda anotada. Escoge la fecha y yo empiezo a organizarla.",
    "ticket": {
      "label": "Vale por nuestra primera cita del 2027",
      "terms": "Un solo canje en la fecha elegida. No se puede reutilizar."
    }
  }
];
