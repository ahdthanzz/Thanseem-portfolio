import {
  RtCyberFeatureCategory,
  RtCyberImplementationArea,
  ScreenshotSlot,
} from '../types/portfolio';

export const RT_CYBER_PROJECT = {
  id: 'rt-cyber',
  name: 'RT CYBER – Networking Toolkit',
  shortTitle: 'RT CYBER',
  developer: 'Thanseem Ahamed',
  projectType: 'Personal Project',
  platform: 'Kali Linux',
  status: 'Personal Development · Source Pending Linking',
  sourceVerified: false,
  sourceNotice:
    'RT CYBER source scripts were not present in the workspace during this build. Per portfolio integrity rules, only verified overview details are presented as confirmed, while feature categories, implementation internals, screenshots, and installation commands remain clearly marked as pending source inspection.',
  overview:
    'RT CYBER is a personal Bash-based networking toolkit developed using Kali Linux. It aims to simplify common networking inspection, information gathering and network troubleshooting activities through command-line scripts.',
  technologies: [
    'Bash Scripting',
    'Linux',
    'Kali Linux',
    'Linux Networking',
    'Shell Scripting',
  ],
  introduction: {
    purpose:
      'RT CYBER was initiated as a personal learning and utility project on Kali Linux to bring repetitive networking inspection, information gathering, and diagnostic tasks into unified Bash scripts.',
    problemAddressed:
      'During hands-on networking and Linux practice, running multiple separate diagnostic lookups across DNS, HTTP/HTTPS, interface states, and host checks can become fragmented. RT CYBER aims to streamline those workflows through clean terminal scripting.',
    scopeNote:
      'Built strictly as an educational personal project for authorized troubleshooting, Linux learning, and network fundamentals practice.',
  },
  toolsAndTechnologies: [
    {
      name: 'Bash Scripting',
      role: 'Core scripting language used to orchestrate command-line utilities and interactive workflows.',
    },
    {
      name: 'Kali Linux',
      role: 'Primary development and testing operating system environment.',
    },
    {
      name: 'Linux Command-Line Utilities',
      role: 'Standard Unix/Linux networking and text-processing tools invoked from shell scripts.',
    },
    {
      name: 'DNS Concepts',
      role: 'Name resolution inspection, record lookups, and domain diagnostics.',
    },
    {
      name: 'HTTP/HTTPS Concepts',
      role: 'Web endpoint inspection, header concepts, and transport troubleshooting.',
    },
    {
      name: 'Network Diagnostic Utilities',
      role: 'Connectivity checks, port awareness, and interface troubleshooting concepts.',
    },
  ],
  /**
   * Potential feature categories from specification.
   * Status MUST stay 'pending-source-verification' until the actual RT CYBER scripts
   * are inspected and verified in source code.
   */
  potentialFeatures: [
    {
      id: 'network-info',
      name: 'Network Information',
      description: 'Target scope: host interface details, routing context, and basic connectivity diagnostics.',
      status: 'pending-source-verification',
      relatedConcepts: ['Interfaces', 'IP Addressing', 'Connectivity'],
    },
    {
      id: 'dns-inspection',
      name: 'DNS Inspection',
      description: 'Target scope: domain name resolution and DNS record lookup workflows.',
      status: 'pending-source-verification',
      relatedConcepts: ['A / AAAA / MX / NS', 'Name Resolution'],
    },
    {
      id: 'url-inspection',
      name: 'URL Inspection',
      description: 'Target scope: inspecting target URLs, redirects, and endpoint accessibility.',
      status: 'pending-source-verification',
      relatedConcepts: ['URL Parsing', 'Reachability'],
    },
    {
      id: 'ssl-inspection',
      name: 'SSL Certificate Inspection',
      description: 'Target scope: inspecting TLS/SSL certificate metadata and validity indicators.',
      status: 'pending-source-verification',
      relatedConcepts: ['TLS Handshake', 'Certificate Validity'],
    },
    {
      id: 'http-header-analysis',
      name: 'HTTP Header Analysis',
      description: 'Target scope: examining HTTP response status lines and security-related headers.',
      status: 'pending-source-verification',
      relatedConcepts: ['HTTP Responses', 'Header Fields'],
    },
    {
      id: 'port-monitoring',
      name: 'Port Monitoring',
      description: 'Target scope: checking listening or target TCP/UDP port states in lab setups.',
      status: 'pending-source-verification',
      relatedConcepts: ['Ports & Protocols', 'Socket State'],
    },
    {
      id: 'network-monitoring',
      name: 'Network Monitoring',
      description: 'Target scope: observing live host/interface activity and traffic indicators.',
      status: 'pending-source-verification',
      relatedConcepts: ['Interface Stats', 'Traffic Observation'],
    },
    {
      id: 'log-analysis',
      name: 'Log Analysis',
      description: 'Target scope: filtering and reviewing Linux or network log entries via shell tools.',
      status: 'pending-source-verification',
      relatedConcepts: ['System Logs', 'Text Filtering'],
    },
  ] satisfies RtCyberFeatureCategory[],
  technicalImplementation: [
    {
      title: 'Bash Scripting Structure',
      confirmedContext: 'Developed as a Bash-based toolkit targeting Kali Linux environments.',
      verificationNote: 'Exact script modularity, function layout, and file hierarchy await source code inspection.',
    },
    {
      title: 'Command-Line Argument Handling',
      confirmedContext: 'Designed for CLI execution in Linux terminals.',
      verificationNote: 'Presence of positional arguments, getopts flags, or interactive menu prompts awaits source verification.',
    },
    {
      title: 'Linux Commands & Utilities Used',
      confirmedContext: 'Built around standard Linux networking and diagnostic command-line utilities.',
      verificationNote: 'Specific binary dependencies (e.g., dig, curl, openssl, ss, ping) will be documented once verified in scripts.',
    },
    {
      title: 'Input Validation',
      confirmedContext: 'Shell workflows require checking user-supplied hosts, domains, or URLs before execution.',
      verificationNote: 'Exact regex/check guards in the scripts await source code review.',
    },
    {
      title: 'Error Handling',
      confirmedContext: 'Command-line scripts rely on exit codes, missing-tool checks, and safe fallbacks.',
      verificationNote: 'Implemented trap/exit-status handling will be listed once verified in source.',
    },
    {
      title: 'Terminal Output Formatting',
      confirmedContext: 'Structured terminal readability is central to command-line diagnostic tools.',
      verificationNote: 'Exact ANSI color variables, banners, and log output structure await source verification.',
    },
  ] satisfies RtCyberImplementationArea[],
  screenshots: [
    {
      id: 'rt-cyber-banner',
      title: 'Main CLI Interface / Menu',
      caption: 'Actual terminal screenshot unavailable in workspace. Placeholder awaiting verified capture from Kali Linux.',
      placeholderLabel: 'Screenshot Placeholder — Main Terminal Interface Pending',
    },
    {
      id: 'rt-cyber-diagnostic',
      title: 'Diagnostic Script Execution',
      caption: 'No fabricated terminal captures shown. Attach verified execution screenshot in public/screenshots/.',
      placeholderLabel: 'Screenshot Placeholder — Verified Command Output Pending',
    },
    {
      id: 'rt-cyber-inspection',
      title: 'Network & Header Inspection View',
      caption: 'Reserved slot for actual RT CYBER inspection output screenshot once repository assets are added.',
      placeholderLabel: 'Screenshot Placeholder — Inspection Module Output Pending',
    },
  ] satisfies ScreenshotSlot[],
  installation: {
    verified: false,
    note: 'Verified clone URL, directory structure, permissions command, and entrypoint script name will be displayed here once the RT CYBER source repository is linked.',
    configurableSteps: [
      {
        label: '1. Repository URL (Configurable)',
        placeholder: '<RT_CYBER_GITHUB_URL> — Configure in src/config/portfolioConfig.ts',
      },
      {
        label: '2. Repository Structure & Dependencies',
        placeholder: 'Awaiting source tree inspection (exact .sh scripts and required Linux packages)',
      },
      {
        label: '3. Execution Entrypoint',
        placeholder: 'Awaiting verified main script filename and CLI flags',
      },
    ],
  },
  learningOutcomes: [
    'Linux command-line operations',
    'Bash scripting',
    'Networking fundamentals',
    'Network troubleshooting',
    'Automation concepts',
    'Practical cybersecurity learning',
  ],
};
