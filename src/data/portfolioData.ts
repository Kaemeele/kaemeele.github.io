export type ProjectCategory = 'all' | 'fullstack' | 'mobile' | 'microservices' | 'java-kotlin';

export interface ProjectCard {
  id: string;
  code: string;
  tier: 'S-RANK' | 'A-RANK' | 'B-RANK';
  title: string;
  subtitle: string;
  image?: string;
  categories: Exclude<ProjectCategory, 'all'>[];
  summary: string;
  highlights: string[];
  stack: string[];
  repoUrl?: string;
  demoUrl?: string;
  isPrivateRepo?: boolean;
  metrics: { label: string; value: string }[];
}

export const OPERATOR_PROFILE = {
  name: 'Camilo Pérez',
  handle: 'Kaemeele',
  role: 'Analista Programador | Desarrollador Full Stack & Mobile',
  status: 'DISPONIBLE PARA PRÁCTICA PROFESIONAL / FULL STACK',
  location: 'Santiago, Chile',
  coords: '33.4489° S, 70.6693° W',
  email: 'cmlprzst@gmail.com',
  linkedin: 'https://www.linkedin.com/in/cmlprz/',
  github: 'https://github.com/Kaemeele',
  stats: [
    { label: 'BACKEND / JAVA & SPRING', value: 92 },
    { label: 'MOBILE / KOTLIN & COMPOSE', value: 88 },
    { label: 'FRONTEND / REACT & TS', value: 86 },
    { label: 'AUTOMATION / KUKA & DOCKER', value: 94 },
  ],
};

export const PROJECTS: ProjectCard[] = [
  {
    id: 'wild-and-tame',
    code: 'OP-00 // REALTIME PVP GAME',
    tier: 'S-RANK',
    title: 'Wild & Tame TCG',
    subtitle: 'Full-Stack Web Game · Realtime PvP',
    image: '/screenshots/wild-and-tame.png',
    categories: ['fullstack'],
    summary:
      'Juego de cartas coleccionables (TCG) competitivo en navegador con combates tácticos por líneas, gestión de recursos, deckbuilder oficial de 40 cartas, modo contra IA y duelos PvP multijugador en tiempo real mediante salas con código de 4 letras, presencia en vivo y sincronización autoritativa por host.',
    highlights: [
      'Combates tácticos por líneas, gestión de recursos y deckbuilder oficial de 40 cartas.',
      'Modo PvE contra IA y duelos PvP multijugador en tiempo real con salas de 4 letras.',
      'Presencia en vivo y sincronización autoritativa por host sobre Supabase Realtime y WebSockets.',
    ],
    stack: ['React', 'Vite', 'TypeScript', 'Tailwind CSS', 'Supabase Realtime', 'WebSockets', 'Vercel'],
    demoUrl: 'https://wild-and-tame.vercel.app/',
    isPrivateRepo: true,
    metrics: [
      { label: 'MODOS', value: 'IA + PVP LIVE' },
      { label: 'SYNC', value: 'WEBSOCKETS' },
    ],
  },
  {
    id: 'bullycars',
    code: 'OP-01 // MICROSERVICIOS',
    tier: 'S-RANK',
    title: 'BullyCars Full-Stack',
    subtitle: 'Ecosistema Automotriz · 10 Microservicios + IA',
    image: '/screenshots/bullycars.png',
    categories: ['fullstack', 'microservices'],
    summary:
      'Plataforma integral de estética automotriz y taller de alto desempeño con frontend React/TypeScript, API Node/Express con Gemini AI y 10 microservicios Spring Boot.',
    highlights: [
      '10 microservicios independientes en Java Spring Boot con Eureka Server, API Gateway, MySQL y Apache Kafka.',
      'Frontend React 19 + TypeScript + Tailwind con panel de taller (BullyConnect), agenda de citas y asistente técnico BullyBot.',
      'Orquestación completa en Docker Compose con proxy inverso Nginx y respaldo local automático.',
    ],
    stack: ['React', 'TypeScript', 'Spring Boot', 'Kafka', 'Docker', 'Gemini AI'],
    repoUrl: 'https://github.com/Kaemeele/BullyCars',
    metrics: [
      { label: 'SERVICIOS', value: '10+' },
      { label: 'ARQUITECTURA', value: 'EVENT-DRIVEN' },
    ],
  },
  {
    id: 'android-car-launcher',
    code: 'OP-02 // ANDROID NATIVO',
    tier: 'S-RANK',
    title: 'Android Car Launcher',
    subtitle: 'Launcher Automotriz · Kotlin & OBD2',
    image: '/screenshots/android-car-launcher.svg',
    categories: ['mobile'],
    summary:
      'Launcher automotriz nativo desarrollado en Kotlin y Jetpack Compose (Material 3) optimizado para pantallas Android de vehículos (1280x720 landscape).',
    highlights: [
      'Telemetría GPS en tiempo real con LocationManager, brújula dinámica y alertas por límite de velocidad.',
      'Cliente Bluetooth OBD2 (ELM327) con parser dedicado y suite de pruebas unitarias.',
      'Control por voz (SpeechRecognizer) y respuestas habladas (TextToSpeech) con CI en GitHub Actions.',
    ],
    stack: ['Kotlin', 'Jetpack Compose', 'OBD2 ELM327', 'GPS', 'GitHub Actions'],
    repoUrl: 'https://github.com/Kaemeele/android-car-launcher',
    metrics: [
      { label: 'PLATAFORMA', value: 'ANDROID' },
      { label: 'CI/CD', value: 'GRADLE TESTS' },
    ],
  },
  {
    id: 'huertohogar',
    code: 'OP-03 // E-COMMERCE',
    tier: 'A-RANK',
    title: 'HuertoHogar',
    subtitle: 'Tienda Online Orgánica · Dual Backend',
    image: '/screenshots/huertohogar.png',
    categories: ['fullstack', 'microservices'],
    summary:
      'Plataforma e-commerce Full-Stack de productos orgánicos con React, Vite, API Express ligera y backend Java Spring Boot.',
    highlights: [
      'Arquitectura desacoplada con frontend React + Vite y proxy inverso Nginx.',
      'Soporte para API Express ligera y backend Spring Boot en puerto 8080.',
      'Despliegue contenerizado con Dockerfile multi-stage y Docker Compose.',
    ],
    stack: ['React', 'Vite', 'Express', 'Spring Boot', 'Docker', 'Nginx'],
    repoUrl: 'https://github.com/Kaemeele/HuertoHogar',
    metrics: [
      { label: 'STACK', value: 'REACT + JAVA' },
      { label: 'DEPLOY', value: 'DOCKER' },
    ],
  },
  {
    id: 'pokemongofullstack',
    code: 'OP-04 // SEGURIDAD JWT',
    tier: 'A-RANK',
    title: 'PokemonGoFullStack',
    subtitle: 'API REST Segura + Cliente React',
    image: '/screenshots/pokemongo.png',
    categories: ['fullstack', 'microservices'],
    summary:
      'Aplicación Full-Stack temática con autenticación stateless JWT en Spring Security, endpoints versionados y cliente React.',
    highlights: [
      'Autenticación y control de acceso basado en tokens JWT con filtros personalizados.',
      'Controladores REST versionados (V1 / V2) y manejo global de excepciones.',
      'Frontend React con rutas protegidas y gestión de estado de sesión.',
    ],
    stack: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'React'],
    repoUrl: 'https://github.com/Kaemeele/PokemonGoFullStack',
    metrics: [
      { label: 'AUTH', value: 'JWT STATELESS' },
      { label: 'API', value: 'V1 / V2' },
    ],
  },
  {
    id: 'biblioteca-fullstack',
    code: 'OP-05 // CRUD ENTERPRISE',
    tier: 'B-RANK',
    title: 'Biblioteca Full-Stack',
    subtitle: 'Gestión de Catálogo · Spring + React',
    image: '/screenshots/biblioteca.png',
    categories: ['fullstack'],
    summary:
      'Sistema de gestión de biblioteca estructurado en capas limpias con backend Spring Boot (Maven) y frontend React + Vite.',
    highlights: [
      'Separación clara en Controller, Service, Model y manejo centralizado de errores.',
      'Cliente web React desacoplado con variables de entorno configurables.',
    ],
    stack: ['Java', 'Spring Boot', 'React', 'Vite', 'REST API'],
    repoUrl: 'https://github.com/Kaemeele/biblioteca-fullstack',
    metrics: [
      { label: 'PATRÓN', value: 'MVC / CAPAS' },
      { label: 'BUILD', value: 'MAVEN + VITE' },
    ],
  },
  {
    id: 'proyectos-java-duoc',
    code: 'OP-06 // JAVA DESKTOP & JDBC',
    tier: 'A-RANK',
    title: 'Proyectos Java Duoc UC',
    subtitle: 'POO, Swing, MVC, DAO & MySQL JDBC',
    image: '/screenshots/duoc-java.svg',
    categories: ['java-kotlin'],
    summary:
      'Colección de proyectos en Java aplicando Programación Orientada a Objetos, interfaces gráficas en Swing, patrón MVC/DAO y persistencia con MySQL JDBC.',
    highlights: [
      'Arquitectura MVC + DAO desacoplada para acceso a datos relacionales.',
      'Conexión directa a MySQL mediante JDBC con manejo seguro de consultas.',
      'Interfaces de escritorio en Java Swing orientadas a gestión administrativa.',
    ],
    stack: ['Java', 'Swing', 'MVC / DAO', 'MySQL', 'JDBC'],
    repoUrl: 'https://github.com/Kaemeele/proyectos-java-duoc',
    metrics: [
      { label: 'PATRÓN', value: 'MVC + DAO' },
      { label: 'DB', value: 'MYSQL JDBC' },
    ],
  },
  {
    id: 'coworkhub',
    code: 'OP-07 // KOTLIN CONSOLE',
    tier: 'A-RANK',
    title: 'CoWorkHub',
    subtitle: 'Gestión de Coworking · Corrutinas & Tests',
    image: '/screenshots/coworkhub.svg',
    categories: ['java-kotlin'],
    summary:
      'Sistema en Kotlin para la gestión de espacios de coworking con Programación Orientada a Objetos, operaciones asíncronas mediante corrutinas y pruebas unitarias.',
    highlights: [
      'Modelado de salas, reservas y tarifas aplicando POO en Kotlin.',
      'Ejecución asíncrona con kotlinx-coroutines.',
      'Suite de pruebas unitarias automatizadas con Gradle.',
    ],
    stack: ['Kotlin', 'Gradle', 'Corrutinas', 'POO', 'Unit Tests'],
    repoUrl: 'https://github.com/Kaemeele/CoWorkHub',
    metrics: [
      { label: 'ASYNC', value: 'COROUTINES' },
      { label: 'CALIDAD', value: 'UNIT TESTS' },
    ],
  },
  {
    id: 'saludtotal',
    code: 'OP-08 // KOTLIN CONSOLE',
    tier: 'A-RANK',
    title: 'SaludTotal',
    subtitle: 'Gestión de Boxes Médicos · Sealed Class',
    image: '/screenshots/saludtotal.svg',
    categories: ['java-kotlin'],
    summary:
      'Aplicación de consola en Kotlin para gestionar ingreso, salida, cálculo de tarifas y cierre de turno de boxes médicos con estados tipados y corrutinas.',
    highlights: [
      'Jerarquía polimórfica de boxes (General, Especialidad, Urgencia) y estados con sealed class.',
      'Simulación de sensores físicos mediante corrutinas (suspend fun / delay).',
      'Consultas funcionales con filter, map, sumOf y groupBy.',
    ],
    stack: ['Kotlin', 'Gradle', 'Sealed Class', 'Corrutinas', 'POO'],
    repoUrl: 'https://github.com/Kaemeele/SaludTotal',
    metrics: [
      { label: 'ESTADOS', value: 'SEALED CLASS' },
      { label: 'ASYNC', value: 'COROUTINES' },
    ],
  },
];

export const STACK_LOADOUT = [
  {
    slot: 'SLOT 01 // BACKEND & APIS',
    title: 'Java 21, Spring Boot & Realtime',
    items: ['Java 21', 'Spring Boot', 'Spring Security / JWT', 'Supabase Realtime', 'WebSockets', 'Node.js & Express'],
  },
  {
    slot: 'SLOT 02 // FRONTEND WEB',
    title: 'React, TypeScript & Tailwind',
    items: ['React', 'Vite', 'TypeScript', 'Tailwind CSS', 'HTML5 / CSS3'],
  },
  {
    slot: 'SLOT 03 // MOBILE NATIVO',
    title: 'Android & Kotlin',
    items: ['Kotlin', 'Jetpack Compose', 'Material 3', 'MVVM / Servicios', 'Bluetooth OBD2 & GPS'],
  },
  {
    slot: 'SLOT 04 // DATOS, CLOUD & KUKA',
    title: 'Bases de Datos, Cloud & Robótica',
    items: ['MySQL & Oracle PL/SQL', 'Docker & Compose', 'Vercel & AWS', 'GitHub Actions CI', 'Robots KUKA & Automatización'],
  },
];
