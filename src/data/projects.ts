import { PORTFOLIO_CONFIG } from '../config/portfolioConfig';
import { ProjectItem } from '../types/portfolio';
import { RT_CYBER_PROJECT } from './rtCyber';

export const PROJECTS_LIST: ProjectItem[] = [
  {
    id: RT_CYBER_PROJECT.id,
    title: RT_CYBER_PROJECT.name,
    subtitle: `${RT_CYBER_PROJECT.projectType} · ${RT_CYBER_PROJECT.platform}`,
    description: RT_CYBER_PROJECT.overview,
    projectType: RT_CYBER_PROJECT.projectType,
    status: RT_CYBER_PROJECT.status,
    isFeatured: true,
    technologies: RT_CYBER_PROJECT.technologies,
    githubUrl: PORTFOLIO_CONFIG.projects.rtCyberGithubUrl,
    imagePlaceholderLabel: 'RT CYBER Terminal Screenshot Placeholder',
    hasDedicatedDetailsPage: true,
    highlights: [
      'Built on Kali Linux using Bash shell scripting',
      'Focused on networking inspection, DNS/HTTP concepts & troubleshooting',
      'Source verification & screenshot slots ready for repository integration',
    ],
  },
  {
    id: 'upcoming-project-slot',
    title: 'Upcoming Security / Networking Project',
    subtitle: 'Reusable Project Card Template',
    description:
      'This slot demonstrates the reusable project card architecture configured in src/data/projects.ts. Add new verified personal tools, lab automation scripts, or network security projects here as they are built.',
    projectType: 'Template Slot',
    status: 'Placeholder · Ready for Future Entry',
    isFeatured: false,
    isTemplatePlaceholder: true,
    technologies: ['Linux', 'Networking', 'Security Automation'],
    githubUrl: '',
    liveDemoUrl: '',
    imagePlaceholderLabel: 'Future Project Screenshot Placeholder',
    hasDedicatedDetailsPage: false,
    highlights: [
      'Supports project image, tech stack badges, GitHub & live demo links',
      'Opens reusable Project Details modal without changing component code',
    ],
  },
];
