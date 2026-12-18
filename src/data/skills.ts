import { SkillCategory, SkillProficiency } from '../types/portfolio';

export const SKILL_LEVEL_META: Record<
  SkillProficiency,
  {
    label: string;
    shortLabel: string;
    description: string;
    badgeClass: string;
    dotClass: string;
  }
> = {
  practical: {
    label: 'Practical Experience',
    shortLabel: 'Practical',
    description: 'Applied directly in personal scripts, Linux workflows, and core networking tasks.',
    badgeClass: 'border-[#22C55E]/35 bg-[#22C55E]/10 text-[#22C55E]',
    dotClass: 'bg-[#22C55E]',
  },
  familiar: {
    label: 'Familiarity',
    shortLabel: 'Familiar',
    description: 'Academic exposure, lab usage, or foundational service administration experience.',
    badgeClass: 'border-[#00E5FF]/35 bg-[#00E5FF]/10 text-[#00E5FF]',
    dotClass: 'bg-[#00E5FF]',
  },
  learning: {
    label: 'Currently Learning',
    shortLabel: 'Learning',
    description: 'Actively studying concepts and practicing within authorized lab environments.',
    badgeClass: 'border-[#8B5CF6]/40 bg-[#8B5CF6]/12 text-[#C4B5FD]',
    dotClass: 'bg-[#8B5CF6]',
  },
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'networking',
    title: 'Networking',
    subtitle: 'Core protocols, addressing, routing & transport fundamentals',
    iconName: 'network',
    items: [
      { name: 'TCP/IP', level: 'practical' },
      { name: 'DNS', level: 'practical' },
      { name: 'DHCP', level: 'practical' },
      { name: 'HTTP/HTTPS', level: 'practical' },
      { name: 'Subnetting', level: 'practical' },
      { name: 'LAN/WAN', level: 'practical' },
      { name: 'Ports and Protocols', level: 'practical' },
      { name: 'RIP', level: 'familiar' },
      { name: 'OSPF', level: 'familiar' },
    ],
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity',
    subtitle: 'Security methodologies, recon & web security foundations',
    iconName: 'shield',
    items: [
      { name: 'Ethical Hacking Fundamentals', level: 'learning' },
      { name: 'Web Application Security', level: 'learning' },
      { name: 'Reconnaissance', level: 'familiar' },
      { name: 'Vulnerability Assessment', level: 'learning' },
      { name: 'OWASP Top 10', level: 'learning', context: 'Currently Learning' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    subtitle: 'Authorized lab security & enumeration utilities',
    iconName: 'wrench',
    items: [
      { name: 'Nmap', level: 'familiar' },
      { name: 'Burp Suite', level: 'familiar' },
      { name: 'Subfinder', level: 'familiar' },
      { name: 'FFUF', level: 'familiar' },
      { name: 'Google Dorks', level: 'familiar' },
    ],
  },
  {
    id: 'operating-systems',
    title: 'Operating Systems',
    subtitle: 'Security testing, administration & daily-driver environments',
    iconName: 'monitor',
    items: [
      { name: 'Kali Linux', level: 'practical' },
      { name: 'Linux', level: 'practical' },
      { name: 'Windows', level: 'practical' },
    ],
  },
  {
    id: 'scripting',
    title: 'Scripting',
    subtitle: 'CLI automation and custom networking scripts',
    iconName: 'terminal',
    items: [
      { name: 'Bash Scripting', level: 'practical' },
      { name: 'Linux Command Line', level: 'practical' },
    ],
  },
  {
    id: 'network-services',
    title: 'Network Services',
    subtitle: 'Enterprise infrastructure, directory & communication services',
    iconName: 'server',
    items: [
      { name: 'Active Directory', level: 'familiar' },
      { name: 'DNS', level: 'practical' },
      { name: 'DHCP', level: 'practical' },
      { name: 'IIS', level: 'familiar' },
      { name: 'FTP/FTPS', level: 'familiar' },
      { name: 'IP PBX', level: 'familiar' },
      { name: 'VoIP', level: 'familiar' },
      { name: 'NAS', level: 'familiar' },
    ],
  },
];
