import React, { useEffect } from 'react';
import { CheckCircle2, ExternalLink, FolderGit2, Globe, X } from 'lucide-react';
import { isConfiguredUrl } from '../config/portfolioConfig';
import { ProjectItem } from '../types/portfolio';

interface ProjectDetailsModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectDetailsModal: React.FC<ProjectDetailsModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const hasGithub = isConfiguredUrl(project.githubUrl);
  const hasLiveDemo = isConfiguredUrl(project.liveDemoUrl);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#080D18]/85 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl glass-card border border-[#00E5FF]/30 p-6 sm:p-8 shadow-2xl space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs text-[#00E5FF]">{project.subtitle}</p>
            <h3 id="project-modal-title" className="text-2xl font-bold text-[#E5E7EB] mt-1">
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="p-1.5 rounded-lg text-[#94A3B8] hover:text-[#E5E7EB] hover:bg-white/5 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="text-sm text-[#94A3B8] leading-relaxed">{project.description}</p>

        {project.highlights && project.highlights.length > 0 && (
          <div className="space-y-2 rounded-xl border border-white/10 bg-[#080D18]/80 p-4">
            <p className="font-mono text-xs uppercase text-[#8B5CF6]">Project Notes</p>
            <ul className="space-y-2">
              {project.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2 text-sm text-[#E5E7EB]">
                  <CheckCircle2 className="h-4 w-4 text-[#22C55E] shrink-0 mt-0.5" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-md border border-white/10 bg-[#0D1424] font-mono text-xs text-[#E5E7EB]"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2.5">
            {hasGithub && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#00E5FF]/40 bg-[#00E5FF]/12 text-[#00E5FF] text-xs font-semibold"
              >
                <FolderGit2 className="h-4 w-4" />
                <span>GitHub Repository</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
            {hasLiveDemo && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#22C55E]/40 bg-[#22C55E]/12 text-[#22C55E] text-xs font-semibold"
              >
                <Globe className="h-4 w-4" />
                <span>Live Demo</span>
              </a>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-white/15 bg-[#0D1424] text-sm text-[#E5E7EB] hover:border-white/30 cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
