/* Spanish words for the "try it" cards on the product pages, one entry per product slug.
   Same shape as TEXT in demos.js: every list has the same number of entries as the English one.
   A text that is missing, or a list of another length, shows in English instead.
   Words in curly brackets stay as they are. Plain text only. No dashes in the copy, same as the English. */
window.I18N_DEMOS = window.I18N_DEMOS || {};
window.I18N_DEMOS.es = {
  "winston-build-guide": {
    title: "Winston",
    tag: "ejemplo",
    label: "Conversación de ejemplo con Winston",
    more: "Otra cosa",
    chat: {
      brief: ["Resumen del día", "Buenos días. En Perth hay 31 grados y sol.", "Hoy tienes dos cosas: inventario a las 9:30 y el contador a las 14:00.", "En las noticias: un nuevo fallo en un cortafuegos. Conviene actualizar."],
      mail: ["Resume mi correo", "Hay tres correos por responder.", "El más urgente: un proveedor pregunta por la entrega del viernes. Mi borrador:", "\"Hola, Mia: el viernes antes de las 10 nos viene bien. Raymond\""],
      send: ["Envíalo", "Enviado."],
      warm: ["Hazlo más cercano", "\"Hola, Mia: ¡gracias por preguntar! El viernes antes de las 10 es perfecto. Buena semana. Raymond\""],
      leave: ["Déjalo para luego", "De acuerdo. Se queda en tu bandeja de entrada."],
      lease: ["Busca el contrato", "Lo encontré en tu disco externo.", "Contrato-alquiler-tienda.pdf"],
      shot: ["Mándame una captura", "Aquí tienes la primera página."],
      open: ["Ábrelo en mi Mac", "Listo. Ya está en tu pantalla."],
      pref: ["Recuerda: correos cortos", "Anotado. A partir de ahora, correos cortos."],
      reply: ["Responde a Mia sobre el viernes", "\"Hola, Mia: el viernes antes de las 10, perfecto. Raymond\"", "Corto, como te gusta."]
    },
    note: "Los mensajes son inventados. Tu propio Winston trabaja con tu correo, tus archivos y tu calendario."
  },

  "deskmate": {
    title: "Deskmate",
    tag: "respuestas de ejemplo",
    label: "Preguntas de ejemplo para Deskmate",
    rows: ["Respuesta", "Fuente", "Control de conflictos", "Vigencia"],
    asks: [
      ["Cambiar un turno", "¿Puedo cambiar un turno con un compañero?", "No. El gerente de la tienda tiene que aprobar el cambio antes de que sea válido.", "rostering-and-leave.md, sección 4", "ninguno", "rostering-and-leave.md en vigor desde el 1 de abril de 2026"],
      ["Devolución", "¿Cuánto tiempo tiene un cliente que cambió de opinión?", "30 días, si el artículo está sin usar, conserva las etiquetas y trae el comprobante de compra.", "returns-and-refunds-policy-v2-0.md, sección 2", "una versión anterior (returns-and-refunds-policy-v1-4-FINAL.md, 15 de junio de 2023) dice 14 días; se usó la versión vigente", "returns-and-refunds-policy-v2-0.md en vigor desde el 1 de septiembre de 2025"],
      ["Fondo de caja", "¿Con cuánto dinero abre cada caja?", "$300 por caja.", "store-opening-closing.md, Opening", "ninguno", "store-opening-closing.md no tiene fecha de vigencia, así que no puedo confirmar que sea la actual"],
      ["Pensiones", "¿Qué fondo de pensiones usamos?", "No encontré esto en los documentos de la empresa que tengo. Pregúntale a tu responsable."]
    ],
    note: "El bot incluye los 8 documentos de esta tienda inventada, en inglés. Aquí las respuestas están traducidas."
  },

  "sme-security-starter-kit": {
    title: "Revisión de dos minutos",
    tag: "4 preguntas",
    label: "Una revisión rápida para equipos pequeños",
    step: "Pregunta {n} de 4",
    q: [
      "Alguien se va hoy. ¿Podrías enumerar todas las cuentas que aún puede abrir?",
      "Roban un portátil. ¿Todos saben cuál es el primer paso?",
      "¿Sabes qué proveedor podría hacerle más daño a tu negocio?",
      "¿Tu equipo ha recibido algún recordatorio de seguridad este mes?"
    ],
    yes: "Sí",
    no: "No lo sé",
    end: ["Ninguna brecha en estas cuatro. Muy bien.", "1 brecha. Esta plantilla la cubre:", "{n} brechas. Estas plantillas las cubren:"],
    again: "Repetir la revisión",
    note: "El pack trae las cuatro plantillas. Empieza por la brecha que más te preocupe."
  },

  "sme-security-incident-response-runbook": {
    title: "¿Qué acaba de pasar?",
    tag: "primeros pasos",
    label: "Primeros pasos para cinco incidentes comunes",
    hour: "Primera hora",
    items: [
      ["Enlace falso", "Alguien hizo clic en un enlace falso", "Cambia la contraseña enseguida y confirma que la MFA está activa.", "Busca en el buzón reglas de reenvío o inicios de sesión que no reconozcas.", "Lo siguiente en la plantilla: avisar al equipo."],
      ["Archivos bloqueados", "Un ransomware bloqueó tus archivos", "Desconecta el dispositivo de la red. No lo apagues salvo que te lo indiquen.", "No pagues ningún rescate sin consultar a un abogado y a tu aseguradora.", "Lo siguiente en la plantilla: revisar tus copias de seguridad."],
      ["Portátil perdido", "Se perdió o robaron un portátil", "Bloquéalo o bórralo a distancia si puedes.", "Cambia las contraseñas de las cuentas que tenía abiertas.", "Lo siguiente en la plantilla: la denuncia a la policía y qué datos guardaba."],
      ["Cuenta tomada", "Otra persona entró en una cuenta", "Fuerza un cambio de contraseña y cierra todas las sesiones activas.", "Revisa los registros de actividad en busca de cambios que no hiciste.", "Lo siguiente en la plantilla: comprobar que el intruso no pueda volver a entrar."],
      ["Fuga de datos", "Quizá se filtraron datos de clientes", "Averigua exactamente qué datos quedaron expuestos y a quién afectan.", "Guarda los registros antes de que se sobrescriban o caduquen.", "Lo siguiente en la plantilla: a quién podrías tener que avisar."]
    ],
    tip: "Marca lo que ya hiciste.",
    done: "Bien. Ahora anótalo en el registro de incidentes.",
    note: "La plantilla también trae una guía de gravedad, una lista de contactos, un registro de incidentes y tres formularios."
  },

  "sme-it-onboarding-offboarding-checklist": {
    title: "¿Quién puede abrir qué?",
    tag: "matriz de acceso",
    label: "Qué puertas puede abrir cada rol",
    doors: ["Correo", "App de trabajo", "Sistema financiero", "Permisos admin", "Acceso remoto", "Datos de clientes"],
    state: { yes: "Abierta", full: "Acceso total", view: "Solo ver", some: "Limitado", no: "Cerrada" },
    roles: ["Personal", "Gerencia", "Finanzas", "Contratista"],
    start: "{role}: {n} de 6 puertas abiertas.",
    leave: "El último día de Sam",
    leaving: "Sam se va hoy. Toca cada puerta abierta para cerrarla. Por cerrar: {n}.",
    done: "Todo cerrado. La salida de Sam queda firmada en el registro.",
    note: "Son los roles iniciales de la plantilla. Cámbialos para que encajen con tu equipo."
  },

  "sme-vendor-risk-assessment-matrix": {
    title: "Puntúa a un proveedor",
    tag: "puntuación real",
    label: "Puntúa a un proveedor con la fórmula del libro de Excel",
    names: ["Sensibilidad de los datos", "Importancia para el negocio", "Acceso a sistemas", "Exposición normativa"],
    means: [
      ["Sin acceso a tus datos", "Solo datos públicos o de contacto básicos", "Información interna, como presupuestos y planes", "Datos personales de clientes o del personal", "Datos financieros, de salud o de identidad, o contraseñas"],
      ["Sin impacto real. Fácil de resolver", "Una molestia menor durante uno o dos días", "Frena el trabajo de forma notable", "Se detiene una actividad clave. Resolverlo sale caro", "El negocio se detiene en cuestión de horas"],
      ["Sin acceso a tus sistemas ni a tu local", "Acceso limitado a un sistema de bajo riesgo", "Acceso a varios sistemas del negocio", "Acceso amplio a sistemas o dispositivos", "Acceso de administrador a los sistemas principales"],
      ["Sin datos regulados ni confidenciales", "Obligaciones menores, como una lista básica de contactos", "Hay obligaciones sobre datos personales o confidencialidad", "Se aplican normas importantes de privacidad o finanzas", "Una filtración obligaría a notificarla"]
    ],
    tip: "Toca los números para puntuar tú.",
    vendors: ["Contabilidad", "Soporte de TI", "Limpieza"],
    tiers: ["Bajo", "Medio", "Alto", "Crítico"],
    todo: ["Solo una revisión básica. Sin cuestionario.", "Envía el cuestionario y revisa las respuestas.", "Envía el cuestionario y pide pruebas.", "Cuestionario, pruebas y un plan de salida por escrito."],
    note: "El libro hace esto con hasta 30 proveedores y luego puntúa a cada uno con 30 preguntas de seguridad."
  },

  "sme-security-awareness-poster-pack": {
    title: "Póster del mes",
    label: "Los 12 pósteres, uno por mes",
    names: ["Piensa antes de hacer clic", "Una cuenta, una contraseña", "Una contraseña no basta", "Bloquea antes de irte", "Actualiza. Reinicia. Repite.", "Verifica antes de pagar", "Piensa antes de pegar", "Cuida los datos como el dinero", "Wi-Fi seguro, trabajo seguro", "Conecta solo lo que sea de confianza", "Protege tu espacio", "¿Ves algo? Dilo"],
    prev: "Póster anterior",
    next: "Póster siguiente",
    note: "12 pósteres en inglés, listos para imprimir en A4 o US Letter y editables en PowerPoint."
  },

  "sme-ai-usage-policy-tool-vetting-kit": {
    title: "¿Puede ir en una IA?",
    tag: "guía de colores",
    label: "Elige el color de cada dato",
    colours: [["Verde", "Público"], ["Ámbar", "Interno"], ["Rojo", "Confidencial"], ["Nunca", "Prohibido"]],
    items: ["Una lista de precios pública", "El borrador de un procedimiento interno", "El nombre y el teléfono de un cliente", "La contraseña del Wi-Fi de la oficina", "Notas de una reunión sin datos personales", "Un contrato con un proveedor"],
    tip: "¿De qué color es esto?",
    rules: ["cualquiera puede verlo.", "no es secreto, pero no es para gente de fuera.", "si se filtra, causaría daño, pérdidas o vergüenza.", "secretos que dan acceso a cuentas, sistemas o dinero. En ninguna herramienta de IA."],
    right: "Correcto. {c}: {r}",
    wrong: "Esa no es. {c}: {r}",
    next: "Siguiente",
    end: "{n} de 6 correctas",
    after: "La política trae la guía completa, y puedes cambiar los ejemplos para que encajen con tu negocio.",
    again: "Jugar otra vez",
    note: "El kit trae 27 reglas, 6 preguntas filtro para cada herramienta nueva y los formularios para aplicarlo todo."
  },

  "sme-essential-eight-quick-start-kit": {
    title: "¿En qué nivel estás?",
    tag: "Essential Eight",
    label: "Cómo las ocho protecciones marcan tu nivel",
    names: ["Autenticación multifactor", "Copias de seguridad", "Parches del sistema", "Parches de aplicaciones", "Limitar administradores", "Limitar macros de Office", "Reforzar aplicaciones", "Control de aplicaciones"],
    level: "Nivel {n}",
    overall: "Total",
    rule: "Tu nivel total es el más bajo de los ocho.",
    first: "Cierra primero esta brecha: {x}.",
    l1: "El Nivel 1 es donde la ASD sugiere que empiecen las pequeñas empresas.",
    l2: "El Nivel 2 es hasta donde llega este kit.",
    tip: "Toca una fila para subirla.",
    reset: "Empezar de nuevo",
    all: "Todo al Nivel 1",
    note: "El libro calcula tu nivel a partir de 71 verificaciones en lenguaje claro."
  },

  "math-kingdom": {
    title: "Math Kingdom",
    tag: "batalla corta",
    label: "Una batalla corta de Math Kingdom",
    modes: ["Sumas y restas", "Multiplicar"],
    tip: "Resuelve y dispara.",
    fire: "Fuego",
    del: "Borrar",
    hit: "¡En el blanco! {n} más.",
    miss: "Esta vez no. {q} = {a}",
    win: "¡Salvaste el castillo!",
    lose: "El dragón entró en el castillo.",
    again: "Jugar otra vez",
    note: "El juego completo tiene tres mundos, dragones jefe y problemas con enunciado."
  },

  "kokos-quest": {
    title: "Koko's Quest",
    tag: "3 puertas",
    label: "Tres puertas de Koko's Quest",
    tiers: ["6 a 8 años", "8 a 10 años", "10 a 12 años"],
    tip: "Responde para abrir la puerta.",
    open: "¡La puerta está abierta!",
    wrong: "Esa no es. Prueba otra vez.",
    end: "Tres puertas, tres plátanos. ¡Koko lo logró!",
    again: "Jugar otra vez",
    note: "Las preguntas están en inglés. En el juego completo también corres, saltas y esquivas pinchos."
  },

  "robot-bit": {
    title: "Robot Bit",
    tag: "primer nivel",
    label: "El primer nivel de Robot Bit",
    tip: "Ordena tarjetas para recoger las dos baterías y pulsa Ejecutar.",
    ops: ["Avanzar", "Izquierda", "Derecha"],
    slot: "Tarjeta {n}: {op}. Toca para quitarla.",
    run: "Ejecutar",
    clear: "Borrar todo",
    empty: "Primero toca una tarjeta de abajo para añadirla.",
    fall: "La tarjeta {n} sacó a Bit del camino. Corrígela y ejecuta otra vez.",
    left: "No quedan tarjetas, pero falta una batería.",
    win: "¡Las dos baterías! Usaste {n} tarjetas.",
    best: "No se puede hacer con menos.",
    shorter: "¿Puedes hacerlo con {n}?",
    note: "El juego completo tiene 24 niveles y pistas para cuando te atasques."
  }
};
