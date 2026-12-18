# Thanseem Ahamed — Cybersecurity & Network Security Portfolio

A modern, responsive personal portfolio built with **React**, **Vite**, **TypeScript**, **Tailwind CSS**, and **Lucide Icons** following the **Midnight Cybersecurity** design system.

## Features Implemented

- **Midnight Cybersecurity Design System**: `#080D18` primary background, `#0D1424` secondary surfaces, `#111827` cards, Neon Cyan (`#00E5FF`), Electric Purple (`#8B5CF6`), Terminal Green (`#22C55E`), subtle animated grid, glassmorphism cards, and `prefers-reduced-motion` support.
- **Sticky Responsive Navigation**: Smooth scrolling, active scroll-spy section tracking, CV download button, and accessible mobile drawer menu.
- **Terminal-Inspired Hero Section**: Interactive terminal card with `profile.sh` / `focus.txt` views, typing role animation, blinking cursor, and primary action buttons.
- **About Me & Technical Skills**: Clear separation between **Practical Experience**, **Familiarity**, and **Currently Learning** with interactive tier filtering and zero inflated percentage bars.
- **RT CYBER – Networking Toolkit**: Featured showcase + dedicated hash-synced Project Details view (`#rt-cyber-details`) organized into sections **A–G** with strict source-verification integrity placeholders until the Bash scripts are attached.
- **Reusable Project Showcase**: Modular `<ProjectCard />` and `<ProjectDetailsModal />` driven from `src/data/projects.ts`.
- **Hands-On Cybersecurity Labs**: 7 structured lab cards with authorized-environment disclaimers, command syntax references, and screenshot placeholders.
- **Education, Certifications & Interactive Learning Roadmap**: B.Tech Network Technology profile alongside a 7-stage interactive roadmap inspector.
- **Validated Contact Section**: Direct email (`thansimahamed123@gmail.com`) with copy-to-clipboard, configurable GitHub/LinkedIn links, and client-validated contact form.

## Configuring Personal Links, CV & RT CYBER Assets

All configurable items are centralized so you do not have to modify UI components:

1. **Social Links, Repository URL & CV**: Edit `src/config/portfolioConfig.ts`
   - Place your CV PDF at `public/cv/Thanseem_Ahamed_CV.pdf` and set `cv.available: true`.
   - Add your verified `githubUrl`, `linkedinUrl`, `rtCyberGithubUrl`, and optional `formEndpoint`.
2. **RT CYBER Source Verification & Screenshots**: Edit `src/data/rtCyber.ts`
   - Once your Bash scripts are inspected, update `potentialFeatures` status, `technicalImplementation`, `installation`, and attach real terminal screenshots inside `public/screenshots/`.
3. **Additional Projects, Labs & Roadmap Updates**: Edit `src/data/projects.ts`, `src/data/labs.ts`, and `src/data/roadmap.ts`.

## Local Development

```bash
npm install
npm run dev
npm run build
```
