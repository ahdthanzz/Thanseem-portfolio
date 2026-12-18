import React, { useState } from 'react';
import { PROJECTS_LIST } from '../data/projects';
import { useReveal } from '../hooks/useReveal';
import { ProjectItem } from '../types/portfolio';
import { ProjectCard } from './ProjectCard';
import { ProjectDetailsModal } from './ProjectDetailsModal';
import { SectionHeading } from './ui/SectionHeading';

interface ProjectsSectionProps {
  onOpenRtCyberDetails: () => void;
  onUnconfiguredRepo: (projectTitle: string) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  onOpenRtCyberDetails,
  onUnconfiguredRepo,
}) => {
  const { ref, isVisible } = useReveal();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const handleViewDetails = (project: ProjectItem) => {
    if (project.hasDedicatedDetailsPage && project.id === 'rt-cyber') {
      onOpenRtCyberDetails();
      return;
    }
    setSelectedProject(project);
  };

  return (
    <section
      id="projects"
      ref={ref}
      className={`py-20 sm:py-24 relative reveal-section ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="03 // PROJECT SHOWCASE"
          title="Practical Projects & Modular Showcase"
          description="Highlighting RT CYBER as the primary personal project alongside a reusable project-card template ready for upcoming networking and security tools."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {PROJECTS_LIST.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onViewDetails={handleViewDetails}
              onUnconfiguredRepo={onUnconfiguredRepo}
            />
          ))}
        </div>
      </div>

      <ProjectDetailsModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
