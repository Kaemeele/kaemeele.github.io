import { useState } from 'react';
import { ExternalLink, Layers, X, ChevronRight, Monitor, Lock, Play } from 'lucide-react';
import { PROJECTS, ProjectCard, ProjectCategory } from '../data/portfolioData';

const FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'Todos' },
  { id: 'fullstack', label: 'Full-Stack' },
  { id: 'java-kotlin', label: 'Java / Kotlin' },
  { id: 'mobile', label: 'Mobile / Android' },
  { id: 'microservices', label: 'Microservicios' },
];

export function ProjectsSection() {
  const [filter, setFilter] = useState<ProjectCategory>('all');
  const [selected, setSelected] = useState<ProjectCard | null>(null);

  const visibleProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.categories.includes(filter));

  return (
    <section id="proyectos" className="border-b border-[#F1F5F9]/10 bg-[#0D0D0F] py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#E63946]">
              ARCHIVE // DECK DE PROYECTOS
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#F1F5F9] sm:text-4xl">
              Misiones &amp; Sistemas Construidos
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtrar proyectos">
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`rounded-md border px-3.5 py-2 font-mono text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? 'border-[#FF7B00] bg-[#FF7B00]/15 text-[#FF7B00]'
                      : 'border-[#F1F5F9]/10 bg-[#16171C] text-[#94A3B8] hover:border-[#E63946]/50 hover:text-[#F1F5F9]'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* TCG Cards Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="group relative flex flex-col justify-between rounded-xl border border-[#F1F5F9]/10 bg-[#16171C] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#E63946]/70 hover:shadow-[0_12px_35px_rgba(230,57,70,0.12)]"
            >
              <div>
                {/* TCG Header */}
                <div className="mb-4 flex items-center justify-between gap-2 border-b border-[#F1F5F9]/10 pb-3">
                  <span className="font-mono text-[11px] font-semibold text-[#94A3B8]">
                    {project.code}
                  </span>
                  <span className="rounded border border-[#FF7B00]/40 bg-[#FF7B00]/10 px-2 py-0.5 font-mono text-[10px] font-bold text-[#FF7B00]">
                    {project.tier}
                  </span>
                </div>

                {/* TCG Visual Frame */}
                <div className="mb-4 aspect-video w-full overflow-hidden rounded-lg border border-[#F1F5F9]/10 bg-[#0D0D0F]">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={`Vista previa de ${project.title}`}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 font-mono text-[11px] text-[#94A3B8]">
                      <Monitor className="h-5 w-5 text-[#E63946]" />
                      <span>
                        {project.demoUrl
                          ? 'LIVE WEB GAME // REALTIME PVP'
                          : project.categories.includes('mobile')
                            ? 'NATIVE ANDROID // 1280×720'
                            : 'JAVA / KOTLIN // CONSOLE & DESKTOP'}
                      </span>
                    </div>
                  )}
                </div>

                <h3 className="text-xl font-bold text-[#F1F5F9] group-hover:text-[#FF7B00] transition-colors">
                  {project.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-[#E63946]">{project.subtitle}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">{project.summary}</p>
              </div>

              <div className="mt-6 space-y-4">
                {/* Mini TCG Metrics */}
                <div className="grid grid-cols-2 gap-2">
                  {project.metrics.map((m) => (
                    <div key={m.label} className="rounded bg-[#0D0D0F] px-3 py-2">
                      <span className="block font-mono text-[10px] text-[#94A3B8]">{m.label}</span>
                      <span className="font-mono text-xs font-bold text-[#F1F5F9]">{m.value}</span>
                    </div>
                  ))}
                </div>

                {/* Stack Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-[#F1F5F9]/10 bg-[#0D0D0F] px-2.5 py-1 font-mono text-[11px] text-[#94A3B8]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Card Footer */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#F1F5F9]/10 pt-4">
                  <div className="flex items-center gap-3">
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded bg-[#FF7B00] px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#0D0D0F] transition-colors hover:bg-[#ff9129]"
                      >
                        <Play className="h-3 w-3" />
                        Ver Demo
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setSelected(project)}
                      className="inline-flex items-center gap-1 font-mono text-xs font-bold text-[#FF7B00] hover:underline cursor-pointer"
                    >
                      <Layers className="h-3.5 w-3.5" />
                      Inspeccionar
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  {project.isPrivateRepo || !project.repoUrl ? (
                    <span
                      aria-disabled="true"
                      className="inline-flex items-center gap-1 rounded border border-[#F1F5F9]/10 bg-[#0D0D0F] px-2.5 py-1 font-mono text-[10px] text-[#94A3B8]"
                    >
                      <Lock className="h-3 w-3 text-[#E63946]" />
                      Código Privado (Bajo solicitud)
                    </span>
                  ) : (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs text-[#94A3B8] hover:text-[#F1F5F9]"
                    >
                      Código <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Detail Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative w-full max-w-xl rounded-xl border border-[#E63946]/50 bg-[#16171C] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="absolute top-4 right-4 rounded-md border border-[#F1F5F9]/15 bg-[#0D0D0F] p-1.5 text-[#94A3B8] hover:text-[#F1F5F9] cursor-pointer"
              aria-label="Cerrar"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="font-mono text-xs font-bold text-[#FF7B00]">
              {selected.code} · {selected.tier}
            </span>
            <h3 className="mt-1 text-2xl font-extrabold text-[#F1F5F9]">{selected.title}</h3>
            <p className="mt-1 font-mono text-xs text-[#E63946]">{selected.subtitle}</p>
            {selected.image && (
              <div className="mt-4 aspect-video w-full overflow-hidden rounded-lg border border-[#F1F5F9]/10 bg-[#0D0D0F]">
                <img
                  src={selected.image}
                  alt={`Vista previa de ${selected.title}`}
                  className="h-full w-full object-cover object-top"
                />
              </div>
            )}
            <p className="mt-4 text-sm leading-relaxed text-[#94A3B8]">{selected.summary}</p>

            <div className="mt-5 rounded-lg border border-[#F1F5F9]/10 bg-[#0D0D0F] p-4">
              <span className="mb-2 block font-mono text-[11px] font-bold uppercase tracking-wider text-[#F1F5F9]">
                Arquitectura &amp; Puntos Clave
              </span>
              <ul className="space-y-2 text-sm text-[#94A3B8]">
                {selected.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF7B00]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {selected.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-[#F1F5F9]/10 bg-[#0D0D0F] px-2.5 py-1 font-mono text-[11px] text-[#F1F5F9]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
              {selected.demoUrl && (
                <a
                  href={selected.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-[#FF7B00] px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#0D0D0F] hover:bg-[#ff9129]"
                >
                  <Play className="h-3.5 w-3.5" />
                  Ver Demo en Vivo
                </a>
              )}
              {selected.isPrivateRepo || !selected.repoUrl ? (
                <span
                  aria-disabled="true"
                  className="inline-flex items-center gap-2 rounded-md border border-[#F1F5F9]/15 bg-[#0D0D0F] px-4 py-2.5 font-mono text-xs text-[#94A3B8]"
                >
                  <Lock className="h-3.5 w-3.5 text-[#E63946]" />
                  Código Privado (Bajo solicitud)
                </span>
              ) : (
                <a
                  href={selected.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-[#FF7B00] px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#0D0D0F] hover:bg-[#ff9129]"
                >
                  Abrir en GitHub
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
