import React from 'react';
import { ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-graphite-deep text-ice-muted border-t border-graphite-border">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1">
          <p className="font-display text-xl text-ice">
            Mirelle Meirelles — Designer de Interiores
          </p>
          <p className="text-xs text-ice-muted">
            © {new Date().getFullYear()} Mirelle Meirelles. Todos os direitos
            reservados.
          </p>
        </div>

        <nav
          className="flex flex-wrap items-center gap-6 text-xs"
          aria-label="Navegação do rodapé"
        >
          <a
            href="#inicio"
            className="hover:text-ice transition-colors whitespace-nowrap"
          >
            Início
          </a>
          <a
            href="#portfolio"
            className="hover:text-ice transition-colors whitespace-nowrap"
          >
            Portfólio
          </a>
          <a
            href="#sobre"
            className="hover:text-ice transition-colors whitespace-nowrap"
          >
            Sobre
          </a>
          <a
            href="#contato"
            className="hover:text-ice transition-colors whitespace-nowrap"
          >
            Contato
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Voltar ao topo da página"
            className="inline-flex items-center gap-1.5 rounded-sm border border-graphite-border px-3 py-1.5 text-ice hover:bg-graphite transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>Topo</span>
            <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.5} />
          </button>
        </nav>
      </div>
    </footer>
  );
};
