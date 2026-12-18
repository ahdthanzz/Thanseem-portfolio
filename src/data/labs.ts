import { LabActivity } from '../types/portfolio';

export const LAB_ACTIVITIES: LabActivity[] = [
  {
    id: 'nmap-scanning',
    number: '01',
    title: 'Nmap Network Scanning',
    tool: 'Nmap',
    explanation:
      'Practicing host discovery, port state identification, and service/version probing inside controlled lab networks.',
    learningObjective:
      'Understand TCP/UDP port states, handshake behavior, and accurate network surface mapping.',
    environmentNote: 'Authorized Lab Environment Only',
    sampleSyntax: 'nmap -sV -sC <authorized-lab-target>',
    screenshotPlaceholderLabel: 'Lab Evidence Placeholder — Nmap Practice Capture',
  },
  {
    id: 'burp-suite-traffic',
    number: '02',
    title: 'Burp Suite Web Traffic Analysis',
    tool: 'Burp Suite',
    explanation:
      'Intercepting and inspecting HTTP/HTTPS requests and responses between browser clients and test web applications.',
    learningObjective:
      'Analyze headers, parameters, cookies, status codes, and client-server request flows.',
    environmentNote: 'Authorized Lab Environment Only',
    sampleSyntax: 'Proxy Intercept -> 127.0.0.1:8080 (Lab Browser)',
    screenshotPlaceholderLabel: 'Lab Evidence Placeholder — Burp Proxy Inspection',
  },
  {
    id: 'subfinder-enum',
    number: '03',
    title: 'Subdomain Enumeration using Subfinder',
    tool: 'Subfinder',
    explanation:
      'Exploring passive subdomain discovery concepts against permitted lab scopes to understand attack-surface visibility.',
    learningObjective:
      'Learn how DNS records and passive data sources expose domain infrastructure.',
    environmentNote: 'Authorized Lab Environment Only',
    sampleSyntax: 'subfinder -d <authorized-lab-domain>',
    screenshotPlaceholderLabel: 'Lab Evidence Placeholder — Subfinder Discovery',
  },
  {
    id: 'ffuf-discovery',
    number: '04',
    title: 'Directory Discovery using FFUF',
    tool: 'FFUF',
    explanation:
      'Learning web path and endpoint discovery workflows using controlled wordlists against local/lab test servers.',
    learningObjective:
      'Understand HTTP response filtering, status code patterns, and hidden resource exposure.',
    environmentNote: 'Authorized Lab Environment Only',
    sampleSyntax: 'ffuf -u http://<lab-host>/FUZZ -w <wordlist>',
    screenshotPlaceholderLabel: 'Lab Evidence Placeholder — FFUF Fuzzing Output',
  },
  {
    id: 'google-dorks-recon',
    number: '05',
    title: 'Google Dorks and Reconnaissance',
    tool: 'Google Dorks',
    explanation:
      'Studying search-operator syntax for open-source intelligence (OSINT) and identifying accidental public index exposure.',
    learningObjective:
      'Recognize how misconfigured indexing leaks sensitive metadata and why proper access controls matter.',
    environmentNote: 'Authorized Lab & Passive Awareness Only',
    sampleSyntax: 'site:<authorized-scope> filetype:log | intitle:"index of"',
    screenshotPlaceholderLabel: 'Lab Evidence Placeholder — Recon Query Notes',
  },
  {
    id: 'linux-cli-practice',
    number: '06',
    title: 'Linux Command-Line Practice',
    tool: 'Linux & Bash CLI',
    explanation:
      'Daily command-line practice across file permissions, process inspection, network diagnostics, text parsing, and shell scripting.',
    learningObjective:
      'Build speed, fluency, and troubleshooting confidence in Linux and Kali Linux environments.',
    environmentNote: 'Local & Virtualized Lab VMs',
    sampleSyntax: 'ss -tulnp | grep -E "LISTEN|State"',
    screenshotPlaceholderLabel: 'Lab Evidence Placeholder — Linux CLI Session',
  },
  {
    id: 'web-app-security-testing',
    number: '07',
    title: 'Web Application Security Testing',
    tool: 'OWASP / Lab Apps',
    explanation:
      'Practicing foundational vulnerability analysis concepts aligned with OWASP Top 10 risk categories in intentionally vulnerable labs.',
    learningObjective:
      'Connect request-level behavior to common web security weaknesses and defensive remediation.',
    environmentNote: 'Authorized Practice Environments Only',
    sampleSyntax: 'Scope: Input Handling · Auth Flow · Headers',
    screenshotPlaceholderLabel: 'Lab Evidence Placeholder — Web Lab Walkthrough',
  },
];
