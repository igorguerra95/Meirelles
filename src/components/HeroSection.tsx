import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, ArrowDownRight, Maximize2 } from 'lucide-react';
import { HERO_FEATURED_PROJECT, STUDIO_METRICS } from '../data/studioData';
import type { Project } from '../types';
import { CountUpMetric } from './CountUpMetric';

interface HeroSectionProps {
  onContactClick: (subject?: string) => void;
  onInspectProject: (project: Project) => void;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: 'easeOut' as const,
    },
  },
};

export const HeroSection: React.FC<HeroSectionProps> = ({
  onContactClick,
  onInspectProject,
}) => {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="inicio"
      className="relative overflow-hidden editorial-gradient subtle-grain border-b border-hairline"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 pt-10 pb-14 lg:pt-16 lg:pb-20">
        {/* Grid assimétrico de 12 colunas com alinhamento de altura igual */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col justify-between py-2"
          >
            <div className="space-y-6 lg:space-y-8">
              <motion.p
                variants={itemVariants}
                className="text-xs sm:text-sm tracking-[0.06em] text-secondary-text"
              >
                Mirelle Meirelles · Estúdio de Design de Interiores
              </motion.p>

              <motion.h1
                variants={itemVariants}
                className="font-display font-normal text-ink tracking-[-0.03em] leading-[0.98] text-[clamp(3rem,5.4vw,5.75rem)]"
              >
                Espaços onde o silêncio ganha estrutura.
              </motion.h1>

              <motion.p
                variants={itemVariants}
                className="max-w-[56ch] text-base sm:text-[17px] font-light leading-[1.7] text-secondary-text"
              >
                Concebemos interiores residenciais e comerciais guiados pela
                precisão arquitetônica, pela nobreza das pedras naturais e pela
                luz filtrada com rigor. Cada projeto nasce como uma obra
                atemporal, pensada para permanecer íntegra diante do tempo.
              </motion.p>
            </div>

            <motion.div
              variants={itemVariants}
              className="mt-10 pt-8 border-t border-hairline flex flex-wrap items-center gap-6"
            >
              <button
                type="button"
                onClick={() => onContactClick()}
                className="inline-flex items-center gap-3 rounded-sm bg-cta px-7 py-4 text-sm font-bold tracking-[0.03em] text-cta-text shadow-soft hover:bg-cta-hover hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Entrar em contato</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </button>

              <a
                href="#portfolio"
                className="inline-flex items-center gap-2 py-2 text-sm font-normal text-ink hover:text-secondary-text transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                <span>Explorar portfólio</span>
                <ArrowDownRight className="h-4 w-4" strokeWidth={1.5} />
              </a>
            </motion.div>
          </motion.div>

          {/* Coluna direita: Projeto Autoral em Destaque */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.16, ease: 'easeOut' }}
            className="lg:col-span-5 flex"
          >
            <button
              type="button"
              onClick={() => onInspectProject(HERO_FEATURED_PROJECT)}
              aria-label={`Ampliar projeto autoral ${HERO_FEATURED_PROJECT.title}`}
              className="group relative w-full min-h-[340px] lg:h-full overflow-hidden rounded-lg border border-hairline bg-surface text-left shadow-elevated cursor-pointer focus-visible:ring-2 focus-visible:ring-graphite"
            >
              {!imageError ? (
                <img
                  src={HERO_FEATURED_PROJECT.image}
                  alt={HERO_FEATURED_PROJECT.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              ) : (
                <div className="flex h-full min-h-[340px] w-full flex-col justify-end p-6 graphite-gradient">
                  <span className="font-display text-2xl text-ice">
                    {HERO_FEATURED_PROJECT.title}
                  </span>
                </div>
              )}

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-graphite-deep/85 via-graphite-deep/20 to-transparent" />

              <div className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-sm bg-canvas/85 text-ink backdrop-blur-sm opacity-90 transition-all duration-200 group-hover:bg-canvas group-hover:scale-105">
                <Maximize2 className="h-4 w-4" strokeWidth={1.5} />
              </div>

              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                <div className="flex items-center gap-2 text-xs text-ice-muted">
                  <span>Projeto Autoral</span>
                  <span aria-hidden="true">·</span>
                  <span>{HERO_FEATURED_PROJECT.location}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{HERO_FEATURED_PROJECT.area}</span>
                </div>
                <p className="mt-1.5 font-display text-2xl sm:text-3xl font-normal tracking-tight text-ice">
                  {HERO_FEATURED_PROJECT.title}
                </p>
              </div>
            </button>
          </motion.div>
        </div>

        {/* Faixa de métricas em largura total abaixo do split */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mt-12 lg:mt-16 pt-8 border-t border-hairline grid grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {STUDIO_METRICS.map((metric) => (
            <div key={metric.label} className="space-y-1.5">
              <div className="font-display text-3xl sm:text-4xl font-normal tracking-tight text-ink">
                <CountUpMetric value={metric.value} suffix={metric.suffix} />
              </div>
              <p className="text-sm font-bold tracking-wide text-ink">
                {metric.label}
              </p>
              <p className="text-xs leading-relaxed text-muted-text">
                {metric.detail}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
