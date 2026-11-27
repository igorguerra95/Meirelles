import React from 'react';
import { MessageCircle } from 'lucide-react';

interface FloatingWhatsAppButtonProps {
  onClick: () => void;
}

export const FloatingWhatsAppButton: React.FC<FloatingWhatsAppButtonProps> = ({
  onClick,
}) => {
  return (
    <div className="fixed bottom-5 right-5 z-40">
      <span
        aria-hidden="true"
        className="whatsapp-ring pointer-events-none absolute inset-0 rounded-full border border-cta/45"
      />
      <button
        type="button"
        onClick={onClick}
        aria-label="Entrar em contato via atendimento"
        title="Entrar em contato"
        className="relative inline-flex h-12 w-12 items-center justify-center rounded-full border border-hairline bg-cta text-cta-text shadow-elevated hover:bg-cta-hover hover:scale-105 transition-all duration-200 cursor-pointer focus-visible:ring-2 focus-visible:ring-cta"
      >
        <MessageCircle className="h-5 w-5" strokeWidth={1.6} />
      </button>
    </div>
  );
};
