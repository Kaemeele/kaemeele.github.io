const projects = [
  {
    id: 'bullycars',
    name: 'BullyCars Full-Stack',
    category: ['fullstack', 'backend'],
    badge: 'FULL-STACK · MICROSERVICIOS',
    summary:
      'Plataforma integral de estética automotriz y taller de alto desempeño con React, API Node/Express + Gemini AI y 10 microservicios Spring Boot.',
    tags: ['React', 'TypeScript', 'Spring Boot', 'Kafka', 'Docker', 'Gemini AI'],
    highlights: [
      '10 microservicios Spring Boot con Eureka Server, API Gateway, MySQL y Apache Kafka.',
      'Frontend React + TypeScript + Tailwind con panel BullyConnect, agenda de citas y asistente técnico BullyBot.',
      'Orquestación completa mediante Docker Compose y proxy inverso Nginx.',
    ],
    repo: 'https://github.com/Kaemeele/BullyCars',
  },
  {
    id: 'android-car-launcher',
    name: 'Android Car Launcher',
    category: ['mobile'],
    badge: 'ANDROID · KOTLIN',
    summary:
      'Launcher automotriz nativo en Kotlin y Jetpack Compose (Material 3) para pantallas Android de vehículos.',
    tags: ['Kotlin', 'Jetpack Compose', 'OBD2 ELM327', 'GPS', 'GitHub Actions'],
    highlights: [
      'Telemetría GPS en vivo, brújula y alertas por límite de velocidad.',
      'Cliente OBD2 Bluetooth (ELM327) con parser dedicado y pruebas unitarias.',
      'Comandos de voz (SpeechRecognizer) y respuestas habladas (TextToSpeech).',
    ],
    repo: 'https://github.com/Kaemeele/android-car-launcher',
  },
  {
    id: 'huertohogar',
    name: 'HuertoHogar',
    category: ['fullstack', 'backend'],
    badge: 'E-COMMERCE FULL-STACK',
    summary:
      'Tienda online de frutas, verduras y productos orgánicos con React, Vite, API Express y backend Spring Boot.',
    tags: ['React', 'Vite', 'Express', 'Spring Boot', 'Docker', 'Nginx'],
    highlights: [
      'Catálogo de productos orgánicos con API REST y proxy Nginx.',
      'Dual-backend: API Express ligera y backend Java Spring Boot.',
      'Despliegue contenerizado con Dockerfile multi-stage y Docker Compose.',
    ],
    repo: 'https://github.com/Kaemeele/HuertoHogar',
  },
  {
    id: 'pokemongofullstack',
    name: 'PokemonGoFullStack',
    category: ['fullstack', 'backend'],
    badge: 'API JWT · REACT',
    summary:
      'Aplicación Full-Stack temática de Pokémon con API REST asegurada con Spring Security + JWT y frontend en React.',
    tags: ['React', 'Spring Boot', 'Spring Security', 'JWT', 'Maven'],
    highlights: [
      'Autenticación y autorización stateless con JWT.',
      'Controladores versionados (V1 / V2) y manejo global de excepciones.',
      'Frontend React con rutas protegidas y gestión de sesión.',
    ],
    repo: 'https://github.com/Kaemeele/PokemonGoFullStack',
  },
  {
    id: 'biblioteca-fullstack',
    name: 'Biblioteca Full-Stack',
    category: ['fullstack'],
    badge: 'CRUD FULL-STACK',
    summary:
      'Sistema de gestión de biblioteca con API REST en Java Spring Boot y cliente web en React + Vite.',
    tags: ['Java', 'Spring Boot', 'React', 'Vite', 'REST API'],
    highlights: [
      'Arquitectura limpia separada en capas Controller, Service y Model.',
      'Interfaz web desacoplada con cliente HTTP configurado por entorno.',
    ],
    repo: 'https://github.com/Kaemeele/biblioteca-fullstack',
  },
];

const grid = document.getElementById('projects-grid');
const filterBtns = document.querySelectorAll('.filter-btn');
const modal = document.getElementById('project-modal');
const modalTitle = document.getElementById('modal-title');
const modalBadge = document.getElementById('modal-badge');
const modalDesc = document.getElementById('modal-desc');
const modalHighlights = document.getElementById('modal-highlights');
const modalTags = document.getElementById('modal-tags');
const modalLink = document.getElementById('modal-link');

document.getElementById('year').textContent = new Date().getFullYear();

function renderProjects(filter = 'all') {
  const filtered =
    filter === 'all' ? projects : projects.filter((p) => p.category.includes(filter));

  grid.innerHTML = filtered
    .map(
      (p) => `
      <article class="project-card">
        <div>
          <div class="project-top">
            <span class="project-type">${p.badge}</span>
          </div>
          <h3>${p.name}</h3>
          <p>${p.summary}</p>
        </div>
        <div>
          <div class="tags" style="margin-bottom: 0.9rem;">
            ${p.tags.map((t) => `<span>${t}</span>`).join('')}
          </div>
          <div class="project-actions">
            <button class="link-btn" data-id="${p.id}">Ver detalles →</button>
            <a class="repo-link" href="${p.repo}" target="_blank" rel="noreferrer">GitHub ↗</a>
          </div>
        </div>
      </article>
    `
    )
    .join('');

  grid.querySelectorAll('.link-btn').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.dataset.id));
  });
}

function openModal(id) {
  const project = projects.find((p) => p.id === id);
  if (!project) return;
  modalBadge.textContent = project.badge;
  modalTitle.textContent = project.name;
  modalDesc.textContent = project.summary;
  modalHighlights.innerHTML = `<ul>${project.highlights.map((h) => `<li>${h}</li>`).join('')}</ul>`;
  modalTags.innerHTML = project.tags.map((t) => `<span>${t}</span>`).join('');
  modalLink.href = project.repo;
  modal.hidden = false;
  modal.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  modal.hidden = true;
  modal.setAttribute('aria-hidden', 'true');
}

modal.addEventListener('click', (e) => {
  if (e.target.dataset.close === 'true') closeModal();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modal.hidden) closeModal();
});

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderProjects(btn.dataset.filter);
  });
});

renderProjects();
