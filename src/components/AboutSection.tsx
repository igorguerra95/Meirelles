import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Compass, Layers, Ruler, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { CREATIVE_PROCESS, STUDIO_PORTRAIT } from '../data/studioData';

interface AboutSectionProps {
  onContactClick: (subject?: string) => void;
}

const STEP_ICONS = [Compass, Layers, Ruler, ShieldCheck];

export const AboutSection: React.FC<AboutSectionProps> = ({ onContactClick }) => {
  const [portraitError, setPortraitError] = useState(false);

  return (
    <section
      id="sobre"
      className="py-20 lg:py-28 bg-surface subtle-grain border-b border-hairline"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 space-y-20 lg:space-y-28">
        {/* Parte 1: Visão Estética & Trajetória */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:col-span-5 flex"
          >
            <div className="relative w-full min-h-[380px] lg:h-full overflow-hidden rounded-lg border border-hairline bg-elevated shadow-soft">
              {!portraitError ? (
                <img
                  src={STUDIO_PORTRAIT.src}
                  alt={STUDIO_PORTRAIT.alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setPortraitError(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full min-h-[380px] w-full items-end p-8 graphite-gradient">
                  <span className="font-display text-3xl text-ice">
                    Mirelle Meirelles
                  </span>
                </div>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-7 flex flex-col justify-between space-y-10 py-2"
          >
            <div className="space-y-6">
              <p className="text-xs tracking-[0.06em] text-muted-text">
                Visão Estética & Direção Criativa
              </p>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-normal tracking-[-0.02em] leading-[1.04] text-ink">
                A precisão do traço a serviço da serenidade cotidiana
              </h2>
              <div className="space-y-4 text-base font-light leading-[1.75] text-secondary-text max-w-[64ch]">
                <p>
                  À frente de seu estúdio homônimo, Mirelle Meirelles conduz
                  projetos de arquitetura de interiores pautados pela contenção
                  formal, pelo equilíbrio luminoso e pela integridade dos
                  materiais naturais.
                </p>
                <p>
                  Em oposição aos excessos decorativos passageiros, sua prática
                  investiga a relação silenciosa entre o cinza grafite das
                  pedras monolíticas, a amplitude do branco gelo mineral e o
                  calor tátil das madeiras nacionais certificadas. Cada ambiente
                  é desenhado sob medida para acolher a rotina com rigor
                  construtivo e longevidade estética.
                </p>
              </div>
            </div>

            {/* Pilares da prática sem bordas laterais grossas ou caixas aninhadas */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-hairline">
              <div className="space-y-1.5">
                <h3 className="font-display text-xl font-normal text-ink">
                  Matéria Bruta
                </h3>
                <p className="text-xs leading-relaxed text-secondary-text">
                  Especificação criteriosa de travertino, ardósia, aço
                  enegrecido e madeiras maciças de origem rastreada.
                </p>
              </div>
              <div className="space-y-1.5">
                <h3 className="font-display text-xl font-normal text-ink">
                  Luz Arquitetônica
                </h3>
                <p className="text-xs leading-relaxed text-secondary-text">
                  Projeto luminotécnico integrado à arquitetura para valorizar
                  volumes, sombras e conforto visual.
                </p>
              </div>
              <div className="space-y-1.5">
                <h3 className="font-display text-xl font-normal text-ink">
                  Detalhe Executivo
                </h3>
                <p className="text-xs leading-relaxed text-secondary-text">
                  Marcenaria autoral e compatibilização técnica rigorosa para
                  execução fiel em obra.
                </p>
              </div>
            </div>

            <div>
              <button
                type="button"
                onClick={() => onContactClick('Agendamento de reunião inicial')}
                className="inline-flex items-center gap-2 rounded-sm border border-cta/60 bg-transparent px-6 py-3 text-sm font-normal tracking-wide text-ink hover:bg-cta hover:text-cta-text hover:border-cta transition-colors duration-200 cursor-pointer"
              >
                <span>Entrar em contato</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Parte 2: Processo Criativo */}
        <div className="pt-16 border-t border-hairline space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
          >
            <div className="max-w-2xl space-y-3">
              <p className="text-xs tracking-[0.06em] text-muted-text">
                Metodologia de Trabalho
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-normal tracking-[-0.02em] text-ink">
                Processo criativo estruturado em quatro etapas
              </h2>
            </div>
            <p className="max-w-md text-sm font-light leading-relaxed text-secondary-text">
              Da leitura inicial do imóvel à entrega das chaves, cada fase
              assegura previsibilidade técnica, controle orçamentário e fidelidade
              estética.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
            {CREATIVE_PROCESS.map((step, index) => {
              const IconComponent = STEP_ICONS[index] || Compass;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.08,
                    ease: 'easeOut',
                  }}
                  className="flex flex-col justify-between rounded-lg border border-hairline bg-elevated p-6 sm:p-7 shadow-soft transition-all duration-200 hover:-translate-y-1 hover:shadow-elevated"
                >
                  <div className="space-y-5">
                    <div className="flex items-center justify-between border-b border-hairline pb-4">
                      <span className="font-display text-2xl font-normal text-muted-text tabular-nums">
                        {step.number}
                      </span>
                      <IconComponent
                        className="h-5 w-5 text-ink"
                        strokeWidth={1.35}
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="font-display text-2xl font-normal tracking-tight text-ink">
                      {step.title}
                    </h3>

                    <p className="text-sm font-light leading-[1.65] text-secondary-text">
                      {step.description}
                    </p>
                  </div>

                  <p className="mt-6 pt-4 border-t border-hairline text-xs text-muted-text">
                    {step.deliverable}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
