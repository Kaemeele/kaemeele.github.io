import { Bot, Github, Linkedin, Mail, ShieldAlert, Wrench } from 'lucide-react';
import { OPERATOR_PROFILE } from '../data/portfolioData';

export function AboutContactSection() {
  return (
    <>
      {/* Sobre Mí */}
      <section id="sobre-mi" className="border-b border-[#F1F5F9]/10 bg-[#0D0D0F] py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#E63946]">
              DOSSIER // PERFIL OPERATIVO
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-[#F1F5F9] sm:text-4xl">
              De la Robótica Industrial al Software Full Stack
            </h2>
            <p className="text-base leading-relaxed text-[#94A3B8]">
              Mi base técnica proviene de la{' '}
              <span className="font-semibold text-[#F1F5F9]">
                automatización industrial y programación de robots KUKA
              </span>
              , un entorno donde cada secuencia exige precisión, tolerancia cero a fallos y diagnóstico
              estructurado.
            </p>
            <p className="text-base leading-relaxed text-[#94A3B8]">
              Hoy traslado esa misma disciplina al desarrollo de software como{' '}
              <span className="font-semibold text-[#F1F5F9]">Analista Programador</span>, diseñando APIs y
              microservicios en <span className="text-[#F1F5F9]">Java / Spring Boot</span>, aplicaciones
              móviles nativas en <span className="text-[#F1F5F9]">Kotlin</span> e interfaces modernas con{' '}
              <span className="text-[#F1F5F9]">React y TypeScript</span>.
            </p>
          </div>

          <div className="grid gap-4 lg:col-span-5">
            <div className="rounded-xl border border-[#F1F5F9]/10 bg-[#16171C] p-5">
              <div className="flex items-center gap-2.5 font-mono text-xs font-bold text-[#FF7B00]">
                <Bot className="h-4 w-4" />
                RIGOR INDUSTRIAL (KUKA)
              </div>
              <p className="mt-2 text-sm text-[#94A3B8]">
                Pensamiento lógico orientado a procesos, seguridad operativa y resolución rápida de incidentes.
              </p>
            </div>
            <div className="rounded-xl border border-[#F1F5F9]/10 bg-[#16171C] p-5">
              <div className="flex items-center gap-2.5 font-mono text-xs font-bold text-[#E63946]">
                <Wrench className="h-4 w-4" />
                ENTREGA END-TO-END
              </div>
              <p className="mt-2 text-sm text-[#94A3B8]">
                Desde el diseño de base de datos y APIs REST/JWT hasta contenedores Docker y CI/CD en GitHub.
              </p>
            </div>
            <div className="rounded-xl border border-[#F1F5F9]/10 bg-[#16171C] p-5">
              <div className="flex items-center gap-2.5 font-mono text-xs font-bold text-[#F1F5F9]">
                <ShieldAlert className="h-4 w-4 text-[#FF7B00]" />
                OBJETIVO ACTUAL
              </div>
              <p className="mt-2 text-sm text-[#94A3B8]">
                Disponible para Práctica Profesional o posición Junior Full Stack / Mobile.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contacto */}
      <section id="contacto" className="bg-[#0D0D0F] py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#E63946]">
            COMMS // CANAL DIRECTO
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#F1F5F9] sm:text-4xl">
            Conectemos para tu próximo proyecto
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base text-[#94A3B8]">
            ¿Buscas un practicante o desarrollador con mentalidad técnica y ganas de aportar desde el día uno?
            Escríbeme por correo o LinkedIn.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={`mailto:${OPERATOR_PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-md bg-[#FF7B00] px-6 py-3 font-mono text-xs font-bold uppercase tracking-wider text-[#0D0D0F] transition-all hover:bg-[#ff9129] hover:shadow-[0_0_24px_rgba(255,123,0,0.4)]"
            >
              <Mail className="h-4 w-4" />
              {OPERATOR_PROFILE.email}
            </a>
            <a
              href={OPERATOR_PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-[#F1F5F9]/15 bg-[#16171C] px-5 py-3 font-mono text-xs font-semibold text-[#F1F5F9] transition-colors hover:border-[#E63946] hover:text-[#FF7B00]"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
            <a
              href={OPERATOR_PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-[#F1F5F9]/15 bg-[#16171C] px-5 py-3 font-mono text-xs font-semibold text-[#F1F5F9] transition-colors hover:border-[#E63946] hover:text-[#FF7B00]"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#F1F5F9]/10 bg-[#0D0D0F] py-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 font-mono text-xs text-[#94A3B8] sm:px-6">
          <span>© {new Date().getFullYear()} Camilo Pérez (@Kaemeele)</span>
          <span>TACTICAL HUD // {OPERATOR_PROFILE.location}</span>
        </div>
      </footer>
    </>
  );
}
