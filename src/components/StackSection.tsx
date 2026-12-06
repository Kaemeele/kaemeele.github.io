import { Boxes, Code2, Cpu, Smartphone } from 'lucide-react';
import { STACK_LOADOUT } from '../data/portfolioData';

const ICONS = [Code2, Boxes, Smartphone, Cpu];

export function StackSection() {
  return (
    <section id="stack" className="border-b border-[#F1F5F9]/10 bg-[#0D0D0F] py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#E63946]">
            LOADOUT // EQUIPAMIENTO TÉCNICO
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#F1F5F9] sm:text-4xl">
            Stack &amp; Herramientas
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STACK_LOADOUT.map((group, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <div
                key={group.slot}
                className="rounded-xl border border-[#F1F5F9]/10 bg-[#16171C] p-6 transition-colors hover:border-[#FF7B00]/60"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-mono text-[10px] font-bold tracking-wider text-[#94A3B8]">
                    {group.slot}
                  </span>
                  <Icon className="h-4 w-4 text-[#FF7B00]" />
                </div>
                <h3 className="text-base font-bold text-[#F1F5F9]">{group.title}</h3>
                <ul className="mt-4 space-y-2 border-t border-[#F1F5F9]/10 pt-4 font-mono text-xs text-[#94A3B8]">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="h-1 w-1 rounded-full bg-[#E63946]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
