import React, { useState } from 'react';
import { Menu, ArrowUpRight } from 'lucide-react';
import { MobileDrawer } from './MobileDrawer';

interface NavbarProps {
  onContactClick: (subject?: string) => void;
}

const NAV_LINKS = [
  { href: '#inicio', label: 'Início' },
  { href: '#portfolio', label: 'Portfólio' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#contato', label: 'Contato' },
];

export const Navbar: React.FC<NavbarProps> = ({ onContactClick }) => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (sectionId === 'contato') {
      onContactClick();
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-hairline bg-canvas/92 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-12">
          {/* Zona 1: Marca em linha única */}
          <a
            href="#inicio"
            className="font-display text-xl sm:text-2xl font-medium tracking-tight text-ink whitespace-nowrap shrink-0 transition-opacity hover:opacity-80"
          >
            Mirelle Meirelles
          </a>

          {/* Zona 2: Links de navegação concisos em linha única */}
          <nav
            className="hidden md:flex items-center gap-8 text-sm font-normal text-secondary-text"
            aria-label="Navegação principal"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 whitespace-nowrap shrink-0 hover:text-ink transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-cta after:transition-all after:duration-200 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zona 3: Ação principal única (Desktop) / Botão de menu (Mobile) */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onContactClick()}
              className="hidden md:inline-flex items-center gap-2 rounded-sm bg-cta px-5 py-2.5 text-xs font-bold tracking-[0.04em] text-cta-text hover:bg-cta-hover transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Entrar em contato</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Abrir menu de navegação"
              aria-expanded={drawerOpen}
              className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-sm border border-hairline bg-elevated text-ink hover:bg-surface transition-colors cursor-pointer"
            >
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      <MobileDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onNavigate={handleNavigate}
      />
    </>
  );
};
