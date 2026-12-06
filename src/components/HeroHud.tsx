import React, { useState } from 'react';
import { ArrowRight, Cpu, Github, Linkedin, ShieldCheck, Terminal } from 'lucide-react';
import { OPERATOR_PROFILE } from '../data/portfolioData';

export function HeroHud() {
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  return (
    <section
      id="inicio"
      className="hud-grid relative overflow-hidden border-b border-[#F1F5F9]/10 bg-[#0D0D0F] pt-28 pb-20 sm:pt-36 sm:pb-24"
    >
      {/* Tactical Corner Crosshairs */}
      <div className="pointer-events-none absolute top-20 left-4 h-5 w-5 border-t-2 border-l-2 border-[#E63946]/70 sm:left-8" />
      <div className="pointer-events-none absolute top-20 right-4 h-5 w-5 border-t-2 border-r-2 border-[#E63946]/70 sm:right-8" />
      <div className="pointer-events-none absolute bottom-6 left-4 h-5 w-5 border-b-2 border-l-2 border-[#E63946]/70 sm:left-8" />
      <div className="pointer-events-none absolute right-4 bottom-6 h-5 w-5 border-r-2 border-b-2 border-[#E63946]/70 sm:right-8" />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
        {/* Left Column */}
        <div className="space-y-6 lg:col-span-7">
          <div className="inline-flex items-center gap-2.5 rounded border border-[#E63946]/35 bg-[#16171C] px-3 py-1.5 font-mono text-[11px] font-semibold tracking-wider text-[#F1F5F9]">
            <span className="h-2 w-2 rounded-full bg-[#E63946] shadow-[0_0_8px_#E63946]" />
            {OPERATOR_PROFILE.status}
          </div>

          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#94A3B8]">
              HUD // {OPERATOR_PROFILE.coords} · {OPERATOR_PROFILE.location}
            </p>
            <h1 className="text-4xl font-extrabold tracking-tight text-[#F1F5F9] sm:text-5xl lg:text-6xl">
              {OPERATOR_PROFILE.name}
            </h1>
            <p className="font-mono text-sm font-semibold text-[#FF7B00] sm:text-base">
              {OPERATOR_PROFILE.role}
            </p>
          </div>

          <p className="max-w-2xl text-base leading-relaxed text-[#94A3B8]">
            Especializado en el desarrollo de aplicaciones web y móviles robustas con{' '}
            <span className="font-semibold text-[#F1F5F9]">Java, Kotlin y React</span>. Cuento con una sólida
            trayectoria previa en <span className="font-semibold text-[#F1F5F9]">automatización industrial y programación de robots KUKA</span>,
            aportando disciplina técnica y resolución estructurada de problemas.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#proyectos"
              className="inline-flex items-center gap-2 rounded-md bg-[#FF7B00] px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-[#0D0D0F] transition-all hover:bg-[#ff9129] hover:shadow-[0_0_24px_rgba(255,123,0,0.4)]"
            >
              Explorar Proyectos
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={OPERATOR_PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-[#F1F5F9]/15 bg-[#16171C] px-4 py-3 font-mono text-xs font-semibold text-[#F1F5F9] transition-colors hover:border-[#FF7B00]/60 hover:text-[#FF7B00]"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
            <a
              href={OPERATOR_PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-[#F1F5F9]/15 bg-[#16171C] px-4 py-3 font-mono text-xs font-semibold text-[#F1F5F9] transition-colors hover:border-[#FF7B00]/60 hover:text-[#FF7B00]"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
          </div>
        </div>

        {/* Right Column: TCG Tactical Operator Card */}
        <div className="lg:col-span-5">
          <div
            onMouseMove={handleMouseMove}
            style={
              {
                '--mouse-x': `${mousePos.x}%`,
                '--mouse-y': `${mousePos.y}%`,
              } as React.CSSProperties
            }
            className="group relative overflow-hidden rounded-xl border border-[#E63946]/45 bg-[#16171C] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.65)] transition-all duration-300 hover:border-[#FF7B00]"
          >
            <div className="tcg-shine pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

            {/* Card Header */}
            <div className="relative flex items-center justify-between border-b border-[#F1F5F9]/10 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-md border border-[#E63946]/40 bg-[#0D0D0F] text-[#FF7B00]">
                  <Terminal className="h-4 w-4" />
                </div>
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-widest text-[#94A3B8]">
                    OPERATOR CARD // #001
                  </span>
                  <span className="font-mono text-sm font-bold text-[#F1F5F9]">@{OPERATOR_PROFILE.handle}</span>
                </div>
              </div>
              <span className="rounded border border-[#FF7B00]/40 bg-[#FF7B00]/10 px-2.5 py-1 font-mono text-[10px] font-bold tracking-widest text-[#FF7B00]">
                LVL · FULL STACK
              </span>
            </div>

            {/* Stats Bars */}
            <div className="relative mt-5 space-y-3.5">
              {OPERATOR_PROFILE.stats.map((stat) => (
                <div key={stat.label} className="space-y-1.5">
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="text-[#94A3B8]">{stat.label}</span>
                    <span className="font-bold text-[#F1F5F9]">{stat.value}</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#0D0D0F]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#E63946] to-[#FF7B00]"
                      style={{ width: `${stat.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Card Footer Traits */}
            <div className="relative mt-6 grid grid-cols-2 gap-3 border-t border-[#F1F5F9]/10 pt-4 font-mono text-[11px]">
              <div className="flex items-center gap-2 rounded bg-[#0D0D0F] px-3 py-2 text-[#94A3B8]">
                <Cpu className="h-3.5 w-3.5 text-[#E63946]" />
                <span>KUKA Robotics</span>
              </div>
              <div className="flex items-center gap-2 rounded bg-[#0D0D0F] px-3 py-2 text-[#94A3B8]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#FF7B00]" />
                <span>8+ Repos Activos</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
