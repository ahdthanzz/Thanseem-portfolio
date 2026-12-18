import { useEffect, useState } from 'react';

export const NAV_SECTION_IDS = [
  'home',
  'about',
  'skills',
  'projects',
  'rt-cyber',
  'labs',
  'learning',
  'contact',
] as const;

export type NavSectionId = (typeof NAV_SECTION_IDS)[number];

export function useActiveSection(): NavSectionId {
  const [activeSection, setActiveSection] = useState<NavSectionId>('home');

  useEffect(() => {
    const elements = NAV_SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (elements.length === 0) return;

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 140;
      let current: NavSectionId = 'home';

      for (const section of elements) {
        if (section.offsetTop <= scrollPosition) {
          current = section.id as NavSectionId;
        }
      }

      // If scrolled very close to bottom, activate contact
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60) {
        current = 'contact';
      }

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return activeSection;
}
