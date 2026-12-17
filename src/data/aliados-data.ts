import type { Aliado } from '../interfaces/aliados';

// Para agregar un aliado: copia un bloque, cambia el id y pon su logo en public/Aliados/
export const datos: Aliado[] = [
  {
    id: 1,
    nombre: "Lotus Studio",
    imagen: "/Imagenes/Aliados/Lotus Studio.png",
    categorias: ["Salud mental", "Bienestar emocional", "Empoderamiento femenino"],
    ubicacion: "Veracruz, México",
    pais: "México",
    apoyan: "Chicas adolescentes y jóvenes.",
    ofrecen: "Círculos de charla, talleres de mindfulness y autocuidado, talleres de bienestar emocional, intervención de espacios, acciones solidarias, materiales digitales de apoyo y una comunidad entre chicas.",
    historia: [
      "Lotus es una comunidad creada por y para chicas, inspirada en la flor de loto como símbolo de pureza, resiliencia y despertar. Creamos espacios seguros, presenciales y digitales, donde las chicas pueden tomar un descanso de las redes, hablar sin ser juzgadas y aprender herramientas de autocuidado, mindfulness y salud emocional.",
      "Comenzamos porque hacía falta un espacio para descansar del ruido de las redes sociales y de la constante comparación. Hemos aprendido que cuando una florece, todas florecemos, y que crear una comunidad de apoyo es la forma más fuerte de cuidarnos.",
    ],
    enlaces: [
      { tipo: "instagram", texto: "@lotustudioo_mx", url: "https://www.instagram.com/lotustudioo_mx" },
      { tipo: "tiktok", texto: "@lotustudioo", url: "https://www.tiktok.com/@lotustudioo" },
    ],
  },
  {
    id: 2,
    nombre: "THAT STEAM GIRL",
    imagen: "/Imagenes/Aliados/THAT STEAM GIRL.jpg",
    categorias: ["STEAM"],
    ubicacion: "Santo Domingo, República Dominicana",
    pais: "República Dominicana",
    apoyan: "Está enfocada a todo el mundo, principalmente a mujeres y niñas para que descubran la ciencia.",
    ofrecen: "Una plataforma de divulgación científica que acerca la ciencia a través de artículos, entrevistas, contenido educativo y recursos digitales sobre biotecnología, inteligencia artificial, sostenibilidad y arte, desde una perspectiva accesible y creativa.",
    historia: [
      "Soy una apasionada de la biotecnología y la divulgación científica. Creé este espacio para demostrar que la ciencia puede ser cercana, creativa y comprensible para cualquier persona, combinando conceptos científicos con una estética nostálgica Y2K y analogías populares.",
      "THAT STEAM GIRL nació al observar que muchas personas ven la ciencia como algo difícil o reservado a los laboratorios. He aprendido que la ciencia conecta cuando se comunica de forma cercana y humana: una historia, una pregunta o una conversación pueden despertar la curiosidad.",
    ],
    enlaces: [
      { tipo: "web", texto: "Substack", url: "https://thatsteamgirl.substack.com/p/why-i-created-that-steam-girl" },
    ],
  },
  {
    id: 3,
    nombre: "Apapachos Comitán",
    imagen: "/Imagenes/Aliados/Apapachos Comitán.jpg",
    categorias: ["Labor social"],
    ubicacion: "Comitán, Chiapas, México",
    pais: "México",
    apoyan: "Sectores vulnerables con dificultades para acceder a servicios.",
    ofrecen: "Promueven la participación activa de estudiantes y jóvenes comitecos en actividades de apoyo a quienes más lo necesitan, mediante eventos y programas de voluntariado que contribuyen al bienestar social y comunitario.",
    historia: [
      "Somos un grupo de jóvenes comprometidos con generar un impacto positivo en nuestra comunidad. Impulsamos proyectos sociales, actividades comunitarias y espacios de participación para darle un apapacho al corazón a quienes más lo necesitan.",
      "Todo empezó con una idea loca que se convirtió en un gran proyecto. Creemos que los jóvenes podemos ser agentes de cambio y hemos aprendido que las ideas que al principio parecen extrañas, con pasión y constancia, inspiran a otros a unirse.",
    ],
    enlaces: [
      { tipo: "instagram", texto: "@apapachoscomitan", url: "https://www.instagram.com/apapachoscomitan" },
    ],
  },
  {
    id: 4,
    nombre: "Democracia Sin Miedo",
    imagen: "/Imagenes/Aliados/Democracia Sin Miedo.jpg",
    categorias: ["Igualdad de género"],
    ubicacion: "México",
    pais: "México",
    apoyan: "Personas jóvenes que estudian medio superior, superior y posgrado, principalmente mujeres jóvenes.",
    ofrecen: "Talleres y conferencias de sensibilización sobre lo que sí es la violencia política contra las mujeres en razón de género.",
    historia: [
      "Somos un colectivo feminista de mujeres jóvenes universitarias que busca sensibilizar sobre lo que sí es la violencia política contra las mujeres en razón de género, mediante talleres y conferencias y temas afines como el cuidado de la salud mental y las instituciones que intervienen en la denuncia de este delito. También participamos en medios de comunicación para difundir sus implicaciones.",
      "Fuimos seleccionadas en agosto de 2025 en la primera edición de la convocatoria «Juventudes Autogestoras por la transformación» del INJUVE CDMX. Hemos aprendido desde cómo organizarnos para cumplir los requisitos de las convocatorias hasta cómo responder a las expectativas del público en las conferencias.",
    ],
    enlaces: [
      { tipo: "web", texto: "Linktree", url: "https://linktr.ee/DemocraciaSinMiedo" },
      { tipo: "correo", texto: "sinmiedodemocracia@gmail.com", url: "mailto:sinmiedodemocracia@gmail.com" },
    ],
  },
  {
    id: 5,
    nombre: "Lumen Morelos",
    imagen: "/Imagenes/Aliados/Lumen _ Morelos.png",
    categorias: ["Liderazgo femenino", "STEAM", "Artes"],
    ubicacion: "Morelos, México",
    pais: "México",
    apoyan: "Niñas y jóvenes de Morelos interesadas en ciencia, tecnología, ingeniería, matemáticas y artes.",
    ofrecen: "Somos un proyecto en formación. Queremos construir comunidad, generar espacios seguros para conversar e inspirarnos y, más adelante, organizar talleres, pláticas con referentes y un podcast con historias de mujeres.",
    historia: [
      "Somos Lumen Morelos, parte de Girl Up Lumen, una iniciativa creada por jóvenes de México. Estamos iniciando una comunidad en Morelos para impulsar el liderazgo de niñas y jóvenes en STEM y artes, como un laboratorio de ideas donde podemos equivocarnos, experimentar y convertir ideas en algo real.",
      "Comenzamos porque en Morelos hacen falta espacios accesibles donde niñas y jóvenes se vean reflejadas en STEM y arte. Queremos crear el espacio que nos hubiera gustado tener. Hemos aprendido que no hace falta ser experta para comenzar: se trata de prototipar ideas juntas con lo que tenemos.",
    ],
    enlaces: [
      { tipo: "instagram", texto: "@lumen.mor", url: "https://www.instagram.com/lumen.mor" },
    ],
  },
  {
    id: 6,
    nombre: "Econstars",
    imagen: "/Imagenes/Aliados/Econstars.png",
    categorias: ["Igualdad de género", "Educación financiera"],
    ubicacion: "Lima, Perú",
    pais: "Perú",
    apoyan: "Abierta a toda la comunidad, enfocada principalmente en adolescentes y mujeres jóvenes, para que construyan su independencia financiera.",
    ofrecen: "Ponencias, mentorías y talleres con herramientas financieras para reducir la brecha de género en niñas y adolescentes, dando a conocer oportunidades que promueven el pensamiento crítico y la confianza para descubrir su potencial personal, académico y profesional.",
    historia: [
      "Econstars es una organización juvenil fundada por estudiantes apasionadas por la economía y las finanzas. Nuestro propósito es cerrar la brecha de género en niñas y adolescentes con herramientas financieras prácticas y dinámicas, y promover la autonomía, el pensamiento crítico y la confianza en sus decisiones.",
      "La fundamos porque en nuestro país hay altos índices de violencia de género, generados en buena parte por la dependencia económica. Aunque recién empezamos, hemos visto que es fundamental contar con buena organización y con una comunidad que impulse a más personas a ser agentes de cambio.",
    ],
    enlaces: [
      { tipo: "web", texto: "beacons.ai/econstars", url: "https://beacons.ai/econstars" },
    ],
  },
];