export type SkillProficiency = 'practical' | 'familiar' | 'learning';

export interface SkillItem {
  name: string;
  level: SkillProficiency;
  context?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  iconName: 'network' | 'shield' | 'wrench' | 'monitor' | 'terminal' | 'server';
  items: SkillItem[];
}

export type FeatureVerificationStatus = 'verified-implemented' | 'pending-source-verification' | 'planned';

export interface RtCyberFeatureCategory {
  id: string;
  name: string;
  description: string;
  status: FeatureVerificationStatus;
  relatedConcepts: string[];
}

export interface RtCyberImplementationArea {
  title: string;
  confirmedContext: string;
  verificationNote: string;
}

export interface ScreenshotSlot {
  id: string;
  title: string;
  caption: string;
  imagePath?: string;
  placeholderLabel: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  projectType: string;
  status: string;
  isFeatured?: boolean;
  isTemplatePlaceholder?: boolean;
  technologies: string[];
  githubUrl?: string;
  liveDemoUrl?: string;
  imagePath?: string;
  imagePlaceholderLabel: string;
  hasDedicatedDetailsPage?: boolean;
  highlights?: string[];
}

export interface LabActivity {
  id: string;
  number: string;
  title: string;
  tool: string;
  explanation: string;
  learningObjective: string;
  environmentNote: string;
  sampleSyntax?: string;
  screenshotPath?: string;
  screenshotPlaceholderLabel: string;
}

export interface EducationRecord {
  degree: string;
  institution: string;
  location: string;
  period: string;
  status: string;
  courseworkFocus: string[];
}

export interface CertificationSlot {
  id: string;
  title: string;
  provider: string;
  status: 'completed' | 'ongoing' | 'placeholder';
  description: string;
  credentialPlaceholderNote: string;
}

export type RoadmapStageStatus =
  | 'foundation-active'
  | 'hands-on-practice'
  | 'currently-learning'
  | 'upcoming';

export interface RoadmapStage {
  id: string;
  step: number;
  title: string;
  status: RoadmapStageStatus;
  statusLabel: string;
  summary: string;
  topics: string[];
  toolsOrConcepts: string[];
}
