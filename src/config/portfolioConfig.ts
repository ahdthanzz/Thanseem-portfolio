/**
 * Centralized portfolio configuration.
 * Update repository URLs, social profile URLs, CV availability, or optional
 * form endpoints here without modifying component code.
 */
export const PORTFOLIO_CONFIG = {
  owner: {
    name: 'Thanseem Ahamed',
    shortHandle: 'thanseem',
    terminalPrompt: 'thanseem@portfolio:~$',
    headline: 'Aspiring Cybersecurity Engineer',
    tagline: 'Learning. Exploring. Securing.',
    heroDescription:
      "I'm passionate about cybersecurity, network security, ethical hacking and Linux systems. I enjoy exploring how systems work, identifying security weaknesses and continuously improving my technical knowledge through hands-on practice and personal projects.",
    rotatingRoles: [
      'Cybersecurity Enthusiast',
      'Network Security Learner',
      'Ethical Hacking Explorer',
      'Linux Enthusiast',
    ],
  },
  contact: {
    email: 'thansimahamed123@gmail.com',
    // Set actual profile URLs when ready (e.g., 'https://github.com/username')
    githubUrl: '',
    linkedinUrl: '',
    // Optional form endpoint (e.g., Formspree). When empty, form prepares a verified mailto draft.
    formEndpoint: '',
  },
  projects: {
    // Set actual RT CYBER GitHub repository URL once published/linked
    rtCyberGithubUrl: '',
  },
  cv: {
    // Place your actual CV PDF inside public/cv/ and set available: true
    available: false,
    filePath: '/cv/Thanseem_Ahamed_CV.pdf',
    fileName: 'Thanseem_Ahamed_CV.pdf',
  },
} as const;

export function isConfiguredUrl(url: string | undefined | null): url is string {
  return Boolean(url && url.trim().length > 0 && /^https?:\/\//i.test(url.trim()));
}
