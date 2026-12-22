import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/siteData';
import { ResilientImage } from './ResilientImage';

interface ProjectsSectionProps {
  onOpenProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onOpenProject }: ProjectsSectionProps) {
  return (
    <section id="projects" className="py-16 lg:py-24 bg-white border-t border-[#E2E6EB]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-10 border-b border-[#E2E6EB]">
          <div>
            <p className="text-sm font-medium text-[#0E5A7A] mb-2">
              Completed Installations
            </p>
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-[-0.02em] text-[#0F1E2E] leading-[1.15]">
              Recent plumbing and sanitary projects
            </h2>
          </div>
          <p className="text-[15px] text-[#475569] max-w-[40ch]">
            Every project is handed over with pressure-tested lines, clean tile alignment, and labeled shut-off controls.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="group border border-[#E2E6EB] rounded-lg overflow-hidden bg-[#F7F8FA] flex flex-col transition-colors duration-150 hover:border-[#0E5A7A]/50"
            >
              {project.image ? (
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#E9EEF2]">
                  <ResilientImage
                    src={project.image}
                    alt={project.imageAlt || project.title}
                    fallbackLabel={project.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
              ) : (
                <RiserSchematicPanel project={project} />
              )}

              <div className="p-6 flex-1 flex flex-col justify-between bg-white">
                <div>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#64748B]">
                    <span>{project.type}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.timeline}</span>
                  </div>

                  <h3 className="mt-2.5 font-display text-xl font-semibold text-[#0F1E2E] tracking-tight">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-sm font-medium text-[#0E5A7A] tabular-nums">
                    {project.metric}
                  </p>

                  <p className="mt-3 text-[15px] leading-[1.6] text-[#475569]">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#F1F5F9]">
                  <button
                    type="button"
                    onClick={() => onOpenProject(project)}
                    className="inline-flex items-center gap-1.5 min-h-[40px] text-sm font-medium text-[#0F1E2E] hover:text-[#0E5A7A] transition-colors cursor-pointer"
                  >
                    View scope &amp; materials
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function RiserSchematicPanel({ project }: { project: ProjectItem }) {
  return (
    <div className="aspect-[4/3] w-full bg-[#0F1E2E] text-white p-6 flex flex-col justify-between relative overflow-hidden">
      {/* Subtle architectural schematic lines */}
      <svg
        viewBox="0 0 320 200"
        fill="none"
        aria-hidden="true"
        className="w-full h-24 opacity-40"
      >
        <line x1="20" y1="20" x2="300" y2="20" stroke="#7CC4DF" strokeWidth="1.5" />
        <line x1="60" y1="20" x2="60" y2="180" stroke="#7CC4DF" strokeWidth="2" />
        <line x1="160" y1="20" x2="160" y2="180" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="4 4" />
        <line x1="260" y1="20" x2="260" y2="180" stroke="#7CC4DF" strokeWidth="2" />
        {[60, 100, 140, 180].map((y) => (
          <g key={y}>
            <line x1="60" y1={y} x2="260" y2={y} stroke="#475569" strokeWidth="1" />
            <circle cx="60" cy={y} r="3.5" fill="#0E5A7A" stroke="#7CC4DF" strokeWidth="1.2" />
            <circle cx="260" cy={y} r="3.5" fill="#0E5A7A" stroke="#7CC4DF" strokeWidth="1.2" />
          </g>
        ))}
      </svg>

      <div>
        <p className="text-xs font-medium text-[#94A3B8] mb-3">
          {project.diagramLabel || 'Technical Specification'}
        </p>
        <dl className="grid grid-cols-2 gap-x-4 gap-y-2.5 border-t border-white/15 pt-3">
          {project.diagramSpecs?.map((spec) => (
            <div key={spec.label}>
              <dt className="text-[11px] text-[#94A3B8]">{spec.label}</dt>
              <dd className="text-sm font-medium text-white tabular-nums">{spec.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
