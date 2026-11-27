import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import type { Project } from '../types';

interface ProjectLightboxProps {
  project: Project | null;
  projects: Project[];
  onClose: () => void;
  onSelectProject: (project: Project) => void;
  onRequestContact: (projectTitle: string) => void;
}

export const ProjectLightbox: React.FC<ProjectLightboxProps> = ({
  project,
  projects,
  onClose,
  onSelectProject,
  onRequestContact,
}) => {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;

    const currentIndex = projects.findIndex((p) => p.id === project.id);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && currentIndex >= 0) {
        const next = projects[(currentIndex + 1) % projects.length];
        onSelectProject(next);
      } else if (event.key === 'ArrowLeft' && currentIndex >= 0) {
        const prev =
          projects[(currentIndex - 1 + projects.length) % projects.length];
        onSelectProject(prev);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, projects, onClose, onSelectProject]);

  if (!project) return null;

  const currentIndex = projects.findIndex((p) => p.id === project.id);
  const handlePrev = () => {
    const prev =
      projects[(currentIndex - 1 + projects.length) % projects.length];
    onSelectProject(prev);
  };
  const handleNext = () => {
    const next = projects[(currentIndex + 1) % projects.length];
    onSelectProject(next);
  };

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-10"
        role="dialog"
        aria-modal="true"
        aria-label={`Detalhes do projeto ${project.title}`}
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 bg-graphite-deep/82 backdrop-blur-sm"
        />

        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.985 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-lg border border-hairline bg-canvas shadow-elevated grid grid-cols-1 lg:grid-cols-12"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar galeria"
            className="absolute top-4 right-4 z-20 inline-flex h-11 w-11 items-center justify-center rounded-sm border border-hairline bg-canvas/95 text-ink hover:bg-surface transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" strokeWidth={1.5} />
          </button>

          {/* Imagem em alta resolução */}
          <div className="lg:col-span-7 bg-surface flex flex-col justify-between">
            <div className="relative aspect-[4/3] lg:h-full w-full overflow-hidden">
              {!imageError ? (
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full min-h-[280px] w-full items-center justify-center graphite-gradient p-8">
                  <span className="font-display text-3xl text-ice">
                    {project.title}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Ficha técnica e narrativa */}
          <div className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-8 lg:p-10 space-y-8">
            <div className="space-y-5 pr-8">
              <div className="flex flex-wrap items-center gap-2 text-xs text-muted-text">
                <span>{project.category}</span>
                <span aria-hidden="true">·</span>
                <span>{project.location}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{project.year}</span>
              </div>

              <h3 className="font-display text-3xl sm:text-4xl font-normal tracking-tight text-ink">
                {project.title}
              </h3>

              <p className="text-sm sm:text-[15px] font-light leading-[1.7] text-secondary-text">
                {project.narrative}
              </p>

              <dl className="pt-5 border-t border-hairline grid grid-cols-2 gap-4 text-xs">
                <div>
                  <dt className="text-muted-text">Área Executada</dt>
                  <dd className="mt-1 font-bold text-ink tabular-nums">
                    {project.area}
                  </dd>
                </div>
                <div>
                  <dt className="text-muted-text">Tipologia</dt>
                  <dd className="mt-1 font-bold text-ink">{project.category}</dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-muted-text">Materialidade Principal</dt>
                  <dd className="mt-1 font-normal text-ink">
                    {project.materials.join(' · ')}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="space-y-5 pt-6 border-t border-hairline">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onRequestContact(project.title);
                }}
                className="w-full inline-flex items-center justify-center gap-2 rounded-sm bg-cta px-5 py-3.5 text-sm font-bold tracking-wide text-cta-text hover:bg-cta-hover transition-colors cursor-pointer"
              >
                <span>Entrar em contato</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </button>

              <div className="flex items-center justify-between text-xs text-secondary-text">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="inline-flex items-center gap-2 py-2 hover:text-ink transition-colors cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
                  <span>Anterior</span>
                </button>
                <span className="tabular-nums text-muted-text">
                  0{currentIndex + 1} / 0{projects.length}
                </span>
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 py-2 hover:text-ink transition-colors cursor-pointer"
                >
                  <span>Próximo</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
