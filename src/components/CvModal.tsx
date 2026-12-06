import { Printer, X } from 'lucide-react';
import { OPERATOR_PROFILE } from '../data/portfolioData';

interface CvModalProps {
  open: boolean;
  onClose: () => void;
}

export function CvModal({ open, onClose }: CvModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-sm print:static print:block print:bg-white print:p-0"
      onClick={onClose}
    >
      <div
        className="relative my-6 w-full max-w-3xl rounded-xl bg-white text-slate-900 shadow-2xl print:my-0 print:max-w-none print:rounded-none print:shadow-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Action Bar (hidden when printing) */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-6 py-3 rounded-t-xl print:hidden">
          <span className="font-mono text-xs font-semibold text-slate-600">
            VISTA PREVIA CV // FORMATO A4 (PDF)
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-md bg-[#FF7B00] px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-[#0D0D0F] hover:bg-[#ff9129] cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              Guardar PDF / Imprimir
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-slate-300 bg-white p-1.5 text-slate-600 hover:text-slate-900 cursor-pointer"
              aria-label="Cerrar"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Printable A4 Resume Sheet */}
        <div className="p-8 sm:p-10 print:p-0 text-[13px] leading-relaxed">
          {/* Header */}
          <header className="border-b-2 border-slate-900 pb-4">
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
              Camilo Elías Pérez Soto
            </h1>
            <p className="mt-0.5 text-sm font-semibold text-[#c2410c]">
              {OPERATOR_PROFILE.role}
            </p>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600">
              <span>{OPERATOR_PROFILE.location}</span>
              <span>•</span>
              <span>{OPERATOR_PROFILE.email}</span>
              <span>•</span>
              <span>linkedin.com/in/cmlprz</span>
              <span>•</span>
              <span>github.com/Kaemeele</span>
              <span>•</span>
              <span>kaemeele.github.io</span>
            </div>
          </header>

          {/* Perfil Profesional */}
          <section className="mt-4">
            <h2 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-slate-800">
              Perfil Profesional
            </h2>
            <p className="mt-2 text-slate-700">
              Analista Programador especializado en el desarrollo de aplicaciones web y móviles robustas con{' '}
              <strong>Java, Kotlin y React</strong>. Sólida trayectoria previa en{' '}
              <strong>automatización industrial y programación de robots KUKA</strong>, aportando disciplina
              técnica, diagnóstico estructurado y enfoque en calidad de producción. Disponible para Práctica
              Profesional o posición Junior Full Stack / Mobile.
            </p>
          </section>

          {/* Habilidades Técnicas */}
          <section className="mt-4">
            <h2 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-slate-800">
              Habilidades Técnicas
            </h2>
            <div className="mt-2 grid gap-1.5 sm:grid-cols-2 text-xs text-slate-700">
              <div>
                <strong>Backend &amp; APIs:</strong> Java 17+, Spring Boot, Spring Security (JWT), Spring Cloud
                (Eureka, API Gateway), Node.js, Express.
              </div>
              <div>
                <strong>Frontend Web:</strong> React 19, TypeScript, JavaScript, Vite, Tailwind CSS, Bootstrap.
              </div>
              <div>
                <strong>Mobile &amp; Consola:</strong> Android Nativo, Kotlin, Jetpack Compose, Corrutinas, OBD2 / GPS.
              </div>
              <div>
                <strong>Datos &amp; DevOps:</strong> MySQL, Apache Kafka, Docker, Docker Compose, Nginx, GitHub Actions.
              </div>
            </div>
          </section>

          {/* Proyectos Destacados */}
          <section className="mt-4">
            <h2 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-slate-800">
              Proyectos Destacados (GitHub)
            </h2>
            <div className="mt-2 space-y-2.5">
              <div>
                <div className="flex justify-between font-semibold text-slate-900">
                  <span>BullyCars Full-Stack — React, TypeScript, Node/Express &amp; Spring Boot</span>
                  <span className="text-xs font-normal text-slate-500">github.com/Kaemeele/BullyCars</span>
                </div>
                <p className="text-xs text-slate-700">
                  Plataforma automotriz con 10 microservicios Spring Boot (Eureka, API Gateway, Kafka, MySQL),
                  orquestación Docker/Nginx, panel en tiempo real y asistente técnico con Gemini AI.
                </p>
              </div>
              <div>
                <div className="flex justify-between font-semibold text-slate-900">
                  <span>Android Car Launcher — Kotlin &amp; Jetpack Compose</span>
                  <span className="text-xs font-normal text-slate-500">github.com/Kaemeele/android-car-launcher</span>
                </div>
                <p className="text-xs text-slate-700">
                  Launcher automotriz nativo con telemetría GPS, cliente Bluetooth OBD2 (ELM327), comandos de voz
                  y suite de pruebas unitarias automatizadas con GitHub Actions.
                </p>
              </div>
              <div>
                <div className="flex justify-between font-semibold text-slate-900">
                  <span>HuertoHogar — React, Bootstrap 5 &amp; Spring Boot (JWT)</span>
                  <span className="text-xs font-normal text-slate-500">github.com/Kaemeele/HuertoHogar</span>
                </div>
                <p className="text-xs text-slate-700">
                  E-commerce Full-Stack de productos orgánicos con carrito, boletas, roles de usuario, API REST en
                  Spring Boot y despliegue contenerizado.
                </p>
              </div>
              <div>
                <div className="flex justify-between font-semibold text-slate-900">
                  <span>CoWorkHub &amp; SaludTotal — Kotlin, Corrutinas &amp; Pruebas Unitarias</span>
                  <span className="text-xs font-normal text-slate-500">github.com/Kaemeele</span>
                </div>
                <p className="text-xs text-slate-700">
                  Sistemas de gestión aplicando POO avanzada, sealed classes, programación asíncrona con corrutinas y
                  validación automatizada con Gradle.
                </p>
              </div>
            </div>
          </section>

          {/* Experiencia & Formación */}
          <section className="mt-4">
            <h2 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-slate-800">
              Experiencia Previa &amp; Formación
            </h2>
            <div className="mt-2 space-y-2 text-xs text-slate-700">
              <div>
                <div className="flex justify-between font-semibold text-slate-900">
                  <span>Automatización Industrial &amp; Programación de Robots KUKA</span>
                  <span className="font-normal text-slate-500">Trayectoria Previa</span>
                </div>
                <p>
                  Programación, calibración y diagnóstico de celdas robotizadas KUKA, mantenimiento preventivo y
                  resolución estructurada de fallas en entornos industriales críticos.
                </p>
              </div>
              <div>
                <div className="flex justify-between font-semibold text-slate-900">
                  <span>Analista Programador — Duoc UC</span>
                  <span className="font-normal text-slate-500">Santiago, Chile</span>
                </div>
                <p>
                  Formación en desarrollo Full Stack, arquitectura de microservicios, bases de datos relacionales y
                  desarrollo móvil Android.
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
