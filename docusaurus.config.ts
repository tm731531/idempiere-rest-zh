import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'iDempiere REST API 中文文件',
  tagline: '以使用者為中心的 iDempiere REST API 完整指南',
  favicon: 'img/favicon.ico',
  url: 'https://tm731531.github.io',
  baseUrl: '/idempiere-rest-zh/',
  organizationName: 'tm731531',
  projectName: 'idempiere-rest-zh',
  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',
  i18n: {
    defaultLocale: 'zh-Hant',
    locales: ['zh-Hant'],
  },
  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          routeBasePath: '/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],
  themeConfig: {
    navbar: {
      title: 'iDempiere REST',
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: '文件',
        },
        {
          href: 'https://hengsin.github.io/idempiere-rest-swagger-ui/',
          label: 'Swagger UI',
          position: 'right',
        },
        {
          href: 'https://github.com/bxservice/idempiere-rest',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      copyright: `中文化文件 · 原始內容版權歸 BX Service GmbH 所有`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'json'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
