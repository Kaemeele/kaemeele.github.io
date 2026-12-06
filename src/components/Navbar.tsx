import { useState } from 'react';
import { FileDown, Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Stack', href: '#stack' },
  { label: 'Sobre Mí', href: '#sobre-mi' },
  { label: 'Contacto', href: '#contacto' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  const handleDownloadCv = () => {
    window.print();
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-[#F1F5F9]/10 bg-[#0D0D0F]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a
          href="#inicio"
          className="group flex items-center gap-2 font-mono text-sm font-bold tracking-tight text-[#F1F5F9]"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E63946] opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#FF7B00]" />
          </span>
          <span>
            &lt;CamiloPerez <span className="text-[#E63946]">/&gt;</span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Navegación principal">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#94A3B8] transition-colors hover:text-[#F1F5F9]"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={handleDownloadCv}
            className="inline-flex items-center gap-2 rounded-md bg-[#FF7B00] px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-[#0D0D0F] transition-all hover:bg-[#ff9129] hover:shadow-[0_0_20px_rgba(255,123,0,0.35)] cursor-pointer"
          >
            <FileDown className="h-3.5 w-3.5" />
            Descargar CV
          </button>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center justify-center rounded-md border border-[#F1F5F9]/15 p-2 text-[#F1F5F9] md:hidden"
          aria-label="Abrir menú"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#F1F5F9]/10 bg-[#0D0D0F]/95 px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-1 text-sm font-medium text-[#94A3B8] hover:text-[#F1F5F9]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                handleDownloadCv();
              }}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-md bg-[#FF7B00] px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#0D0D0F]"
            >
              <FileDown className="h-4 w-4" />
              Descargar CV
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
