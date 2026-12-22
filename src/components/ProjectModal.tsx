import { useEffect } from 'react';
import { X, Check, ArrowRight } from 'lucide-react';
import type { ProjectItem } from '../data/siteData';
import { ResilientImage } from './ResilientImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onRequestSimilar: (projectTitle: string) => void;
}

export function ProjectModal({
  project,
  onClose,
  onRequestSimilar,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0F1E2E]/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-lg border border-[#E2E6EB] shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-white border-b border-[#E2E6EB] px-6 py-4 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#64748B] truncate">
              {project.type} · {project.location} · {project.timeline}
            </p>
            <h3
              id="project-modal-title"
              className="font-display text-lg font-bold text-[#0F1E2E] truncate"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="w-10 h-10 inline-flex items-center justify-center rounded-md text-[#475569] hover:text-[#0F1E2E] hover:bg-[#F1F5F9] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {project.image && (
            <div className="aspect-[16/9] w-full overflow-hidden rounded-md bg-[#E9EEF2]">
              <ResilientImage
                src={project.image}
                alt={project.imageAlt || project.title}
                fallbackLabel={project.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="pb-4 border-b border-[#F1F5F9]">
            <p className="text-sm font-semibold text-[#0E5A7A] tabular-nums">
              {project.metric}
            </p>
            <p className="mt-2 text-[15px] leading-[1.6] text-[#334155]">
              {project.summary}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <h4 className="font-display text-sm font-semibold text-[#0F1E2E] mb-2">
                Site Requirement
              </h4>
              <p className="text-sm leading-[1.6] text-[#475569]">
                {project.challenge}
              </p>
            </div>
            <div>
              <h4 className="font-display text-sm font-semibold text-[#0F1E2E] mb-2">
                Approach Executed
              </h4>
              <p className="text-sm leading-[1.6] text-[#475569]">
                {project.solution}
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-[#F1F5F9]">
            <h4 className="font-display text-sm font-semibold text-[#0F1E2E] mb-3">
              Key Deliverables
            </h4>
            <ul className="space-y-2">
              {project.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#334155]">
                  <Check className="w-4 h-4 text-[#0E5A7A] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-[#F1F5F9]">
            <h4 className="font-display text-sm font-semibold text-[#0F1E2E] mb-2">
              Materials &amp; Fittings Used
            </h4>
            <p className="text-sm text-[#475569]">
              {project.materials.join(' · ')}
            </p>
          </div>

          <div className="pt-4 border-t border-[#E2E6EB] flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[42px] px-4 py-2 text-sm font-medium text-[#475569] hover:text-[#0F1E2E] transition-colors cursor-pointer"
            >
              Close
            </button>

            <button
              type="button"
              onClick={() => {
                onClose();
                onRequestSimilar(project.type);
              }}
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-medium text-white bg-[#0E5A7A] hover:bg-[#0A4259] rounded-md transition-colors cursor-pointer"
            >
              Request Similar Work
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
