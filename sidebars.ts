import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  tutorialSidebar: [
    'intro',
    'quickstart',
    {
      type: 'category',
      label: '我想要...',
      collapsed: false,
      items: [
        'guides/authentication',
        'guides/crud',
        'guides/processes',
        'guides/workflows',
        'guides/uploads',
        'guides/batch',
        'guides/rest-views',
      ],
    },
  ],
};

export default sidebars;
