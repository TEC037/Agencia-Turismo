import { PlanItem, RouteLocation } from '../types';

export const COMPANY_INFO = {
  name: 'Boyacá in The World',
  rnt: '50249',
  contactPerson: 'Adriana Marcela Vargas Torres',
  phone: '+57 320 251 7541',
  email: 'contacto@boyacaintheworld.com',
  location: 'Tunja - Boyacá, Colombia',
  chamberOfCommerce: 'Cámara de Comercio de Tunja (CATEC)',
  flightBookingUrl: 'https://www.boyacaintheworld.com/servicios-y-planes/',
  heroTitle: 'Boyacá in The World:\nConecta con el corazón de Colombia',
  heroSubtitle: 'Descubre la magia de un territorio que cuenta historias a través de sus paisajes, su gente y sus tradiciones.',
  purposeTitle: 'Nuestro Propósito',
  purposeDescription: 'No solo organizamos viajes; creamos conexiones auténticas. Conectamos a viajeros conscientes con la riqueza cultural, los saberes ancestrales y las comunidades locales de Boyacá, fomentando un turismo responsable que honra nuestra tierra.'
};

export const IMAGES = {
  hero: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA8Up3y2Gd54Qr2SkYiSysru-E4_BJuCSsPzheRq7CKMlaUDAnUJeJ93lroYhLOBfqPhveD1sZfgGlkxNcb0uIUEt1yJBVmPAeu4iAo_5BVmrrZ1LYGZmNUjyFS6UUwR43B9k8ipqV9Vbgf0hA2blnUjaQiaQU3oW8QN7HzJf0cYdUK8pjUBRU-yu5HXaTLwNs14rpy7BFeYEZJVTlEu-3RCN61bzg8ArcKeY9jW9hefNpwLBaEu3Is',
  tejiendoPaz: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAk0oCAHhTwhIGe9g0sSm4LnHxliS3BMBXQAfEev_R7UCWGJgLZoaOqqI6czeevTa3sE30RVHSXCBUk-T0wT666iTDQh4KeemksLTFylymuAPUukBvh9yj38CGmwdxilldVX2ISBkkvXMtY6DXw25KbcV2PeeeZcncWSyUsi_gDiKnOK7-F-ap7YZFo1jycCzUeRxlHEAxSz9HCw549hG0rjG4kzE2HrVE3bSIgfk09D_oTwXkElCcw',
  esmeraldas: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCXP46PlMAxI8iTin8dGF0P61oX7I1hEaKFVwWdWYyp5n6AEiISJV_HHQLBXKxgoidPcbZ4bul-CKT4FZ2O56g0clMqtqZqkw1IK9ypXeugz1_Wy2C8cIXgDA714pJDuxuGQGtzprffpeGbJIdZU3ox3q4KFnZFaglRLhDFHvZBCUvznSBhQVogHBmhtACbnCr_HMVfEjUOCH3U6qYrpEBjbcthAyE3hjRcBRHGmMf94LFcnqmGU01n',
  ecologico: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDK1Xf12_7s4GWjmbEW6TWl5VwMycE8cIQ-B90b78Q-PrmL39sYcBuV7p8sOZiVZTp_OL2zjxmNeikVCK26MGah8wxdUAeElt9HwTv8_eMFH0iejtMm8mH6KqrE-eEpdNijAfLRc9YFX0gLLE_gjuDlBH8jIf-8I9bWJkwy7-UQJlkPSwFuvLti6xZU_Nt4L8uqXl56VmRmbHf-k9FvHZ-Y3OtrrQbP_z891cTptUH4nirFjogydDpZ',
  villaDeLeyva: 'https://images.unsplash.com/photo-1596401057633-531032216325?auto=format&fit=crop&q=80&w=1200',
  gastronomia: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=1200',
  torrentismo: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=1200'
};

export const PLANS_DATA: PlanItem[] = [
  {
    id: 'circuito-tejiendo-paz',
    title: 'Circuito Tejiendo Paz',
    subtitle: 'Recorrido inmersivo por la tradición artesanal y textil de Boyacá',
    category: 'Cultura',
    duration: '4 Días / 3 Noches',
    priceEstimate: 'Desde $890.000 COP / pers',
    departure: 'Bogotá D.C. o Punto de Encuentro Tunja',
    image: IMAGES.tejiendoPaz,
    shortDescription: 'Un recorrido inmersivo por la tradición artesanal y textil, conociendo de cerca a los maestros tejedores, hilanderas y artesanos de la lana y el barro.',
    fullDescription: 'Sumérgete en un viaje participativo de 4 días por los monumentos patrios y pueblos de maestros artesanos. Vivirás talleres reales de telar de pedal, cardado de lana de oveja, moldeo de cerámica de barro y degustación de gastronomía tradicional boyacense en Tunja, Paipa, Villa de Leyva, Ráquira y Chiquinquirá.',
    itinerary: [
      {
        dayOrStep: 'Día 1',
        title: 'Historia Colonial y Tejeduría en Tunja',
        activities: [
          'Salida desde Bogotá o punto de encuentro en Tunja',
          'Desayuno típico en ruta con almojábanas y queso de hoja',
          'Visita guiada al histórico Puente de Boyacá',
          'Taller interactivo de lana con hilanderas tradicionales',
          'Almuerzo típico boyacense y City Tour por Tunja patrimonial'
        ]
      },
      {
        dayOrStep: 'Día 2',
        title: 'Aguas Termales, Pantano de Vargas y Villa de Leyva',
        activities: [
          'Recorrido por el Monumento a los 14 Lanceros en Pantano de Vargas',
          'Paseo por el Lago de Sochagota y circuito hídrico en Paipa',
          'Traslado hacia la deslumbrante Villa de Leyva',
          'Visita a la famosa Casa Terracota y Centro de Investigación Paleontológico',
          'Cena y alojamiento en hotel colonial'
        ]
      },
      {
        dayOrStep: 'Día 3',
        title: 'Cueva, Torrentismo y Fósiles en Santa Sofía',
        activities: [
          'Excursión a Santa Sofía y aventura controlada',
          'Torrentismo en la majestuosa cascada La Juetera',
          'Exploración de la cueva arqueológica y Museo El Fósil',
          'Cena gastronómica de autor con ingredientes locales'
        ]
      },
      {
        dayOrStep: 'Día 4',
        title: 'Alfarería en Ráquira y Basílica de Chiquinquirá',
        activities: [
          'Visita a Ráquira, la capital artesanal de Colombia',
          'Taller interactivo de moldeo en barro con maestros alfareros',
          'Traslado a Chiquinquirá: Parque Julio Flórez e Iglesia de la Renovación',
          'Santuario Mariano de la Virgen de Chiquinquirá',
          'Retorno a la ciudad de origen con registro de experiencia'
        ]
      }
    ],
    highlights: [
      'Taller interactivo directo con maestros tejedores y alfareros',
      'Ingreso al Puente de Boyacá y Pantano de Vargas',
      'Torrentismo y cuevoteca en Santa Sofía con guías certificados',
      'Gastronomía autóctona: puchero, masato, moscote y cuajada con melado'
    ],
    inclusions: [
      'Transporte especial de turismo ida y vuelta',
      'Alojamiento en hoteles seleccionados (3 noches)',
      'Alimentación según programa (Desayunos, Almuerzos típicos y Cenas)',
      'Materiales para talleres de lana y barro',
      'Guía turístico especializado acreditado y tarjeta de asistencia médica'
    ],
    locationCoords: [5.5353, -73.3678],
    locationName: 'Tunja & Circuito Central',
    featured: true
  },
  {
    id: 'experiencia-esmeraldas',
    title: 'Experiencia de Esmeraldas y Minería',
    subtitle: 'Ruta inmersiva del brillo verde ancestral boyacense',
    category: 'Esmeraldas',
    duration: '2 Días / 1 Noche',
    priceEstimate: 'Desde $650.000 COP / pers',
    departure: 'Punto de encuentro Tunja / Chiquinquirá',
    image: IMAGES.esmeraldas,
    shortDescription: 'Adéntrate en el fascinante mundo de la minería esmeraldífera, descubriendo la historia, la pasión de sus mineros y tallando tu propia gema.',
    fullDescription: 'Una vivencia auténtica en el cinturón esmeraldífero de Boyacá. Recibe la inducción de seguridad, recorre frentes de explotación a cielo abierto y túneles mineros, aprende las técnicas tradicionales de "guaqueo" o lavado de tierra en quebrada, conoce acueductos indígenas ancestrales y participa en un taller privado de talla de esmeralda colombiana.',
    itinerary: [
      {
        dayOrStep: 'Día 1',
        title: 'Inducción Minera, Acueducto Indígena y Túneles',
        activities: [
          'Encuentro y charla de seguridad con geólogos y mineros de la región',
          'Entrega de elementos de protección personal (casco, botas, linterna)',
          'Parada histórica en acueducto precolombino e inspección de cortes de roca',
          'Recorrido guiado por socavón minero y reconocimiento de vetas de berilo',
          'Demostración de extracción responsable y lavado de tierra ("guaqueo")',
          'Almuerzo campesino en finca panelera tradicional con molienda de bueyes'
        ]
      },
      {
        dayOrStep: 'Día 2',
        title: 'Taller de Talla de Esmeraldas y Gemología',
        activities: [
          'Desayuno de campo con guarapo dulce y cuajada en miel',
          'Taller práctico con maestro lapidario: talla y pulido de tu esmeralda',
          'Charla sobre características de las esmeraldas colombianas (4C)',
          'Comercialización justa y visita a artesanos de joyería verde',
          'Cierre del viaje y entrega de certificado de la vivencia'
        ]
      }
    ],
    highlights: [
      'Ingreso seguro a socavón minero con guías locales experimentados',
      'Experiencia de "guaqueo" o bateo de esmeraldas en quebrada',
      'Molienda con bueyes y degustación de panela caliente recién hecha',
      'Taller interactivo para tallar tu propia piedra verde'
    ],
    inclusions: [
      'Equipo de protección personal completo para minería',
      'Guianza por geólogo/minero nativo',
      'Almuerzo típico de finca y degustaciones paneleras',
      'Muestra mineralógica para el taller de talla',
      'Tarjeta de asistencia médica con cobertura especial'
    ],
    locationCoords: [5.6183, -73.8169],
    locationName: 'Muzo & Cinturón Esmeraldífero',
    featured: true
  },
  {
    id: 'pasadia-ecologico-navideno',
    title: 'Pasadía Ecológico y Navideño',
    subtitle: 'Conecta con la biodiversidad del páramo y el brillo festivo',
    category: 'Naturaleza',
    duration: '1 Día',
    priceEstimate: 'Desde $240.000 COP / pers',
    departure: 'Bogotá / Tunja',
    image: IMAGES.ecologico,
    shortDescription: 'Conecta con la biodiversidad del páramo en una jornada de senderismo responsable y contempla los alumbrados navideños más espectaculares de Boyacá.',
    fullDescription: 'Disfruta de la majestuosidad de los frailejones en el ecosistema de páramo, visita la impresionante Cascada del 70 de 120 metros de caída libre y atraviesa túneles históricos. En temporada festiva, el pasadía concluye con la ruta de alumbrados navideños por Corrales, Nobsa, Tibasosa y la iluminación monumental del Puente de Boyacá.',
    itinerary: [
      {
        dayOrStep: 'Jornada Mañana',
        title: 'Senderismo en Páramo y Cascada del 70',
        activities: [
          'Salida temprana hacia la reserva natural',
          'Caminata ecológica interpretativa entre frailejones centenarios',
          'Avistamiento de aves endémicas y explicación de recarga hídrica',
          'Llegada al mirador de la gran Cascada del 70 (120m de altura)',
          'Almuerzo campesino sustentable'
        ]
      },
      {
        dayOrStep: 'Jornada Tarde / Noche',
        title: 'Atravieso de Túneles e Iluminación Navideña',
        activities: [
          'Pasada por túneles históricos esculpidos en la montaña',
          'Aparición del atardecer sobre los valles boyacenses',
          'Recorrido nocturno por los pueblos pesebre (Corrales, Nobsa, Tibasosa)',
          'Cierre en los senderos luminosos del Puente de Boyacá'
        ]
      }
    ],
    highlights: [
      'Contemplación de frailejones en su hábitat natural',
      'Vista espectacular a la Cascada del 70 (120m)',
      'Aves endémicas y flora de alta montaña',
      'Ruta festiva de luces de navidad patrimonio boyacense'
    ],
    inclusions: [
      'Transporte de turismo con aire acondicionado',
      'Guía ecoturístico y baquiano de páramo',
      'Desayuno y almuerzo típico regional',
      'Entradas a reservas y parqueadero',
      'Seguro de accidentes'
    ],
    locationCoords: [5.7231, -72.9306],
    locationName: 'Páramos de Sugamuxi & Cascada del 70',
    featured: true
  },
  {
    id: 'ruta-gastronomica-sabores-ancestrales',
    title: 'Ruta Gastronómica Sabores Ancestrales',
    subtitle: 'Del campo a la mesa: amansados, piquetes y dulces tradicionales',
    category: 'Gastronomía',
    duration: '2 Días / 1 Noche',
    priceEstimate: 'Desde $480.000 COP / pers',
    departure: 'Tunja / Paipa',
    image: IMAGES.gastronomia,
    shortDescription: 'Descubre los secretos culinarios boyacenses: la changua con almojábana, el queso Paipa de origen, el piquete boyacense y los sabajones de Tibasosa.',
    fullDescription: 'Un deleite para el paladar en los municipios gastronómicos por excelencia. Visita fábricas artesanales de queso Paipa con denominación de origen, amasaderos tradicionales en Sutamarchán y Garagoa, parcelas de feijoa en Tibasosa y picanterías centenarias.',
    itinerary: [
      {
        dayOrStep: 'Día 1',
        title: 'El Valle de los Sabores y Piquete Boyacense',
        activities: [
          'Desayuno campesino: changua con huevo de campo, calado y queso',
          'Visita a quesería en Paipa y cata guiada de Queso Paipa D.O.',
          'Almuerzo: Piquete boyacense tradicional en Sutamarchán',
          'Recorrido por viñedos y cava de vino artesanal'
        ]
      },
      {
        dayOrStep: 'Día 2',
        title: 'Feijoa de Tibasosa y Dulces de Iza',
        activities: [
          'Desayuno con arepas boyacenses hechas en tiesto de barro',
          'Visita a cultivo orgánico de feijoa en Tibasosa y degustación de sabajón',
          'Paseo por el pintoresco parque de Iza y muestra de postres tradicionales',
          'Cierre gastronómico y regreso a Tunja'
        ]
      }
    ],
    highlights: [
      'Cata oficial de Queso Paipa Denominación de Origen',
      'Preparación de arepa boyacense en tiesto de arcilla',
      'Degustación de productos de feijoa en Tibasosa',
      'Gran piquete boyacense de leña'
    ],
    inclusions: [
      'Transporte privado, guía gastronómico',
      'Todas las catas y degustaciones',
      'Alojamiento 1 noche en posada rural',
      'Tarjeta médica'
    ],
    locationCoords: [5.7824, -73.1165],
    locationName: 'Paipa, Tibasosa & Iza',
    featured: false
  },
  {
    id: 'aventura-cuevoteca-torrentismo',
    title: 'Aventura Cuevoteca & Torrentismo',
    subtitle: 'Adrenalina pura entre cañones, cascadas y subterráneos',
    category: 'Aventura',
    duration: '2 Días / 1 Noche',
    priceEstimate: 'Desde $520.000 COP / pers',
    departure: 'Tunja / Villa de Leyva',
    image: IMAGES.torrentismo,
    shortDescription: 'Para los amantes de la aventura responsable: descenso por la Cascada La Juetera y espeleología en las misteriosas cueva de Santa Sofía.',
    fullDescription: 'Siente la fuerza del agua y la tierra boyacense. Este plan integra deportes de aventura adaptados con el más alto estándar de seguridad: descenso en cuerda por cascadas, navegación subterránea en cueva natural y caminata de cañón.',
    itinerary: [
      {
        dayOrStep: 'Día 1',
        title: 'Torrentismo en Cascada La Juetera',
        activities: [
          'Equipamiento con arneses y casco homologado UIAA',
          'Práctica de descenso en rapel seco',
          'Descenso de 35 metros por la Cascada La Juetera',
          'Almuerzo energizante de montaña'
        ]
      },
      {
        dayOrStep: 'Día 2',
        title: 'Espeleología en Cuevoteca y Cañón de la Periquera',
        activities: [
          'Caminata por el Cañón de la Periquera',
          'Exploración de la cueva con linternas frontales y guías espeleólogos',
          'Observación de formaciones calcáreas (estalactitas y estalagmitas)',
          'Acatamiento de normas de conservación del ecosistema'
        ]
      }
    ],
    highlights: [
      'Torrentismo de 35m con equipo certificado',
      'Ruta espeleológica en caverna natural',
      'Fotografía digital de aventura incluida',
      'Alojamiento de montaña con fogata'
    ],
    inclusions: [
      'Instructores de rescate y aventura certificados',
      'Equipo completo de torrentismo y espeleología',
      'Alimentación de montaña',
      'Póliza de seguro extremo'
    ],
    locationCoords: [5.6322, -73.6011],
    locationName: 'Santa Sofía & La Periquera',
    featured: false
  }
];

export const ROUTE_LOCATIONS: RouteLocation[] = [
  {
    id: 'tunja-historica',
    name: 'Tunja Patrimonial y Puente de Boyacá',
    municipality: 'Tunja',
    category: 'Cultura',
    coords: [5.5353, -73.3678],
    description: 'Capital histórica con tesoros de arquitectura colonial, el altar de la patria en el Puente de Boyacá y talleres de lana de oveja.',
    image: IMAGES.hero,
    keyAttractions: ['Puente de Boyacá', 'Casa del Escribano Don Juan de Vargas', 'Catedral Metropolitana', 'Paredón de los Mártires']
  },
  {
    id: 'villa-de-leyva',
    name: 'Villa de Leyva & Casa Terracota',
    municipality: 'Villa de Leyva',
    category: 'Cultura',
    coords: [5.6373, -73.5262],
    description: 'Monumento nacional con la plaza de empedrado más grande de Colombia, museos paleontológicos y gastronomía de autor.',
    image: IMAGES.villaDeLeyva,
    keyAttractions: ['Plaza Mayor', 'Casa Terracota', 'Museo El Fósil', 'Convento del Santo Ecce Homo']
  },
  {
    id: 'raquira-barro',
    name: 'Ráquira: Ciudad de Olleros',
    municipality: 'Ráquira',
    category: 'Cultura',
    coords: [5.5383, -73.6339],
    description: 'La capital artesanal de Colombia, famosa por sus fachadas multicolor y las manos mágicas que moldean la arcilla.',
    image: IMAGES.tejiendoPaz,
    keyAttractions: ['Plaza de las Esculturas de Barro', 'Talleres alfareros en vivo', 'Basílica de Nuestra Señora de la Candelaria']
  },
  {
    id: 'muzo-esmeraldas',
    name: 'Muzo & Cinturón Minero',
    municipality: 'Muzo / San Pablo de Borbur',
    category: 'Esmeraldas',
    coords: [5.6183, -73.8169],
    description: 'El epicentro mundial de las esmeraldas de más alta pureza, con vivencias mineras reales, socavones y molienda de caña.',
    image: IMAGES.esmeraldas,
    keyAttractions: ['Socavones mineros', 'Quebradas de guaqueo', 'Fincas paneleras tradicionales', 'Talleres de lapidarios']
  },
  {
    id: 'paipa-sochagota',
    name: 'Paipa & Lago de Sochagota',
    municipality: 'Paipa',
    category: 'Naturaleza',
    coords: [5.7824, -73.1165],
    description: 'Capital termal de Colombia con el majestuoso Monumento a los 14 Lanceros en el Pantano de Vargas.',
    image: IMAGES.ecologico,
    keyAttractions: ['Pantano de Vargas', 'Lago de Sochagota', 'Termales de Paipa', 'Queserías D.O.']
  },
  {
    id: 'santa-sofia-aventura',
    name: 'Santa Sofía & Cañón de la Periquera',
    municipality: 'Santa Sofía',
    category: 'Aventura',
    coords: [5.6322, -73.6011],
    description: 'Tierra de aventuras subterráneas, cascadas torrentosas como La Juetera y ecosistemas de cañón.',
    image: IMAGES.torrentismo,
    keyAttractions: ['Cascada La Juetera', 'Cuevoteca subterránea', 'Paso del Ángel', 'Observatorio astronómico Muisca']
  },
  {
    id: 'chiquinquira-basilica',
    name: 'Chiquinquirá & Ciudad Mariana',
    municipality: 'Chiquinquirá',
    category: 'Cultura',
    coords: [5.6189, -73.8153],
    description: 'Capital religiosa de Colombia con la emblemática Basílica de la Virgen de Chiquinquirá y artesanías en tagua.',
    image: IMAGES.tejiendoPaz,
    keyAttractions: ['Basílica de la Virgen', 'Parque Julio Flórez', 'Iglesia de la Renovación', 'Talleres de tagua y guitarras']
  }
];

export const DIFFERENTIATORS = [
  {
    icon: 'handshake',
    title: 'Hospitalidad',
    description: 'Un trato cálido y personalizado que te hará sentir como en casa desde el primer momento.'
  },
  {
    icon: 'fingerprint',
    title: 'Autenticidad',
    description: 'Experiencias genuinas, diseñadas junto a las comunidades para mostrar la verdadera esencia local.'
  },
  {
    icon: 'public',
    title: 'Orgullo Regional',
    description: 'Compartimos con pasión la historia, sabores y colores que hacen de Boyacá un destino único.'
  }
];
