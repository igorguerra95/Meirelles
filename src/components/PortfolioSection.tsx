import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Expand } from 'lucide-react';
import { PORTFOLIO_PROJECTS } from '../data/studioData';
import type { Project, ProjectCategory } from '../types';

interface PortfolioSectionProps {
  onSelectProject: (project: Project) => void;
}

const CATEGORIES: ProjectCategory[] = ['Todos', 'Residencial', 'Comercial'];

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  onSelectProject,
}) => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('Todos');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'Todos') {
      return PORTFOLIO_PROJECTS;
    }
    return PORTFOLIO_PROJECTS.filter(
      (project) => project.category === activeCategory
    );
  }, [activeCategory]);

  const getSpanClass = (index: number, total: number) => {
    if (total === 5) {
      if (index === 0) return 'lg:col-span-7';
      if (index === 1) return 'lg:col-span-5';
      return 'lg:col-span-4';
    }
    if (total === 3) {
      if (index === 0) return 'lg:col-span-12';
      return 'lg:col-span-6';
    }
    if (total === 2) {
      return 'lg:col-span-6';
    }
    return 'lg:col-span-6';
  };

  return (
    <section
      id="portfolio"
      className="py-20 lg:py-28 bg-canvas border-b border-hairline"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-hairline"
        >
          <div className="max-w-2xl space-y-4">
            <p className="text-xs tracking-[0.06em] text-muted-text">
              Acervo Selecionado · Arquitetura Residencial & Comercial
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-normal tracking-[-0.02em] leading-[1.04] text-ink">
              Obras concebidas com rigor e permanência
            </h2>
            <p className="text-base font-light leading-[1.7] text-secondary-text">
              Cada ambiente traduz uma síntese particular entre função
              estrutural, proporção espacial e matéria-prima bruta. Selecione um
              projeto para inspecionar a galeria e os memoriais de materiais.
            </p>
          </div>

          {/* Controle segmentado funcional */}
          <div
            role="tablist"
            aria-label="Filtrar projetos por tipologia"
            className="inline-flex items-center self-start lg:self-end rounded-sm border border-hairline bg-surface p-1 gap-1"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`relative px-4 py-2 text-xs tracking-[0.04em] rounded-xs transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-cta text-cta-text font-bold shadow-xs'
                      : 'text-secondary-text font-normal hover:text-ink'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Grid Bento assimétrico 12 colunas */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-7 lg:gap-8">
          {filteredProjects.map((project, index) => {
            const spanClass = getSpanClass(index, filteredProjects.length);
            const isHeroWide =
              (filteredProjects.length === 5 && index === 0) ||
              (filteredProjects.length === 3 && index === 0);

            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{
                  duration: 0.6,
                  delay: Math.min(index * 0.06, 0.24),
                  ease: 'easeOut',
                }}
                className={`${spanClass} group flex flex-col overflow-hidden rounded-lg border border-hairline bg-elevated shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated`}
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  aria-label={`Abrir galeria do projeto ${project.title}`}
                  className="flex flex-1 flex-col text-left cursor-pointer"
                >
                  <div
                    className={`relative w-full overflow-hidden bg-surface ${
                      isHeroWide
                        ? 'aspect-[16/10] lg:aspect-[16/10]'
                        : 'aspect-[4/3]'
                    }`}
                  >
                    {!failedImages[project.id] ? (
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({
                            ...prev,
                            [project.id]: true,
                          }))
                        }
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center graphite-gradient p-6">
                        <span className="font-display text-2xl text-ice">
                          {project.title}
                        </span>
                      </div>
                    )}

                    <div className="pointer-events-none absolute inset-0 bg-graphite-deep/0 transition-colors duration-300 group-hover:bg-graphite-deep/10" />

                    <div className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-sm bg-canvas/90 text-ink opacity-0 transition-all duration-200 group-hover:opacity-100">
                      <Expand className="h-4 w-4" strokeWidth={1.5} />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7 space-y-5">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-muted-text">
                        <span>{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.location}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{project.area}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{project.year}</span>
                      </div>

                      <h3 className="font-display text-2xl sm:text-[1.85rem] font-normal tracking-tight text-ink group-hover:text-secondary-text transition-colors">
                        {project.title}
                      </h3>

                      <p className="text-sm font-light leading-[1.65] text-secondary-text">
                        {project.summary}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-hairline flex items-center justify-between gap-4">
                      <span className="text-xs text-muted-text truncate">
                        {project.materials.join(' · ')}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-bold tracking-wide text-ink whitespace-nowrap shrink-0">
                        <span>Inspecionar</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          strokeWidth={1.5}
                        />
                      </span>
                    </div>
                  </div>
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
