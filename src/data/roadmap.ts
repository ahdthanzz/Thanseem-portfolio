import { RoadmapStage } from '../types/portfolio';

/**
 * Interactive Cybersecurity Learning Roadmap.
 * Update stage status, summary, or topics here as learning progresses.
 */
export const ROADMAP_STAGES: RoadmapStage[] = [
  {
    id: 'networking-fundamentals',
    step: 1,
    title: 'Networking Fundamentals',
    status: 'foundation-active',
    statusLabel: 'Active Foundation',
    summary:
      'Building a strong networking backbone through B.Tech Network Technology studies and practical troubleshooting.',
    topics: ['TCP/IP Model', 'Subnetting & CIDR', 'DNS & DHCP', 'LAN/WAN', 'RIP & OSPF Routing', 'Ports & Protocols'],
    toolsOrConcepts: ['TCP/IP', 'DNS', 'DHCP', 'HTTP/HTTPS', 'Active Directory / NAS / VoIP'],
  },
  {
    id: 'linux-fundamentals',
    step: 2,
    title: 'Linux Fundamentals',
    status: 'foundation-active',
    statusLabel: 'Active Foundation',
    summary:
      'Developing fluency in Linux system operations, permissions, Kali Linux workflows, and Bash automation scripting.',
    topics: ['File System & Permissions', 'Process & Service Control', 'Shell Piping & Text Tools', 'Bash Scripting'],
    toolsOrConcepts: ['Kali Linux', 'Linux CLI', 'Bash Scripting', 'RT CYBER Toolkit'],
  },
  {
    id: 'nmap-recon',
    step: 3,
    title: 'Nmap and Network Reconnaissance',
    status: 'hands-on-practice',
    statusLabel: 'Hands-On Practice',
    summary:
      'Practicing host discovery, port enumeration, and passive/active reconnaissance techniques in authorized lab setups.',
    topics: ['Host Discovery', 'Port & Service Enumeration', 'Subdomain Discovery', 'OSINT & Search Operators'],
    toolsOrConcepts: ['Nmap', 'Subfinder', 'Google Dorks'],
  },
  {
    id: 'burp-suite',
    step: 4,
    title: 'Burp Suite',
    status: 'hands-on-practice',
    statusLabel: 'Hands-On Practice',
    summary:
      'Using proxy interception and request inspection to observe how web applications communicate over HTTP/HTTPS.',
    topics: ['HTTP Proxy Interception', 'Request/Response Inspection', 'Parameter Tampering Basics', 'Session Analysis'],
    toolsOrConcepts: ['Burp Suite', 'HTTP/HTTPS', 'FFUF'],
  },
  {
    id: 'web-app-security',
    step: 5,
    title: 'Web Application Security',
    status: 'currently-learning',
    statusLabel: 'Currently Learning',
    summary:
      'Studying how web servers, authentication mechanisms, and input handling behave under security testing.',
    topics: ['Request Flow & Headers', 'Directory Enumeration', 'Authentication & Sessions', 'Input Validation Concepts'],
    toolsOrConcepts: ['Burp Suite', 'FFUF', 'HTTP Security Headers'],
  },
  {
    id: 'owasp-top-10',
    step: 6,
    title: 'OWASP Top 10',
    status: 'currently-learning',
    statusLabel: 'Currently Learning',
    summary:
      'Actively studying the core web application security risk categories and practicing recognition in lab scenarios.',
    topics: ['Broken Access Control', 'Injection Risks', 'Security Misconfiguration', 'Cryptographic & Auth Failures'],
    toolsOrConcepts: ['OWASP Top 10', 'Vulnerability Assessment'],
  },
  {
    id: 'practical-pentesting',
    step: 7,
    title: 'Practical Penetration Testing',
    status: 'upcoming',
    statusLabel: 'Next Milestone',
    summary:
      'Integrating networking, Linux, reconnaissance, and web security fundamentals into structured end-to-end lab assessments.',
    topics: ['Structured Lab Methodology', 'Enumeration-to-Analysis Workflow', 'Clear Technical Reporting', 'Remediation Mindset'],
    toolsOrConcepts: ['Kali Linux', 'Full Lab Toolkit', 'Documentation'],
  },
];
