import { CertificationSlot, EducationRecord } from '../types/portfolio';

export const EDUCATION_RECORD: EducationRecord = {
  degree: 'Bachelor of Technology (B.Tech) – Network Technology',
  institution: 'University of Vocational Technology',
  location: 'Ratmalana, Sri Lanka',
  period: '2023–2027',
  status: 'Undergraduate · In Progress',
  courseworkFocus: [
    'TCP/IP Networking & Subnetting',
    'LAN/WAN Architecture & Routing (RIP, OSPF)',
    'Enterprise Network Services (DNS, DHCP, Active Directory, IIS, FTP/FTPS)',
    'VoIP, IP PBX & Network Attached Storage (NAS)',
    'Linux Administration & Command-Line Operations',
  ],
};

export const TRAINING_AND_CERTIFICATIONS: CertificationSlot[] = [
  {
    id: 'academic-networking',
    title: 'B.Tech Network Technology Coursework',
    provider: 'University of Vocational Technology',
    status: 'ongoing',
    description:
      'Core undergraduate modules covering networking fundamentals, routing protocols, Windows/Linux systems, and enterprise network services.',
    credentialPlaceholderNote: 'Active academic program (2023–2027)',
  },
  {
    id: 'self-directed-cyber-labs',
    title: 'Hands-On Cybersecurity & Linux Self-Study',
    provider: 'Independent Lab Practice',
    status: 'ongoing',
    description:
      'Practical learning in Kali Linux, Bash scripting (RT CYBER), Nmap, Burp Suite, Subfinder, FFUF, and OWASP Top 10 concepts.',
    credentialPlaceholderNote: 'Ongoing self-paced practical learning',
  },
  {
    id: 'cert-placeholder-1',
    title: 'Cybersecurity Certificate Slot #1',
    provider: 'Placeholder — Pending Verification',
    status: 'placeholder',
    description:
      'Reserved slot for verified networking or cybersecurity training certificates once completed and uploaded.',
    credentialPlaceholderNote: 'Certificate file / credential ID not yet supplied',
  },
  {
    id: 'cert-placeholder-2',
    title: 'Cybersecurity Certificate Slot #2',
    provider: 'Placeholder — Pending Verification',
    status: 'placeholder',
    description:
      'Reserved slot for future industry certifications or specialized security training credentials.',
    credentialPlaceholderNote: 'Certificate file / credential ID not yet supplied',
  },
];
