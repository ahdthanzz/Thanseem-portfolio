import React from 'react';
import { ExternalLink, FileSearch, FolderGit2, Globe, ImageIcon } from 'lucide-react';
import { isConfiguredUrl } from '../config/portfolioConfig';
import { ProjectItem } from '../types/portfolio';

interface ProjectCardProps {
  project: ProjectItem;
  onViewDetails: (project: ProjectItem) => void;
  onUnconfiguredRepo: (projectTitle: string) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onViewDetails,
  onUnconfiguredRepo,
}) => {
  const hasGithub = isConfiguredUrl(project.githubUrl);
  const hasLiveDemo = isConfiguredUrl(project.liveDemoUrl);

  return (
    <article
      className={`glass-card-interactive rounded-2xl overflow-hidden flex flex-col ${
        project.isFeatured ? 'border-[#00E5FF]/35' : ''
      }`}
    >
      {/* Project Image / Placeholder Header */}
      <div className="relative h-48 bg-[#080D18] border-b border-white/10 overflow-hidden flex items-center justify-center">
        {project.imagePath ? (
          <img
            src={project.imagePath}
            alt={project.title}
            loading="lazy"
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="p-6 text-center flex flex-col items-center">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-[#0D1424] text-[#00E5FF] mb-2.5">
              <ImageIcon className="h-5 w-5" />
            </div>
            <p className="font-mono text-xs text-[#94A3B8]">{project.imagePlaceholderLabel}</p>
          </div>
        )}

        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span
            className={`px-2.5 py-0.5 rounded-full font-mono text-[11px] border backdrop-blur-md ${
              project.isFeatured
                ? 'border-[#00E5FF]/45 bg-[#080D18]/80 text-[#00E5FF]'
                : 'border-white/15 bg-[#080D18]/80 text-[#94A3B8]'
            }`}
          >
            {project.projectType}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
        <div className="space-y-3">
          <div>
            <p className="font-mono text-xs text-[#8B5CF6]">{project.subtitle}</p>
            <h3 className="text-xl font-bold text-[#E5E7EB] mt-1">{project.title}</h3>
          </div>

          <p className="text-sm text-[#94A3B8] leading-relaxed">{project.description}</p>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-md border border-white/10 bg-[#080D18]/80 font-mono text-[11px] text-[#E5E7EB]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => onViewDetails(project)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#00E5FF]/15 border border-[#00E5FF]/40 text-[#00E5FF] text-xs font-semibold hover:bg-[#00E5FF]/25 transition-colors cursor-pointer"
          >
            <FileSearch className="h-3.5 w-3.5" />
            <span>Project Details</span>
          </button>

          {hasGithub ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-white/15 bg-[#080D18] text-xs font-medium text-[#E5E7EB] hover:border-[#00E5FF]/45 hover:text-[#00E5FF] transition-colors"
            >
              <FolderGit2 className="h-3.5 w-3.5" />
              <span>GitHub</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          ) : (
            <button
              type="button"
              onClick={() => onUnconfiguredRepo(project.title)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-white/12 bg-[#080D18]/75 text-xs font-medium text-[#94A3B8] hover:text-[#E5E7EB] hover:border-white/25 transition-colors cursor-pointer"
            >
              <FolderGit2 className="h-3.5 w-3.5" />
              <span>Repo Placeholder</span>
            </button>
          )}

          {hasLiveDemo && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#22C55E]/35 bg-[#22C55E]/10 text-xs font-medium text-[#22C55E] hover:bg-[#22C55E]/20 transition-colors"
            >
              <Globe className="h-3.5 w-3.5" />
              <span>Live Demo</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
};
