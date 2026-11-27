import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, CheckCircle2, Mail, MessageSquare } from 'lucide-react';
import type { ContactFormState } from '../types';

interface ContactSectionProps {
  contactTrigger?: { key: number; label?: string };
}

const INITIAL_FORM: ContactFormState = {
  name: '',
  email: '',
  phone: '',
  projectType: 'Residencial',
  area: '',
  message: '',
};

export const ContactSection: React.FC<ContactSectionProps> = ({
  contactTrigger,
}) => {
  const [form, setForm] = useState<ContactFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!contactTrigger) return;
    setSubmitted(false);
    if (contactTrigger.label) {
      setForm((prev) => ({
        ...prev,
        message: `Gostaria de iniciar uma conversa sobre: ${contactTrigger.label}.`,
      }));
    }
    window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 350);
  }, [contactTrigger]);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof ContactFormState, string>> = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Informe seu nome completo.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Informe um endereço de e-mail válido.';
    }
    if (!form.message.trim() || form.message.trim().length < 12) {
      nextErrors.message =
        'Descreva brevemente o imóvel, os objetivos e o prazo desejado.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    window.setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 450);
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmitted(false);
  };

  return (
    <section
      id="contato"
      className="py-20 lg:py-28 graphite-gradient text-ice"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Coluna Esquerda: Convite Formal */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="lg:col-span-5 space-y-8"
          >
            <div className="space-y-5">
              <p className="text-xs tracking-[0.06em] text-ice-muted">
                Novos Projetos & Consultoria
              </p>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-normal tracking-[-0.02em] leading-[1.04] text-ice">
                Vamos projetar o seu próximo espaço
              </h2>
              <p className="text-base font-light leading-[1.7] text-ice-muted">
                Cada encomenda inicia com uma escuta atenta das suas
                expectativas arquitetônicas. Preencha o briefing ao lado para
                receber nossa apresentação institucional e agendar uma reunião
                reservada.
              </p>
            </div>

            <div className="pt-8 border-t border-graphite-border space-y-6">
              <div className="flex items-start gap-4">
                <Mail
                  className="h-5 w-5 text-ice-muted shrink-0 mt-0.5"
                  strokeWidth={1.35}
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <p className="text-sm font-bold text-ice">
                    Atendimento Sob Consulta
                  </p>
                  <p className="text-xs leading-relaxed text-ice-muted">
                    Projetos residenciais e comerciais conduzidos em todo o
                    território nacional, com reuniões presenciais ou por
                    videoconferência mediante agendamento.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MessageSquare
                  className="h-5 w-5 text-ice-muted shrink-0 mt-0.5"
                  strokeWidth={1.35}
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <p className="text-sm font-bold text-ice">
                    Retorno Personalizado
                  </p>
                  <p className="text-xs leading-relaxed text-ice-muted">
                    Ao enviar seu briefing, nossa equipe retorna em até um dia
                    útil pelo canal de sua preferência para alinhar escopo e
                    cronograma.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Coluna Direita: Formulário Estruturado */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-7 rounded-lg border border-hairline bg-elevated p-6 sm:p-10 text-ink shadow-elevated"
          >
            {submitted ? (
              <div className="py-10 text-center space-y-5">
                <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full border border-hairline bg-surface text-ink">
                  <CheckCircle2 className="h-6 w-6" strokeWidth={1.5} />
                </div>
                <div className="space-y-2 max-w-md mx-auto">
                  <h3 className="font-display text-3xl font-normal text-ink">
                    Solicitação registrada com sucesso
                  </h3>
                  <p className="text-sm font-light leading-relaxed text-secondary-text">
                    Agradecemos pelo contato, {form.name.split(' ')[0]}. Sua
                    mensagem para projeto{' '}
                    <span className="font-bold text-ink">
                      {form.projectType}
                    </span>{' '}
                    foi recebida e será analisada diretamente pelo estúdio
                    Mirelle Meirelles.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center justify-center rounded-sm border border-cta/60 px-5 py-2.5 text-xs font-normal tracking-wide text-ink hover:bg-cta hover:text-cta-text hover:border-cta transition-colors cursor-pointer"
                >
                  Enviar nova solicitação
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 border-b border-hairline">
                  <h3 className="font-display text-2xl sm:text-3xl font-normal text-ink">
                    Briefing de Projeto
                  </h3>
                  <span className="text-xs text-muted-text">
                    Campos obrigatórios marcados com *
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-bold tracking-wide text-ink"
                    >
                      Nome completo *
                    </label>
                    <input
                      ref={nameInputRef}
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, name: e.target.value }))
                      }
                      placeholder="Ex.: Mariana Vasconcelos"
                      className="w-full rounded-sm border border-hairline bg-canvas px-4 py-3 text-sm text-ink placeholder:text-muted-text/70 focus:border-cta focus:outline-none transition-colors"
                    />
                    {errors.name && (
                      <p className="text-xs text-ink font-bold">{errors.name}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-bold tracking-wide text-ink"
                    >
                      E-mail *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, email: e.target.value }))
                      }
                      placeholder="nome@dominio.com.br"
                      className="w-full rounded-sm border border-hairline bg-canvas px-4 py-3 text-sm text-ink placeholder:text-muted-text/70 focus:border-cta focus:outline-none transition-colors"
                    />
                    {errors.email && (
                      <p className="text-xs text-ink font-bold">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-bold tracking-wide text-ink"
                    >
                      WhatsApp (opcional)
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, phone: e.target.value }))
                      }
                      placeholder="(00) 00000-0000"
                      className="w-full rounded-sm border border-hairline bg-canvas px-4 py-3 text-sm text-ink placeholder:text-muted-text/70 focus:border-cta focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-type"
                      className="block text-xs font-bold tracking-wide text-ink"
                    >
                      Tipologia
                    </label>
                    <select
                      id="contact-type"
                      value={form.projectType}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          projectType: e.target
                            .value as ContactFormState['projectType'],
                        }))
                      }
                      className="w-full rounded-sm border border-hairline bg-canvas px-4 py-3 text-sm text-ink focus:border-cta focus:outline-none transition-colors"
                    >
                      <option value="Residencial">Residencial</option>
                      <option value="Comercial">Comercial</option>
                      <option value="Consultoria">Consultoria</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-area"
                      className="block text-xs font-bold tracking-wide text-ink"
                    >
                      Área estimada
                    </label>
                    <input
                      id="contact-area"
                      type="text"
                      value={form.area}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, area: e.target.value }))
                      }
                      placeholder="Ex.: 280 m²"
                      className="w-full rounded-sm border border-hairline bg-canvas px-4 py-3 text-sm text-ink placeholder:text-muted-text/70 focus:border-cta focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-bold tracking-wide text-ink"
                  >
                    Escopo e localização do imóvel *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, message: e.target.value }))
                    }
                    placeholder="Descreva a cidade, o estágio atual da obra ou reforma e os ambientes que deseja transformar."
                    className="w-full rounded-sm border border-hairline bg-elevated px-4 py-3 text-sm text-ink placeholder:text-muted-text/70 focus:border-graphite focus:outline-none transition-colors resize-y"
                  />
                  {errors.message && (
                    <p className="text-xs text-ink font-bold">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-muted-text">
                    Atendimento confidencial para projetos autorais.
                  </p>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-2 rounded-sm bg-cta px-7 py-3.5 text-sm font-bold tracking-wide text-cta-text hover:bg-cta-hover disabled:opacity-60 transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>
                      {isSubmitting ? 'Enviando...' : 'Entrar em contato'}
                    </span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
