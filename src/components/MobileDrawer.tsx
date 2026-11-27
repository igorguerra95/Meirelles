import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, ArrowUpRight } from 'lucide-react';

interface MobileDrawerProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { id: 'inicio', label: 'Início' },
  { id: 'portfolio', label: 'Portfólio' },
  { id: 'sobre', label: 'Sobre' },
  { id: 'contato', label: 'Contato' },
];

export const MobileDrawer: React.FC<MobileDrawerProps> = ({
  open,
  onClose,
  onNavigate,
}) => {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-graphite-deep/55 backdrop-blur-xs"
            onClick={onClose}
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-y-0 right-0 w-full max-w-xs bg-canvas border-l border-hairline shadow-elevated flex flex-col justify-between p-6"
          >
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-hairline">
                <span className="font-display text-xl font-medium tracking-tight text-ink whitespace-nowrap">
                  Mirelle Meirelles
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Fechar menu"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-hairline text-ink hover:bg-surface transition-colors"
                >
                  <X className="h-5 w-5" strokeWidth={1.5} />
                </button>
              </div>

              <nav className="mt-8 flex flex-col gap-2" aria-label="Navegação mobile">
                {NAV_ITEMS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onNavigate(item.id);
                    }}
                    className="group flex items-center justify-between py-3.5 px-2 text-left border-b border-hairline/70 text-ink hover:text-secondary-text transition-colors"
                  >
                    <span className="font-display text-2xl font-normal tracking-tight">
                      {item.label}
                    </span>
                    <span className="text-xs text-muted-text tabular-nums">
                      0{idx + 1}
                    </span>
                  </button>
                ))}
              </nav>
            </div>

            <div className="pt-6 border-t border-hairline space-y-4">
              <p className="text-xs leading-relaxed text-secondary-text">
                Atendimento personalizado para projetos residenciais e comerciais com agendamento prévio.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigate('contato');
                }}
                className="w-full inline-flex items-center justify-center gap-2 rounded-sm bg-cta px-5 py-3.5 text-sm font-bold tracking-wide text-cta-text hover:bg-cta-hover transition-colors"
              >
                <span>Entrar em contato</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
