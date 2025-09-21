export type NavItem = {
  key: string;
  path: string;
  label: string;
  description: string;
};

export const NAV_ITEMS: NavItem[] = [
  {
    key: 'home',
    path: '/',
    label: 'Home',
    description: 'Start new projects and manage recent work.'
  },
  {
    key: 'design',
    path: '/design',
    label: 'Design',
    description: 'Configure visual controls such as colors, typography, and layout density.'
  },
  {
    key: 'content',
    path: '/content',
    label: 'Content',
    description: 'Import business data, logos, and photo assets.'
  },
  {
    key: 'animations',
    path: '/animations',
    label: 'Animations',
    description: 'Select and preview catalog animations for the project.'
  },
  {
    key: 'ai-build',
    path: '/ai-build',
    label: 'AI & Build',
    description: 'Run AI prompts, review diffs, and manage build/export tasks.'
  },
  {
    key: 'preview',
    path: '/preview',
    label: 'Preview',
    description: 'View live project preview and reload the runtime.'
  }
];
